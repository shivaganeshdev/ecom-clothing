export default function StatsMarquee() {
  const text =
    "ESTABLISHED 2024 • 50,000+ HAPPY CUSTOMERS • GLOBAL SHIPPING • ARCHIVAL PRECISION • ";

  return (
    <section className="overflow-hidden bg-brand-dark py-12 px-6 text-white">
      <div className="animate-marquee flex whitespace-nowrap">
        <p className="text-4xl font-bold uppercase tracking-tighter">
          {text}
          {text}
          {text}
          {text}
        </p>
      </div>
    </section>
  );
}
