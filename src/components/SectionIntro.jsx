function SectionIntro({ eyebrow, title, description, inverse = false }) {
  return (
    <div className="mb-8">
      <p className="rp-eyebrow text-xs font-semibold uppercase tracking-[0.2em]">{eyebrow}</p>
      <h2 className={`rp-section-title mt-2 ${inverse ? 'text-white' : ''}`}>
        {title}
      </h2>
      {description && <p className={`rp-subtitle mt-3 max-w-3xl ${inverse ? 'text-slate-200' : ''}`}>{description}</p>}
    </div>
  )
}

export default SectionIntro
