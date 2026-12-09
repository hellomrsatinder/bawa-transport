const REASONS = [
  { n: "01", title: "Safety first", body: "Trained drivers, proper load securing and regular vehicle inspections on every trip." },
  { n: "02", title: "Always informed", body: "One point of contact who updates you from pickup to drop-off — no chasing." },
  { n: "03", title: "Flexible scheduling", body: "Same-day, night or weekend moves arranged around your site's working hours." },
  { n: "04", title: "Fair, clear pricing", body: "A written quote before we move, with no surprise charges after delivery." },
];

export default function WhyChooseUs() {
  return (
    <section id="why" style={{ background: "#0E1B2C", color: "#FFFFFF", padding: "104px 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 700 }}>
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
            Why choose us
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
            Why clients keep calling Bawa
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 0, borderTop: "1px solid #2A3F5A" }}>
          {REASONS.map((reason) => (
            <div key={reason.n} style={{ padding: "36px 28px 8px 0", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 48, lineHeight: 1, color: "#F5A400" }}>
                {reason.n}
              </span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 24, textTransform: "uppercase" }}>
                {reason.title}
              </h3>
              <p style={{ margin: 0, color: "#C3CCD7" }}>{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
