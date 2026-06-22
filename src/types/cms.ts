// CMS Type Definitions — edit the JSON files in /src/lib/cms/ to update content

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  color: string;
  tags: string[];
  year: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  links: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface CMSData {
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
  team: TeamMember[];
}
