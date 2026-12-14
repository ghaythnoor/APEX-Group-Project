
export default function AboutCallToAction({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface-container-lowest py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="p-8 lg:p-12 bg-surface-container-low rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-4 max-w-xl">
            <span className="font-label-sm text-label-sm text-primary font-bold tracking-widest uppercase">Visit Our Integration Facility</span>
            <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Experience Cleanroom Assembly Firsthand</h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Visiting Austin? Book an appointment to tour our anechoic testing chamber, discuss custom liquid loop projects directly with Marcus and Elena, and pick up your system in person.</p>
            <div className="flex items-center gap-6 pt-2 font-body-sm text-body-sm text-on-surface">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
                <span>1020 Apex Way, Austin, TX 78701</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]">schedule</span>
                <span>Mon-Fri: 9am - 6pm CST</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-96 shrink-0">
            <div className="w-full h-48 rounded-xl shadow-md bg-surface-container-highest overflow-hidden relative" data-location="Austin, Texas">
              <div className="absolute inset-0 flex items-center justify-center bg-surface-container/60 backdrop-blur-xs">
                <div className="px-4 py-2 bg-surface-container-lowest text-on-surface rounded-lg shadow-sm font-label-md text-label-md flex items-center gap-2 font-bold">
                  <span className="material-symbols-outlined text-error text-[18px]">pin_drop</span>
                  APEX Integration Austin
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
