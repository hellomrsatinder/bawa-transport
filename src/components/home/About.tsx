const FEATURES = [
  "On-time pickup & delivery",
  "Experienced, licensed drivers",
  "Well-maintained fleet",
  "Clear, competitive pricing",
];

export default function About() {
  return (
    <section id="about" style={{ padding: "112px 0 104px" }}>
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
        <div style={{ flex: "1 1 460px", minWidth: 0, position: "relative" }}>
          <div style={{ height: 460, borderRadius: 10, overflow: "hidden", background: "#DCE6F0" }}>
            <svg
              role="img"
              aria-label="Illustration of the Bawa fleet parked in the yard in front of the depot"
              viewBox="0 0 600 460"
              preserveAspectRatio="xMidYMid slice"
              style={{ width: "100%", height: "100%", display: "block" }}
            >
              <rect width="600" height="460" fill="#DCE6F0" />
              <circle cx="500" cy="80" r="38" fill="#F5A400" opacity={0.9} />
              <path d="M0 250 L80 205 L150 232 L230 190 L320 236 L400 210 L470 238 L600 200 V300 H0Z" fill="#C3D0DD" />
              <rect x="300" y="150" width="280" height="150" fill="#A9B8C8" />
              <path d="M290 150 L440 112 L590 150Z" fill="#8C9DB0" />
              <rect x="320" y="200" width="70" height="100" fill="#5A6675" />
              <rect x="410" y="200" width="70" height="100" fill="#5A6675" />
              <rect x="500" y="200" width="60" height="100" fill="#5A6675" />
              <g stroke="#4A5666" strokeWidth={2}>
                <path d="M320 220h70M320 240h70M320 260h70M320 280h70M410 220h70M410 240h70M410 260h70M410 280h70M500 220h60M500 240h60M500 260h60M500 280h60" />
              </g>
              <rect x="330" y="166" width="220" height="22" rx="3" fill="#0E1B2C" />
              <text x="440" y="182" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight={800} fontStyle="italic" fontSize={16} fill="#F5A400" letterSpacing={2}>
                BAWA GENERAL TRANSPORT
              </text>
              <rect x="0" y="300" width="600" height="160" fill="#2A3F5A" />
              <g fill="#F5A400">
                <rect x="30" y="312" width="6" height="40" />
                <rect x="200" y="312" width="6" height="40" />
                <rect x="370" y="312" width="6" height="40" />
                <rect x="540" y="312" width="6" height="40" />
              </g>
              <g transform="translate(270 212) scale(0.5)">
                <rect x="70" y="120" width="300" height="76" rx="4" fill="#E8ECF1" />
                <g stroke="#C5CDD7" strokeWidth={3}>
                  <path d="M100 126v64M130 126v64M160 126v64M190 126v64M220 126v64M250 126v64M280 126v64M310 126v64M340 126v64" />
                </g>
                <rect x="40" y="196" width="380" height="18" fill="#F5A400" />
                <rect x="60" y="214" width="550" height="12" fill="#1B2C42" />
                <path d="M440 224V100a10 10 0 0 1 10-10H530a12 12 0 0 1 10 6L586 160H600a8 8 0 0 1 8 8V224Z" fill="#F5A400" />
                <path d="M500 102H528a6 6 0 0 1 5 3L560 154H500Z" fill="#1B3350" />
                <g fill="#081019">
                  <circle cx="100" cy="240" r="22" />
                  <circle cx="152" cy="240" r="22" />
                  <circle cx="486" cy="240" r="22" />
                  <circle cx="566" cy="240" r="22" />
                </g>
              </g>
              <g transform="translate(-30 236) scale(0.82)">
                <rect x="70" y="120" width="300" height="76" rx="4" fill="#FFFFFF" />
                <g stroke="#C5CDD7" strokeWidth={3}>
                  <path d="M100 126v64M130 126v64M160 126v64M190 126v64M220 126v64M250 126v64M280 126v64M310 126v64M340 126v64" />
                </g>
                <g stroke="#F5A400" strokeWidth={5}>
                  <path d="M115 118v80M325 118v80" />
                </g>
                <text x="220" y="172" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight={800} fontStyle="italic" fontSize={34} fill="#0E1B2C" letterSpacing={2}>
                  BAWA
                </text>
                <rect x="40" y="196" width="380" height="18" fill="#F5A400" />
                <rect x="60" y="214" width="550" height="12" fill="#0E1B2C" />
                <path d="M440 224V100a10 10 0 0 1 10-10H530a12 12 0 0 1 10 6L586 160H600a8 8 0 0 1 8 8V224Z" fill="#F5A400" />
                <path d="M500 102H528a6 6 0 0 1 5 3L560 154H500Z" fill="#1B3350" />
                <rect x="452" y="108" width="36" height="46" rx="3" fill="#1B3350" />
                <rect x="446" y="56" width="7" height="40" rx="2" fill="#5A6675" />
                <rect x="596" y="206" width="18" height="18" rx="2" fill="#E8ECF1" />
                <rect x="598" y="174" width="10" height="9" rx="2" fill="#FFFFFF" />
                <g fill="#081019" stroke="#0E1B2C" strokeWidth={3}>
                  <circle cx="100" cy="240" r="22" />
                  <circle cx="152" cy="240" r="22" />
                  <circle cx="486" cy="240" r="22" />
                  <circle cx="566" cy="240" r="22" />
                </g>
                <g fill="#A9B4C2">
                  <circle cx="100" cy="240" r="7" />
                  <circle cx="152" cy="240" r="7" />
                  <circle cx="486" cy="240" r="7" />
                  <circle cx="566" cy="240" r="7" />
                </g>
              </g>
            </svg>
          </div>
          <div
            style={{
              position: "absolute",
              right: -16,
              bottom: -28,
              background: "#F5A400",
              color: "#0E1B2C",
              borderRadius: 10,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 14px 30px rgba(14, 27, 44, 0.18)",
            }}
          >
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 72, lineHeight: 0.9 }}>9+</span>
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
              Years of
              <br />
              experience
            </span>
          </div>
        </div>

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
            About Bawa General Transport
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
            A transport partner built on 9+ years of reliable delivery
          </h2>
          <p style={{ margin: 0, color: "#4A5666", fontSize: 17 }}>
            We are a family-run trucking company that has grown one satisfied client at a time. From a single load
            to a full project schedule, we plan every trip carefully, keep our fleet in top condition and keep you
            informed until your cargo is safely delivered.
          </p>
          <ul
            style={{
              listStyle: "none",
              margin: "8px 0 0",
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "14px 24px",
              fontWeight: 600,
            }}
          >
            {FEATURES.map((feature) => (
              <li key={feature} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C98500"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0, marginTop: 2 }}
                >
                  <path d="m5 12 5 5 9-10" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 24,
              marginTop: 16,
              paddingTop: 24,
              borderTop: "1px solid #E3E8EE",
            }}
          >
            <a
              className="bgt-btn"
              href="/about"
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
              More About Us
            </a>
            <a href="tel:+971527492710" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "#0E1B2C" }}>
              <span style={{ width: 48, height: 48, borderRadius: "50%", background: "#0E1B2C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
              </span>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                <span style={{ fontSize: 14, color: "#5A6675" }}>Call us any time</span>
                <span style={{ fontWeight: 700, fontSize: 19 }}>+971 52 749 2710</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
