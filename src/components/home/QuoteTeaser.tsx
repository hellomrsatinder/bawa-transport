export default function QuoteTeaser() {
  return (
    <section style={{ background: "#F4F6F9", padding: "96px 0" }}>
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
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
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
            Free quote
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
            Tell us what you&apos;re moving
          </h2>
          <p style={{ margin: 0, color: "#4A5666", fontSize: 17 }}>
            Send your pickup, drop-off and load details, and we&apos;ll come back with the right truck and a clear
            price.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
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
            }}
          >
            Request a Quote
          </a>
          <a
            href="mailto:albawagentrans@gmail.com"
            style={{
              border: "2px solid #0E1B2C",
              color: "#0E1B2C",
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
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
}
