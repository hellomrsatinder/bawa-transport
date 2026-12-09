export default function Story() {
  return (
    <section style={{ padding: "104px 0" }}>
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 64,
        }}
      >
        <div style={{ flex: "1 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A06A00",
            }}
          >
            <span style={{ width: 32, height: 3, background: "#F5A400" }} />
            Our story
          </span>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(36px, 4vw, 52px)",
              lineHeight: 1.02,
              textTransform: "uppercase",
            }}
          >
            Built on hard work, honest prices and on-time trucks
          </h2>
          <p style={{ margin: 0, color: "#4A5666", fontSize: 17 }}>
            Bawa General Transport started more than 9 years ago with a simple promise: when we say a truck will be
            there, it will be there. That promise has carried us from our first loads to a fleet of 15+ trucks and
            trailers and more than 200 business clients.
          </p>
          <p style={{ margin: 0, color: "#4A5666", fontSize: 17 }}>
            Today we move everything from steel and blocks to heavy machinery and containers. We are still the same
            hands-on, family-run team — you talk to people who know your job, your site and your deadlines.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8 }}>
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
                padding: "12px 26px",
                borderRadius: 6,
                minHeight: 48,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Work With Us
            </a>
            <a
              href="/services"
              style={{
                border: "2px solid #0E1B2C",
                color: "#0E1B2C",
                textDecoration: "none",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "10px 24px",
                borderRadius: 6,
                minHeight: 48,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              See Our Services
            </a>
          </div>
        </div>
        <div style={{ flex: "1 1 460px", minWidth: 0, position: "relative" }}>
          <svg
            role="img"
            aria-label="Illustrated route map from pickup to delivery"
            viewBox="0 0 520 440"
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 12, background: "#0E1B2C" }}
          >
            <g stroke="#13243A" strokeWidth={2}>
              <path d="M0 80h520M0 160h520M0 240h520M0 320h520M0 400h520M80 0v440M160 0v440M240 0v440M320 0v440M400 0v440M480 0v440" />
            </g>
            <path d="M60 380 C 140 380, 140 260, 240 250 S 330 120, 450 80" fill="none" stroke="#2A3F5A" strokeWidth={34} strokeLinecap="round" />
            <path
              className="bgt-route"
              d="M60 380 C 140 380, 140 260, 240 250 S 330 120, 450 80"
              fill="none"
              stroke="#F5A400"
              strokeWidth={4}
              strokeDasharray="28 36"
              strokeLinecap="round"
            />
            <g transform="translate(60 380)">
              <path d="M0 -14 C -14 -14 -20 -30 -20 -40 A 20 20 0 0 1 20 -40 C 20 -30 14 -14 0 -14Z" fill="#FFFFFF" />
              <circle cx="0" cy="-40" r="7" fill="#0E1B2C" />
            </g>
            <g transform="translate(450 80)">
              <path d="M0 -14 C -14 -14 -20 -30 -20 -40 A 20 20 0 0 1 20 -40 C 20 -30 14 -14 0 -14Z" fill="#F5A400" />
              <circle cx="0" cy="-40" r="7" fill="#0E1B2C" />
            </g>
            <text x="92" y="372" fontFamily="Barlow Condensed, sans-serif" fontWeight={700} fontSize={20} fill="#FFFFFF" letterSpacing={1.5}>
              PICKUP
            </text>
            <text x="340" y="96" fontFamily="Barlow Condensed, sans-serif" fontWeight={700} fontSize={20} fill="#F5A400" letterSpacing={1.5}>
              DELIVERED
            </text>
          </svg>
          <div
            style={{
              position: "absolute",
              left: -16,
              bottom: -28,
              background: "#F5A400",
              color: "#0E1B2C",
              borderRadius: 10,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 14px 30px rgba(14, 27, 44, 0.18)",
            }}
          >
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 64, lineHeight: 0.9 }}>10k+</span>
            <span
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 18,
                lineHeight: 1.15,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Loads
              <br />
              delivered
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
