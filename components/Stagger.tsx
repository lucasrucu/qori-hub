"use client";

import { useEffect, useRef } from "react";

// Cards that are still below the screen arrive one after another the first time
// they are scrolled to. Nothing is ever hidden in advance: what is on screen at
// load stays put, and without JavaScript or an observer every card is just there.
export function Stagger({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      let n = 0;
      for (const { target, isIntersecting } of entries) {
        const atLoad = !seen.has(target);
        seen.add(target);
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (atLoad) continue;
        target.animate([{ opacity: 0, translate: "0 10px" }, { opacity: 1, translate: "0 0" }], {
          duration: 300,
          delay: n++ * 50,
          easing: "ease-out",
          fill: "backwards",
        });
      }
    });
    ref.current?.querySelectorAll("article").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
