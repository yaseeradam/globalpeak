import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Application from "@/models/Application";
import Course from "@/models/Course";
import User from "@/models/User";
import { getSessionUser, verifyStaff, verifyAdmin } from "@/lib/auth";

// GET: Fetch applications (Staff sees all, Student sees only their own)
export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized session access" }, { status: 401 });
    }

    await connectToDatabase();

    let applications;
    if (session.role === "admin") {
      applications = await Application.find({})
        .populate("student", "name email")
        .populate("course", "title university tuition duration level")
        .sort({ createdAt: -1 });
    } else if (session.role === "counselor") {
      applications = await Application.find({ referredBy: session.userId })
        .populate("student", "name email")
        .populate("course", "title university tuition duration level")
        .sort({ createdAt: -1 });
    } else {
      applications = await Application.find({ student: session.userId })
        .populate("course", "title university tuition duration level")
        .sort({ createdAt: -1 });
    }

    return NextResponse.json({ success: true, applications });
  } catch (error: any) {
    console.error("API GET /api/applications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// POST: Student submits a new program application
export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "You must be logged in to apply for a program" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { courseId, documents, studentEmail, studentName } = body;

    if (!courseId) {
      return NextResponse.json({ error: "Missing degree program course ID" }, { status: 400 });
    }

    // Verify course exists
    const courseExists = await Course.findById(courseId);
    if (!courseExists) {
      return NextResponse.json({ error: "Target degree program not found" }, { status: 404 });
    }

    let targetStudentId = session.userId;
    let referredBy = null;

    const isStaff = session.role === "admin" || session.role === "counselor";

    if (isStaff) {
      if (!studentEmail || !studentName) {
        return NextResponse.json({ error: "Missing student email or name for on-behalf application" }, { status: 400 });
      }

      // Check if student exists, if not, create a student account
      let student = await User.findOne({ email: studentEmail.toLowerCase() });
      if (!student) {
        const { hashPassword } = await import("@/lib/auth");
        const defaultPassword = hashPassword("student123");
        student = new User({
          name: studentName,
          email: studentEmail.toLowerCase(),
          password: defaultPassword,
          role: "student",
          referredBy: session.role === "counselor" ? session.userId : null
        });
        await student.save();
      }

      targetStudentId = student._id;
      referredBy = session.role === "counselor" ? session.userId : null;
    } else {
      // Student applying themselves
      const studentUser = await User.findById(session.userId);
      if (studentUser && studentUser.referredBy) {
        referredBy = studentUser.referredBy;
      }
    }

    // Check for duplicate application
    const existing = await Application.findOne({ student: targetStudentId, course: courseId });
    if (existing) {
      return NextResponse.json({ error: "An application for this student and program already exists" }, { status: 409 });
    }

    const newApp = new Application({
      student: targetStudentId,
      course: courseId,
      status: "Applied",
      notes: "",
      referredBy,
      documents: documents || []
    });

    await newApp.save();

    return NextResponse.json({ success: true, application: newApp }, { status: 201 });
  } catch (error: any) {
    console.error("API POST /api/applications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// PUT: Staff updates application status or notes
export async function PUT(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized session access" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { id, status, notes, documents } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing application identifier" }, { status: 400 });
    }

    const application = await Application.findById(id).populate("course", "title university");
    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    // Role-based authorization
    const appStudentId = String((application.student as any)?._id || application.student);
    const appReferredById = application.referredBy ? String((application.referredBy as any)?._id || application.referredBy) : null;

    if (session.role === "student") {
      if (appStudentId !== String(session.userId)) {
        return NextResponse.json({ error: "Forbidden: You do not have permissions to modify this application" }, { status: 403 });
      }
      // Students can only update documents
      if (status !== undefined || notes !== undefined) {
        return NextResponse.json({ error: "Forbidden: Students are not authorized to update application status or advisor comments" }, { status: 403 });
      }
      if (documents !== undefined) {
        application.documents = Array.isArray(documents) ? documents : [];
      }
    } else if (session.role === "counselor") {
      if (appReferredById !== String(session.userId)) {
        return NextResponse.json({ error: "Forbidden: You do not have permissions to manage this application" }, { status: 403 });
      }
      const oldStatus = application.status;
      if (status) application.status = status;
      if (notes !== undefined) application.notes = notes;
      if (documents !== undefined) application.documents = Array.isArray(documents) ? documents : [];

      await application.save();

      // Trigger Notification if status changed
      if (status && oldStatus !== status) {
        try {
          const Notification = (await import("@/models/Notification")).default;
          const courseInfo = application.course as any;
          const newNotification = new Notification({
            student: application.student,
            title: "Application Status Update",
            message: `Your application for ${courseInfo?.title || "Degree Program"} at ${courseInfo?.university || "University"} has been updated to: ${status}.`
          });
          await newNotification.save();
        } catch (notifErr) {
          console.error("Failed to create status change notification:", notifErr);
        }
      }
      return NextResponse.json({ success: true, application });
    } else if (session.role === "admin") {
      const oldStatus = application.status;
      if (status) application.status = status;
      if (notes !== undefined) application.notes = notes;
      if (documents !== undefined) application.documents = Array.isArray(documents) ? documents : [];

      await application.save();

      // Trigger Notification if status changed
      if (status && oldStatus !== status) {
        try {
          const Notification = (await import("@/models/Notification")).default;
          const courseInfo = application.course as any;
          const newNotification = new Notification({
            student: application.student,
            title: "Application Status Update",
            message: `Your application for ${courseInfo?.title || "Degree Program"} at ${courseInfo?.university || "University"} has been updated to: ${status}.`
          });
          await newNotification.save();
        } catch (notifErr) {
          console.error("Failed to create status change notification:", notifErr);
        }
      }
      return NextResponse.json({ success: true, application });
    } else {
      return NextResponse.json({ error: "Forbidden: Invalid session role" }, { status: 403 });
    }

    await application.save();
    return NextResponse.json({ success: true, application });
  } catch (error: any) {
    console.error("API PUT /api/applications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// DELETE: Admin removes an application
export async function DELETE(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized administrative access" }, { status: 401 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing application identifier parameter" }, { status: 400 });
    }

    const deleted = await Application.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Application removed successfully" });
  } catch (error: any) {
    console.error("API DELETE /api/applications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
