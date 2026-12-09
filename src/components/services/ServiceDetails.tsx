const SERVICES = [
  {
    title: "Flatbed Transport",
    description: "Open flatbed trailers for general and construction cargo, loaded from the side or top and strapped securely.",
    typicalLabel: "Typical loads:",
    typical: "steel, timber, pipes, pallets, bagged materials",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 7h12v9H2z" />
        <path d="M14 10h4l3 3v3h-7z" />
        <circle cx="6.5" cy="18" r="2" />
        <circle cx="17.5" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Lowbed & Heavy Equipment",
    description: "Low-deck trailers for tall and heavy machinery, with careful loading, chaining and site-to-site moves.",
    typicalLabel: "Typical loads:",
    typical: "excavators, loaders, rollers, generators, plant",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 16h20" />
        <path d="M5 16V9h6l2 3h4v4" />
        <path d="M11 9V5h-3" />
        <circle cx="6" cy="19" r="1.6" />
        <circle cx="18" cy="19" r="1.6" />
      </svg>
    ),
  },
  {
    title: "Long & Oversized Loads",
    description: "Extendable trailers and planned routes for cargo that is longer or wider than a standard trailer.",
    typicalLabel: "Typical loads:",
    typical: "steel beams, poles, piles, long structural parts",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18" />
        <path d="m7 8-4 4 4 4" />
        <path d="m17 8 4 4-4 4" />
      </svg>
    ),
  },
  {
    title: "Construction Materials",
    description: "Scheduled deliveries straight to site, timed around your crew and your site's access rules.",
    typicalLabel: "Typical loads:",
    typical: "blocks, precast panels, rebar, scaffolding, site supplies",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18v12H3z" />
        <path d="M3 12h18" />
        <path d="M9 6v6" />
        <path d="M15 12v6" />
      </svg>
    ),
  },
  {
    title: "Container Haulage",
    description: "20 ft and 40 ft containers moved between ports, free zones, warehouses and your site.",
    typicalLabel: "Typical loads:",
    typical: "import / export containers, storage containers",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 7 9-4 9 4v10l-9 4-9-4z" />
        <path d="m3 7 9 4 9-4" />
        <path d="M12 11v10" />
      </svg>
    ),
  },
  {
    title: "Contract & Project Hauling",
    description: "Dedicated trucks and drivers on monthly or project contracts, with one contact for the whole job.",
    typicalLabel: "Best for:",
    typical: "contractors, factories and traders with regular loads",
    icon: (
      <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6v3H9z" />
        <path d="M6 5h12v16H6z" />
        <path d="M9 11h6" />
        <path d="M9 15h4" />
      </svg>
    ),
  },
];

export default function ServiceDetails() {
  return (
    <section style={{ padding: "104px 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 48 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 640 }}>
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
              What we move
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
              Six ways we keep your project moving
            </h2>
          </div>
          <p style={{ margin: 0, color: "#4A5666", maxWidth: 420 }}>
            Not sure which truck you need? Tell us the load and we&apos;ll recommend the right trailer.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: 24 }}>
          {SERVICES.map((service) => (
            <article key={service.title} className="bgt-card" style={{ border: "1px solid #E3E8EE", borderRadius: 12, padding: 36, display: "flex", gap: 24, flexWrap: "wrap" }}>
              <span style={{ width: 72, height: 72, flexShrink: 0, borderRadius: 12, background: "#0E1B2C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {service.icon}
              </span>
              <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 28, textTransform: "uppercase", lineHeight: 1.1 }}>
                  {service.title}
                </h3>
                <p style={{ margin: 0, color: "#4A5666" }}>{service.description}</p>
                <p style={{ margin: 0, fontSize: 15 }}>
                  <strong>{service.typicalLabel}</strong> <span style={{ color: "#4A5666" }}>{service.typical}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
