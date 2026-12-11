import { useState } from "react";
import { useReveal } from "@/lib/use-reveal";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { publicFaqsQ } from "@/lib/queries";

export function Faq() {
  const ref = useReveal<HTMLElement>();
  const { data = [] } = useQuery(publicFaqsQ());
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section ref={ref} className="relative py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <p className="reveal-y eyebrow">FAQ</p>
          <h2 className="reveal-y mt-4 display-lg">Questions, <span className="text-gradient-ember">answered.</span></h2>
        </div>
        <div className="reveal-y space-y-3">
          {data.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.id} className="border border-border rounded-2xl overflow-hidden bg-[var(--surface)] transition-colors hover:border-[var(--ember)]/40">
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="w-full flex items-center justify-between gap-6 px-6 md:px-8 py-6 text-left">
                  <span className="font-display text-xl md:text-2xl">{f.question}</span>
                  <span className={`grid place-items-center h-10 w-10 rounded-full border border-border shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45 bg-[var(--ember)] border-[var(--ember)] text-[var(--primary-foreground)]" : ""}`}><Plus size={18} /></span>
                </button>
                <div className="grid transition-all duration-500 ease-[var(--ease-out-expo)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-8 pb-6 text-muted-foreground leading-relaxed max-w-2xl">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
