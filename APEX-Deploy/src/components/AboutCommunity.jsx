
export default function AboutCommunity({ onContact, onUnavailable }) {

  return (
    <section className="w-full bg-surface py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="font-label-sm text-label-sm text-primary font-bold tracking-widest uppercase">The Minds Behind APEX</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">Leadership & Lead Architects</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Hardware obsessives who live on competitive leaderboards and debug clock frequencies until 3 AM.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="rounded-lg overflow-hidden aspect-square bg-surface-container-high relative">
              <img className="w-full h-full object-cover" alt="Portrait of an experienced electronics hardware architect in clean modern tech apparel smiling warmly in a bright modern tech lab with components in soft focus background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMFjGeNx2cnx0404NlLbsO4HvLhBxZ5lOSGOduBbkPvjtYODG59pUHepMqFmcLKZP_j6_vheddztkEEP3apV-RW30hjL0tYAGyZMqOB8d9BscHKFJwssLYQJOcOG4z1tuOuujv48CIFOhKIyLJrO_mKWZk1i_FQh9pWh870uFAKLuv8kgUzQy6y6pGXRsXsb3quVaf6tKbqYOKDM-s85UkCazUauRbEipp5eUFMViK" />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-[10px] font-bold text-on-surface shadow-sm">VALORANT: Radiant</div>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">Marcus Vance</h4>
              <p className="font-label-md text-label-md text-primary font-semibold">Founder & Chief Architect</p>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Ex-semiconductor engineer with 12+ years in micro-architecture thermal profiling and motherboard topology.</p>
          </div>
          <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="rounded-lg overflow-hidden aspect-square bg-surface-container-high relative">
              <img className="w-full h-full object-cover" alt="Portrait of a professional female mechanical engineer looking confident in a clean high-tech testing laboratory with precision equipment and clean white surfaces" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWH14MMxiZojaqt7I5xHCGUcyXHigCgIJPaTdw2E3jvRtubNGF7LsIpR_S_tRUMXQhOGaQf08HZISU_uI1SDNQVlsFVuRxB8bykcDSetjkc6qa13siQkHvjDE3cbmtfF6fw2Lmp-yU96tkpBRRYoJ6MEUPmtBqdrPfgoYeuyfEsjZviQ4hPTW8s6r8zVrEeL30jXlQxA0A8CEM8MJhzoP7cp0BxRz02tCNG1ZU1BY-" />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-[10px] font-bold text-on-surface shadow-sm">CS2: Global Elite</div>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">Dr. Elena Rostova</h4>
              <p className="font-label-md text-label-md text-primary font-semibold">Lead Thermal Engineer</p>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Ph.D. in Fluid Dynamics. Designs our micro-channel copper cold plates and optimized push-pull radiator curves.</p>
          </div>
          <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="rounded-lg overflow-hidden aspect-square bg-surface-container-high relative">
              <img className="w-full h-full object-cover" alt="Portrait of a young male firmware software engineer with glasses in a daylight tech showroom holding a custom mechanical keyboard switch tester" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTAtxdEKwPxbKUyTJSm6vrYFD5CZSlZGMrm24h2Yfg9V7fMfrnA-P9TyYvxOBEMunfit3CWhLNpJr6S8TVHPGXGb1bbDf0961N-PaOmnnTX-XbV83VFMKqo3uLANgwhCSrDIS3QsbySMSuZjEAMFF70l-q_XoKoAlCNxWKM8d7Jw8wJEbayZQGUn2g6XHiKCdmWQmWm4aTfdUP3ZBuUCeMNflSNOrONIXFqKKN2BqA" />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-[10px] font-bold text-on-surface shadow-sm">APEX: Predator</div>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">Kenji Sato</h4>
              <p className="font-label-md text-label-md text-primary font-semibold">Head of Firmware & Peripherals</p>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Low-latency input specialist. Authored our proprietary sub-0.125ms debouncing algorithm for APEX switches.</p>
          </div>
          <div className="p-5 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="rounded-lg overflow-hidden aspect-square bg-surface-container-high relative">
              <img className="w-full h-full object-cover" alt="Portrait of an energetic customer support director with professional headset resting around neck in a bright collaborative tech customer lounge space" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcTQkd-wrEMfk8kAFxlDmhQ4sjGvboAGh-BDjpnOlGM2HMEdNiLm_fC_a_0fDlOOdXLOSdQUfTSPDjJwiV79DZjuNWrXc4QEkcTq__qJpc26lMZUeFPRUFplGFb5UWpMsiFsRaqMfzVuCfEr0N-HoOMLw3PoGWIoJ_xN-HMlcSUFbAS_LdDsHR8o67phxOg58wJQ5AP1abbiuN0gVceYC1eZSaPdUiHb5HD0uNNOcW" />
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-sm font-label-sm text-[10px] font-bold text-on-surface shadow-sm">Overwatch: Top 500</div>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">David Chen</h4>
              <p className="font-label-md text-label-md text-primary font-semibold">Concierge Support Director</p>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Oversees our Austin technical helpdesk and 24/7 Discord channel. Prioritizes zero-delay part replacements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
