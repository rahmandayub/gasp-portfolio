import { Hero } from "@/components/home/hero";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { AboutPreview } from "@/components/home/about-preview";

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProjects />
      <AboutPreview />
    </div>
  );
}
