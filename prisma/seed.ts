import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPasswordHash = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@fancyera.com" },
    update: {},
    create: {
      email: "admin@fancyera.com",
      name: "Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create categories
  const categories = [
    { name: "New Arrivals", slug: "new-arrivals", sortOrder: 1 },
    { name: "Bestsellers", slug: "bestsellers", sortOrder: 2 },
    { name: "Winter Collection", slug: "winter-collection", sortOrder: 3 },
    { name: "Accessories", slug: "accessories", sortOrder: 4 },
    { name: "Footwear", slug: "footwear", sortOrder: 5 },
    { name: "Lifestyle", slug: "lifestyle", sortOrder: 6 },
  ];

  const createdCategories = [];
  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    createdCategories.push(category);
  }
  console.log("✅ Categories created:", createdCategories.length);

  // Create products
  const products = [
    {
      name: "Archival Oversized Hoodie",
      slug: "archival-oversized-hoodie",
      description: "Premium oversized hoodie with archival design elements. Made from heavyweight cotton fleece with a relaxed drop-shoulder silhouette. Features ribbed cuffs and hem, kangaroo pocket, and embossed logo detailing.",
      shortDesc: "Premium heavyweight cotton hoodie",
      sku: "FY-HOODIE-001",
      price: 2499,
      comparePrice: 4999,
      categoryId: createdCategories[1].id,
      brand: "Fancyera",
      tags: ["hoodie", "oversized", "cotton", "winter"],
      totalStock: 50,
      isFeatured: true,
      isBestseller: true,
    },
    {
      name: "Structured Pleated Trousers",
      slug: "structured-pleated-trousers",
      description: "Tailored pleated trousers with a structured waistband and tapered leg. Crafted from premium polyester-blend fabric with a subtle sheen. Perfect for both casual and formal occasions.",
      shortDesc: "Tailored pleated trousers",
      sku: "FY-TROUSER-001",
      price: 3200,
      comparePrice: 4500,
      categoryId: createdCategories[0].id,
      brand: "Fancyera",
      tags: ["trousers", "pleated", "tailored", "formal"],
      totalStock: 35,
      isFeatured: true,
    },
    {
      name: "Minimalist Chelsea Boots",
      slug: "minimalist-chelsea-boots",
      description: "Classic Chelsea boots with a minimalist design. Full-grain leather upper with elastic side panels. Durable rubber sole with Goodyear welt construction. A timeless addition to any wardrobe.",
      shortDesc: "Full-grain leather Chelsea boots",
      sku: "FY-BOOTS-001",
      price: 5999,
      comparePrice: 8999,
      categoryId: createdCategories[4].id,
      brand: "Fancyera",
      tags: ["boots", "chelsea", "leather", "footwear"],
      totalStock: 25,
      isBestseller: true,
    },
    {
      name: "Concrete Form Vase",
      slug: "concrete-form-vase",
      description: "Handcrafted concrete vase with a brutalist-inspired geometric form. Each piece is unique with subtle variations in texture and color. Perfect for dried flowers or as a standalone art piece.",
      shortDesc: "Handcrafted concrete vase",
      sku: "FY-VASE-001",
      price: 1850,
      comparePrice: 2400,
      categoryId: createdCategories[5].id,
      brand: "Fancyera Home",
      tags: ["vase", "concrete", "home", "decor"],
      totalStock: 40,
    },
    {
      name: "Technical Cargo Pants",
      slug: "technical-cargo-pants",
      description: "Waterproof technical cargo pants with multiple utility pockets. Made from ripstop nylon with DWR coating. Adjustable cuffs and reinforced knees for durability.",
      shortDesc: "Waterproof cargo pants",
      sku: "FY-CARGO-001",
      price: 4500,
      comparePrice: 6200,
      categoryId: createdCategories[0].id,
      brand: "Fancyera Tech",
      tags: ["cargo", "technical", "waterproof", "utility"],
      totalStock: 30,
      isFeatured: true,
    },
    {
      name: "Boxy Fit Tee - Concrete",
      slug: "boxy-fit-tee-concrete",
      description: "Relaxed boxy fit t-shirt in concrete gray. Made from 100% organic cotton with a heavyweight 220gsm fabric. Features screen-printed logo on chest.",
      shortDesc: "Organic cotton boxy tee",
      sku: "FY-TEE-001",
      price: 1200,
      comparePrice: 1800,
      categoryId: createdCategories[1].id,
      brand: "Fancyera",
      tags: ["tee", "cotton", "organic", "casual"],
      totalStock: 100,
      isBestseller: true,
    },
    {
      name: "Archival Beanie",
      slug: "archival-beanie",
      description: "Wool blend beanie with embroidered logo. Ribbed knit construction for a snug fit. One size fits all.",
      shortDesc: "Wool blend knit beanie",
      sku: "FY-BEANIE-001",
      price: 850,
      comparePrice: 1200,
      categoryId: createdCategories[3].id,
      brand: "Fancyera",
      tags: ["beanie", "wool", "winter", "accessory"],
      totalStock: 75,
    },
    {
      name: "Structural Belt - Black",
      slug: "structural-belt-black",
      description: "Genuine leather belt with a brushed steel buckle. Width: 3.5cm. Available in sizes S/M/L.",
      shortDesc: "Genuine leather belt",
      sku: "FY-BELT-001",
      price: 1400,
      comparePrice: 2100,
      categoryId: createdCategories[3].id,
      brand: "Fancyera",
      tags: ["belt", "leather", "accessory", "formal"],
      totalStock: 60,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log("✅ Products created:", products.length);

  // Create store settings
  const settings = [
    { key: "store_name", value: "Fancyera" },
    { key: "store_email", value: "hello@fancyera.com" },
    { key: "store_phone", value: "+91 98765 43210" },
    { key: "free_shipping_threshold", value: "999" },
    { key: "flat_shipping_rate", value: "99" },
    { key: "tax_rate", value: "18" },
    { key: "currency", value: "INR" },
  ];

  for (const setting of settings) {
    await prisma.storeSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log("✅ Store settings created:", settings.length);

  console.log("\n🎉 Seeding complete!");
  console.log("\n📋 Admin Login:");
  console.log("   Email: admin@fancyera.com");
  console.log("   Password: admin123");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
