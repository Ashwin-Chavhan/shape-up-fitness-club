import { useReveal } from "@/lib/use-reveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { img: g1, label: "Ropes", span: "row-span-2" },
  { img: g2, label: "Combat" },
  { img: g5, label: "Floor" },
  { img: g3, label: "Studio", span: "row-span-2" },
  { img: g4, label: "Cardio" },
  { img: g6, label: "Outdoor" },
];

export function Gallery() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="reveal-y eyebrow">The floor</p>
            <h2 className="reveal-y mt-4 display-lg">
              Inside the<br /><span className="text-gradient-ember">building.</span>
            </h2>
          </div>
          <p className="reveal-y max-w-md text-muted-foreground leading-relaxed">
            24,000 sq ft of considered detail — from the grain of the rubber flooring to the temperature of the steam room.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[repeat(4,16vw)] md:grid-rows-[repeat(2,22vw)] gap-3 md:gap-4">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`reveal-y relative overflow-hidden rounded-2xl md:rounded-3xl group ${it.span ?? ""}`}
            >
              <img src={it.img} alt={it.label} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute bottom-3 left-3 glass px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.25em] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                {it.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
