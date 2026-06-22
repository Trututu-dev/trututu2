import { HeroScene } from '@/components/sections/HeroScene';
import { CapabilitiesUniverse } from '@/components/sections/CapabilitiesUniverse';
import { ProjectGallery } from '@/components/sections/ProjectGallery';
import { ProcessPath } from '@/components/sections/ProcessPath';
import { AIEngine } from '@/components/sections/AIEngine';
import { Testimonials } from '@/components/sections/Testimonials';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { getProjects, getServices, getTestimonials } from '@/lib/cms';

export default function Home() {
  const projects = getProjects();
  const services = getServices();
  const testimonials = getTestimonials();

  return (
    <>
      <HeroScene />
      <CapabilitiesUniverse services={services} />
      <ProjectGallery projects={projects} />
      <ProcessPath />
      <AIEngine />
      <Testimonials testimonials={testimonials} />
      <FinalCTA />
    </>
  );
}
