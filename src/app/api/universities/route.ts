import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import University from "@/models/University";
import { verifyAdmin } from "@/lib/auth";

// Create a new university
export async function POST(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { name, location, country, description, disciplines, badgeColor, tag, tagBg } = body;

    if (!name || !location || !country || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Generate unique slug
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Check if university exists
    const existing = await University.findOne({ $or: [{ name }, { slug }] });
    if (existing) {
      return NextResponse.json({ error: "A university with this name or slug already exists" }, { status: 409 });
    }

    const newUni = new University({
      name,
      slug,
      location,
      country,
      description,
      disciplines: disciplines || [],
      badgeColor: badgeColor || undefined,
      tag: tag || "",
      tagBg: tagBg || "#c4904a",
    });

    await newUni.save();
    return NextResponse.json({ success: true, university: newUni }, { status: 201 });
  } catch (error: any) {
    console.error("API POST /api/universities error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Update a university
export async function PUT(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }


    await connectToDatabase();
    const body = await req.json();
    const { id, name, location, country, description, disciplines, badgeColor, tag, tagBg } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing university ID" }, { status: 400 });
    }

    const uni = await University.findById(id);
    if (!uni) {
      return NextResponse.json({ error: "University not found" }, { status: 404 });
    }

    if (name) {
      uni.name = name;
      uni.slug = name
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    if (location) uni.location = location;
    if (country) uni.country = country;
    if (description) uni.description = description;
    if (disciplines) uni.disciplines = disciplines;
    if (badgeColor !== undefined) uni.badgeColor = badgeColor;
    if (tag !== undefined) uni.tag = tag;
    if (tagBg !== undefined) uni.tagBg = tagBg;

    await uni.save();
    return NextResponse.json({ success: true, university: uni });
  } catch (error: any) {
    console.error("API PUT /api/universities error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}

// Delete a university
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
      return NextResponse.json({ error: "Missing university ID parameter" }, { status: 400 });
    }

    const deleted = await University.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "University not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "University deleted successfully" });
  } catch (error: any) {
    console.error("API DELETE /api/universities error:", error);
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
