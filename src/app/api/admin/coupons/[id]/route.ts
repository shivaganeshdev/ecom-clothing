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

    const coupon = await prisma.coupon.update({
      where: { id },
      data: {
        code: body.code?.toUpperCase(),
        description: body.description,
        discountType: body.discountType,
        discountValue: body.discountValue,
        minOrder: body.minOrder,
        maxDiscount: body.maxDiscount,
        usageLimit: body.usageLimit,
        perUserLimit: body.perUserLimit,
        isActive: body.isActive,
        startsAt: body.startsAt,
        expiresAt: body.expiresAt,
      },
    });

    return NextResponse.json({ coupon });
  } catch (error) {
    console.error("Admin coupon update error:", error);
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

    await prisma.coupon.delete({ where: { id } });

    return NextResponse.json({ message: "Coupon deleted" });
  } catch (error) {
    console.error("Admin coupon delete error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
