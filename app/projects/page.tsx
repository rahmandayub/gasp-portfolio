import { ProjectGrid } from "@/components/projects/project-grid";

export const metadata = {
  title: "Projects — Gasp Portfolio",
  description: "Browse all full stack web development projects",
};

export default function ProjectsPage() {
  return (
    <div>
      <section className="section-cream border-b-[3px] border-black">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h1 className="font-heading font-black text-5xl sm:text-6xl mb-4">
            Projects
          </h1>
          <p className="font-body text-lg max-w-2xl">
            A collection of full stack projects I&apos;ve built — from e-commerce platforms to real-time dashboards.
            Filter by technology to find what interests you.
          </p>
        </div>
      </section>
      <ProjectGrid />
    </div>
  );
}
