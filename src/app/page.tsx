import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import Hero from "@/components/home/Hero";
import CategoriesMarquee from "@/components/home/CategoriesMarquee";
import BestsellersGrid from "@/components/home/BestsellersGrid";
import OffersBanner from "@/components/home/OffersBanner";
import FestiveCampaign from "@/components/home/FestiveCampaign";
import TrustSection from "@/components/home/TrustSection";
import CustomerReviews from "@/components/home/CustomerReviews";
import StatsMarquee from "@/components/home/StatsMarquee";

export default function HomePage() {
  return (
    <div className="font-primary flex min-h-screen w-full flex-col bg-brand-beige text-text-primary relative overflow-x-hidden">
      {/* Layout */}
      <TopBar />
      <Navbar />

      {/* Sections */}
      <main className="flex-grow">
        <Hero />
        <CategoriesMarquee />
        <BestsellersGrid />
        <OffersBanner />
        <FestiveCampaign />
        <TrustSection />
        <CustomerReviews />
        <StatsMarquee />
      </main>

      <Footer />

      {/* Floating WhatsApp */}
      <WhatsAppButton />
    </div>
  );
}
