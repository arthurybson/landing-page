import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";
import PracticeAreas from "@/components/home/PracticeAreas";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import LeadCaptureSection from "@/components/home/LeadCaptureSection";
import Script from "next/script";
import { SITE_CONFIG } from "@/lib/constants";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE_CONFIG.fullName,
    image: `${SITE_CONFIG.url}/images/logo.jpg`,
    "@id": SITE_CONFIG.url,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.address.street,
      addressLocality: SITE_CONFIG.contact.address.city,
      addressRegion: SITE_CONFIG.contact.address.state,
      addressCountry: "BR"
    }
  };

  return (
    <main>
      <Script
        id="schema-legal-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustBadges />
      <PracticeAreas />
      <HowItWorks />
      <LeadCaptureSection />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
