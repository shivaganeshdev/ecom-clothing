import ScrollReveal from "@/components/shared/ScrollReveal";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex w-full min-h-[80vh] items-center overflow-hidden bg-brand-beige"
    >
      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-[1560px] flex-col justify-center px-6 pt-[50px] pb-[50px] md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-brand-orange md:text-sm">
              ESTABLISHED 2024 • GLOBAL SHIPPING
            </p>
            <h1 className="text-huge mb-8 font-bold uppercase text-brand-dark">
              ELEVATED
              <br />
              ESSENTIALS.
            </h1>
            <p className="mb-10 max-w-[500px] text-lg leading-tight text-brand-dark opacity-70 md:text-xl">
              Modern silhouettes crafted with archival precision. Experience the
              intersection of comfort and brutalist aesthetics.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#collections"
                className="rounded-card bg-brand-dark px-10 py-5 text-sm font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-brand-orange"
              >
                Shop Now
              </a>
              <div className="flex items-center gap-6 border-l border-brand-dark/10 pl-6">
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase opacity-40">
                    Return
                  </p>
                  <p className="text-xs font-bold uppercase">30 Days</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase opacity-40">
                    Support
                  </p>
                  <p className="text-xs font-bold uppercase">24/7</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="relative hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden rounded-card">
              <Image
                src="https://images.pexels.com/photos/17474229/pexels-photo-17474229.jpeg?w=800&h=1000&fit=crop"
                alt="Hero collection"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 max-w-[240px] rounded-card bg-brand-orange p-8 text-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest">
                Exclusive Offer
              </p>
              <p className="text-2xl font-bold uppercase leading-tight tracking-tighter">
                Use Code: CHAPTERS20 for 20% Off
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
