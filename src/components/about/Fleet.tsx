const FLEET_ITEMS = ["Tractor heads", "Flatbed trailers", "Lowbed trailers", "Extendable trailers", "Container chassis"];

export default function Fleet() {
  return (
    <section style={{ background: "#0E1B2C", color: "#FFFFFF", padding: "104px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 56 }}>
        <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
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
              color: "#F5A400",
            }}
          >
            <span style={{ width: 32, height: 3, background: "#F5A400" }} />
            Our fleet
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
            15+ trucks &amp; trailers, ready to roll
          </h2>
          <p style={{ margin: 0, color: "#C3CCD7", fontSize: 17 }}>
            Every vehicle is inspected and serviced on a regular schedule, so your load leaves on time and arrives
            without surprises.
          </p>
          <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 12 }}>
            {FLEET_ITEMS.map((item) => (
              <li key={item} style={{ border: "1px solid #2F4766", borderRadius: 999, padding: "8px 18px", fontWeight: 600 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ flex: "1 1 520px", minWidth: 0 }}>
          <svg role="img" aria-label="Illustration of a Bawa truck idling on the road" viewBox="0 0 640 300" style={{ width: "100%", height: "auto", overflow: "hidden" }}>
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
            <g className="bgt-body">
              <rect x="40" y="196" width="380" height="18" fill="#F5A400" />
              <path d="M60 196 L90 150 H250 L270 196Z" fill="#2F4766" />
              <path d="M110 150 L130 120 H220 L232 150Z" fill="#3B5675" />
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
