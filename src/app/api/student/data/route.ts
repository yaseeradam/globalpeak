import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Assessment from "@/models/Assessment";
import Application from "@/models/Application";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized session access" }, { status: 401 });
    }

    await connectToDatabase();

    // 1. Find assessments that match the student's email
    const assessments = await Assessment.find({ email: session.email.toLowerCase() }).sort({ createdAt: -1 });

    // 2. Find applications submitted by this student
    const applications = await Application.find({ student: session.userId })
      .populate("course", "title university tuition duration level dept")
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      assessments,
      applications,
    });
  } catch (error: any) {
    console.error("API GET /api/student/data error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
