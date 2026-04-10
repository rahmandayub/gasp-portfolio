"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Project } from "@/types";
import { BrutalistButton } from "@/components/shared/brutalist-button";
import { BrutalistBadge } from "@/components/shared/brutalist-badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const children = containerRef.current?.children;
      if (!children) return;

      Array.from(children).forEach((child) => {
        gsap.fromTo(
          child,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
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
    <div ref={containerRef} className="max-w-4xl mx-auto px-4 py-16 space-y-12">
      {/* Title & meta */}
      <div>
        <h1 className="font-heading font-black text-4xl sm:text-5xl mb-4">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <BrutalistBadge key={tech} tech={tech} />
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          {project.githubUrl && (
            <BrutalistButton href={project.githubUrl} variant="default" external>
              View on GitHub
            </BrutalistButton>
          )}
          {project.liveUrl && (
            <BrutalistButton href={project.liveUrl} variant="blue" external>
              Live Demo
            </BrutalistButton>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="section-light border-[3px] border-black p-6" style={{ boxShadow: "6px 6px 0px #1A1A1A" }}>
        {project.longDescription.split("\n\n").map((paragraph, i) => (
          <p key={i} className={`font-body text-base leading-relaxed ${i > 0 ? "mt-4" : ""}`}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Image gallery */}
      <div className="space-y-4">
        <h2 className="font-heading font-black text-2xl">Screenshots</h2>
        <div className="grid grid-cols-1 gap-4">
          {project.images.map((img, i) => (
            <div
              key={i}
              className="relative w-full aspect-[16/10] border-[3px] border-black overflow-hidden"
              style={{ boxShadow: "4px 4px 0px #1A1A1A" }}
            >
              <Image
                src={img}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
