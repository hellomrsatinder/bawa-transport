"use client";

import { useEffect, useRef, useState } from "react";

const TRUCK_WIDTH = 240;
const MARK_DEFS = [
  { n: "1", label: "Pickup", at: 0.1 },
  { n: "2", label: "On the road", at: 0.5 },
  { n: "3", label: "Delivered", at: 0.9 },
];

function TruckSvg({ ang }: { ang: number }) {
  return (
    <svg role="img" aria-label="Bawa truck driving along the road" viewBox="30 50 590 220" style={{ width: "100%", height: "auto", display: "block" }}>
      <g className="bgt-body">
        <rect x="70" y="120" width="300" height="76" rx="4" fill="#FFFFFF" stroke="#C5CDD7" strokeWidth={2} />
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
      </g>
      {[100, 152, 486, 566].map((cx) => (
        <g key={cx} transform={`rotate(${ang} ${cx} 240)`}>
          <circle cx={cx} cy="240" r="22" fill="#081019" stroke="#0E1B2C" strokeWidth={3} />
          <path d={`M${cx} 222v36M${cx - 18} 240h36`} stroke="#5A6675" strokeWidth={3} />
          <circle cx={cx} cy="240" r="7" fill="#A9B4C2" />
        </g>
      ))}
    </svg>
  );
}

export default function Journey() {
  const roadRef = useRef<HTMLDivElement>(null);
  const tickingRef = useRef(false);
  const [progress, setProgress] = useState({ p: 0, w: 1192 });

  useEffect(() => {
    const measure = () => {
      const el = roadRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      let p = (vh - r.top) / (vh * 0.75);
      p = Math.max(0, Math.min(1, p));
      setProgress((prev) => (Math.abs(p - prev.p) > 0.001 || prev.w !== r.width ? { p, w: r.width } : prev));
    };
    // Throttle with setTimeout rather than requestAnimationFrame: rAF can be
    // deprioritized for backgrounded/offscreen tabs, which would silently
    // freeze the scroll-driven animation.
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      setTimeout(() => {
        tickingRef.current = false;
        measure();
      }, 16);
    };
    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    measure();
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const { p, w } = progress;
  const front = p * (w - TRUCK_WIDTH) + TRUCK_WIDTH;
  const marks = MARK_DEFS.map((m) => {
    const on = front >= m.at * w;
    return {
      ...m,
      left: `${m.at * 100}%`,
      bg: on ? "#F5A400" : "#FFFFFF",
      ring: on ? "#F5A400" : "#C5CDD7",
      labelColor: on ? "#0E1B2C" : "#5A6675",
      on,
    };
  });
  const truckLeft = `calc((100% - ${TRUCK_WIDTH}px) * ${p.toFixed(4)})`;
  const dashX = `${(-p * 720).toFixed(1)}px`;
  const ang = (p * 1440).toFixed(1);
  const stepColors = marks.map((m) => (m.on ? "#F5A400" : "#E3E8EE"));

  const steps = [
    { label: "STEP 01", title: "Tell us about your load", body: "Share what you are moving, where from, where to and when — by phone, WhatsApp or our quote form." },
    { label: "STEP 02", title: "Get your quote & schedule", body: "We recommend the right truck and trailer and send you a clear price and pickup time." },
    { label: "STEP 03", title: "Delivered safely", body: "Our driver collects, secures and delivers your cargo, and we confirm the moment it arrives." },
  ];

  return (
    <section id="journey" style={{ padding: "104px 0 96px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center", maxWidth: 680, alignSelf: "center" }}>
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
            How it works
            <span style={{ width: 32, height: 3, background: "#F5A400" }} />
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
            From pickup to delivery in three steps
          </h2>
          <p style={{ margin: 0, color: "#4A5666" }}>Keep scrolling and follow your load down the road.</p>
        </div>

        <div id="bgt-journey" ref={roadRef} style={{ position: "relative", height: 270 }}>
          {marks.map((m) => (
            <div
              key={m.n}
              style={{
                position: "absolute",
                top: 0,
                left: m.left,
                transform: "translateX(-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                height: 174,
              }}
            >
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: m.bg,
                  border: `3px solid ${m.ring}`,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#0E1B2C",
                }}
              >
                {m.n}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  color: m.labelColor,
                }}
              >
                {m.label}
              </span>
              <span style={{ flex: 1, width: 3, background: m.ring }} />
            </div>
          ))}

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 96,
              background: "#2A3F5A",
              borderRadius: 8,
              borderTop: "4px solid #E8ECF1",
              borderBottom: "4px solid #E8ECF1",
              boxSizing: "border-box",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 44,
              height: 4,
              backgroundImage: "repeating-linear-gradient(90deg, #F5A400 0 48px, transparent 48px 120px)",
              backgroundPositionX: dashX,
            }}
          />
          <div style={{ position: "absolute", bottom: 52, left: truckLeft, width: TRUCK_WIDTH }}>
            <TruckSvg ang={Number(ang)} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {steps.map((step, i) => (
            <div
              key={step.label}
              style={{
                border: `2px solid ${stepColors[i]}`,
                borderRadius: 10,
                padding: "28px 32px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                background: "#FFFFFF",
              }}
            >
              <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 18, letterSpacing: "0.1em", color: "#A06A00" }}>
                {step.label}
              </span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 24, textTransform: "uppercase" }}>
                {step.title}
              </h3>
              <p style={{ margin: 0, color: "#4A5666" }}>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
