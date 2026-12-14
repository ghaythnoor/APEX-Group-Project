
export default function AboutTeam({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface-container-lowest py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-label-sm text-label-sm text-secondary font-bold tracking-widest uppercase">Austin Headquarters</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Our Precision Integration Center</h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Located in Austin, TX, our facility brings clinical-grade assembly lines together with high-precision acoustic and thermal measurement rigs. Every build is treated like a competitive athlete's primary tool.</p>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-low rounded-xl flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest text-primary rounded-lg shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[24px]">graphic_eq</span>
                </div>
                <div className="space-y-1">
                  <div className="font-title-md text-title-md font-semibold text-on-surface">Acoustic Anechoic Chamber (&#60;24 dBA)</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Fan curves are acoustic-profiled to eliminate coil whine and turbulence at full load.</p>
                </div>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest text-error rounded-lg shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[24px]">solar_power</span>
                </div>
                <div className="space-y-1">
                  <div className="font-title-md text-title-md font-semibold text-on-surface">FLIR Thermal Imaging Audit</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">VRM power stages and Gen5 M.2 SSD heatsinks scanned under heavy sustained read/write cycles.</p>
                </div>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl flex items-start gap-4">
                <div className="p-2 bg-surface-container-lowest text-secondary rounded-lg shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[24px]">package_2</span>
                </div>
                <div className="space-y-1">
                  <div className="font-title-md text-title-md font-semibold text-on-surface">InstaDrop Custom Foam Packaging</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Expanding interior foam braces graphics cards and CPU coolers against extreme courier handling.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-surface-container relative group">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Modern high precision laboratory showing FLIR thermal imaging camera auditing a glowing liquid cooled gaming PC motherboard VRMs with heat maps on monitor displays in daylight testing facility" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpdL0OhIVhzs7Z2-ERmmusnJfjrnL0QMvrzhrKKaXz2DwehdURPHSWj6cN3XTOJ03D53C2Xxa6DiZnmaTQ8oWWheMxwlxQsKd5oT3H5CV_QLHeGoFEEaCjfI0-04Pd6i4Fly0W765jkbatyB5lOvS1BorBI5TgYubPhy3mYys2zRnWOMwvsro2cKydJD4HDSmgLu0cTrS935aLOaraK9rY9rivLUyHqRsPit0mbPs2" />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-inverse-surface/90 to-transparent text-inverse-on-surface font-title-md text-body-sm">FLIR Thermal VRM Diagnostic Station</div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-surface-container relative group sm:translate-y-8">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Skilled PC builder in clean anti-static wristband carefully routing braided modular power supply cables into an open white architectural computer case under bright crisp LED desk task lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADkDiX6aEtB58LnbfYcKrMmi03damD0QPazFZosb6aYPUDZpKRmHiVLYYuQ4Lca_Ho0bWUdksNPCkxXbXL-2dSq8zhcSZGITW1o5bCwNmqOIier3num3S0rMW2Ce3ApRtiEZZjZ1wNW8SpqZDPHvCZNQTyVxKqZoyVcVJ-gFgEH3FUHdS0TljPHyVEnOVdQA5vhUy6S9EUJob9A_DkF5BJIpMoh7fBlOMirn5Cbzl" />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-inverse-surface/90 to-transparent text-inverse-on-surface font-title-md text-body-sm">Clean Cable Combing & Tension Testing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
