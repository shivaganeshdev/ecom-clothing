import ScrollReveal from "@/components/shared/ScrollReveal";
import MaterialIcon from "@/components/shared/MaterialIcon";
import { offers } from "@/data/products";

export default function OffersBanner() {
  return (
    <section className="bg-brand-dark py-20 px-6 md:px-10 text-brand-beige">
      <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-8 md:grid-cols-3">
        {offers.map((offer) => (
          <ScrollReveal key={offer.id}>
            <div className="group flex flex-col gap-4 rounded-card border border-brand-beige/10 p-8 transition-colors hover:border-brand-orange">
              <MaterialIcon
                name={offer.icon}
                className="text-4xl text-brand-orange"
              />
              <h4 className="text-2xl font-bold uppercase tracking-tighter">
                {offer.title}
              </h4>
              <p className="text-sm opacity-60">{offer.description}</p>
              {offer.code ? (
                <p className="text-xs font-bold uppercase text-brand-orange">
                  CODE: {offer.code}
                </p>
              ) : (
                <a
                  href={offer.actionHref}
                  className="w-fit border-b border-brand-orange pb-1 text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  {offer.actionLabel}
                </a>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
