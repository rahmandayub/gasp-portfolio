"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BrutalistButton } from "@/components/shared/brutalist-button";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      );

      tl.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        "-=0.3"
      );

      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4 },
        "-=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center section-cream border-b-[3px] border-black"
    >
      <div className="max-w-4xl mx-auto px-4 text-center py-24">
        {/* Decorative background element */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-yellow border-[3px] border-black rotate-12 opacity-50" />
          <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-blue border-[3px] border-black -rotate-12 opacity-50" />
        </div>

        <h1
          ref={titleRef}
          className="font-heading font-black text-5xl sm:text-7xl md:text-8xl leading-[0.9] mb-6"
        >
          Full Stack
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: "3px #1A1A1A" }}>
            Web Developer
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I build performant, accessible web applications from front to back.
          Clean code, great UX, shipped products.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <BrutalistButton href="/projects" variant="yellow" size="lg">
            View Projects
          </BrutalistButton>
          <BrutalistButton href="/resume" variant="default" size="lg">
            See Resume
          </BrutalistButton>
        </div>
      </div>
    </section>
  );
}
