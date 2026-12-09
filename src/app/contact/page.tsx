import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageBanner from "@/components/PageBanner";
import ContactCards from "@/components/contact/ContactCards";
import FormSection from "@/components/contact/FormSection";

export const metadata: Metadata = {
  title: "Contact — Bawa General Transport",
  description: "Tell us what you need to move. We'll recommend the right truck and send you a clear price.",
};

export default function ContactPage() {
  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
      <SiteHeader active="contact" />
      <PageBanner
        heading="Contact & Free Quote"
        crumb="Contact"
        lede="Tell us what you need to move. We'll recommend the right truck and send you a clear price."
      />
      <ContactCards />
      <FormSection />
      <SiteFooter />
    </div>
  );
}
