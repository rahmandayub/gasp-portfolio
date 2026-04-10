"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrutalistButton } from "@/components/shared/brutalist-button";
import { resume } from "@/lib/data/resume";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutPreview() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const children = containerRef.current?.children;
      if (!children) return;

      Array.from(children).forEach((child, i) => {
        gsap.fromTo(
          child,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: child,
              start: "top 85%",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="section-cream border-b-[3px] border-black">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl mb-6">
              About Me
            </h2>
            <p className="font-body text-lg leading-relaxed mb-6">
              {resume.summary}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {resume.skills.slice(0, 2).flatMap((s) =>
                s.items.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="bg-yellow border-2 border-black font-mono text-xs px-2.5 py-1"
                  >
                    {item}
                  </span>
                ))
              )}
            </div>
            <BrutalistButton href="/resume" variant="blue" size="md">
              Full Resume →
            </BrutalistButton>
          </div>

          <div className="border-[3px] border-black bg-white p-6" style={{ boxShadow: "6px 6px 0px #1A1A1A" }}>
            <h3 className="font-heading font-bold text-xl mb-4">Tech Stack</h3>
            <div className="space-y-4">
              {resume.skills.map((skill) => (
                <div key={skill.category}>
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wide mb-2">
                    {skill.category}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="bg-bg border border-black font-mono text-xs px-2 py-0.5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
