export default function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <span className="text-xs font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
