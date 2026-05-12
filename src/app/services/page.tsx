import type { Metadata } from "next";
import Services from "@/components/Services";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "Our Services | Medwaste Solutions",
  description:
    "Discover Medwaste Solutions' full range of medical waste management services — safe collection, treatment, and compliant disposal for healthcare facilities.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        eyebrow="What We Offer"
        title="Our"
        titleAccent="Services."
        subtitle="From meticulous collection to advanced treatment and final disposal — comprehensive medical waste management under one roof."
        image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2000&auto=format&fit=crop"
      />
      <Services />
      <CallToAction />
    </div>
  );
}
