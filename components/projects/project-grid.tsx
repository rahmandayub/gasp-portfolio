"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, getAllTechnologies } from "@/lib/data/projects";
import { ProjectCard } from "./project-card";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const allTechs = getAllTechnologies();

  const filteredProjects = activeFilter
    ? projects.filter((p) => p.technologies.includes(activeFilter))
    : projects;

  useGSAP(
    () => {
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
    { scope: containerRef, dependencies: [filteredProjects] }
  );

  return (
    <div>
      {/* Filter bar */}
      <div className="border-b-[3px] border-black bg-white py-4">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-2 overflow-x-auto pb-2">
          <button
            className={`font-mono text-xs px-3 py-1.5 border-2 border-black whitespace-nowrap ${
              !activeFilter ? "bg-yellow" : "bg-white"
            }`}
            onClick={() => setActiveFilter(null)}
          >
            All
          </button>
          {allTechs.map((tech) => (
            <button
              key={tech}
              className={`font-mono text-xs px-3 py-1.5 border-2 border-black whitespace-nowrap ${
                activeFilter === tech ? "bg-blue text-white" : "bg-white"
              }`}
              onClick={() =>
                setActiveFilter(activeFilter === tech ? null : tech)
              }
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div
        ref={containerRef}
        className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div key={project.slug} data-project-card>
              <ProjectCard project={project} />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 font-body text-lg">
            No projects found with that filter.
          </div>
        )}
      </div>
    </div>
  );
}
