const STEPS = [
  { n: "01", title: "Pre-trip checks", body: "Tyres, brakes, lights and straps checked before each trip." },
  { n: "02", title: "Proper load securing", body: "Chains, straps and edge protection matched to the cargo." },
  { n: "03", title: "Experienced drivers", body: "Licensed drivers who know heavy and oversized loads." },
  { n: "04", title: "Planned routes", body: "Routes and timings planned for size, weight and site access." },
];

export default function Safety() {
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
          gap: 56,
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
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
            Safety on every trip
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
            How we keep your load safe
          </h2>
        </div>
        <ol
          style={{
            flex: "2 1 520px",
            minWidth: 0,
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px 32px",
          }}
        >
          {STEPS.map((step) => (
            <li key={step.n} style={{ display: "flex", gap: 14, padding: "18px 0", borderBottom: "1px solid #E3E8EE" }}>
              <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 24, color: "#A06A00" }}>{step.n}</span>
              <span>
                <strong style={{ display: "block" }}>{step.title}</strong>
                <span style={{ color: "#4A5666" }}>{step.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
