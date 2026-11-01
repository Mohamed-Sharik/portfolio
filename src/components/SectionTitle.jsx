export default function SectionTitle({ label, index, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center'
  return (
    <div className={`mb-16 ${isCenter ? 'text-center' : 'text-left'}`}>
      <div className={`flex items-center gap-3 mb-4 ${isCenter ? 'justify-center' : ''}`}>
        {index && (
          <span className="font-mono text-xs text-primary-dark dark:text-primary-light tabular">{index}</span>
        )}
        <span className="w-8 h-px bg-primary/50" />
        <span className="annotation">{label}</span>
      </div>
      <h2 className="font-display text-4xl sm:text-5xl font-medium text-ink-900 dark:text-paper-100 tracking-tight leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-ink-500 dark:text-paper-300/70 text-sm sm:text-base ${isCenter ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
