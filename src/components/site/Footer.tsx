import { Instagram, Youtube, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border overflow-hidden">
      {/* Massive brand wordmark */}
      <div className="overflow-hidden">
        <div className="marquee-track py-10 opacity-[0.07] font-display text-[20vw] leading-none whitespace-nowrap">
          <span>SHAPE&nbsp;UP&nbsp;·&nbsp;SHAPE&nbsp;UP&nbsp;·&nbsp;</span>
          <span>SHAPE&nbsp;UP&nbsp;·&nbsp;SHAPE&nbsp;UP&nbsp;·&nbsp;</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-12 -mt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-border">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[var(--ember)] to-[var(--ember-glow)] text-[var(--primary-foreground)] font-black text-sm">
                SU
              </span>
              <span className="font-display text-xl tracking-wide">
                SHAPE<span className="text-gradient-ember">UP</span>
              </span>
            </a>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              A premium fitness club for people who take showing up seriously. Train hard, recover smart, live well.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid place-items-center h-10 w-10 rounded-full border border-border hover:border-[var(--ember)] hover:text-[var(--ember-glow)] transition"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["About", "Programs", "Trainers", "Pricing", "FAQ"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-[var(--ember-glow)] transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Visit</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>221 Ironside Avenue</li>
              <li>Mid-City</li>
              <li>+1 (415) 555-0199</li>
              <li>hello@shapeup.club</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Shape Up Fitness Club. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition">Privacy</a>
            <a href="#" className="hover:text-foreground transition">Terms</a>
            <a href="#" className="hover:text-foreground transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
