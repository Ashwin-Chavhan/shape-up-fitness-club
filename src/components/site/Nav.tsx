import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#trainers", label: "Trainers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#bmi", label: "BMI" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled ? "glass rounded-full py-3 px-5 backdrop-blur-xl" : ""
        }`}
        style={scrolled ? { width: "min(96%, 1200px)" } : undefined}
      >
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[oklch(0.72_0.20_45)] to-[oklch(0.85_0.18_70)] text-[oklch(0.13_0.012_60)] font-black text-sm shadow-[var(--shadow-glow)]">
            SU
          </span>
          <span className="font-display text-xl tracking-wide">
            SHAPE<span className="text-gradient-ember">UP</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 text-[13px] tracking-wider uppercase text-foreground/75 hover:text-foreground transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-1/2 -bottom-0.5 h-px w-0 bg-gradient-to-r from-transparent via-[var(--ember)] to-transparent group-hover:w-3/4 -translate-x-1/2 transition-all duration-500" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#pricing" className="hidden md:inline-flex btn-ember !py-3 !px-5 text-[11px]">
            Join Now
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-11 w-11 rounded-full border border-foreground/15"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-x-4 top-24 glass rounded-3xl overflow-hidden transition-all duration-500 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm tracking-wider uppercase border-b border-foreground/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#pricing" onClick={() => setOpen(false)} className="btn-ember mt-3 justify-center">
            Join Now
          </a>
        </nav>
      </div>
    </header>
  );
}
