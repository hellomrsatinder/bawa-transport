"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How do I get a quote?",
    a: "Call or WhatsApp us on +971 52 749 2710, email albawagentrans@gmail.com, or fill in the form on our Contact page. Tell us what you are moving, from where, to where and when, and we will send you a price and pickup time.",
  },
  {
    q: "Which truck or trailer do I need?",
    a: "Share the size and weight of your load and we will recommend the right option — flatbed, lowbed, extendable or container trailer.",
  },
  {
    q: "Can you move oversized or heavy loads?",
    a: "Yes. We use lowbed and extendable trailers for heavy and long cargo and plan the route around the size, weight and site access.",
  },
  {
    q: "Do you offer long-term contracts?",
    a: "Yes. We provide dedicated trucks and drivers on monthly or project contracts, with one point of contact for the whole job.",
  },
  {
    q: "Which areas do you cover?",
    a: "We deliver across the UAE. Get in touch with your pickup and drop-off locations and we will confirm availability.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section style={{ padding: "104px 0" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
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
            FAQ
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
            Common questions
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E3E8EE" }}>
          {FAQS.map((faq, i) => {
            const open = i === openIdx;
            return (
              <div key={faq.q} style={{ borderBottom: "1px solid #E3E8EE" }}>
                <button
                  className="bgt-faq"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: 0,
                    cursor: "pointer",
                    textAlign: "left",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                    padding: "22px 8px",
                    minHeight: 64,
                    fontFamily: "var(--font-barlow-condensed), sans-serif",
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#0E1B2C",
                    textTransform: "uppercase",
                    letterSpacing: "0.02em",
                  }}
                >
                  <span>{faq.q}</span>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      flexShrink: 0,
                      borderRadius: "50%",
                      background: open ? "#F5A400" : "#F4F6F9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0E1B2C"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transform: open ? "rotate(180deg)" : "none" }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
                {open && <p style={{ margin: 0, padding: "0 56px 24px 8px", color: "#4A5666", fontSize: 17 }}>{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
