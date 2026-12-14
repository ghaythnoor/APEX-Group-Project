import useContactForm from "../hooks/useContactForm.js";
import ContactForm from "../components/ContactForm.jsx";
export default function ContactUs({ onUnavailable }) {
  const contact = useContactForm();
  const { success, error, ticket } = contact;
  return (
    <main className="w-full bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <section className="max-w-7xl mx-auto px-6 py-6 w-full">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant mb-6">
            <a className="hover:text-primary transition-colors flex items-center gap-1" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
              <span className="material-symbols-outlined text-[16px]">home</span>
              Home
            </a>
            <span className="opacity-40">/</span>
            <a className="hover:text-primary transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>Customer Support</a>
            <span className="opacity-40">/</span>
            <span className="text-on-surface font-semibold">Contact Us</span>
          </nav>
          <div className="relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 sm:p-12 shadow-sm mb-10">
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm uppercase tracking-wider rounded-md font-bold">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  24/7 Concierge Hardware Support
                </span>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/30 text-on-secondary-container font-label-sm text-label-sm font-semibold rounded-full shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
                  </span>
                  <span>Live Technician Desk: ONLINE (Avg response time: 2 mins)</span>
                </div>
              </div>
              <h1 className="font-display text-display tracking-tight text-on-surface">Contact Us</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">Have questions about custom PC builds, order tracking, component compatibility, or technical warranty service? Speak directly with our certified PC technicians.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[24px]">call</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">Toll-Free Phone Direct</div>
                      <div className="font-title-md text-title-md text-on-surface font-bold mt-0.5">+1 (800) 555-APEX</div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                        Mon–Fri: 8:00 AM – 8:00 PM EST
                        <br />
                        Sat: 10:00 AM – 6:00 PM EST
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <a className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md rounded-md transition-colors" href="tel:+18005552739">
                          <span className="material-symbols-outlined text-[16px]">phone_forwarded</span>
                          Call Lab Desk
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[24px]">mark_email_read</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">Priority Email Queue</div>
                      <div className="font-title-md text-title-md text-on-surface font-bold mt-0.5 truncate">support@apexgear.io</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">orders@apexgear.io</div>
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm rounded-md">
                        <span className="material-symbols-outlined text-[14px] text-secondary">bolt</span>
                        Guaranteed reply within 4 business hours
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[24px]">forum</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">Real-Time Discord Channel</div>
                      <div className="font-title-md text-title-md text-on-surface font-bold mt-0.5">discord.gg/apexgear</div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Connect instantly with over 45,000 rig builders, active hardware modders, and live ticket bots.</p>
                      <div className="mt-3">
                        <a className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low hover:bg-primary-container hover:text-on-primary text-primary font-label-md text-label-md rounded-md transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                          <span className="material-symbols-outlined text-[16px]">groups</span>
                          Join Community Discord
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">domain</span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">Integration Facility & HQ</h3>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Bellevue Technology Corridor</p>
                  </div>
                </div>
                <div className="bg-surface-container-low rounded-lg p-4 font-body-sm text-body-sm text-on-surface space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">pin_drop</span>
                    <span>100 Tech Park Way, Building B, Bellevue, WA 98004, United States</span>
                  </div>
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">schedule</span>
                    <div>
                      <div>Mon – Fri: 8:00 AM – 7:00 PM PST</div>
                      <div>Saturday: 9:00 AM – 4:00 PM PST</div>
                      <div>Sunday: Closed (Monitoring active)</div>
                    </div>
                  </div>
                </div>
                <div className="relative rounded-lg overflow-hidden h-44 shadow-sm bg-surface-container">
                  <div className="w-full h-full bg-cover bg-center" data-location="100 Tech Park Way, Bellevue, WA 98004" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9saZjPfoI0hq4tImLJlYxHFZuibM6NzGHx9A4gAZRRtKTdjTqIphcF9tIp8p_2V7y98TUWRoe-Tk4BnJnjnTk5htcs2ovnwt1frwKrbxUJlYLDIaSY3gx5-G69yiI403mQ-r9gowJbqijC6AOhei62qBmw0bweuZPbla4VuOrNEfmHK0ZqftjCmZlJYumaR6XF7MyRGWKxe9xE2i-ElgDmsqplas1pAXwLNDAxA44')" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                    <a className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-lowest text-primary font-label-md text-label-md rounded-md hover:bg-surface-container-low transition-colors shadow" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                      <span className="material-symbols-outlined text-[16px]">directions</span>
                      Get Driving Directions
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
                <div className="font-title-md text-title-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary">share</span>
                  Social Hardware Network
                </div>
                <div className="grid grid-cols-2 gap-3 font-label-md text-label-md">
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-primary">tag</span>
                      <span className="text-on-surface">Twitter / X</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">128K</span>
                  </a>
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-error">smart_display</span>
                      <span className="text-on-surface">YouTube</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">340K</span>
                  </a>
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-primary">photo_camera</span>
                      <span className="text-on-surface">Instagram</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">94K</span>
                  </a>
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">live_tv</span>
                      <span className="text-on-surface">Twitch</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">52K</span>
                  </a>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-3">
                <div className="font-title-md text-title-md text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary">quick_reference</span>
                  Fast Self-Service Portals
                </div>
                <div className="flex flex-col gap-2 font-body-sm text-body-sm">
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-primary">local_shipping</span>
                      Track an Existing APEX Order
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
                  </a>
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-primary">assignment_return</span>
                      Submit a Warranty / RMA Claim
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
                  </a>
                  <a className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-primary">memory</span>
                      BIOS & Thermal Tuning Guides
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-outline">chevron_right</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-surface-container-lowest rounded-xl p-8 sm:p-10 shadow-sm">
                <div className="flex items-center justify-between pb-6 mb-6">
                  <div>
                    <h2 className="font-headline-md text-headline-md text-on-surface">Send an Inquiry or Support Request</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Our certified hardware specialists review every submission within standard lab hours.</p>
                  </div>
                  <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-surface-container-high text-primary">
                    <span className="material-symbols-outlined text-[28px]">contact_support</span>
                  </div>
                </div>
                <ContactForm {...contact} onUnavailable={onUnavailable} />
              </div>
            </div>
          </div>
          <div className="pt-4 pb-12">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">The APEX Support Guarantee</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Built by system architects who care about frame rates and silicon stability as much as you do.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">engineering</span>
                </div>
                <div>
                  <h4 className="font-title-md text-title-md text-on-surface mb-1">No Outsourced Call Centers</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">You speak directly to hands-on PC builders and thermal engineers who assemble and benchmark high-end hardware every day.</p>
                </div>
                <div className="mt-auto flex items-center gap-1.5 text-secondary font-label-sm text-label-sm font-semibold">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Certified Bench Technicians
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">swap_horizontal_circle</span>
                </div>
                <div>
                  <h4 className="font-title-md text-title-md text-on-surface mb-1">Expedited RMA Turnaround</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Advance replacement components and diagnostic testing dispatches within 24 hours to minimize gaming and workflow downtime.</p>
                </div>
                <div className="mt-auto flex items-center gap-1.5 text-secondary font-label-sm text-label-sm font-semibold">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  24-Hour Cross-Ship Policy
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">all_inclusive</span>
                </div>
                <div>
                  <h4 className="font-title-md text-title-md text-on-surface mb-1">Lifetime Technical Assistance</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Enjoy lifetime phone, email, and Discord technical support for upgrades, diagnostics, and overclocking on all custom APEX rigs.</p>
                </div>
                <div className="mt-auto flex items-center gap-1.5 text-secondary font-label-sm text-label-sm font-semibold">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Zero Expiration Support
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
