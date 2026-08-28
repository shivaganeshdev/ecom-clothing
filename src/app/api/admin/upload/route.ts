import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    if ("error" in admin) return admin.error;

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Allowed: JPEG, PNG, WebP, GIF" },
        { status: 400 }
      );
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size must be less than 5MB" },
        { status: 400 }
      );
    }

    // For now, return a placeholder URL
    // In production, upload to Supabase Storage or S3
    const placeholderUrl = `/uploads/${Date.now()}-${file.name}`;

    return NextResponse.json({
      url: placeholderUrl,
      message: "File uploaded successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
