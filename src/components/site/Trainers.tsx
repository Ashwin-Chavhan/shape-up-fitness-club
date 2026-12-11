import { useReveal } from "@/lib/use-reveal";
import { useQuery } from "@tanstack/react-query";
import { publicTrainersQ } from "@/lib/queries";
import { Instagram } from "lucide-react";
import t1 from "@/assets/trainer-1.jpg";
import t2 from "@/assets/trainer-2.jpg";
import t3 from "@/assets/trainer-3.jpg";
import t4 from "@/assets/trainer-4.jpg";

const fallback = [t1, t2, t3, t4];

export function Trainers() {
  const ref = useReveal<HTMLElement>();
  const { data = [] } = useQuery(publicTrainersQ());
  return (
    <section ref={ref} id="trainers" className="relative py-28 md:py-36 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <p className="reveal-y eyebrow">The Coaches</p>
            <h2 className="reveal-y mt-4 display-lg">Coached by the <span className="text-gradient-ember">best</span> in the room.</h2>
          </div>
          <p className="reveal-y lg:col-span-4 text-muted-foreground leading-relaxed">Every coach is certified at the highest level and personally vetted by our Head of Performance.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((t, i) => (
            <article key={t.id} className="reveal-y group relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <img src={t.image_url || fallback[i % fallback.length]} alt={`${t.name}, ${t.role}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />
                {t.instagram && <a href={t.instagram} target="_blank" rel="noreferrer" className="absolute top-4 right-4 glass rounded-full p-2.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"><Instagram size={16} /></a>}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {(t.specialties ?? []).map((s: string) => (
                    <span key={s} className="glass text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-2xl">{t.name}</h3>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
