import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import University from "@/models/University";
import Course from "@/models/Course";

export async function GET() {
  try {
    await connectToDatabase();
    
    // Query both collections concurrently
    const [universities, courses] = await Promise.all([
      University.find({}).sort({ name: 1 }),
      Course.find({}).sort({ title: 1 }),
    ]);

    return NextResponse.json({ universities, courses });
  } catch (error: any) {
    console.error("API GET /api/data error:", error);
    return NextResponse.json(
      { error: "Failed to fetch database content", details: error.message },
      { status: 500 }
    );
  }
}
