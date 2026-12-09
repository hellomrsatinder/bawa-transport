import Link from "next/link";

export default function PageBanner({ heading, crumb, lede }: { heading: string; crumb: string; lede: string }) {
  return (
    <div
      style={{
        width: "100%",
        fontFamily: "var(--font-barlow), system-ui, sans-serif",
        color: "#FFFFFF",
        background: "#0E1B2C",
        position: "relative",
        overflow: "hidden",
        lineHeight: 1.6,
      }}
    >
      <div style={{ position: "absolute", right: -120, top: 0, bottom: 0, width: "42%", background: "#13243A", transform: "skewX(-12deg)" }} />
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "80px 24px 150px",
          boxSizing: "border-box",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "var(--font-barlow-condensed), sans-serif",
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <Link href="/" style={{ color: "#F5A400", textDecoration: "none" }}>
            Home
          </Link>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A9B4C2" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6 6 6-6 6" />
          </svg>
          <span style={{ color: "#C3CCD7" }}>{crumb}</span>
        </nav>
        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-barlow-condensed), sans-serif",
            fontWeight: 800,
            fontSize: "clamp(44px, 5.4vw, 76px)",
            lineHeight: 0.95,
            textTransform: "uppercase",
            maxWidth: 760,
          }}
        >
          {heading}
        </h1>
        <p style={{ margin: 0, fontSize: 19, color: "#C3CCD7", maxWidth: 580 }}>{lede}</p>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 56, background: "#22344B", borderTop: "3px solid #2F4766" }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 25,
          height: 4,
          backgroundImage: "repeating-linear-gradient(90deg, #F5A400 0 48px, transparent 48px 120px)",
        }}
      />
      <div className="bgt-drive" style={{ position: "absolute", right: "4%", bottom: 20, width: 240 }}>
        <svg aria-hidden="true" viewBox="30 50 590 220" style={{ width: "100%", height: "auto", display: "block" }}>
          <g className="bgt-body">
            <rect x="70" y="120" width="300" height="76" rx="4" fill="#E8ECF1" />
            <g stroke="#C5CDD7" strokeWidth={3}>
              <path d="M100 126v64M130 126v64M160 126v64M190 126v64M220 126v64M250 126v64M280 126v64M310 126v64M340 126v64" />
            </g>
            <g stroke="#F5A400" strokeWidth={5}>
              <path d="M115 118v80M325 118v80" />
            </g>
            <rect x="40" y="196" width="380" height="18" fill="#F5A400" />
            <rect x="60" y="214" width="550" height="12" fill="#081019" />
            <path d="M440 224V100a10 10 0 0 1 10-10H530a12 12 0 0 1 10 6L586 160H600a8 8 0 0 1 8 8V224Z" fill="#F5A400" />
            <path d="M500 102H528a6 6 0 0 1 5 3L560 154H500Z" fill="#1B3350" />
            <rect x="452" y="108" width="36" height="46" rx="3" fill="#1B3350" />
            <rect x="446" y="56" width="7" height="40" rx="2" fill="#A9B4C2" />
            <rect x="596" y="206" width="18" height="18" rx="2" fill="#E8ECF1" />
            <rect x="598" y="174" width="10" height="9" rx="2" fill="#FFFFFF" />
          </g>
          {[100, 152, 486, 566].map((cx) => (
            <g key={cx} className="bgt-wheel-once">
              <circle cx={cx} cy="240" r="22" fill="#081019" stroke="#2A3F5A" strokeWidth={3} />
              <path d={`M${cx} 222v36M${cx - 18} 240h36`} stroke="#5A6675" strokeWidth={3} />
              <circle cx={cx} cy="240" r="7" fill="#A9B4C2" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
