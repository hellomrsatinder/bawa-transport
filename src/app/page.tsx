import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Journey from "@/components/home/Journey";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import QuoteTeaser from "@/components/home/QuoteTeaser";

export default function Home() {
  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#0E1B2C", background: "#FFFFFF", fontSize: 16, lineHeight: 1.6 }}>
      <SiteHeader active="home" />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Journey />
      <WhyChooseUs />
      <QuoteTeaser />
      <SiteFooter />
    </div>
  );
}
