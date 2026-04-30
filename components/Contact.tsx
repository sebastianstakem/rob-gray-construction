"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projectTypes = [
  "New Home Construction",
  "Commercial Building",
  "Renovation / Addition",
  "Design & Build",
  "Project Management",
  "Consulting",
  "Other",
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-left",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-right",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    gsap.to(".submit-btn", {
      scale: 0.96,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => setSubmitted(true),
    });
  };

  const inputClass =
    "w-full bg-surface border border-white/8 text-cream text-sm py-3.5 px-4 placeholder-neutral-600 focus:outline-none focus:border-accent/50 transition-colors duration-200";

  return (
    <section ref={sectionRef} id="contact" className="py-28 md:py-40 bg-surface-2">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        {/* Left */}
        <div className="contact-left">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Start a Conversation</span>
          </div>

          <h2 className="section-heading text-5xl md:text-7xl text-cream mb-8">
            LET&apos;S
            <br />
            <span className="text-accent">BUILD</span>
            <br />
            <span className="text-neutral-600">TOGETHER.</span>
          </h2>

          <p className="text-neutral-400 text-sm leading-relaxed mb-12 max-w-sm">
            Ready to start your project? Fill out the form and we&apos;ll be in
            touch within one business day to discuss your vision.
          </p>

          {/* Contact details */}
          <div className="space-y-6">
            {[
              {
                label: "Phone",
                value: "(503) 555-0182",
                href: "tel:+15035550182",
              },
              {
                label: "Email",
                value: "info@robgrayconstruction.com",
                href: "mailto:info@robgrayconstruction.com",
              },
              {
                label: "Office",
                value: "1240 NW Burnside Rd, Portland, OR 97209",
                href: "#",
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-5">
                <span className="text-neutral-600 text-[10px] tracking-[0.3em] uppercase w-12 flex-shrink-0 pt-0.5">
                  {item.label}
                </span>
                <a
                  href={item.href}
                  className="text-neutral-300 text-sm hover:text-accent transition-colors duration-200"
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div className="mt-12 pt-12 border-t border-white/5">
            <p className="text-neutral-600 text-[10px] tracking-[0.3em] uppercase mb-3">
              Office Hours
            </p>
            <p className="text-neutral-400 text-sm">
              Monday – Friday: 7:00 AM – 5:30 PM
            </p>
            <p className="text-neutral-500 text-xs mt-1">
              Saturday consultations available by appointment
            </p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-right">
          {submitted ? (
            <div className="h-full flex flex-col justify-center">
              <div className="border border-accent/30 bg-accent/5 p-10">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-6 h-6 text-accent"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-heading text-3xl text-cream tracking-wider mb-3">
                  MESSAGE SENT
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Thank you for reaching out. A member of our team will be in
                  touch with you within one business day.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />

              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className={`${inputClass} appearance-none cursor-pointer ${!form.type ? "text-neutral-600" : ""}`}
              >
                <option value="" disabled>
                  Project Type
                </option>
                {projectTypes.map((t) => (
                  <option key={t} value={t} className="bg-surface text-cream">
                    {t}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Tell us about your project..."
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`}
              />

              <button
                type="submit"
                className="submit-btn w-full btn-primary text-center py-4 mt-2"
              >
                Send Message
              </button>

              <p className="text-neutral-600 text-xs text-center">
                Your information is kept confidential and never shared.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
