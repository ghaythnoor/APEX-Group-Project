function Footer({ onNavigate }) {
  return (
    <footer className="mt-12 bg-surface-container-low">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">APEX</p>
          <h3 className="mt-2 text-xl font-bold">APEX Gaming Store</h3>
          <p className="mt-3 text-sm text-on-surface-variant">
            Gaming hardware, precision peripherals and setup essentials.
          </p>
        </div>
        <div>
          <h4 className="text-base font-bold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
            <li><button onClick={() => onNavigate("gaming-pcs")}>Gaming PCs</button></li>
            <li><button onClick={() => onNavigate("gaming-accessories")}>Gaming Accessories</button></li>
            <li><button onClick={() => onNavigate("about-us")}>About Us</button></li>
            <li><button onClick={() => onNavigate("contact-us")}>Contact Us</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-base font-bold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
            <li>mahmoudfarran33@gmail.com</li>
            <li>yousefdabbas7@gmail.com</li>
            <li>support@apexgear.io</li>
            <li>+970 592749706</li>
            <li>Mon - Sat · 9AM - 8PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-surface-container-high py-4 text-center text-sm text-on-surface-variant">
        Copyright © 2026 APEX Gaming Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
