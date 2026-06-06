import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    
    if (!session) {
      return NextResponse.json({ success: false, user: null });
    }
    
    return NextResponse.json({
      success: true,
      user: {
        id: session.userId,
        name: session.name,
        email: session.email,
        role: session.role,
      },
    });
  } catch (error: any) {
    console.error("API GET /api/auth/me error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
