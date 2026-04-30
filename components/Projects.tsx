"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Ridgeline Residence",
    type: "Custom Home",
    year: "2024",
    location: "Lake Oswego, OR",
    image:
      "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    title: "Pacific Commerce Hub",
    type: "Commercial",
    year: "2023",
    location: "Portland, OR",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    title: "Cedar Heights Townhomes",
    type: "Multi-Family",
    year: "2023",
    location: "Bend, OR",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    title: "Cascade Medical Center",
    type: "Commercial",
    year: "2022",
    location: "Eugene, OR",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    title: "Willow Creek Estate",
    type: "Custom Home",
    year: "2022",
    location: "Bend, OR",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    title: "The Meridian Office",
    type: "Commercial",
    year: "2021",
    location: "Seattle, WA",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
];

const filters = ["All", "Custom Home", "Commercial", "Multi-Family"];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-header",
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
        ".project-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".project-card",
      { opacity: 0, y: 20, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
      }
    );
  }, [activeFilter]);

  return (
    <section ref={sectionRef} id="projects" className="py-28 md:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="projects-header flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Portfolio</span>
            </div>
            <h2 className="section-heading text-5xl md:text-7xl text-cream">
              OUR
              <br />
              <span className="text-neutral-600">WORK</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-[10px] tracking-[0.25em] uppercase font-medium py-2.5 px-5 border transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-accent border-accent text-white"
                    : "border-white/10 text-neutral-500 hover:border-white/30 hover:text-neutral-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className="project-card group relative overflow-hidden bg-surface cursor-pointer"
              style={{ aspectRatio: i === 0 && filtered.length >= 3 ? "auto" : "4/3" }}
            >
              <div className="relative w-full h-full" style={{ minHeight: "280px" }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Default overlay — always visible at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Content — slides up on hover */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-accent text-[9px] tracking-[0.3em] uppercase">
                      {project.type}
                    </span>
                    <span className="text-white/30 text-[9px]">•</span>
                    <span className="text-white/40 text-[9px] tracking-wider">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-cream font-semibold text-lg leading-tight mb-1">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-100">
                    {project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-14 flex justify-center">
          <a href="#contact" className="btn-outline">
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
