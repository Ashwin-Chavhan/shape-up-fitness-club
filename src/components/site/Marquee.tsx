/**
 * Scrolling brand marquee — separates major sections with a touch of motion.
 */
export function Marquee() {
  const items = ["STRENGTH", "DISCIPLINE", "COMMUNITY", "RECOVERY", "PERFORMANCE", "LONGEVITY"];
  return (
    <div className="relative py-10 border-y border-border bg-[var(--background)] overflow-hidden">
      <div className="marquee-track">
        {[...Array(2)].map((_, k) => (
          <div key={k} className="flex items-center gap-16 shrink-0">
            {items.map((w) => (
              <span key={`${k}-${w}`} className="flex items-center gap-16">
                <span className="font-display text-5xl md:text-7xl text-stroke">{w}</span>
                <span className="h-2 w-2 rounded-full bg-[var(--ember)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
