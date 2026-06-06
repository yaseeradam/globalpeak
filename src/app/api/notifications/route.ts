import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Notification from "@/models/Notification";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized session access" }, { status: 401 });
    }

    await connectToDatabase();
    const notifications = await Notification.find({ student: session.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, notifications });
  } catch (error: any) {
    console.error("API GET /api/notifications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized session access" }, { status: 401 });
    }

    await connectToDatabase();
    await Notification.updateMany({ student: session.userId, read: false }, { read: true });

    return NextResponse.json({ success: true, message: "Notifications marked as read" });
  } catch (error: any) {
    console.error("API PUT /api/notifications error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
