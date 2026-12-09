const INDUSTRIES = ["Construction", "Steel & fabrication", "Manufacturing", "Trading & import", "Equipment rental"];

export default function Industries() {
  return (
    <section style={{ background: "#0E1B2C", color: "#FFFFFF", padding: "88px 0" }}>
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}>
          <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F5A400" }}>
            Who we work with
          </span>
          <h2 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 44, lineHeight: 1.02, textTransform: "uppercase" }}>
            Industries we serve
          </h2>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 12, flex: "1 1 520px", justifyContent: "flex-end" }}>
          {INDUSTRIES.map((industry) => (
            <li
              key={industry}
              style={{
                background: "#13243A",
                border: "1px solid #2F4766",
                borderRadius: 8,
                padding: "14px 22px",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 20,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
