"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ResumeEntry } from "@/types";
import { BrutalistBadge } from "@/components/shared/brutalist-badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ResumeSectionProps {
  title: string;
  entries: ResumeEntry[];
}

export function ResumeSection({ title, entries }: ResumeSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heading = containerRef.current?.querySelector("[data-section-title]");
      if (heading) {
        gsap.fromTo(
          heading,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: heading, start: "top 85%" },
          }
        );
      }

      const items = containerRef.current?.querySelectorAll("[data-entry]");
      items?.forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 85%" },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="border-b-[3px] border-black">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h2
          data-section-title
          className="font-heading font-black text-3xl mb-8 uppercase tracking-wide"
        >
          {title}
        </h2>

        <div className="space-y-8">
          {entries.map((entry, i) => (
            <div
              key={i}
              data-entry
              className="border-l-[4px] border-black pl-6 py-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="font-heading font-bold text-xl">
                  {entry.title}
                </h3>
                <span className="font-mono text-sm text-gray-600">
                  {entry.period}
                </span>
              </div>
              <p className="font-heading font-medium text-base text-blue mb-3">
                {entry.organization}
              </p>
              <p className="font-body text-sm leading-relaxed mb-3">
                {entry.description}
              </p>
              {entry.technologies && entry.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {entry.technologies.map((tech) => (
                    <BrutalistBadge key={tech} tech={tech} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
