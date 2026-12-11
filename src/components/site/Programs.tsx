import { useReveal } from "@/lib/use-reveal";
import { useQuery } from "@tanstack/react-query";
import { publicProgramsQ } from "@/lib/queries";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const fallbackImgs = [gallery1, gallery2, gallery3, gallery4];

export function Programs() {
  const ref = useReveal<HTMLElement>();
  const { data = [] } = useQuery(publicProgramsQ());
  return (
    <section ref={ref} id="programs" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="reveal-y eyebrow">Programs</p>
            <h2 className="reveal-y mt-4 display-lg">Train with <span className="text-gradient-ember">intent.</span></h2>
          </div>
          <a href="#contact" className="reveal-y btn-ghost">Talk to a coach →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((p, i) => (
            <article key={p.id} className="reveal-y group relative overflow-hidden rounded-[2rem] aspect-[5/4] cursor-pointer">
              <img src={p.image_url || fallbackImgs[i % fallbackImgs.length]} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute inset-0 p-7 md:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-foreground/70">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex gap-2">
                    {p.level && <span className="glass text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full">{p.level}</span>}
                    {p.duration && <span className="glass text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full">{p.duration}</span>}
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm text-foreground/75 max-w-md leading-relaxed">{p.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--ember-glow)] group-hover:gap-4 transition-all">View program <span>→</span></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
