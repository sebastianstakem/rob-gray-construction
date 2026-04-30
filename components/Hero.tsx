"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsBarRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: "power2.out" }
    )
      .fromTo(
        bgRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 8, ease: "power1.out" },
        0
      )
      .fromTo(
        eyebrowRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
        0.8
      )
      .fromTo(
        line1Ref.current,
        { opacity: 0, y: 100, skewY: 4 },
        { opacity: 1, y: 0, skewY: 0, duration: 1, ease: "power3.out" },
        1.1
      )
      .fromTo(
        line2Ref.current,
        { opacity: 0, y: 100, skewY: 4 },
        { opacity: 1, y: 0, skewY: 0, duration: 1, ease: "power3.out" },
        1.3
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        1.6
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        1.8
      )
      .fromTo(
        statsBarRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        2.0
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        2.2
      );

    gsap.to(".scroll-line-inner", {
      y: "100%",
      duration: 1.2,
      repeat: -1,
      ease: "power1.inOut",
      delay: 2.8,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-screen min-h-[680px] flex flex-col overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div
          ref={overlayRef}
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(8,8,8,0.97) 0%, rgba(8,8,8,0.75) 50%, rgba(8,8,8,0.4) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 w-full pt-28">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div ref={eyebrowRef} className="section-eyebrow mb-10">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Est. 1999 — Pacific Northwest</span>
          </div>

          {/* Headline */}
          <div className="overflow-hidden mb-0">
            <div
              ref={line1Ref}
              className="font-heading text-[clamp(5rem,14vw,14rem)] leading-[0.9] tracking-wider uppercase text-cream"
            >
              BUILT
            </div>
          </div>
          <div className="overflow-hidden mb-8">
            <div
              ref={line2Ref}
              className="font-heading text-[clamp(5rem,14vw,14rem)] leading-[0.9] tracking-wider uppercase text-accent"
            >
              TO LAST.
            </div>
          </div>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-neutral-400 text-base md:text-lg max-w-lg mb-10 leading-relaxed"
          >
            Premium residential and commercial construction. We turn ambitious
            visions into enduring structures — on time, on budget, without
            compromise.
          </p>

          {/* Buttons */}
          <div ref={buttonsRef} className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              View Our Work
            </a>
            <a href="#contact" className="btn-outline">
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div
        ref={statsBarRef}
        className="relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4">
          {[
            { value: "25+", label: "Years of Experience" },
            { value: "500+", label: "Projects Completed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "$2B+", label: "Value Delivered" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col py-3 md:py-0 border-r border-white/5 last:border-0 px-6 first:pl-0"
            >
              <span className="font-heading text-3xl md:text-4xl text-accent tracking-wider">
                {stat.value}
              </span>
              <span className="text-neutral-500 text-[10px] tracking-[0.2em] uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute right-8 bottom-32 hidden lg:flex flex-col items-center gap-3 z-10"
      >
        <div className="text-neutral-600 text-[9px] tracking-[0.4em] uppercase [writing-mode:vertical-rl] rotate-180">
          Scroll
        </div>
        <div className="w-px h-16 bg-white/10 relative overflow-hidden">
          <div className="scroll-line-inner absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-accent to-transparent" />
        </div>
      </div>
    </section>
  );
}
