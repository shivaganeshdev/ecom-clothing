import ScrollReveal from "@/components/shared/ScrollReveal";
import MaterialIcon from "@/components/shared/MaterialIcon";
import { reviews } from "@/data/products";

export default function CustomerReviews() {
  return (
    <section className="border-t border-brand-dark/5 bg-white py-24 px-6 md:px-10">
      <div className="mx-auto max-w-[1560px]">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
            Community Voices
          </p>
          <h2 className="text-4xl font-bold uppercase leading-none tracking-tighter md:text-6xl">
            Trusted by 50,000+{" "}
            <span className="text-brand-orange">Collectors.</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <ScrollReveal key={review.id}>
              <div className="rounded-card border border-brand-dark/5 bg-brand-beige/20 p-8">
                <div className="mb-6 flex gap-1 text-brand-orange">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <MaterialIcon
                      key={i}
                      name="star"
                      className="fill-current text-sm"
                      filled
                    />
                  ))}
                </div>
                <p className="mb-8 italic leading-tight text-lg">
                  &quot;{review.text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark text-xs font-bold text-white">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase">{review.name}</p>
                    <p className="text-[10px] uppercase opacity-40">
                      Verified Buyer, {review.location}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
