import Link from "next/link";

export default function SiteFooter() {
  return (
    <div style={{ width: "100%", fontFamily: "var(--font-barlow), system-ui, sans-serif", color: "#C3CCD7", lineHeight: 1.6 }}>
      <section style={{ background: "#F5A400", color: "#0E1B2C" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "56px 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 800,
                fontSize: "clamp(32px, 3.6vw, 46px)",
                lineHeight: 1.02,
                textTransform: "uppercase",
              }}
            >
              Need a truck this week?
            </h2>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>Call our team and get your load moving.</p>
          </div>
          <a
            href="tel:+971527492710"
            style={{
              background: "#0E1B2C",
              color: "#FFFFFF",
              textDecoration: "none",
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: 6,
              minHeight: 56,
              boxSizing: "border-box",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            </svg>
            +971 52 749 2710
          </a>
        </div>
      </section>

      <footer className="bgt-foot" style={{ background: "#0A1522", fontSize: 15 }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "72px 24px 40px",
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#FFFFFF" }}>
              <svg aria-hidden="true" viewBox="0 0 64 64" width="48" height="48">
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
                <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontStyle: "italic", fontSize: 36, lineHeight: 0.9 }}>BAWA</span>
                <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 600, fontSize: 8, letterSpacing: "0.28em", marginTop: 5 }}>
                  GENERAL TRANSPORT
                </span>
              </span>
            </div>
            <p style={{ margin: 0 }}>Reliable truck transport for construction, industry and trade. On the road for 9+ years.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3
              style={{
                margin: "0 0 6px",
                color: "#FFFFFF",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 20,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Quick links
            </h3>
            <Link href="/" style={{ color: "#C3CCD7", textDecoration: "none" }}>Home</Link>
            <a href="/about" style={{ color: "#C3CCD7", textDecoration: "none" }}>About us</a>
            <a href="/services" style={{ color: "#C3CCD7", textDecoration: "none" }}>Services</a>
            <a href="/contact" style={{ color: "#C3CCD7", textDecoration: "none" }}>Contact &amp; quote</a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3
              style={{
                margin: "0 0 6px",
                color: "#FFFFFF",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 20,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Services
            </h3>
            <a href="/services" style={{ color: "#C3CCD7", textDecoration: "none" }}>Flatbed transport</a>
            <a href="/services" style={{ color: "#C3CCD7", textDecoration: "none" }}>Lowbed &amp; heavy equipment</a>
            <a href="/services" style={{ color: "#C3CCD7", textDecoration: "none" }}>Long &amp; oversized loads</a>
            <a href="/services" style={{ color: "#C3CCD7", textDecoration: "none" }}>Container haulage</a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3
              style={{
                margin: "0 0 6px",
                color: "#FFFFFF",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 20,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Get in touch
            </h3>
            <a href="tel:+971527492710" style={{ color: "#C3CCD7", textDecoration: "none" }}>+971 52 749 2710</a>
            <a href="mailto:albawagentrans@gmail.com" style={{ color: "#C3CCD7", textDecoration: "none" }}>albawagentrans@gmail.com</a>
            <span>Shop 17, Al Salami Street, Musafah M9, Abu Dhabi</span>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1F3048" }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "20px 24px",
              boxSizing: "border-box",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              fontSize: 14,
              color: "#A9B4C2",
            }}
          >
            <span>© 2026 Bawa General Transport. All rights reserved.</span>
            <span style={{ display: "flex", gap: 24 }}>
              <Link href="/" style={{ color: "#A9B4C2", textDecoration: "none" }}>Privacy policy</Link>
              <Link href="/" style={{ color: "#A9B4C2", textDecoration: "none" }}>Terms</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
