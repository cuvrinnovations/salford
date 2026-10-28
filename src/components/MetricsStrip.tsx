'use client';

export default function MetricsStrip() {
  const metrics = [
    { value: 'GOVT. OF INDIA', label: 'Statutory MSCS Charter', sub: 'Ministry of Cooperation • Reg: 1691/2026' },
    { value: 'NH-66 SPINE', label: 'Highway City Division', sub: '5 Standardized 4-acre mobility hubs' },
    { value: '30–60 DAYS', label: 'Smart Modular Division', sub: 'Precision steel factory-built homes' },
    { value: '80% WOMEN', label: 'Workforce Mission', sub: '5,000 skilled manufacturing jobs by 2035' },
  ];

  return (
    <section id="initiatives" className="relative w-full bg-black border-y border-[#1F1F1F] py-12 sm:py-16 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#1F1F1F]">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-center ${
                idx > 0 ? 'pt-6 lg:pt-0 lg:pl-8' : ''
              }`}
            >
              <span className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight font-mono">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm font-bold text-neutral-200 mt-2 uppercase tracking-wider">
                {item.label}
              </span>
              <span className="text-xs text-neutral-500 mt-0.5">
                {item.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Minimal Statutory Footer Tag */}
        <div className="mt-8 pt-6 border-t border-[#181818] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
          <span>SALFORD MULTI-STATE HOUSING AND CONSTRUCTION COOPERATIVE SOCIETY LIMITED</span>
          <span className="text-neutral-400">REGISTRATION: MSCS/CR/1691/2026 • WE BUILD TRUST</span>
        </div>
      </div>
    </section>
  );
}
