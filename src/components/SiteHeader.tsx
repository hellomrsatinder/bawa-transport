import Link from "next/link";

type NavKey = "home" | "about" | "services" | "contact";

export default function SiteHeader({ active = "home" as NavKey }: { active?: NavKey }) {
  const navColor = (key: NavKey) => (active === key ? "#A06A00" : "#0E1B2C");

  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#0E1B2C", lineHeight: 1.6 }}>
      <div style={{ background: "#0A1522", color: "#C3CCD7", fontSize: 14 }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "10px 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px 24px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center" }}>
            <a href="tel:+971527492710" style={{ display: "flex", alignItems: "center", gap: 8, color: "#C3CCD7", textDecoration: "none" }}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
              +971 52 749 2710
            </a>
            <a href="mailto:albawagentrans@gmail.com" style={{ display: "flex", alignItems: "center", gap: 8, color: "#C3CCD7", textDecoration: "none" }}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              albawagentrans@gmail.com
            </a>
          </div>
          <span style={{ color: "#F5A400", fontWeight: 600, letterSpacing: "0.02em" }}>9+ years on the road</span>
        </div>
      </div>

      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E3E8EE" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "18px 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px 32px",
          }}
        >
          <Link href="/" aria-label="Bawa General Transport home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "#0E1B2C" }}>
            <svg aria-hidden="true" viewBox="0 0 64 64" width="52" height="52">
              <rect width="64" height="64" rx="14" fill="#F5A400" />
              <g transform="translate(5.6 0) skewX(-10)" fill="#0E1B2C">
                <rect x="10" y="18" width="10" height="4" rx="2" />
                <rect x="5" y="29" width="15" height="4" rx="2" />
                <rect x="10" y="40" width="10" height="4" rx="2" />
                <path
                  fillRule="evenodd"
                  d="M24 14H41a8.5 8.5 0 0 1 0 17H24Z M31 19.5H40a3.75 3.75 0 0 1 0 7.5H31Z M24 31H43a9.5 9.5 0 0 1 0 19H24Z M31 34.5H42a4.75 4.75 0 0 1 0 9.5H31Z"
                />
              </g>
            </svg>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontStyle: "italic", fontSize: 40, lineHeight: 0.9, letterSpacing: "0.01em" }}>BAWA</span>
              <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 600, fontSize: 9, lineHeight: 1, letterSpacing: "0.28em", marginTop: 5 }}>
                GENERAL TRANSPORT
              </span>
            </span>
          </Link>

          <nav
            className="bgt-nav"
            aria-label="Main"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 32px",
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            <Link href="/" style={{ color: navColor("home"), textDecoration: "none", minHeight: 44, display: "inline-flex", alignItems: "center" }}>
              Home
            </Link>
            <a href="/about" style={{ color: navColor("about"), textDecoration: "none", minHeight: 44, display: "inline-flex", alignItems: "center" }}>
              About
            </a>
            <a href="/services" style={{ color: navColor("services"), textDecoration: "none", minHeight: 44, display: "inline-flex", alignItems: "center" }}>
              Services
            </a>
            <a href="/contact" style={{ color: navColor("contact"), textDecoration: "none", minHeight: 44, display: "inline-flex", alignItems: "center" }}>
              Contact
            </a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <a href="tel:+971527492710" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#0E1B2C" }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#FFF4DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C98500" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                <span style={{ fontSize: 13, color: "#5A6675" }}>Call for booking</span>
                <span style={{ fontWeight: 700, fontSize: 16 }}>+971 52 749 2710</span>
              </span>
            </a>
            <a
              className="bgt-btn"
              href="/contact"
              style={{
                background: "#F5A400",
                color: "#0E1B2C",
                textDecoration: "none",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "12px 24px",
                borderRadius: 6,
                minHeight: 48,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Get a Quote
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
