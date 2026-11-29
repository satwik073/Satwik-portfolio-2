/**
 * The footer's atmosphere without repeating its photo: soft morning-haze
 * gradients (sage, mist-blue, warm light) that melt into the cream page.
 *  - "top"    : light pooling from the top edge (page heroes)
 *  - "bottom" : haze rising from the bottom edge (home profile panel)
 * Pure CSS — no image request.
 */
export default function Haze({ from = 'top', className = '' }: { from?: 'top' | 'bottom'; className?: string }) {
  const top = from === 'top'
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 ${className}`}
      style={{
        background: top
          ? `radial-gradient(60% 70% at 18% 0%, var(--haze-sage), transparent 70%),
             radial-gradient(55% 65% at 82% 5%, var(--haze-mist), transparent 70%),
             radial-gradient(40% 50% at 50% 0%, var(--haze-warm), transparent 75%)`
          : `radial-gradient(70% 60% at 15% 100%, var(--haze-sage), transparent 70%),
             radial-gradient(60% 55% at 85% 100%, var(--haze-mist), transparent 70%),
             radial-gradient(45% 40% at 50% 100%, var(--haze-warm), transparent 75%)`,
      }}
    />
  )
}
