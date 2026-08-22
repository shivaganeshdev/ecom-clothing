import { categories } from "@/data/products";

export default function CategoriesMarquee() {
  return (
    <section
      id="collections"
      className="overflow-hidden border-y border-brand-beige/10 bg-brand-dark py-6 text-brand-beige"
    >
      <div className="animate-marquee flex gap-12 whitespace-nowrap px-10">
        {[...categories, ...categories].map((cat, i) => (
          <a
            key={`${cat}-${i}`}
            href="#"
            className="text-sm font-bold uppercase tracking-widest transition-colors hover:text-brand-orange"
          >
            {cat}
          </a>
        ))}
      </div>
    </section>
  );
}
