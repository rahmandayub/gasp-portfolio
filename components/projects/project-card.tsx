"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Project } from "@/types";
import { BrutalistBadge } from "@/components/shared/brutalist-badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;

      const handleEnter = () => {
        gsap.to(cardRef.current, {
          x: 3,
          y: 3,
          boxShadow: "3px 3px 0px #1A1A1A",
          duration: 0.15,
          ease: "power2.out",
        });
      };

      const handleLeave = () => {
        gsap.to(cardRef.current, {
          x: 0,
          y: 0,
          boxShadow: "6px 6px 0px #1A1A1A",
          duration: 0.15,
          ease: "power2.out",
        });
      };

      const el = cardRef.current;
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);

      return () => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      };
    },
    { scope: cardRef }
  );

  return (
    <Link href={`/projects/${project.slug}`}>
      <div
        ref={cardRef}
        className="border-[3px] border-black bg-white block"
        style={{ boxShadow: "6px 6px 0px #1A1A1A" }}
      >
        {project.images[0] && (
          <div className="relative w-full aspect-[16/10] overflow-hidden border-b-[3px] border-black">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        )}
        <div className="p-4">
          <h3 className="font-heading font-bold text-xl mb-2">{project.title}</h3>
          <p className="font-body text-sm mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <BrutalistBadge key={tech} tech={tech} />
            ))}
            {project.technologies.length > 4 && (
              <span className="font-mono text-xs px-2 py-1 border border-black">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
