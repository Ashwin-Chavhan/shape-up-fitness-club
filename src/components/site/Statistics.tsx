import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQuery } from "@tanstack/react-query";
import { publicStatsQ } from "@/lib/queries";

function format(n: number, suffix: string, prefix: string) {
  if (n >= 1000) return `${prefix}${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K${suffix}`;
  return `${prefix}${Math.round(n)}${suffix}`;
}

export function Statistics() {
  const ref = useRef<HTMLElement>(null);
  const { data = [] } = useQuery(publicStatsQ());

  useEffect(() => {
    if (!data.length) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.value);
        const suffix = el.dataset.suffix ?? "";
        const prefix = el.dataset.prefix ?? "";
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target, duration: 2, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.textContent = format(obj.n, suffix, prefix); },
        });
      });
    }, ref);
    return () => { ctx.revert(); ScrollTrigger.refresh(); };
  }, [data]);

  if (!data.length) return null;
  return (
    <section ref={ref} className="relative py-24 md:py-32 border-y border-border bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 divide-x divide-border">
          {data.map((s, i) => (
            <div key={s.id} className={`px-2 md:px-6 ${i === 0 ? "lg:border-l-0" : ""}`}>
              <p className="stat-num font-display text-5xl md:text-7xl text-gradient-ember" data-value={s.value} data-suffix={s.suffix ?? ""} data-prefix={s.prefix ?? ""}>0</p>
              <p className="mt-3 text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
