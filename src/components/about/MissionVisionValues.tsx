const VALUES = [
  {
    title: "Safety",
    body: "No shortcuts on loading, securing or driving. People and cargo come home safe.",
    icon: (
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#A06A00" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Reliability",
    body: "We turn up when we say we will, and we tell you straight away if anything changes.",
    icon: (
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#A06A00" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Honesty",
    body: "Clear quotes in writing and no hidden charges once the job is done.",
    icon: (
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#A06A00" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12 12 20l-8-8V4h8z" />
        <circle cx="8.5" cy="8.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Partnership",
    body: "Most of our clients have worked with us for years. We treat every job like that.",
    icon: (
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#A06A00" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.9" />
        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
      </svg>
    ),
  },
];

export default function MissionVisionValues() {
  return (
    <section style={{ padding: "104px 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 48 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          <div style={{ background: "#0E1B2C", color: "#FFFFFF", borderRadius: 12, padding: 40, display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F5A400" }}>
              Our mission
            </span>
            <p style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.15 }}>
              To move our clients&apos; cargo safely and on time, at a fair price, every single trip.
            </p>
          </div>
          <div style={{ background: "#F5A400", color: "#0E1B2C", borderRadius: 12, padding: 40, display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "0.16em", textTransform: "uppercase" }}>
              Our vision
            </span>
            <p style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.15 }}>
              To be the first name contractors and traders call when a load has to move.
            </p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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
            What we stand for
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
            Our values
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
          {VALUES.map((value) => (
            <div key={value.title} className="bgt-card" style={{ border: "1px solid #E3E8EE", borderRadius: 10, padding: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ width: 52, height: 52, borderRadius: 10, background: "#FFF4DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {value.icon}
              </span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 24, textTransform: "uppercase" }}>{value.title}</h3>
              <p style={{ margin: 0, color: "#4A5666" }}>{value.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
