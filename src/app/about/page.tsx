import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "About Us | Medwaste Solutions",
  description:
    "Learn about Medwaste Solutions — our mission, values, and commitment to safe, compliant, and eco-responsible medical waste management.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        eyebrow="Who We Are"
        title="About"
        titleAccent="Us."
        subtitle="A trusted partner dedicated to protecting health, people, and our environment through responsible medical waste management."
        image="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2000&auto=format&fit=crop"
      />
      <About />
      <CallToAction />
    </div>
  );
}
