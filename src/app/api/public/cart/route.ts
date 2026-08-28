import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

const cartItemSchema = z.object({
  productId: z.string(),
  variantId: z.string().optional(),
  quantity: z.number().min(1).default(1),
  sessionId: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const searchParams = req.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    const userId = session?.user ? (session.user as { id: string }).id : undefined;

    const where = userId
      ? { userId }
      : sessionId
        ? { sessionId }
        : null;

    if (!where) {
      return NextResponse.json({ cart: [], total: 0 });
    }

    const cartItems = await prisma.cartItem.findMany({
      where,
      include: {
        product: {
          include: {
            images: { where: { isPrimary: true }, take: 1 },
          },
        },
        variant: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const total = cartItems.reduce(
      (sum, item) =>
        sum + Number(item.variant?.price || item.product.price) * item.quantity,
      0
    );

    return NextResponse.json({ cart: cartItems, total });
  } catch (error) {
    console.error("Cart fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { productId, variantId, quantity, sessionId } =
      cartItemSchema.parse(body);

    const userId = session?.user ? (session.user as { id: string }).id : undefined;

    // Check product exists and has stock
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });

    if (!product || !product.isActive) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Check stock
    if (variantId) {
      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant || variant.stock < quantity) {
        return NextResponse.json(
          { error: "Insufficient stock" },
          { status: 400 }
        );
      }
    } else if (product.totalStock < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 400 }
      );
    }

    if (!userId && !sessionId) {
      return NextResponse.json(
        { error: "Session ID required for guest cart" },
        { status: 400 }
      );
    }

    // Find existing cart item
    const existingItem = userId
      ? await prisma.cartItem.findFirst({
          where: { userId, productId, variantId: variantId || null },
        })
      : await prisma.cartItem.findFirst({
          where: { sessionId: sessionId!, productId, variantId: variantId || null },
        });

    let cartItem;
    if (existingItem) {
      cartItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
        include: {
          product: { select: { name: true, price: true } },
          variant: true,
        },
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          userId: userId || undefined,
          sessionId: sessionId || undefined,
          productId,
          variantId: variantId || undefined,
          quantity,
        },
        include: {
          product: { select: { name: true, price: true } },
          variant: true,
        },
      });
    }

    return NextResponse.json({ item: cartItem }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Cart add error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { id, quantity } = z
      .object({ id: z.string(), quantity: z.number().min(1) })
      .parse(body);

    const where = { id };

    const cartItem = await prisma.cartItem.update({
      where,
      data: { quantity },
    });

    return NextResponse.json({ item: cartItem });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Cart update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Cart item ID required" },
        { status: 400 }
      );
    }

    await prisma.cartItem.delete({ where: { id } });

    return NextResponse.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Cart delete error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
