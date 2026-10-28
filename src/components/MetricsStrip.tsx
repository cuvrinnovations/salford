'use client';

export default function MetricsStrip() {
  const metrics = [
    { value: '350 kW', label: 'Liquid-Cooled DC Charging', sub: 'Sub-18 min recharge' },
    { value: '4.0 ACRE', label: 'Standardized Campus', sub: 'Integrated wayside plazas' },
    { value: '5 HUBS', label: 'NH-66 Greenfield Spine', sub: 'Every 80 km interval' },
    { value: '100%', label: 'Clean Solar Powered', sub: 'On-site rooftop microgrid' },
  ];

  return (
    <section className="relative w-full bg-black border-y border-[#1F1F1F] py-8 sm:py-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#1F1F1F]">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-center ${
                idx > 0 ? 'pt-6 lg:pt-0 lg:pl-8' : ''
              }`}
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-mono">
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
          <span>GOVERNMENT OF INDIA STATUTORY CHARTER • MINISTRY OF COOPERATION</span>
          <span className="text-neutral-400">REGISTRATION: MSCS/CR/1691/2026</span>
        </div>
      </div>
    </section>
  );
}
