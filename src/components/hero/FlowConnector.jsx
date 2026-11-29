/**
 * Animated SVG Connector — renders a dashed line with a travelling pulse dot
 * between architecture nodes to signal active runtime data flow.
 */
export default function FlowConnector({ active }) {
  return (
    <div className="flex justify-center items-center h-4 my-0.5 relative" aria-hidden="true">
      <svg width="2" height="16" viewBox="0 0 2 16" fill="none" className="overflow-visible">
        {/* Static dashed track */}
        <line
          x1="1" y1="0" x2="1" y2="16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          className="text-slate-300 dark:text-slate-700"
        />
        {/* Travelling pulse dot — only animates on the active connector */}
        {active && (
          <circle r="2.5" cx="1" fill="currentColor" className="text-primary dark:text-primary-light">
            <animateMotion
              dur="0.9s"
              repeatCount="indefinite"
              path="M0,0 L0,16"
            />
          </circle>
        )}
      </svg>
    </div>
  )
}
