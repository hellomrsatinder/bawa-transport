import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageBanner from "@/components/PageBanner";
import Story from "@/components/about/Story";
import Numbers from "@/components/about/Numbers";
import MissionVisionValues from "@/components/about/MissionVisionValues";
import Fleet from "@/components/about/Fleet";
import Safety from "@/components/about/Safety";

export const metadata: Metadata = {
  title: "About — Bawa General Transport",
  description: "9+ years of moving construction, industry and trade across the UAE — one reliable load at a time.",
};

export default function AboutPage() {
  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
      <SiteHeader active="about" />
      <PageBanner
        heading="About Bawa General Transport"
        crumb="About"
        lede="9+ years of moving construction, industry and trade across the UAE — one reliable load at a time."
      />
      <Story />
      <Numbers />
      <MissionVisionValues />
      <Fleet />
      <Safety />
      <SiteFooter />
    </div>
  );
}
