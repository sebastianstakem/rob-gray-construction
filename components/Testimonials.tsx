"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Rob Gray Construction delivered our dream home on time and under budget. Their attention to detail was extraordinary — every corner, every finish was exactly as promised. We couldn't recommend them more highly.",
    name: "James & Sarah Whitfield",
    role: "Custom Home Client",
    location: "Lake Oswego, OR",
    year: "2024",
    rating: 5,
  },
  {
    quote:
      "We've worked with many contractors over the years. Rob Gray stands alone. They finished our 80,000 sq ft office complex two weeks ahead of schedule. Their project management process is genuinely world-class.",
    name: "David Chen",
    role: "CEO, Pacific Ventures",
    location: "Portland, OR",
    year: "2023",
    rating: 5,
  },
  {
    quote:
      "The renovation of our historic building was a massive undertaking. Rob Gray's team handled every complication with skill and professionalism. They preserved the character of the building while modernizing everything.",
    name: "Margaret Thompson",
    role: "Property Manager",
    location: "Eugene, OR",
    year: "2023",
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonials-header",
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
        ".testimonial-cards",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonial-cards",
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goTo = (i: number) => {
    gsap.to(".testimonial-active-card", {
      opacity: 0,
      y: -10,
      duration: 0.25,
      onComplete: () => {
        setActive(i);
        gsap.fromTo(
          ".testimonial-active-card",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
        );
      },
    });
  };

  const t = testimonials[active];

  return (
    <section ref={sectionRef} className="py-28 md:py-40 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="testimonials-header flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Client Stories</span>
            </div>
            <h2 className="section-heading text-5xl md:text-7xl text-cream">
              WHAT THEY
              <br />
              <span className="text-neutral-600">SAY</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 ${
                  i === active
                    ? "w-8 h-1 bg-accent"
                    : "w-3 h-1 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Main testimonial */}
        <div className="testimonial-cards">
          <div className="testimonial-active-card grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Quote mark */}
            <div className="lg:col-span-1 pt-2 hidden lg:block">
              <svg
                viewBox="0 0 40 32"
                fill="none"
                className="w-10 h-10 text-accent opacity-60"
              >
                <path
                  d="M0 32V19.2C0 14.4 1.33333 10.4 4 7.2C6.66667 3.73333 10.6667 1.33333 16 0L18.4 4C15.2 4.8 12.8 6.26667 11.2 8.4C9.6 10.4 8.93333 12.8 9.2 15.6H16V32H0ZM22 32V19.2C22 14.4 23.3333 10.4 26 7.2C28.6667 3.73333 32.6667 1.33333 38 0L40 4C36.8 4.8 34.4 6.26667 32.8 8.4C31.2 10.4 30.5333 12.8 30.8 15.6H38V32H22Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* Content */}
            <div className="lg:col-span-8">
              <blockquote className="text-cream text-xl md:text-2xl leading-relaxed font-light mb-10">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-heading text-lg">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-cream text-sm font-semibold">{t.name}</div>
                  <div className="text-neutral-500 text-xs tracking-wider">
                    {t.role} — {t.location}
                  </div>
                </div>
              </div>
            </div>

            {/* All testimonials sidebar */}
            <div className="lg:col-span-3 space-y-4 hidden lg:block">
              {testimonials.map((testimonial, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-full text-left p-4 border transition-all duration-300 ${
                    i === active
                      ? "border-accent/40 bg-accent/5"
                      : "border-white/5 hover:border-white/15"
                  }`}
                >
                  <div className="text-cream text-xs font-medium mb-1 truncate">
                    {testimonial.name}
                  </div>
                  <div className="text-neutral-600 text-[10px] tracking-wider truncate">
                    {testimonial.role}
                  </div>
                  {i === active && (
                    <div className="mt-2 h-px bg-accent/40 w-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
