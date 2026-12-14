function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      {eyebrow ? <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p> : null}
      <h2 className="text-2xl font-bold text-on-surface sm:text-3xl">{title}</h2>
      {description ? <p className="mt-2 max-w-3xl text-sm text-on-surface-variant sm:text-base">{description}</p> : null}
    </div>
  );
}

export default SectionTitle;
