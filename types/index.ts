export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  featured: boolean;
}

export interface ResumeEntry {
  title: string;
  organization: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface ResumeData {
  name: string;
  headline: string;
  summary: string;
  skills: { category: string; items: string[] }[];
  experience: ResumeEntry[];
  education: ResumeEntry[];
}
