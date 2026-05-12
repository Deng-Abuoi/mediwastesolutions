import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Medwaste Solutions",
  description:
    "Get in touch with Medwaste Solutions for safe and compliant medical waste management services. We are available 24/7 for hospitals, clinics, and laboratories.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero
        eyebrow="Get In Touch"
        title="Contact"
        titleAccent="Us."
        subtitle="Ready to partner with us? Our expert team is available 24/7 to support your healthcare facility's waste management needs."
        image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
      />
      <Contact />
    </div>
  );
}
