
export default function AboutClosing({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface-container-lowest pb-20 pt-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-r from-primary-container to-primary text-on-primary rounded-2xl p-10 lg:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight">Ready to Build Your Dream Battlestation?</h2>
            <p className="font-body-lg text-body-lg text-on-primary-container opacity-90 leading-relaxed">Choose from our pre-configured tournament series or configure your custom liquid-cooled rig part-by-part with full compatibility checks.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <a className="w-full sm:w-auto text-center bg-surface-container-lowest hover:bg-surface-container-low text-primary font-title-md text-title-md font-bold px-6 py-3.5 rounded-lg shadow-sm transition-all hover:shadow-md" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>Explore Custom Gaming PCs</a>
            <a className="w-full sm:w-auto text-center bg-transparent hover:bg-on-primary/10 text-on-primary font-title-md text-title-md font-semibold px-6 py-3.5 rounded-lg transition-colors" href="#contact-us" onClick={event => { event.preventDefault(); onContact(); }}>Contact Engineering Team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
