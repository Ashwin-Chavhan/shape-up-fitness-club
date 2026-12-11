import { useEffect, useState } from "react";
import { useReveal } from "@/lib/use-reveal";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { publicTestimonialsQ } from "@/lib/queries";

export function Testimonials() {
  const ref = useReveal<HTMLElement>();
  const { data = [] } = useQuery(publicTestimonialsQ());
  const [i, setI] = useState(0);
  useEffect(() => {
    if (data.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % data.length), 6500);
    return () => clearInterval(id);
  }, [data.length]);

  if (data.length === 0) return null;

  return (
    <section ref={ref} className="relative py-28 md:py-36 bg-[var(--surface)] overflow-hidden">
      <div className="absolute inset-0 bg-[var(--gradient-radial)] opacity-50" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="reveal-y eyebrow">Member stories</p>
        <h2 className="reveal-y mt-4 display-lg">Words from <span className="text-gradient-ember">the floor.</span></h2>
        <div className="reveal-y mt-16 min-h-[260px] relative">
          {data.map((q, idx) => (
            <div key={q.id} className={`absolute inset-0 transition-all duration-700 ${i === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}>
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: q.rating || 5 }).map((_, k) => (
                  <Star key={k} size={16} className="fill-[var(--ember-glow)] text-[var(--ember-glow)]" />
                ))}
              </div>
              <p className="font-display text-2xl md:text-4xl leading-tight max-w-3xl mx-auto">"{q.quote}"</p>
              <div className="mt-8">
                <p className="font-medium">{q.name}</p>
                {q.role && <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{q.role}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="reveal-y mt-12 flex items-center justify-center gap-3">
          <button aria-label="Previous" onClick={() => setI((v) => (v - 1 + data.length) % data.length)} className="grid place-items-center h-11 w-11 rounded-full border border-border hover:border-[var(--ember)] hover:text-[var(--ember-glow)] transition"><ChevronLeft size={18} /></button>
          <div className="flex gap-1.5">
            {data.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Go to ${idx + 1}`} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-[var(--ember)]" : "w-1.5 bg-border"}`} />
            ))}
          </div>
          <button aria-label="Next" onClick={() => setI((v) => (v + 1) % data.length)} className="grid place-items-center h-11 w-11 rounded-full border border-border hover:border-[var(--ember)] hover:text-[var(--ember-glow)] transition"><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}
