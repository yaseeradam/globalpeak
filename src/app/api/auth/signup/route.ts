import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { name, email, password, adminCode, role: targetRole, agentEmail } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Verify email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address format" }, { status: 400 });
    }

    // Password strength check (e.g. minimum 6 characters)
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 });
    }

    // Check if email already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "Email is already registered" }, { status: 409 });
    }

    // Determine role (check if admin code matches process.env.ADMIN_PASSCODE)
    let role: "student" | "counselor" | "admin" = "student";
    const requiredAdminPasscode = process.env.ADMIN_PASSCODE;
    if (adminCode && requiredAdminPasscode && adminCode === requiredAdminPasscode) {
      role = "admin";
    } else if (targetRole === "counselor") {
      role = "counselor";
    }

    let referredById = null;
    if (agentEmail) {
      const agentUser = await User.findOne({ email: agentEmail.toLowerCase(), role: "counselor" });
      if (agentUser) {
        referredById = agentUser._id;
      }
    }

    const hashedPassword = hashPassword(password);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      referredBy: referredById
    });

    await newUser.save();

    return NextResponse.json(
      { 
        success: true, 
        message: `Account created successfully as ${role}`,
        user: { name: newUser.name, email: newUser.email, role: newUser.role } 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API POST /api/auth/signup error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
