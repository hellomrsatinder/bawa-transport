const CARDS = [
  {
    href: "tel:+971527492710",
    label: "Call us",
    value: "+971 52 749 2710",
    icon: (
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
      </svg>
    ),
  },
  {
    href: "https://wa.me/971527492710",
    label: "WhatsApp",
    value: "Chat with our team",
    icon: (
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    ),
  },
  {
    href: "mailto:albawagentrans@gmail.com",
    label: "Email",
    value: "albawagentrans@gmail.com",
    icon: (
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

export default function ContactCards() {
  return (
    <section style={{ padding: "88px 0 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
        {CARDS.map((card) => (
          <a
            key={card.label}
            className="bgt-card"
            href={card.href}
            style={{ border: "1px solid #E3E8EE", borderRadius: 12, padding: 28, display: "flex", flexDirection: "column", gap: 12, textDecoration: "none", color: "#0E1B2C" }}
          >
            <span style={{ width: 52, height: 52, borderRadius: 10, background: "#0E1B2C", display: "flex", alignItems: "center", justifyContent: "center" }}>{card.icon}</span>
            <span style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 22, textTransform: "uppercase" }}>{card.label}</span>
            <span style={{ fontWeight: 600, fontSize: 17, overflowWrap: "anywhere" }}>{card.value}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
