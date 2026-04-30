"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 25, suffix: "+", label: "Years in Business", detail: "Est. 1999" },
  {
    value: 500,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Across 3 states",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    detail: "Industry-leading",
  },
  {
    value: 2,
    prefix: "$",
    suffix: "B+",
    label: "Total Value Built",
    detail: "And counting",
  },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stats-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 70%",
            once: true,
          },
        }
      );

      // Counter animations
      stats.forEach((stat, i) => {
        const el = countersRef.current[i];
        if (!el) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 2,
          ease: "power1.out",
          snap: { val: 1 },
          onUpdate: () => {
            el.textContent = `${stat.prefix ?? ""}${Math.round(obj.val)}${stat.suffix}`;
          },
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 68%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-surface-2" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.03) 60px, rgba(255,255,255,0.03) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.03) 60px, rgba(255,255,255,0.03) 61px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="stats-heading flex flex-col md:flex-row md:items-center justify-between mb-20 gap-6">
          <div>
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">By the Numbers</span>
            </div>
            <h2 className="section-heading text-5xl md:text-6xl text-cream">
              PROVEN
              <br />
              <span className="text-accent">RESULTS</span>
            </h2>
          </div>
          <p className="text-neutral-500 text-sm leading-relaxed max-w-xs">
            Two and a half decades of building trust, one project at a time.
          </p>
        </div>

        {/* Stats grid */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item bg-surface-2 p-8 md:p-12 flex flex-col group hover:bg-surface transition-colors duration-300"
            >
              {/* Big number */}
              <span
                ref={(el) => {
                  countersRef.current[i] = el;
                }}
                className="font-heading text-6xl md:text-8xl text-accent leading-none tracking-wider mb-3 group-hover:text-accent-light transition-colors duration-300"
              >
                {stat.prefix ?? ""}
                {"0"}
                {stat.suffix}
              </span>

              <span className="text-cream text-sm font-medium tracking-wide mb-1">
                {stat.label}
              </span>
              <span className="text-neutral-600 text-xs tracking-[0.2em] uppercase">
                {stat.detail}
              </span>

              {/* Accent dot */}
              <div className="mt-auto pt-8">
                <div className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
