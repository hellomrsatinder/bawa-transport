const NUMBERS = [
  { value: "9+", label: "Years on the road" },
  { value: "15+", label: "Trucks & trailers" },
  { value: "10k+", label: "Loads delivered" },
  { value: "200+", label: "Business clients" },
];

export default function Numbers() {
  return (
    <section style={{ background: "#F4F6F9", padding: "72px 0" }}>
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 24,
        }}
      >
        {NUMBERS.map((item) => (
          <div key={item.label} style={{ background: "#FFFFFF", borderRadius: 10, padding: "28px 32px", borderBottom: "4px solid #F5A400" }}>
            <div style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 56, lineHeight: 1 }}>{item.value}</div>
            <div style={{ color: "#5A6675", marginTop: 6 }}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
