import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `FY-${dateStr}-${random}`;
}

const checkoutSchema = z.object({
  addressId: z.string(),
  paymentMethod: z.enum([
    "UPI_GPAY",
    "UPI_PHONEPE",
    "UPI_PAYTM",
    "UPI_OTHER",
    "COD",
  ]),
  couponCode: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as { id: string }).id;
    const body = await req.json();
    const { addressId, paymentMethod, couponCode, notes } =
      checkoutSchema.parse(body);

    // Verify address belongs to user
    const address = await prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) {
      return NextResponse.json(
        { error: "Address not found" },
        { status: 404 }
      );
    }

    // Get cart items
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
        variant: true,
      },
    });

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = cartItems.map((item) => {
      const price = item.variant
        ? Number(item.variant.price)
        : Number(item.product.price);
      const itemTotal = price * item.quantity;
      subtotal += itemTotal;

      return {
        productId: item.productId,
        variantId: item.variantId,
        name: item.product.name,
        price,
        quantity: item.quantity,
        total: itemTotal,
      };
    });

    // Apply coupon if provided
    let discount = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: couponCode, isActive: true },
      });

      if (coupon && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
        if (!coupon.minOrder || subtotal >= Number(coupon.minOrder)) {
          if (coupon.discountType === "PERCENTAGE") {
            discount = (subtotal * Number(coupon.discountValue)) / 100;
            if (coupon.maxDiscount) {
              discount = Math.min(discount, Number(coupon.maxDiscount));
            }
          } else if (coupon.discountType === "FLAT") {
            discount = Number(coupon.discountValue);
          }
        }
      }
    }

    // Calculate shipping (free above ₹999)
    const shippingCost = subtotal >= 999 ? 0 : 99;

    // Calculate tax (GST)
    const tax = (subtotal - discount) * 0.18;

    const total = subtotal - discount + shippingCost + tax;

    // Create order in a transaction
    const order = await prisma.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId,
          addressId,
          paymentMethod,
          subtotal,
          discount,
          shippingCost,
          tax,
          total,
          couponCode: couponCode || undefined,
          notes,
          items: {
            create: orderItems,
          },
        },
        include: {
          items: true,
          address: true,
        },
      });

      // Create payment record
      await tx.payment.create({
        data: {
          orderId: newOrder.id,
          amount: total,
          method: paymentMethod,
          status: paymentMethod === "COD" ? "PENDING" : "PENDING",
        },
      });

      // Update product stock
      for (const item of cartItems) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { totalStock: { decrement: item.quantity } },
          });
        }
      }

      // Clear cart
      await tx.cartItem.deleteMany({ where: { userId } });

      // Update coupon usage
      if (couponCode) {
        await tx.coupon.update({
          where: { code: couponCode },
          data: { usedCount: { increment: 1 } },
        });
      }

      return newOrder;
    });

    return NextResponse.json(
      { message: "Order placed successfully", order },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
