
export default function AboutStandards({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="font-label-sm text-label-sm text-primary font-bold tracking-widest uppercase">The APEX Standard</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Why Dedicated Gamers Trust Our Builds</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">We reject cut corners, OEM shortcuts, and hidden telemetry to provide authentic high-tier engineering.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-[26px]">handyman</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface font-bold">Hand-Built by Certified Master Builders</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Every rig is individually assembled, cables combed with millimeter perfection, and signed off with an authenticated build certificate from a lead technician.</p>
            <div className="pt-2">
              <span className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">Individually Signed</span>
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-error">
              <span className="material-symbols-outlined text-[26px]">thermostat</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface font-bold">72-Hour Rigorous Prime95 Stress Testing</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Zero system ships without passing our multi-point burn-in protocol: 100% GPU/CPU thermal load, memory parity sweeps, and power delivery validation.</p>
            <div className="pt-2">
              <span className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">100% Thermal Verified</span>
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[26px]">clean_hands</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface font-bold">Zero-Bloatware Pure OS Installation</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Pure Microsoft Windows installation with only critical hardware firmware and drivers. Absolutely no trial antivirus, sponsored browsers, or background bloat.</p>
            <div className="pt-2">
              <span className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">Clean OS Guarantee</span>
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-[26px]">support_agent</span>
            </div>
            <h3 className="font-title-md text-title-md text-on-surface font-bold">2-Year Warranty & Direct Pro Tech Support</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Comprehensive parts and labor coverage backed by real US-based PC builders and overclockers via phone and dedicated private Discord channels.</p>
            <div className="pt-2">
              <span className="px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">US-Based Specialists</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
