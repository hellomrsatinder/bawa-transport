import type { CSSProperties } from "react";

const inputStyle: CSSProperties = {
  font: "inherit",
  padding: "12px 14px",
  border: "1px solid #C5CDD7",
  borderRadius: 6,
  minHeight: 48,
  boxSizing: "border-box",
};

const fieldWrap: CSSProperties = { display: "flex", flexDirection: "column", gap: 6 };
const labelStyle: CSSProperties = { fontWeight: 600, fontSize: 15 };

export default function FormSection() {
  return (
    <section style={{ padding: "64px 0 104px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: 32, alignItems: "stretch" }}>
        <form
          style={{
            flex: "3 1 560px",
            minWidth: 0,
            background: "#FFFFFF",
            border: "1px solid #E3E8EE",
            borderRadius: 12,
            padding: 44,
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px 24px",
            alignContent: "start",
            boxShadow: "0 20px 50px rgba(14, 27, 44, 0.08)",
          }}
        >
          <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 8, marginBottom: 4 }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: 40, lineHeight: 1.02, textTransform: "uppercase" }}>
              Request a free quote
            </h2>
            <p style={{ margin: 0, color: "#4A5666" }}>Fill in what you know — we&apos;ll call you to confirm the rest.</p>
          </div>

          <div style={fieldWrap}>
            <label htmlFor="c-name" style={labelStyle}>Full name</label>
            <input id="c-name" type="text" placeholder="Your name" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-company" style={labelStyle}>Company</label>
            <input id="c-company" type="text" placeholder="Company name (optional)" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-phone" style={labelStyle}>Phone / WhatsApp</label>
            <input id="c-phone" type="tel" placeholder="+971" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-email" style={labelStyle}>Email</label>
            <input id="c-email" type="email" placeholder="you@company.com" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-from" style={labelStyle}>Pickup location</label>
            <input id="c-from" type="text" placeholder="City / area" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-to" style={labelStyle}>Delivery location</label>
            <input id="c-to" type="text" placeholder="City / area" style={inputStyle} />
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-truck" style={labelStyle}>Truck / trailer type</label>
            <select id="c-truck" style={{ ...inputStyle, background: "#FFFFFF" }}>
              <option>Not sure — please advise</option>
              <option>Flatbed trailer</option>
              <option>Lowbed trailer</option>
              <option>Extendable trailer</option>
              <option>Container trailer</option>
            </select>
          </div>
          <div style={fieldWrap}>
            <label htmlFor="c-date" style={labelStyle}>Preferred date</label>
            <input id="c-date" type="date" style={inputStyle} />
          </div>
          <div style={{ ...fieldWrap, gridColumn: "1 / -1" }}>
            <label htmlFor="c-msg" style={labelStyle}>Load details</label>
            <textarea id="c-msg" rows={4} placeholder="What are you moving? Approx. weight and size" style={{ ...inputStyle, resize: "vertical" }} />
          </div>

          <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px" }}>
            <button
              className="bgt-btn"
              type="button"
              style={{
                background: "#F5A400",
                color: "#0E1B2C",
                border: 0,
                cursor: "pointer",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "14px 34px",
                borderRadius: 6,
                minHeight: 52,
              }}
            >
              Send Request
            </button>
            <span style={{ color: "#5A6675", fontSize: 14 }}>We reply within [X] working hours.</span>
          </div>
        </form>

        <div style={{ flex: "2 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ borderRadius: 12, overflow: "hidden", flex: 1, minHeight: 360, background: "#E8ECF1", position: "relative" }}>
            <iframe
              title="Map showing the Bawa General Transport office location"
              src="https://www.google.com/maps?q=Shop+17,+Al+Salami+Street,+Musafah+M9,+Abu+Dhabi&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ width: "100%", height: "100%", display: "block", position: "absolute", inset: 0, border: 0 }}
            />
            <div
              style={{
                position: "absolute",
                left: 16,
                right: 16,
                bottom: 16,
                background: "#FFFFFF",
                borderRadius: 10,
                padding: "16px 20px",
                boxShadow: "0 10px 24px rgba(14, 27, 44, 0.14)",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A06A00"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0, marginTop: 2 }}
              >
                <path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <strong>Bawa General Transport</strong>
                <span style={{ color: "#4A5666" }}>Shop 17, Al Salami Street, Musafah M9, Abu Dhabi</span>
              </span>
            </div>
          </div>

          <div style={{ background: "#0E1B2C", color: "#FFFFFF", borderRadius: 12, padding: 28, display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "0.16em", textTransform: "uppercase", color: "#F5A400" }}>
              Urgent load?
            </span>
            <p style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 26, lineHeight: 1.15 }}>
              Skip the form — call or WhatsApp us now.
            </p>
            <a
              className="bgt-btn"
              href="tel:+971527492710"
              style={{
                alignSelf: "flex-start",
                marginTop: 6,
                background: "#F5A400",
                color: "#0E1B2C",
                textDecoration: "none",
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                padding: "12px 24px",
                borderRadius: 6,
                minHeight: 48,
                boxSizing: "border-box",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              +971 52 749 2710
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
