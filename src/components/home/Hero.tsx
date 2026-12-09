export default function Hero() {
  return (
    <section id="top" style={{ background: "#0E1B2C", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -120, top: 0, bottom: 0, width: "46%", background: "#13243A", transform: "skewX(-12deg)" }} />
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "96px 24px 140px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 48,
          position: "relative",
        }}
      >
        <div style={{ flex: "1 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
          <span
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#F5A400",
            }}
          >
            <span style={{ width: 32, height: 3, background: "#F5A400" }} />
            Truck transport you can count on
          </span>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(48px, 6vw, 84px)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "0.005em",
            }}
          >
            Heavy loads.
            <br />
            <span style={{ color: "#F5A400" }}>Delivered on time.</span>
          </h1>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "#C3CCD7", maxWidth: 540 }}>
            For more than 9 years, Bawa General Transport has moved construction materials, machinery and general
            cargo across the UAE — safely, on schedule, with drivers who know the roads.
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
                fontSize: 19,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "14px 30px",
                borderRadius: 6,
                minHeight: 52,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              Get a Free Quote
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              className="bgt-ghost"
              href="/services"
              style={{
                border: "2px solid #FFFFFF",
                color: "#FFFFFF",
                textDecoration: "none",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "12px 28px",
                borderRadius: 6,
                minHeight: 52,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Our Services
            </a>
          </div>
        </div>
        <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", justifyContent: "center" }}>
          <svg
            role="img"
            aria-label="Illustration of a Bawa tractor unit pulling a loaded flatbed trailer along the road"
            viewBox="0 0 640 300"
            style={{ width: "100%", maxWidth: 640, height: "auto", overflow: "hidden" }}
          >
            <rect x="0" y="262" width="640" height="6" fill="#22344B" />
            <g className="bgt-dashes" fill="#F5A400">
              <rect x="20" y="280" width="60" height="4" />
              <rect x="140" y="280" width="60" height="4" />
              <rect x="260" y="280" width="60" height="4" />
              <rect x="380" y="280" width="60" height="4" />
              <rect x="500" y="280" width="60" height="4" />
              <rect x="620" y="280" width="60" height="4" />
              <rect x="740" y="280" width="60" height="4" />
            </g>
            <g fill="#F5A400" opacity={0.7}>
              <rect x="0" y="142" width="44" height="4" rx="2" />
              <rect x="10" y="162" width="34" height="4" rx="2" />
              <rect x="0" y="182" width="44" height="4" rx="2" />
            </g>
            <g className="bgt-body">
              <rect x="70" y="120" width="300" height="76" rx="4" fill="#E8ECF1" />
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
              <rect x="60" y="214" width="550" height="12" fill="#2A3F5A" />
              <path d="M440 224V100a10 10 0 0 1 10-10H530a12 12 0 0 1 10 6L586 160H600a8 8 0 0 1 8 8V224Z" fill="#F5A400" />
              <path d="M500 102H528a6 6 0 0 1 5 3L560 154H500Z" fill="#1B3350" />
              <rect x="452" y="108" width="36" height="46" rx="3" fill="#1B3350" />
              <rect x="446" y="56" width="7" height="40" rx="2" fill="#A9B4C2" />
              <rect x="596" y="206" width="18" height="18" rx="2" fill="#E8ECF1" />
              <rect x="598" y="174" width="10" height="9" rx="2" fill="#FFFFFF" />
            </g>
            <g className="bgt-wheel">
              <circle cx="100" cy="240" r="22" fill="#081019" stroke="#2A3F5A" strokeWidth={3} />
              <path d="M100 222v36M82 240h36" stroke="#5A6675" strokeWidth={3} />
              <circle cx="100" cy="240" r="7" fill="#A9B4C2" />
            </g>
            <g className="bgt-wheel">
              <circle cx="152" cy="240" r="22" fill="#081019" stroke="#2A3F5A" strokeWidth={3} />
              <path d="M152 222v36M134 240h36" stroke="#5A6675" strokeWidth={3} />
              <circle cx="152" cy="240" r="7" fill="#A9B4C2" />
            </g>
            <g className="bgt-wheel">
              <circle cx="486" cy="240" r="22" fill="#081019" stroke="#2A3F5A" strokeWidth={3} />
              <path d="M486 222v36M468 240h36" stroke="#5A6675" strokeWidth={3} />
              <circle cx="486" cy="240" r="7" fill="#A9B4C2" />
            </g>
            <g className="bgt-wheel">
              <circle cx="566" cy="240" r="22" fill="#081019" stroke="#2A3F5A" strokeWidth={3} />
              <path d="M566 222v36M548 240h36" stroke="#5A6675" strokeWidth={3} />
              <circle cx="566" cy="240" r="7" fill="#A9B4C2" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
