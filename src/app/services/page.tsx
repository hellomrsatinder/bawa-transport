import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageBanner from "@/components/PageBanner";
import ServiceDetails from "@/components/services/ServiceDetails";
import Industries from "@/components/services/Industries";
import Faq from "@/components/services/Faq";

export const metadata: Metadata = {
  title: "Services — Bawa General Transport",
  description: "Flatbed, lowbed, long loads, containers and contract hauling — the right truck for every job.",
};

export default function ServicesPage() {
  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
      <SiteHeader active="services" />
      <PageBanner
        heading="Our Services"
        crumb="Services"
        lede="Flatbed, lowbed, long loads, containers and contract hauling — the right truck for every job."
      />
      <ServiceDetails />
      <Industries />
      <Faq />
      <SiteFooter />
    </div>
  );
}
