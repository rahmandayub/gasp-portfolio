"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getFeaturedProjects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/projects/project-card";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        headingRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
        }
      );

      const cards = containerRef.current?.querySelectorAll("[data-project-card]");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  const featured = getFeaturedProjects();

  return (
    <section ref={containerRef} className="section-light border-b-[3px] border-black">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <h2 ref={headingRef} className="font-heading font-black text-4xl sm:text-5xl mb-4">
          Featured Work
        </h2>
        <p className="font-body text-lg mb-12 max-w-2xl">
          A selection of projects I&apos;m proud of — built with modern tools and a focus on user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <div key={project.slug} data-project-card>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
