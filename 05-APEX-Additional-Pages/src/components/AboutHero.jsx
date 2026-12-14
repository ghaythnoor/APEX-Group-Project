
export default function AboutHero({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface-container-lowest py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
              The APEX Philosophy
            </div>
            <h1 className="font-display text-display tracking-tight text-on-surface leading-tight">
              Engineering
              <span className="text-primary-container">Esports-Grade</span>
              Hardware for the Dedicated Competitor.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">Founded by competitive gamers and hardware engineers, APEX designs and delivers liquid-cooled battle stations, hand-tuned mechanical keyboards, and precision peripherals with zero bloatware and uncompromising thermal headroom.</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary px-6 py-3.5 rounded-lg font-title-md text-title-md font-semibold transition-all shadow-md hover:shadow-lg" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                <span>View Testing Protocols</span>
                <span className="material-symbols-outlined text-[18px]">biotech</span>
              </a>
              <a className="inline-flex items-center gap-2 bg-surface-container-low hover:bg-surface-container text-on-surface px-6 py-3.5 rounded-lg font-title-md text-title-md font-semibold transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Our ISO-9001 Facility</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-high aspect-[4/3] group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Modern ultra-clean white gaming hardware laboratory and assembly cleanroom showing certified engineers in antistatic gear inspecting high-end custom liquid-cooled PC rigs under clinical bright daylight studio illumination with subtle blue accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn3Vdv6BqEVxyHpRUxRSutwhJY3KTpVkTOl4nUcDgMLyiYjyWehe1ljd7-hoN0zNEsD7Z3x_aK0rKsOLSUZSnWhF1QuKHhVJJLYnqKcTCW2G4kw0-ZZ-yH5rLNxUIKE76w4JGARtLPKCNIJm5piv1jZTTnsZajZJJuwgbfWi99KGvxVExtdiSepSUT4vK3EbXziHq-g9Zb8RBae4_Xw4UubbXulaqxazDyBTz4lYnZ" />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-on-primary space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    Austin Facility Lab A
                  </div>
                  <p className="font-title-md text-title-md font-semibold text-inverse-on-surface">Precision cleanroom bench assembly & stress certification.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-surface-container-low rounded-2xl shadow-sm">
          <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm space-y-1">
            <div className="font-display text-headline-lg text-primary-container font-extrabold tracking-tight">45,000+</div>
            <div className="font-title-md text-title-md text-on-surface font-semibold">Battlestations Shipped</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Globally deployed to competitive arenas.</p>
          </div>
          <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm space-y-1">
            <div className="font-display text-headline-lg text-secondary font-extrabold tracking-tight">0.02%</div>
            <div className="font-title-md text-title-md text-on-surface font-semibold">RMA Defect Rate</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Industry lowest through rigorous validation.</p>
          </div>
          <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm space-y-1">
            <div className="font-display text-headline-lg text-primary-container font-extrabold tracking-tight">72-Hour</div>
            <div className="font-title-md text-title-md text-on-surface font-semibold">In-House Stress Test</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Continuous Prime95 & Furmark burn-in.</p>
          </div>
          <div className="p-4 bg-surface-container-lowest rounded-xl shadow-sm space-y-1">
            <div className="font-display text-headline-lg text-on-surface font-extrabold tracking-tight">100%</div>
            <div className="font-title-md text-title-md text-on-surface font-semibold">Non-Proprietary Parts</div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Standard form-factors, fully modular upgrades.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
