import { useEffect, useState, useRef } from "react";
import { TRUST_BAR_ITEMS } from "../data";

export default function TrustBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    // We animate calculations for:
    // Stat 0: 3
    // Stat 1: 5.0 (represented as integer / 10 to display flat)
    // Stat 2: 10
    // Stat 3: 2
    const duration = 1500; // ms
    const startTime = performance.now();

    const targetVals = [3, 50, 10, 2];

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);

      const nextCounts = targetVals.map((target) => 
        Math.floor(easedProgress * target)
      );

      setCounts(nextCounts);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCounts(targetVals);
      }
    };

    requestAnimationFrame(step);
  }, [hasTriggered]);

  return (
    <section
      id="trust-stats-bar"
      ref={containerRef}
      className="bg-cream-card border-y border-amber/12 py-12 px-[8%] block"
    >
      {/* STATS COUNT GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-6xl mx-auto items-stretch">
        {TRUST_BAR_ITEMS.map((item, index) => {
          // Format numeric rolling values elegantly
          let formattedValue = "";
          if (index === 0) {
            formattedValue = `${counts[0]}`;
          } else if (index === 1) {
            formattedValue = `${(counts[1] / 10).toFixed(1)}★`;
          } else if (index === 2) {
            formattedValue = `${counts[2]}`;
          } else if (index === 3) {
            formattedValue = `${counts[3]}`;
          }

          return (
            <div
              key={index}
              className={`flex flex-col items-center justify-center text-center ${
                index < 3 ? "md:border-r md:border-amber/12" : ""
              } px-4 py-2`}
            >
              <span className="font-cormorant text-[clamp(40px,4.5vw,56px)] leading-none font-normal text-amber block mb-1">
                {hasTriggered ? formattedValue : "0"}
              </span>
              <span className="font-jost text-[11px] font-semibold tracking-[0.20em] text-teak-mid uppercase block mb-1">
                {item.label}
              </span>
              <span className="font-jost text-[12px] font-light text-ink-muted leading-[1.3] block">
                {item.sub}
              </span>
            </div>
          );
        })}
      </div>

      {/* POLICY DOT-LIST FOOTER */}
      <div className="text-center mt-9 pt-4 border-t border-amber/5 max-w-3xl mx-auto">
        <p className="font-jost text-[13px] font-light text-ink-muted italic leading-relaxed">
          Unmarried couples welcome
          <span className="inline-block mx-2.5 text-amber">·</span>
          Local IDs accepted
          <span className="inline-block mx-2.5 text-amber">·</span>
          Check-in 2:00 PM
          <span className="inline-block mx-2.5 text-amber">·</span>
          Check-out 12:00 PM (noon)
        </p>
      </div>
    </section>
  );
}
