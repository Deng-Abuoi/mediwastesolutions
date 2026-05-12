import Hero from "@/components/Hero";
import TrustBanner from "@/components/TrustBanner";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsSection from "@/components/StatsSection";
import HowItWorks from "@/components/HowItWorks";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <TrustBanner />
      <ServicesPreview />
      <WhyChooseUs />
      <StatsSection />
      <HowItWorks />
      <CallToAction />
    </div>
  );
}
