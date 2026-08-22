export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: "Sale 40%" | "New" | "Trending" | "Limited" | "Best Value";
  stockNote?: string;
}

export interface Review {
  id: string;
  name: string;
  initials: string;
  location: string;
  text: string;
  rating: number;
}

export interface Offer {
  id: string;
  icon: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  code?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}
