import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if ("error" in admin) return admin.error;

    const { id } = await params;
    const body = await request.json();

    const review = await prisma.review.update({
      where: { id },
      data: { isApproved: body.isApproved },
    });

    return NextResponse.json({ review });
  } catch (error) {
    console.error("Admin review update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if ("error" in admin) return admin.error;

    const { id } = await params;

    await prisma.review.delete({ where: { id } });

    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    console.error("Admin review delete error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
