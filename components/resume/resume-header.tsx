"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BrutalistButton } from "@/components/shared/brutalist-button";
import { ResumeData } from "@/types";

gsap.registerPlugin(useGSAP);

interface ResumeHeaderProps {
  data: ResumeData;
}

export function ResumeHeader({ data }: ResumeHeaderProps) {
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
            ease: "power3.out",
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="section-cream border-b-[3px] border-black">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="font-heading font-black text-5xl sm:text-6xl mb-3">
          {data.name}
        </h1>
        <p className="font-heading font-bold text-xl sm:text-2xl mb-4 text-blue">
          {data.headline}
        </p>
        <p className="font-body text-lg max-w-2xl mb-8 leading-relaxed">
          {data.summary}
        </p>
        <div className="flex flex-wrap gap-4">
          <BrutalistButton href="/resume.pdf" variant="yellow" external>
            Download PDF
          </BrutalistButton>
          <BrutalistButton href="mailto:hello@example.com" variant="blue" external>
            Contact Me
          </BrutalistButton>
        </div>
      </div>
    </section>
  );
}
