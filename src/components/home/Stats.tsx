const STATS = [
  { value: "9+", label: "Years of trusted service", accent: true },
  { value: "15+", label: "Trucks & trailers in our fleet" },
  { value: "10k+", label: "Loads delivered" },
  { value: "200+", label: "Business clients served" },
];

export default function Stats() {
  return (
    <div style={{ maxWidth: 1240, margin: "-72px auto 0", padding: "0 24px", boxSizing: "border-box", position: "relative" }}>
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 10,
          boxShadow: "0 20px 50px rgba(14, 27, 44, 0.14)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          overflow: "hidden",
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            style={{
              padding: "28px 32px",
              borderRight: i < STATS.length - 1 ? "1px solid #E3E8EE" : undefined,
              borderBottom: stat.accent ? "4px solid #F5A400" : undefined,
            }}
          >
            <div style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 52, lineHeight: 1 }}>{stat.value}</div>
            <div style={{ color: "#5A6675", fontSize: 15, marginTop: 6 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
