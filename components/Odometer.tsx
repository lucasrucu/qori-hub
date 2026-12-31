"use client";

import { useEffect, useRef, useState } from "react";

// Rolls a number's digits into place once, when it is first seen. The server
// sends the plain number, so it is right without JavaScript.
export function Odometer({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolling, setRolling] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setRolling(true);
      },
      { threshold: 1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} className="tabular-nums">
      {rolling
        ? value.split("").map((char, i) =>
            /\d/.test(char) ? (
              <span key={i} className="inline-block [clip-path:inset(0)]">
                <span className="relative block" style={{ animation: `odometer 300ms ease-out ${i * 10}ms both` }}>
                  {char}
                  <span aria-hidden="true" className="absolute bottom-full left-0">
                    {[5, 4, 3, 2, 1].map((back) => (
                      <span key={back} className="block">
                        {(Number(char) + 10 - back) % 10}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            ) : (
              char
            ),
          )
        : value}
    </span>
  );
}
