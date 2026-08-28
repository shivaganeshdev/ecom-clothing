import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const admin = await requireAdmin();
    if ("error" in admin) return admin.error;

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalRevenue,
      todayRevenue,
      weekRevenue,
      monthRevenue,
      totalOrders,
      pendingOrders,
      processingOrders,
      shippedOrders,
      deliveredOrders,
      totalCustomers,
      lowStockProducts,
      recentOrders,
      topProducts,
      ordersByStatus,
    ] = await Promise.all([
      // Total revenue
      prisma.order.aggregate({
        where: { paymentStatus: "COMPLETED" },
        _sum: { total: true },
      }),
      // Today's revenue
      prisma.order.aggregate({
        where: {
          paymentStatus: "COMPLETED",
          createdAt: { gte: todayStart },
        },
        _sum: { total: true },
      }),
      // This week's revenue
      prisma.order.aggregate({
        where: {
          paymentStatus: "COMPLETED",
          createdAt: { gte: weekStart },
        },
        _sum: { total: true },
      }),
      // This month's revenue
      prisma.order.aggregate({
        where: {
          paymentStatus: "COMPLETED",
          createdAt: { gte: monthStart },
        },
        _sum: { total: true },
      }),
      // Total orders
      prisma.order.count(),
      // Pending orders
      prisma.order.count({ where: { status: "PENDING" } }),
      // Processing orders
      prisma.order.count({ where: { status: "PROCESSING" } }),
      // Shipped orders
      prisma.order.count({ where: { status: "SHIPPED" } }),
      // Delivered orders
      prisma.order.count({ where: { status: "DELIVERED" } }),
      // Total customers
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      // Low stock products
      prisma.product.findMany({
        where: {
          isActive: true,
          totalStock: { lte: prisma.product.fields.lowStockAlert },
        },
        select: {
          id: true,
          name: true,
          totalStock: true,
          lowStockAlert: true,
        },
        take: 10,
      }),
      // Recent orders
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { name: true, email: true } },
          items: { select: { total: true } },
        },
      }),
      // Top products by order count
      prisma.orderItem.groupBy({
        by: ["productId"],
        _sum: { quantity: true, total: true },
        _count: true,
        orderBy: { _sum: { total: "desc" } },
        take: 5,
      }),
      // Orders by status
      prisma.order.groupBy({
        by: ["status"],
        _count: true,
      }),
    ]);

    return NextResponse.json({
      revenue: {
        total: Number(totalRevenue._sum.total || 0),
        today: Number(todayRevenue._sum.total || 0),
        week: Number(weekRevenue._sum.total || 0),
        month: Number(monthRevenue._sum.total || 0),
      },
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        processing: processingOrders,
        shipped: shippedOrders,
        delivered: deliveredOrders,
      },
      customers: totalCustomers,
      lowStock: lowStockProducts,
      recentOrders,
      topProducts,
      ordersByStatus,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
