const SERVICES = [
  {
    title: "Flatbed Transport",
    description:
      "Steel, timber, pipes, pallets and general cargo moved on open flatbed trailers, loaded and strapped securely.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 7h12v9H2z" />
        <path d="M14 10h4l3 3v3h-7z" />
        <circle cx="6.5" cy="18" r="2" />
        <circle cx="17.5" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Lowbed & Heavy Equipment",
    description: "Excavators, loaders, generators and other heavy machinery hauled on lowbed trailers with safe loading.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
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
    description: "Extendable trailers for beams, poles and long structural pieces, with route planning for oversized cargo.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18" />
        <path d="m7 8-4 4 4 4" />
        <path d="m17 8 4 4-4 4" />
      </svg>
    ),
  },
  {
    title: "Construction Materials",
    description: "Blocks, precast panels, rebar and site supplies delivered straight to your project, on the day you need them.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18v12H3z" />
        <path d="M3 12h18" />
        <path d="M9 6v6" />
        <path d="M15 12v6" />
      </svg>
    ),
  },
  {
    title: "Container Haulage",
    description: "20 ft and 40 ft containers moved between ports, warehouses, free zones and your site.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 7 9-4 9 4v10l-9 4-9-4z" />
        <path d="m3 7 9 4 9-4" />
        <path d="M12 11v10" />
      </svg>
    ),
  },
  {
    title: "Contract & Project Hauling",
    description: "Dedicated trucks and drivers on monthly or project contracts, scheduled around your site and your deadlines.",
    icon: (
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5A400" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6v3H9z" />
        <path d="M6 5h12v16H6z" />
        <path d="M9 11h6" />
        <path d="M9 15h4" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" style={{ background: "#F4F6F9", padding: "104px 0" }}>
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
              What we do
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
              Truck transport for every kind of load
            </h2>
          </div>
          <p style={{ margin: 0, color: "#4A5666", maxWidth: 420 }}>
            The right trailer, the right driver and a clear plan for each job — whether it is one urgent delivery or
            a long-term contract.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="bgt-card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E3E8EE",
                borderRadius: 10,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span style={{ width: 60, height: 60, borderRadius: 10, background: "#0E1B2C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {service.icon}
              </span>
              <h3
                style={{
                  margin: "4px 0 0",
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  fontWeight: 700,
                  fontSize: 26,
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                }}
              >
                {service.title}
              </h3>
              <p style={{ margin: 0, color: "#4A5666" }}>{service.description}</p>
              <a
                href="/services"
                style={{
                  marginTop: "auto",
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  fontWeight: 700,
                  fontSize: 17,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  minHeight: 44,
                }}
              >
                Learn more
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C98500" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
