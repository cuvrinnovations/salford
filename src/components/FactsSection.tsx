'use client';

export default function FactsSection() {
  const facts = [
    { number: '350 kW', label: 'EV Supergrids' },
    { number: '4.0 Acres', label: 'Highway Plazas' },
    { number: '30–60 Days', label: 'Factory Delivery' },
    { number: '80%', label: 'Women Workforce' },
  ];

  return (
    <section id="facts" className="relative w-full overflow-hidden py-24 md:py-32 bg-black">
      {/* Background with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('/assets/nh66_aerial.jpg')",
          filter: 'grayscale(100%) brightness(0.25)',
        }}
      />
      <div className="absolute inset-0 bg-black/85 z-0" />

      {/* Facts Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 text-center">
          {facts.map((fact, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="facts-counter-number text-white">{fact.number}</div>
              <div className="the-line the-line-facts" />
              <span className="facts-counter-title text-[#ff264a]">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
