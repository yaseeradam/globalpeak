import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const response = NextResponse.json({ success: true, message: "Logged out successfully" });
    
    // Delete the session cookie by setting its maxAge to 0
    response.cookies.set("session_token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error: any) {
    console.error("API POST /api/auth/logout error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
