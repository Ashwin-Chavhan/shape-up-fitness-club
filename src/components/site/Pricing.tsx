import { useReveal } from "@/lib/use-reveal";
import { Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { publicPricingQ } from "@/lib/queries";

const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;

export function Pricing() {
  const ref = useReveal<HTMLElement>();
  const { data = [] } = useQuery(publicPricingQ());
  return (
    <section ref={ref} id="pricing" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="reveal-y eyebrow">Membership</p>
          <h2 className="reveal-y mt-4 display-lg">One floor. Three<br /><span className="text-gradient-ember">ways in.</span></h2>
          <p className="reveal-y mt-6 text-muted-foreground leading-relaxed">Transparent pricing. No initiation fees. Cancel anytime after 90 days.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {data.map((p) => (
            <article key={p.id} className={`reveal-y relative rounded-[2rem] p-8 md:p-10 flex flex-col ${p.highlighted ? "bg-gradient-to-b from-[var(--ember)]/15 to-[var(--surface-elevated)] border border-[var(--ember)]/40 ember-glow" : "bg-[var(--surface)] border border-border"}`}>
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.25em] bg-gradient-to-r from-[var(--ember)] to-[var(--ember-glow)] text-[var(--primary-foreground)]">Most popular</span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-3xl">{p.name}</h3>
                {p.tagline && !p.highlighted && <span className="eyebrow !text-muted-foreground">{p.tagline}</span>}
              </div>
              {p.tagline && <p className="mt-3 text-sm text-muted-foreground">{p.tagline}</p>}
              <div className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-6xl">{inr(Number(p.price))}</span>
                <span className="text-muted-foreground text-sm">/{p.interval}</span>
              </div>
              <ul className="mt-8 space-y-3 flex-1">
                {(p.features ?? []).map((f: string) => (
                  <li key={f} className="flex gap-3 items-start text-sm">
                    <Check size={16} className="text-[var(--ember-glow)] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-10 ${p.highlighted ? "btn-ember" : "btn-ghost"} justify-center`}>{p.cta_label || `Choose ${p.name}`}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
