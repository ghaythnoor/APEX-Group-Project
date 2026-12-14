
export default function AboutBreadcrumb({ onContact, onUnavailable }) {

  return (
    <div className="w-full bg-surface-container-low/60">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
        <a className="hover:text-primary transition-colors flex items-center gap-1" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
          <span className="material-symbols-outlined text-[16px]">home</span>
          Home
        </a>
        <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
        <span>Company</span>
        <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
        <span className="text-on-surface font-semibold">About APEX</span>
      </div>
    </div>
  );
}
