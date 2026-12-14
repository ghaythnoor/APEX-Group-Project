
export default function AboutStory({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="font-label-sm text-label-sm text-primary font-bold tracking-widest uppercase">Origin & Milestones</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Our Story: From Frustrated Players to Hardware Innovators</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">In early 2020, our founders were competitive tournament players fed up with mainstream commercial prebuilts: proprietary motherboards that blocked upgrades, cheap single-channel RAM, non-standard power plugs, and factory software loaded with commercial bloatware that introduced micro-stutters in mid-game clutch rounds. We converted a garage workshop into a high-standard prototyping lab with one mission: building systems we would personally take to a LAN championship without hesitation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-md text-primary-container font-extrabold">2020</span>
                <span className="material-symbols-outlined text-outline-variant text-[24px]">home_repair_service</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">The Garage Lab</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Founded in Austin, Texas. Hand-building custom liquid loops and individually de-lidding processors for local LAN teams and semi-pro competitors.</p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 font-label-sm text-label-sm font-bold text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Bootstrap Phase Complete
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-md text-primary-container font-extrabold">2022</span>
                <span className="material-symbols-outlined text-outline-variant text-[24px]">verified_user</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Zero-Bloatware Charter</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Pioneered the industry's first Zero-Bloatware Guarantee: pure Windows installation, strictly vetted firmware, and custom BIOS tuning without trialware.</p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 font-label-sm text-label-sm font-bold text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              10,000 Systems Reached
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-md text-primary-container font-extrabold">2024</span>
                <span className="material-symbols-outlined text-outline-variant text-[24px]">precision_manufacturing</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">ISO-9001 Austin Center</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Commissioned our dedicated 25,000 sq.ft. cleanroom integration center, equipped with sound isolation chambers and automated thermal telemetry sensors.</p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 font-label-sm text-label-sm font-bold text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Certified ISO Facility
            </div>
          </div>
          <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-md text-primary-container font-extrabold">2025</span>
                <span className="material-symbols-outlined text-outline-variant text-[24px]">military_tech</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Esports Partner Tier</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Designated as the official mainstage tournament hardware partner for elite international tactical shooter leagues and tier-1 collegiate arenas.</p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 font-label-sm text-label-sm font-bold text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Tournament Official Gear
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
