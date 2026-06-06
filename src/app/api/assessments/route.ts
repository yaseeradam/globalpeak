import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Assessment from "@/models/Assessment";
import { verifyAdmin, verifyStaff } from "@/lib/auth";

// Public POST: Submit a new study assessment lead
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { fullName, email, phoneNumber, degreeLevel, studyDestination, courseInterest, targetUni, agentEmail } = body;

    if (!fullName || !email || !phoneNumber || !degreeLevel || !studyDestination) {
      return NextResponse.json({ error: "Missing required contact or educational fields" }, { status: 400 });
    }

    let referredBy = null;
    if (agentEmail) {
      const User = (await import("@/models/User")).default;
      const agentUser = await User.findOne({ email: agentEmail.toLowerCase(), role: "counselor" });
      if (agentUser) {
        referredBy = agentUser._id;
      }
    }

    const { getSessionUser } = await import("@/lib/auth");
    const session = await getSessionUser(req);
    if (session && session.role === "counselor") {
      referredBy = session.userId;
    }

    const newAssessment = new Assessment({
      fullName,
      email,
      phoneNumber,
      degreeLevel,
      studyDestination,
      courseInterest: courseInterest || "",
      targetUni: targetUni || "",
      status: "Pending",
      notes: "",
      referredBy
    });

    await newAssessment.save();

    return NextResponse.json({ success: true, assessment: newAssessment }, { status: 201 });
  } catch (error: any) {
    console.error("API POST /api/assessments error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Secured GET: Fetch all student assessments for administration
export async function GET(req: NextRequest) {
  try {
    const staff = await verifyStaff(req);
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized staff access" }, { status: 401 });
    }

    await connectToDatabase();
    
    let assessments;
    if (staff.role === "admin") {
      assessments = await Assessment.find({}).sort({ createdAt: -1 });
    } else {
      assessments = await Assessment.find({ referredBy: staff.userId }).sort({ createdAt: -1 });
    }

    return NextResponse.json({ success: true, assessments });
  } catch (error: any) {
    console.error("API GET /api/assessments error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Secured PUT: Update assessment status or notes
export async function PUT(req: NextRequest) {
  try {
    const staff = await verifyStaff(req);
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized staff access" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing lead identifier" }, { status: 400 });
    }

    const assessment = await Assessment.findById(id);
    if (!assessment) {
      return NextResponse.json({ error: "Lead assessment not found" }, { status: 404 });
    }

    // Agent data isolation guard
    if (staff.role === "counselor" && String(assessment.referredBy) !== staff.userId) {
      return NextResponse.json({ error: "Forbidden: You do not have permissions to manage this assessment" }, { status: 403 });
    }

    const oldStatus = assessment.status;

    if (status) assessment.status = status;
    if (notes !== undefined) assessment.notes = notes;

    await assessment.save();

    // Trigger Notification if status changed
    if (status && oldStatus !== status) {
      try {
        const User = (await import("@/models/User")).default;
        const studentUser = await User.findOne({ email: assessment.email.toLowerCase() });
        if (studentUser) {
          const Notification = (await import("@/models/Notification")).default;
          const newNotification = new Notification({
            student: studentUser._id,
            title: "Assessment Review Update",
            message: `Your academic evaluation profile status has been updated to: ${status}.`
          });
          await newNotification.save();
        }
      } catch (notifErr) {
        console.error("Failed to create assessment update notification:", notifErr);
      }
    }

    return NextResponse.json({ success: true, assessment });
  } catch (error: any) {
    console.error("API PUT /api/assessments error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Secured DELETE: Remove a student lead from log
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
      return NextResponse.json({ error: "Missing lead identifier parameter" }, { status: 400 });
    }

    const deleted = await Assessment.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Lead assessment not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Lead removed from system successfully" });
  } catch (error: any) {
    console.error("API DELETE /api/assessments error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
