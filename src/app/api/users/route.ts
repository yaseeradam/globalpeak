import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { verifyAdmin } from "@/lib/auth";

// GET: Fetch all registered accounts (excluding password hashes)
export async function GET(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized administrative access" }, { status: 401 });
    }

    await connectToDatabase();
    const users = await User.find({}, "-password").sort({ role: 1, createdAt: -1 });
    return NextResponse.json({ success: true, users });
  } catch (error: any) {
    console.error("API GET /api/users error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// PUT: Modify user roles (e.g. promoting a student to admin)
export async function PUT(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized administrative access" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { id, role } = body;

    if (!id || !role) {
      return NextResponse.json({ error: "Missing account identifier or role choice" }, { status: 400 });
    }

    if (role !== "student" && role !== "counselor" && role !== "admin") {
      return NextResponse.json({ error: "Invalid role value" }, { status: 400 });
    }

    // Safety: Prevent admin from demoting themselves
    if (id === admin.userId && role !== "admin") {
      return NextResponse.json({ error: "You cannot revoke your own administrative privileges" }, { status: 400 });
    }

    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ error: "User account not found" }, { status: 404 });
    }

    user.role = role;
    await user.save();

    return NextResponse.json({ 
      success: true, 
      user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (error: any) {
    console.error("API PUT /api/users error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// DELETE: Remove a user account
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
      return NextResponse.json({ error: "Missing account identifier parameter" }, { status: 400 });
    }

    // Safety: Prevent admin from deleting their own account
    if (id === admin.userId) {
      return NextResponse.json({ error: "You cannot delete your own administrative account" }, { status: 400 });
    }

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "User account not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "User account deleted successfully" });
  } catch (error: any) {
    console.error("API DELETE /api/users error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
