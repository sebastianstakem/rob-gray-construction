"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-image",
        { opacity: 0, x: -60, scale: 0.96 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-text-item",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-text-col",
            start: "top 70%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-accent-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-accent-line",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image column */}
        <div className="about-image relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
              alt="Rob Gray Construction team at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -right-6 bg-accent p-8 hidden md:block">
            <span className="font-heading text-6xl leading-none text-white block">
              25
            </span>
            <span className="text-white/80 text-[10px] tracking-[0.25em] uppercase block mt-1">
              Years of
              <br />
              Excellence
            </span>
          </div>

          {/* Decorative border */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-accent/40" />
        </div>

        {/* Text column */}
        <div className="about-text-col">
          <div className="about-text-item section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Our Story</span>
          </div>

          <h2 className="about-text-item section-heading text-5xl md:text-7xl text-cream mb-8">
            BUILDING
            <br />
            <span className="text-neutral-500">SINCE</span>{" "}
            <span className="text-accent">1999</span>
          </h2>

          <div
            className="about-accent-line h-px bg-accent/40 mb-8 origin-left"
            style={{ width: "100%" }}
          />

          <p className="about-text-item text-neutral-400 text-base leading-relaxed mb-6">
            Rob Gray founded this company with a single conviction: that every
            structure we build should outlast us. Starting with residential
            projects across the Pacific Northwest, we&apos;ve grown into one of
            the region&apos;s most trusted construction firms — without ever
            compromising on the craftsmanship that defines us.
          </p>

          <p className="about-text-item text-neutral-400 text-base leading-relaxed mb-10">
            From custom luxury homes to large-scale commercial developments, our
            team of skilled tradespeople and project managers brings the same
            level of precision and care to every square foot.
          </p>

          {/* Differentiators */}
          <ul className="about-text-item space-y-4 mb-10">
            {[
              "Licensed & insured general contractor",
              "In-house design and engineering team",
              "Transparent, fixed-price contracts",
              "Dedicated project manager for every build",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                <span className="text-neutral-300 text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <div className="about-text-item">
            <a href="#contact" className="btn-primary">
              Work With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
