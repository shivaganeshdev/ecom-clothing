# 🎁 FANCYERA — Complete Backend Architecture Plan

## Tech Stack Summary

| Layer | Tech | Why |
|-------|------|-----|
| Framework | Next.js 15 (App Router) | Full-stack, API Routes, SSR |
| ORM | Prisma | Type-safe, migrations, works with Postgres |
| Database | PostgreSQL | Relational, Supabase (free) → AWS RDS later |
| Auth | NextAuth.js (v5) | Google + Email/OTP login, role-based |
| Payments | PhonePe/Google Pay UPI | Direct UPI, no extra fees |
| Storage | Supabase Storage → S3 | Product images, assets |
| Email | Resend (free tier) | Order confirmations, notifications |
| Hosting | Vercel (app) + Supabase (DB) | Zero cost MVP → AWS later |
| Admin | Built-in `/admin` route | Same Next.js app, role-gated |

---

## 📊 Database Schema (Prisma)

### Core Models

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│    users     │────<│   orders     │────<│ order_items  │
└─────────────┘     └──────────────┘     └──────────────┘
       │                    │                    │
       │                    │                    │
       ▼                    ▼                    ▼
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│  addresses  │     │  payments    │     │   products   │
└─────────────┘     └──────────────┘     └──────────────┘
                                                 │
       ┌─────────────────────────────────────────┤
       │                    │                    │
       ▼                    ▼                    ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  categories  │     │   reviews    │     │product_images│
└──────────────┘     └──────────────┘     └──────────────┘
```

### Full Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL") // For Supabase migrations
}

// ─── USERS ─────────────────────────────────────────────
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  phone         String?   @unique
  name          String?
  passwordHash  String?   // null if OAuth-only
  role          UserRole  @default(CUSTOMER)
  avatar        String?
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  addresses     Address[]
  orders        Order[]
  reviews       Review[]
  cart          CartItem[]
  wishlist      WishlistItem[]

  @@index([email])
  @@index([phone])
}

enum UserRole {
  CUSTOMER
  ADMIN
  SUPER_ADMIN
}

// ─── ADDRESSES ─────────────────────────────────────────
model Address {
  id         String  @id @default(cuid())
  userId     String
  name       String  // Recipient name
  phone      String
  line1      String  // House/Flat No.
  line2      String? // Street/Landmark
  city       String
  state      String
  pincode    String  // 6-digit Indian pincode
  country    String  @default("IN")
  isDefault  Boolean @default(false)

  // Relations
  user       User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  orders     Order[]

  @@index([userId])
  @@index([pincode])
}

// ─── CATEGORIES ────────────────────────────────────────
model Category {
  id          String     @id @default(cuid())
  name        String     @unique
  slug        String     @unique
  description String?
  image       String?
  parentId    String?    // For subcategories
  sortOrder   Int        @default(0)
  isActive    Boolean    @default(true)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  // Relations
  parent      Category?  @relation("CategoryTree", fields: [parentId], references: [id])
  children    Category[] @relation("CategoryTree")
  products    Product[]

  @@index([slug])
  @@index([parentId])
}

// ─── PRODUCTS ──────────────────────────────────────────
model Product {
  id            String   @id @default(cuid())
  name          String
  slug          String   @unique
  description   String   @db.Text
  shortDesc     String?
  sku           String   @unique
  price         Decimal  @db.Decimal(10, 2)
  comparePrice  Decimal? @db.Decimal(10, 2) // MRP / strikethrough price
  costPrice     Decimal? @db.Decimal(10, 2) // For profit calculation
  taxRate       Decimal  @default(0) @db.Decimal(5, 2) // GST %
  weight        Decimal? @db.Decimal(8, 2) // in grams
  categoryId    String
  brand         String?
  tags          String[] // PostgreSQL array
  isActive      Boolean  @default(true)
  isFeatured    Boolean  @default(false)
  isBestseller  Boolean  @default(false)
  totalStock    Int      @default(0)
  lowStockAlert Int      @default(10)
  sortOrder     Int      @default(0)
  metaTitle     String?
  metaDesc      String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  // Relations
  category      Category      @relation(fields: [categoryId], references: [id])
  images        ProductImage[]
  variants      ProductVariant[]
  orderItems    OrderItem[]
  reviews       Review[]
  cartItems     CartItem[]
  wishlistItems WishlistItem[]
  coupons       Coupon[]      @relation("CouponProducts")

  @@index([slug])
  @@index([categoryId])
  @@index([isActive, isFeatured])
  @@index([sku])
}

// ─── PRODUCT IMAGES ────────────────────────────────────
model ProductImage {
  id        String  @id @default(cuid())
  productId String
  url       String
  alt       String?
  sortOrder Int     @default(0)
  isPrimary Boolean @default(false)

  // Relations
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@index([productId])
}

// ─── PRODUCT VARIANTS ──────────────────────────────────
model ProductVariant {
  id        String  @id @default(cuid())
  productId String
  name      String  // e.g., "Small", "Medium", "Large" or "Hamper Box A"
  sku       String  @unique
  price     Decimal @db.Decimal(10, 2)
  stock     Int     @default(0)
  isActive  Boolean @default(true)

  // Relations
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  cartItems CartItem[]
  orderItems OrderItem[]

  @@index([productId])
  @@index([sku])
}

// ─── CART ──────────────────────────────────────────────
model CartItem {
  id        String          @id @default(cuid())
  userId    String?
  sessionId String?         // For guest carts
  productId String
  variantId String?
  quantity  Int             @default(1)
  createdAt DateTime        @default(now())
  updatedAt DateTime        @updatedAt

  // Relations
  user      User?           @relation(fields: [userId], references: [id], onDelete: Cascade)
  product   Product         @relation(fields: [productId], references: [id], onDelete: Cascade)
  variant   ProductVariant? @relation(fields: [variantId], references: [id], onDelete: SetNull)

  @@unique([userId, productId, variantId])
  @@unique([sessionId, productId, variantId])
  @@index([userId])
  @@index([sessionId])
}

// ─── WISHLIST ──────────────────────────────────────────
model WishlistItem {
  id        String   @id @default(cuid())
  userId    String
  productId String
  createdAt DateTime @default(now())

  // Relations
  user      User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([userId, productId])
}

// ─── ORDERS ────────────────────────────────────────────
model Order {
  id              String      @id @default(cuid())
  orderNumber     String      @unique // e.g., "FY-20240115-AB3C"
  userId          String
  addressId       String
  status          OrderStatus @default(PENDING)
  paymentMethod   PaymentMethod
  paymentStatus   PaymentStatus @default(PENDING)
  subtotal        Decimal     @db.Decimal(10, 2)
  discount        Decimal     @default(0) @db.Decimal(10, 2)
  shippingCost    Decimal     @default(0) @db.Decimal(10, 2)
  tax             Decimal     @default(0) @db.Decimal(10, 2)
  total           Decimal     @db.Decimal(10, 2)
  couponCode      String?
  notes           String?     // Customer notes
  adminNotes      String?     // Internal notes
  trackingNumber  String?
  trackingUrl     String?
  estimatedDelivery DateTime?
  deliveredAt     DateTime?
  cancelledAt     DateTime?
  cancelReason    String?
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt

  // Relations
  user            User        @relation(fields: [userId], references: [id])
  address         Address     @relation(fields: [addressId], references: [id])
  items           OrderItem[]
  payment         Payment?

  @@index([userId])
  @@index([orderNumber])
  @@index([status])
  @@index([createdAt])
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  OUT_FOR_DELIVERY
  DELIVERED
  CANCELLED
  RETURNED
  REFUNDED
}

enum PaymentMethod {
  UPI_GPAY
  UPI_PHONEPE
  UPI_PAYTM
  UPI_OTHER
  COD
}

enum PaymentStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
  REFUNDED
  PARTIALLY_REFUNDED
}

// ─── ORDER ITEMS ───────────────────────────────────────
model OrderItem {
  id        String          @id @default(cuid())
  orderId   String
  productId String
  variantId String?
  name      String          // Snapshot at time of order
  price     Decimal         @db.Decimal(10, 2) // Snapshot
  quantity  Int
  total     Decimal         @db.Decimal(10, 2)

  // Relations
  order     Order           @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product   Product         @relation(fields: [productId], references: [id])
  variant   ProductVariant? @relation(fields: [variantId], references: [id])

  @@index([orderId])
}

// ─── PAYMENTS ──────────────────────────────────────────
model Payment {
  id               String        @id @default(cuid())
  orderId          String        @unique
  transactionId    String?       // PhonePe transaction ID
  amount           Decimal       @db.Decimal(10, 2)
  method           PaymentMethod
  status           PaymentStatus @default(PENDING)
  upiId            String?       // Customer UPI ID
  phonepeOrderId   String?
  phonepeResponse  Json?         // Raw response from PhonePe
  createdAt        DateTime      @default(now())
  updatedAt        DateTime      @updatedAt

  // Relations
  order            Order         @relation(fields: [orderId], references: [id])

  @@index([transactionId])
  @@index([phonepeOrderId])
}

// ─── REVIEWS ───────────────────────────────────────────
model Review {
  id         String   @id @default(cuid())
  userId     String
  productId  String
  rating     Int      // 1-5
  title      String?
  comment    String   @db.Text
  isApproved Boolean  @default(false)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  // Relations
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  product    Product  @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([userId, productId])
  @@index([productId])
}

// ─── COUPONS ───────────────────────────────────────────
model Coupon {
  id            String     @id @default(cuid())
  code          String     @unique
  description   String?
  discountType  DiscountType @default(PERCENTAGE)
  discountValue Decimal    @db.Decimal(10, 2) // % or flat ₹
  minOrder      Decimal?   @db.Decimal(10, 2)
  maxDiscount   Decimal?   @db.Decimal(10, 2)
  usageLimit    Int?       // Total times usable
  usedCount     Int        @default(0)
  perUserLimit  Int?       // Times per user
  isActive      Boolean    @default(true)
  startsAt      DateTime?
  expiresAt     DateTime?
  createdAt     DateTime   @default(now())

  // Relations
  products      Product[]  @relation("CouponProducts")

  @@index([code])
}

enum DiscountType {
  PERCENTAGE
  FLAT
  FREE_SHIPPING
}

// ─── STORE SETTINGS ────────────────────────────────────
model StoreSetting {
  id    String @id @default(cuid())
  key   String @unique
  value String @db.Text
  type  String @default("string") // string, number, boolean, json

  @@index([key])
}

// ─── BANNERS / CMS ─────────────────────────────────────
model Banner {
  id         String   @id @default(cuid())
  title      String
  subtitle   String?
  image      String
  link       String?
  isActive   Boolean  @default(true)
  sortOrder  Int      @default(0)
  startsAt   DateTime?
  expiresAt  DateTime?
  createdAt  DateTime @default(now())
}

// ─── NEWSLETTER SUBSCRIBERS ────────────────────────────
model Subscriber {
  id        String   @id @default(cuid())
  email     String   @unique
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())

  @@index([email])
}
```

---

## 🔌 API Route Structure

```
src/app/
├── api/
│   ├── auth/
│   │   └── [...nextauth]/route.ts          // NextAuth v5
│   │
│   ├── public/                              // 🌐 Customer-facing APIs
│   │   ├── products/
│   │   │   ├── route.ts                     // GET (list, search, filter)
│   │   │   └── [slug]/route.ts              // GET (single product)
│   │   ├── categories/route.ts              // GET
│   │   ├── cart/route.ts                    // GET/POST/PUT/DELETE
│   │   ├── wishlist/route.ts                // GET/POST/DELETE
│   │   ├── orders/
│   │   │   ├── route.ts                     // POST (place order)
│   │   │   └── [id]/track/route.ts          // GET (track order)
│   │   ├── reviews/
│   │   │   └── [productId]/route.ts         // GET/POST
│   │   ├── coupons/validate/route.ts        // POST (check coupon)
│   │   ├── address/
│   │   │   ├── pincode/[pin]/route.ts       // GET (delivery check)
│   │   │   └── route.ts                     // GET/POST (user addresses)
│   │   ├── search/route.ts                  // GET (full-text search)
│   │   ├── newsletter/route.ts              // POST (subscribe)
│   │   └── banners/route.ts                 // GET (active banners)
│   │
│   ├── payments/
│   │   ├── initiate/route.ts                // POST (start UPI payment)
│   │   ├── callback/route.ts                // POST (PhonePe webhook)
│   │   └── status/[orderId]/route.ts        // GET (check payment status)
│   │
│   ├── user/                                // 👤 Authenticated user APIs
│   │   ├── profile/route.ts                 // GET/PUT
│   │   ├── addresses/route.ts               // GET/POST/PUT/DELETE
│   │   ├── orders/route.ts                  // GET (my orders)
│   │   └── orders/[id]/route.ts             // GET (order detail)
│   │
│   └── admin/                               // 🔒 Admin-only APIs
│       ├── dashboard/
│       │   └── route.ts                     // GET (stats, charts)
│       ├── products/
│       │   ├── route.ts                     // GET/POST
│       │   └── [id]/route.ts               // GET/PUT/DELETE
│       ├── categories/
│       │   ├── route.ts                     // GET/POST
│       │   └── [id]/route.ts               // PUT/DELETE
│       ├── orders/
│       │   ├── route.ts                     // GET (all orders)
│       │   └── [id]/
│       │       ├── route.ts                 // GET/PUT (update status)
│       │       └── cancel/route.ts          // POST
│       ├── customers/
│       │   ├── route.ts                     // GET (all customers)
│       │   └── [id]/route.ts               // GET (customer detail)
│       ├── reviews/
│       │   ├── route.ts                     // GET (all reviews)
│       │   └── [id]/
│       │       ├── approve/route.ts         // POST
│       │       └── route.ts                 // DELETE
│       ├── coupons/
│       │   ├── route.ts                     // GET/POST
│       │   └── [id]/route.ts               // PUT/DELETE
│       ├── banners/
│       │   ├── route.ts                     // GET/POST
│       │   └── [id]/route.ts               // PUT/DELETE
│       ├── subscribers/route.ts             // GET
│       ├── settings/route.ts                // GET/PUT
│       └── upload/route.ts                  // POST (image upload)
```

---

## 💳 Payment Flow (UPI Direct)

```
Customer clicks "Pay with UPI"
        │
        ▼
┌─────────────────────┐
│  POST /api/payments/ │
│    initiate           │
│  { orderId, upiId }  │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Generate UPI Intent│
│  upi://pay?...      │
│  (PhonePe UPI link) │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Customer completes │
│  payment in GPay/   │
│  PhonePe app        │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  POST /api/payments/ │
│    callback           │
│  (Webhook/redirect)  │
└────────┬────────────┘
         │
    ┌────┴────┐
    │         │
  SUCCESS   FAILED
    │         │
    ▼         ▼
 Update     Show error
 order      + retry
 status
```

**PhonePe Integration Options (Free/Direct):**
1. **PhonePe Payment Gateway** — 2% for UPI, needs approval
2. **Direct UPI Intent Link** — No gateway fee, `upi://pay?pa=merchant@upi&pn=Fancyera&am=999`
3. **PhonePe Business** — Free QR code, but manual tracking

**Recommended:** Start with **UPI Intent Links** (zero fees), then upgrade to PhonePe PG for automated webhook tracking.

---

## 🖥️ Admin Panel Pages

```
/admin
├── /dashboard              ← Revenue, orders, charts (Recharts)
├── /products
│   ├── /products           ← List with search/filter
│   ├── /products/new       ← Add product form
│   └── /products/[id]      ← Edit product
├── /categories             ← Category management
├── /orders
│   ├── /orders             ← All orders, status filter
│   └── /orders/[id]        ← Order detail + update status
├── /customers              ← Customer list + detail
├── /reviews                ← Moderate reviews
├── /coupons                ← Create/manage coupons
├── /banners                ← Homepage banners
├── /subscribers            ← Newsletter list
└── /settings               ← Store settings, shipping rules
```

**Dashboard Stats:**
- Total Revenue (today / week / month / year)
- Total Orders (with status breakdown)
- Total Customers
- Average Order Value
- Top Selling Products
- Low Stock Alerts
- Revenue chart (last 7/30 days)

---

## 🚀 Deployment Compatibility

### Phase 1: Free MVP (Supabase + Vercel)
```
DATABASE_URL=postgresql://postgres:xxx@aws-0-ap-south-1.pooler.supabase.com:6543/postgres
DIRECT_URL=postgresql://postgres:xxx@db.xxx.supabase.co:5432/postgres
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_KEY=eyJ...
```

### Phase 2: Production (AWS)
```
DATABASE_URL=postgresql://xxx:xxx@fancyera-db.xxxx.ap-south-1.rds.amazonaws.com:5432/fancyera
AWS_S3_BUCKET=fancyera-assets
AWS_REGION=ap-south-1
```

### Schema Compatibility
- ✅ Use standard PostgreSQL (no Supabase-specific features)
- ✅ `directUrl` in Prisma for Supabase connection pooling
- ✅ Environment-based config (`.env.local`)
- ✅ S3-compatible storage interface (works with both)

---

## 📦 NPM Packages Needed

```json
{
  "dependencies": {
    "next": "^15",
    "react": "^19",
    "prisma": "^6",
    "@prisma/client": "^6",
    "next-auth": "^5",
    "bcryptjs": "^2",
    "zod": "^3",
    "resend": "^4",
    "sharp": "^0.33",
    "recharts": "^2",
    "date-fns": "^4",
    "lucide-react": "^0.468",
    "@tanstack/react-query": "^5"
  },
  "devDependencies": {
    "prisma": "^6",
    "typescript": "^5"
  }
}
```

---

## 🔐 Auth & Roles

| Route | Auth Required | Role |
|-------|--------------|------|
| `/` (shop) | No | — |
| `/api/public/*` | No | — |
| `/api/user/*` | Yes | CUSTOMER |
| `/api/admin/*` | Yes | ADMIN or SUPER_ADMIN |
| `/admin/*` | Yes | ADMIN or SUPER_ADMIN |
| `/api/payments/*` | Yes | CUSTOMER |

**Login Methods:**
1. Email + Password (bcrypt)
2. Google OAuth
3. OTP via Phone (future)

---

## ⏱️ Build Order

| Step | What | Estimated |
|------|------|-----------|
| 1 | Prisma schema + DB setup | Done above |
| 2 | Auth (NextAuth v5) | 1 hour |
| 3 | Products API + seed data | 1 hour |
| 4 | Cart + Wishlist API | 1 hour |
| 5 | Checkout + Orders API | 1.5 hours |
| 6 | UPI Payment flow | 1 hour |
| 7 | Admin dashboard + products CRUD | 2 hours |
| 8 | Admin orders + customers | 1.5 hours |
| 9 | Image upload (Supabase Storage) | 30 min |
| 10 | Email notifications (Resend) | 30 min |
| 11 | Coupons + Banners API | 30 min |
| 12 | Polish + testing | 1 hour |
