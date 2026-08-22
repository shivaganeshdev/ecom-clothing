import { Product, Review, Offer, FooterSection } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Archival Oversized Hoodie",
    price: 2499,
    originalPrice: 4999,
    image: "https://images.pexels.com/photos/18956666/pexels-photo-18956666.jpeg?w=600&h=800&fit=crop",
    rating: 4.8,
    reviews: 124,
    badge: "Sale 40%",
    stockNote: "Ships in 2 days",
  },
  {
    id: "2",
    name: "Structured Pleated Trousers",
    price: 3200,
    originalPrice: 4500,
    image: "https://images.pexels.com/photos/35561249/pexels-photo-35561249.jpeg?w=600&h=800&fit=crop",
    rating: 4.9,
    reviews: 89,
    badge: "New",
    stockNote: "Limited Stock",
  },
  {
    id: "3",
    name: "Minimalist Chelsea Boots",
    price: 5999,
    originalPrice: 8999,
    image: "https://images.pexels.com/photos/35654972/pexels-photo-35654972.jpeg?w=600&h=800&fit=crop",
    rating: 5.0,
    reviews: 210,
    stockNote: "Best Value",
  },
  {
    id: "4",
    name: "Concrete Form Vase",
    price: 1850,
    originalPrice: 2400,
    image: "https://images.pexels.com/photos/8251389/pexels-photo-8251389.jpeg?w=600&h=800&fit=crop",
    rating: 4.7,
    reviews: 45,
    stockNote: "Fragile Care",
  },
  {
    id: "5",
    name: "Technical Cargo Pants",
    price: 4500,
    originalPrice: 6200,
    image: "https://images.pexels.com/photos/11930510/pexels-photo-11930510.jpeg?w=600&h=800&fit=crop",
    rating: 4.9,
    reviews: 56,
    badge: "Limited",
    stockNote: "Waterproof",
  },
  {
    id: "6",
    name: "Boxy Fit Tee - Concrete",
    price: 1200,
    originalPrice: 1800,
    image: "https://images.pexels.com/photos/5648268/pexels-photo-5648268.jpeg?w=600&h=800&fit=crop",
    rating: 4.8,
    reviews: 120,
    stockNote: "100% Cotton",
  },
  {
    id: "7",
    name: "Archival Beanie",
    price: 850,
    originalPrice: 1200,
    image: "https://images.pexels.com/photos/14769575/pexels-photo-14769575.jpeg?w=600&h=800&fit=crop",
    rating: 5.0,
    reviews: 32,
    stockNote: "Wool Blend",
  },
  {
    id: "8",
    name: "Structural Belt - Black",
    price: 1400,
    originalPrice: 2100,
    image: "https://images.pexels.com/photos/6371788/pexels-photo-6371788.jpeg?w=600&h=800&fit=crop",
    rating: 4.6,
    reviews: 18,
    stockNote: "Genuine Leather",
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    name: "Aryan S.",
    initials: "AS",
    location: "Mumbai",
    text: "The quality of the oversized hoodies is unmatched. Finally, a brand that gets the brutalist aesthetic right without compromising on fabric.",
    rating: 5,
  },
  {
    id: "2",
    name: "Meera K.",
    initials: "MK",
    location: "Delhi",
    text: "Seamless COD and 2-day delivery to Delhi. The packaging itself was a work of art. 10/10 shopping experience.",
    rating: 5,
  },
  {
    id: "3",
    name: "Rahul J.",
    initials: "RJ",
    location: "Bangalore",
    text: "Had to exchange my size and the process was so fast. The support team on WhatsApp is actually human and helpful.",
    rating: 5,
  },
];

export const offers: Offer[] = [
  {
    id: "1",
    icon: "account_balance",
    title: "Bank Offers",
    description: "Instant 10% discount on HDFC Bank Cards. Min transaction ₹5,000.",
    actionLabel: "Terms Apply",
    actionHref: "#",
  },
  {
    id: "2",
    icon: "contactless",
    title: "UPI Discount",
    description: "Flat ₹100 off on all orders above ₹999 paid via GPay or PhonePe.",
    actionLabel: "Redeem Now",
    actionHref: "#",
  },
  {
    id: "3",
    icon: "local_shipping",
    title: "First Order",
    description: "Free shipping on your first order + a welcome gift box on ₹3k+ orders.",
    actionLabel: "CODE: FIRSTFREE",
    actionHref: "#",
    code: "FIRSTFREE",
  },
];

export const categories = [
  "NEW ARRIVALS",
  "BESTSELLERS",
  "WINTER COLLECTION",
  "ACCESSORIES",
  "FOOTWEAR",
  "LIFESTYLE",
];

export const footerSections: FooterSection[] = [
  {
    title: "Shop",
    links: [
      { label: "Track Order", href: "#" },
      { label: "Shipping Policy", href: "#" },
      { label: "Return & Refund", href: "#" },
      { label: "Contact Support", href: "#" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Affiliate Program", href: "#" },
      { label: "Bulk Orders", href: "#" },
      { label: "Store Locator", href: "#" },
    ],
  },
];

export const paymentMethods = [
  "UPI Enabled",
  "Visa",
  "Mastercard",
  "Net Banking",
  "Cash on Delivery",
];
