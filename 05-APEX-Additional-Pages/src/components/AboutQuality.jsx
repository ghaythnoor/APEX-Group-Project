
export default function AboutQuality({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface-container-lowest py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 lg:p-10 bg-surface-container-low rounded-2xl space-y-6 relative overflow-hidden shadow-sm">
            <div className="w-14 h-14 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-[30px]">track_changes</span>
            </div>
            <div className="space-y-2">
              <span className="font-label-sm text-label-sm font-bold uppercase tracking-widest text-primary">Core Purpose</span>
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Our Mission</h3>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">Deliver tournament-ready, hand-calibrated hardware that gives every player an authentic competitive edge without paying bloated marketing markups or suffering artificial platform lock-ins.</p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
                <span>100% transparent itemized bill-of-materials</span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
                <span>Factory memory timings tuned for minimal latency</span>
              </div>
            </div>
          </div>
          <div className="p-8 lg:p-10 bg-surface-container rounded-2xl space-y-6 relative overflow-hidden shadow-sm">
            <div className="w-14 h-14 rounded-xl bg-secondary text-on-secondary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-[30px]">visibility</span>
            </div>
            <div className="space-y-2">
              <span className="font-label-sm text-label-sm font-bold uppercase tracking-widest text-secondary">The Future</span>
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">Our Vision</h3>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">Set the global benchmark for transparent, modular, and sustainable gaming computing where every customer owns standard, upgradeable technology engineered to last for generations of gameplay.</p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                <span>Zero planned obsolescence or non-standard motherboard headers</span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                <span>100% recyclable, high-density molded pulp transit packaging</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
