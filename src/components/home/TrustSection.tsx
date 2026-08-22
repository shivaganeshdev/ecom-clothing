import ScrollReveal from "@/components/shared/ScrollReveal";
import MaterialIcon from "@/components/shared/MaterialIcon";

const trustItems = [
  {
    icon: "payments",
    title: "Cash on Delivery",
    description: "Pay when you receive. No upfront risk for your first purchase.",
  },
  {
    icon: "published_with_changes",
    title: "Easy Returns",
    description: "Hassle-free 7-day returns. We pick it up from your doorstep.",
  },
  {
    icon: "bolt",
    title: "Fast Delivery",
    description: "Major metros delivered within 48 hours. Secure packaging guaranteed.",
  },
  {
    icon: "verified_user",
    title: "100% Authentic",
    description: "Direct from archival designers. Quality checks at every stage.",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-brand-beige py-24 px-6 md:px-10">
      <div className="mx-auto max-w-[1560px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <ScrollReveal
              key={item.title}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-orange shadow-sm">
                <MaterialIcon name={item.icon} className="text-3xl" />
              </div>
              <h5 className="text-lg font-bold uppercase tracking-tight">
                {item.title}
              </h5>
              <p className="text-sm opacity-60">{item.description}</p>
            </ScrollReveal>
          ))}
        </div>

        {/* WhatsApp Support CTA */}
        <ScrollReveal className="relative mx-auto mt-24 max-w-4xl overflow-hidden rounded-card bg-brand-dark p-8 text-center shadow-product text-brand-beige md:p-16">
          <div className="absolute right-0 top-0 p-4 opacity-10">
            <svg
              className="h-32 w-32 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.038 3.284l-.569 2.103 2.141-.561c.942.529 1.961.83 3.158.83 3.181 0 5.767-2.586 5.768-5.766-.001-3.18-2.587-5.766-5.768-5.766zm3.29 8.146c-.145.408-.853.743-1.182.784-.33.041-.75.06-1.182-.078-.303-.097-1.328-.469-2.316-1.348-.76-.674-1.284-1.503-1.433-1.758-.15-.256-.016-.395.112-.524.116-.116.255-.3.382-.45.127-.15.17-.256.255-.426.085-.17.043-.32-.021-.45-.064-.13-.574-1.385-.787-1.895-.207-.497-.417-.43-.574-.438-.145-.008-.31-.01-.476-.01-.166 0-.437.06-.665.308-.227.248-.868.847-.868 2.065 0 1.218.887 2.395 1.011 2.56.124.166 1.746 2.666 4.229 3.74.591.256 1.053.409 1.413.523.593.188 1.134.161 1.56.098.476-.07 1.455-.595 1.661-1.17.207-.575.207-1.066.145-1.17-.062-.104-.227-.166-.492-.299z" />
            </svg>
          </div>
          <h4 className="relative z-10 mb-6 text-3xl font-bold uppercase tracking-tighter md:text-5xl">
            Instant Support via WhatsApp
          </h4>
          <p className="relative z-10 mx-auto mb-10 max-w-xl text-sm opacity-70 md:text-lg">
            Have questions about sizing, shipping, or your order? Our support
            team is available to assist you in real-time.
          </p>
          <a
            href="https://wa.me/yournumber"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-3 rounded-card bg-brand-orange px-12 py-5 text-sm font-bold uppercase tracking-widest text-white shadow-xl transition-all duration-300 hover:bg-white hover:text-brand-dark"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.038 3.284l-.569 2.103 2.141-.561c.942.529 1.961.83 3.158.83 3.181 0 5.767-2.586 5.768-5.766-.001-3.18-2.587-5.766-5.768-5.766zm3.29 8.146c-.145.408-.853.743-1.182.784-.33.041-.75.06-1.182-.078-.303-.097-1.328-.469-2.316-1.348-.76-.674-1.284-1.503-1.433-1.758-.15-.256-.016-.395.112-.524.116-.116.255-.3.382-.45.127-.15.17-.256.255-.426.085-.17.043-.32-.021-.45-.064-.13-.574-1.385-.787-1.895-.207-.497-.417-.43-.574-.438-.145-.008-.31-.01-.476-.01-.166 0-.437.06-.665.308-.227.248-.868.847-.868 2.065 0 1.218.887 2.395 1.011 2.56.124.166 1.746 2.666 4.229 3.74.591.256 1.053.409 1.413.523.593.188 1.134.161 1.56.098.476-.07 1.455-.595 1.661-1.17.207-.575.207-1.066.145-1.17-.062-.104-.227-.166-.492-.299z" />
            </svg>
            Chat with us
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
