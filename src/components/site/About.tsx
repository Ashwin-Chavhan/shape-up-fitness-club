import aboutImg from "@/assets/about-gym.jpg";
import { useReveal } from "@/lib/use-reveal";

export function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="about" className="relative py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-12 px-6 items-center">
        <div className="lg:col-span-6 relative">
          <div className="reveal-y rounded-[2rem] overflow-hidden ember-glow aspect-[5/6]">
            <img src={aboutImg} alt="Interior of Shape Up Fitness Club" loading="lazy" width={1280} height={1024} className="h-full w-full object-cover" />
          </div>
          <div className="reveal-y absolute -right-4 -bottom-4 glass rounded-2xl p-5 max-w-[220px] hidden md:block">
            <p className="eyebrow">Since 2014</p>
            <p className="mt-2 text-sm leading-relaxed">A decade of building stronger humans — one rep at a time.</p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="reveal-y eyebrow">About us</p>
          <h2 className="reveal-y mt-4 display-lg">
            Not a gym. A <span className="text-gradient-ember">temple</span> of discipline.
          </h2>
          <p className="reveal-y mt-6 text-muted-foreground leading-relaxed text-lg max-w-xl">
            Born in 2014 from a simple obsession — building a space where ambition feels at home.
            Today, Shape Up is a 24,000 sq ft sanctuary equipped with the finest training gear,
            staffed by elite coaches, and powered by a community that pushes you forward.
          </p>

          <div className="reveal-y mt-10 grid grid-cols-2 gap-6">
            {[
              { k: "10+", v: "Years of legacy" },
              { k: "24K", v: "Sq ft floor" },
              { k: "60+", v: "Certified coaches" },
              { k: "98%", v: "Retention rate" },
            ].map((m) => (
              <div key={m.v} className="border-t border-border pt-4">
                <p className="font-display text-4xl text-foreground">{m.k}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.v}</p>
              </div>
            ))}
          </div>

          <a href="#programs" className="reveal-y inline-flex mt-12 btn-ghost">Discover the floor →</a>
        </div>
      </div>
    </section>
  );
}
