export default function SectionTitle({ label, index, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center'
  return (
    <div className={`mb-10 sm:mb-16 ${isCenter ? 'text-center' : 'text-left'}`}>
      <div
        className={`inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-slate-100 dark:bg-surface-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        {index && (
          <span className="text-primary dark:text-primary-light font-semibold tabular">{index}</span>
        )}
        {index && <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />}
        <span>{label}</span>
      </div>
      <h2 className="text-[clamp(1.5rem,5.5vw,2.25rem)] sm:text-4xl font-display font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2.5 sm:mt-3 text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed ${
            isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
