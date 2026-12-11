import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero-athlete.jpg";

const HeroCanvas = lazy(() => import("./HeroCanvas").then((m) => ({ default: m.HeroCanvas })));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [showCanvas, setShowCanvas] = useState(false);

  useEffect(() => {
    // Defer the WebGL particle field until after first paint / idle so it
    // never blocks initial render on slower devices.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    if (reduce || small) return;
    const w = window as unknown as { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(() => setShowCanvas(true))
      : window.setTimeout(() => setShowCanvas(true), 600);
    return () => { if (!w.requestIdleCallback) clearTimeout(id as number); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.9, delay: 0.15 })
        .from(".hero-line", { yPercent: 110, duration: 1.2, stagger: 0.08 }, "-=0.6")
        .from(".hero-sub", { opacity: 0, y: 20, duration: 0.9 }, "-=0.6")
        .from(".hero-cta > *", { opacity: 0, y: 18, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(".hero-meta > *", { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, "-=0.5")
        .from(".hero-img", { opacity: 0, scale: 1.08, duration: 1.6, ease: "expo.out" }, 0.3);

      // Parallax on scroll
      gsap.to(".hero-img-wrap", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-text", {
        yPercent: -25,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[100svh] overflow-hidden pt-32 pb-16"
    >
      {/* Three.js particles */}
      {showCanvas && <Suspense fallback={null}><HeroCanvas /></Suspense>}
      {/* Radial wash */}
      <div className="absolute inset-0 bg-[var(--gradient-radial)] pointer-events-none" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-12 px-6 items-center">
        <div className="hero-text lg:col-span-7">
          <div className="overflow-hidden">
            <p className="hero-eyebrow eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--ember)]" />
              Est. 2014 · Premium Fitness Club
            </p>
          </div>

          <h1 className="mt-6 display-xl">
            <span className="block overflow-hidden">
              <span className="hero-line block">FORGE</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block text-stroke">A STRONGER</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block text-gradient-ember">VERSION.</span>
            </span>
          </h1>

          <p className="hero-sub mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Shape Up Fitness Club is where serious training meets a hospitality-grade
            experience. Elite coaching, premium equipment, and a community that
            shows up — every single day.
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
            <a href="#pricing" className="btn-ember">
              Start 7-Day Trial
              <span aria-hidden>→</span>
            </a>
            <a href="#programs" className="btn-ghost">
              Explore Programs
            </a>
          </div>

          <dl className="hero-meta mt-16 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "12K+", v: "Members" },
              { k: "45+", v: "Weekly classes" },
              { k: "4.9★", v: "Member rating" },
            ].map((m) => (
              <div key={m.v}>
                <dt className="font-display text-3xl md:text-4xl text-gradient-ember">{m.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {m.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="hero-img-wrap relative aspect-[4/5] w-full max-w-md mx-auto rounded-[2rem] overflow-hidden ember-glow">
            <img
              src={heroImg}
              alt="Athlete deadlifting heavy barbell in luxury gym"
              className="hero-img absolute inset-0 h-full w-full object-cover"
              width={1536}
              height={1536}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-[var(--gradient-hero)]" />

            {/* Floating badge */}
            <div className="absolute left-4 bottom-4 right-4 glass rounded-2xl p-4 flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-[var(--ember)]/15 text-[var(--ember-glow)] pulse-ember">
                ●
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Now open</p>
                <p className="text-sm font-medium">24 / 7 · Members access</p>
              </div>
            </div>
          </div>

          <div className="float absolute -left-4 -top-4 hidden md:block glass rounded-2xl px-4 py-3">
            <p className="font-display text-2xl text-gradient-ember">+38%</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Avg. strength gain · 90 days</p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-[var(--ember)] to-transparent" />
      </div>
    </section>
  );
}
