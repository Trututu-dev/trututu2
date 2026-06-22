import type { CMSData, Project, Service, Testimonial, TeamMember } from '@/types/cms';
import projectsData from './projects.json';
import servicesData from './services.json';
import testimonialsData from './testimonials.json';
import teamData from './team.json';

// CMS Data Access Layer
// To edit content, modify the JSON files in this directory.
// No code changes required for content updates.

export const cms: CMSData = {
  projects: projectsData as Project[],
  services: servicesData as Service[],
  testimonials: testimonialsData as Testimonial[],
  team: teamData as TeamMember[],
};

export const getProjects = (): Project[] => cms.projects;
export const getProject = (id: string): Project | undefined =>
  cms.projects.find((p) => p.id === id);

export const getServices = (): Service[] => cms.services;
export const getService = (id: string): Service | undefined =>
  cms.services.find((s) => s.id === id);

export const getTestimonials = (): Testimonial[] => cms.testimonials;
export const getTeam = (): TeamMember[] => cms.team;
