/**
 * Tiny GSAP reveal helper — adds a ScrollTrigger that animates children
 * with class `.reveal-y` / `.reveal-x` into view.
 */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);



export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-y").forEach((node) => {
        gsap.to(node, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: node, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-x").forEach((node) => {
        gsap.to(node, {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: node, start: "top 85%" },
        });
      });
    }, el);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);
  return ref;
}
