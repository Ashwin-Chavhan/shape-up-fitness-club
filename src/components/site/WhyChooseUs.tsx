import { useReveal } from "@/lib/use-reveal";
import { Dumbbell, HeartPulse, Users, Sparkles, Clock, ShieldCheck } from "lucide-react";

const items = [
  { icon: Dumbbell, t: "Pro-grade equipment", d: "Eleiko, Rogue and Technogym across every floor — calibrated weekly." },
  { icon: HeartPulse, t: "Personalised coaching", d: "Every member gets a tailored 12-week protocol and quarterly reviews." },
  { icon: Users, t: "Elite community", d: "Train alongside athletes, founders and people who take showing up seriously." },
  { icon: Sparkles, t: "Recovery & spa", d: "Infrared sauna, ice baths, compression boots and contrast pools." },
  { icon: Clock, t: "Open 24 / 7", d: "Train on your schedule. Members get biometric access around the clock." },
  { icon: ShieldCheck, t: "Hospitality service", d: "Fresh towels, premium toiletries, and a concierge that knows your name." },
];

export function WhyChooseUs() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="relative py-28 md:py-36 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="reveal-y eyebrow">Why Shape Up</p>
            <h2 className="reveal-y mt-4 display-lg">
              Built for the<br />
              <span className="text-gradient-ember">obsessed.</span>
            </h2>
          </div>
          <p className="reveal-y lg:col-span-5 text-muted-foreground leading-relaxed">
            Every detail — from the rubberised flooring to the calibrated barbells —
            is engineered around one thing: removing friction between you and your next personal record.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden">
          {items.map(({ icon: Icon, t, d }, i) => (
            <article
              key={t}
              className="reveal-y group relative bg-[var(--surface)] p-8 md:p-10 transition-colors duration-500 hover:bg-[var(--surface-elevated)]"
            >
              <span className="absolute top-6 right-6 font-mono text-xs text-muted-foreground/60">
                0{i + 1}
              </span>
              <span className="inline-grid place-items-center h-14 w-14 rounded-2xl bg-[var(--ember)]/10 text-[var(--ember-glow)] group-hover:bg-[var(--ember)]/20 transition-colors">
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[var(--ember)] to-transparent group-hover:w-full transition-all duration-700" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
