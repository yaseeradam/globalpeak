import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Course from "@/models/Course";
import University from "@/models/University";
import { verifyAdmin } from "@/lib/auth";

// Create a new course
export async function POST(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { title, level, duration, tuition, university, country, dept, description, requirements, intakes } = body;

    if (!title || !level || !duration || !tuition || !university || !country || !dept || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newCourse = new Course({
      title,
      level,
      duration,
      tuition,
      university,
      country,
      dept,
      description,
      requirements: Array.isArray(requirements) ? requirements : [],
      intakes: Array.isArray(intakes) ? intakes : []
    });

    await newCourse.save();

    // Increment coursesCount on the matching University
    await University.findOneAndUpdate(
      { name: university },
      { $inc: { coursesCount: 1 } }
    );

    return NextResponse.json({ success: true, course: newCourse }, { status: 201 });
  } catch (error: any) {
    console.error("API POST /api/courses error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Update a course
export async function PUT(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }


    await connectToDatabase();
    const body = await req.json();
    const { id, title, level, duration, tuition, university, country, dept, description, requirements, intakes } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing course ID" }, { status: 400 });
    }

    const course = await Course.findById(id);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const oldUniName = course.university;

    if (title) course.title = title;
    if (level) course.level = level;
    if (duration) course.duration = duration;
    if (tuition) course.tuition = tuition;
    if (university) course.university = university;
    if (country) course.country = country;
    if (dept) course.dept = dept;
    if (description) course.description = description;
    if (requirements !== undefined) course.requirements = Array.isArray(requirements) ? requirements : [];
    if (intakes !== undefined) course.intakes = Array.isArray(intakes) ? intakes : [];

    await course.save();

    // If the university was changed, adjust coursesCount on both old and new Universities
    if (university && oldUniName !== university) {
      await Promise.all([
        University.findOneAndUpdate({ name: oldUniName }, { $inc: { coursesCount: -1 } }),
        University.findOneAndUpdate({ name: university }, { $inc: { coursesCount: 1 } }),
      ]);
    }

    return NextResponse.json({ success: true, course });
  } catch (error: any) {
    console.error("API PUT /api/courses error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Delete a course
export async function DELETE(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing course ID parameter" }, { status: 400 });
    }

    const course = await Course.findById(id);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const uniName = course.university;
    await Course.findByIdAndDelete(id);

    // Decrement coursesCount on the matching University
    await University.findOneAndUpdate(
      { name: uniName },
      { $inc: { coursesCount: -1 } }
    );

    return NextResponse.json({ success: true, message: "Course deleted successfully" });
  } catch (error: any) {
    console.error("API DELETE /api/courses error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
