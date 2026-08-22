import Image from "next/image";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function FestiveCampaign() {
  return (
    <section className="relative overflow-hidden bg-brand-orange py-32 px-6 md:px-10 text-white">
      {/* Dot pattern background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1560px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-7">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.5em]">
            Upcoming: Festive Edit 2024
          </p>
          <h2 className="text-huge mb-8 font-bold uppercase">
            DIWALI
            <br />
            MANIFESTO.
          </h2>
          <p className="mb-12 max-w-xl text-xl leading-tight md:text-2xl">
            Redefining tradition with minimalist elegance. The Diwali Collection
            arrives Oct 15th. Limited slots for pre-orders now open.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-card bg-brand-dark px-12 py-5 text-sm font-bold uppercase tracking-widest text-white shadow-xl transition-all duration-300 hover:bg-white hover:text-brand-dark">
              Join Waitlist
            </button>
            <button className="rounded-card border-2 border-white px-12 py-5 text-sm font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-brand-orange">
              View Lookbook
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="aspect-square overflow-hidden rounded-card">
            <Image
              src="https://images.pexels.com/photos/24549085/pexels-photo-24549085.jpeg?w=600&h=600&fit=crop"
              alt="Festive 1"
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-8 aspect-square overflow-hidden rounded-card">
            <Image
              src="https://images.pexels.com/photos/10485842/pexels-photo-10485842.jpeg?w=600&h=600&fit=crop"
              alt="Festive 2"
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
