'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/types/cms';

interface ProjectPortalProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

function ProjectPortal({ project, index, onSelect }: ProjectPortalProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: '1000px' }}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer group"
    >
      <motion.div
        animate={{ y: hovered ? -8 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)`,
          border: `1px solid ${project.color}20`,
        }}
      >
        {/* Portal visual */}
        <div className="relative h-64 md:h-72 overflow-hidden">
          {/* Animated gradient background */}
          <motion.div
            animate={{
              background: hovered
                ? `radial-gradient(ellipse at 50% 50%, ${project.color}30, transparent 70%)`
                : `radial-gradient(ellipse at 30% 70%, ${project.color}15, transparent 70%)`,
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(${project.color}40 1px, transparent 1px), linear-gradient(90deg, ${project.color}40 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Project category pill */}
          <div className="absolute top-4 left-4">
            <span
              className="text-xs font-medium px-3 py-1.5 rounded-full"
              style={{
                background: `${project.color}20`,
                color: project.color,
                border: `1px solid ${project.color}30`,
              }}
            >
              {project.category}
            </span>
          </div>

          <div className="absolute top-4 right-4 text-xs text-white/20">
            {project.year}
          </div>

          {/* Center emblem */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: hovered ? 1.15 : 1, rotate: hovered ? 5 : 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold tracking-tight"
                style={{
                  background: `${project.color}20`,
                  border: `1px solid ${project.color}40`,
                  color: project.color,
                }}
              >
                {project.title[0]}
              </div>
              {/* Orbit dots */}
              {[0, 120, 240].map((deg) => (
                <motion.div
                  key={deg}
                  animate={{ rotate: hovered ? deg + 60 : deg }}
                  transition={{ duration: 2, repeat: hovered ? Infinity : 0 }}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <div
                    className="w-2 h-2 rounded-full -mt-12"
                    style={{ background: project.color }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Hover overlay */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            className="absolute inset-0 flex items-end justify-center pb-6"
          >
            <span
              className="text-sm font-medium px-5 py-2 rounded-full"
              style={{ background: project.color, color: '#fff' }}
            >
              View Case Study →
            </span>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-1 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-white/40 mb-4 leading-relaxed">
            {project.description}
          </p>
          <div className="flex gap-4 text-xs text-white/25">
            {project.results.slice(0, 2).map((result, i) => (
              <span key={i} style={{ color: `${project.color}80` }}>
                {result}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative glass rounded-3xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
        style={{ border: `1px solid ${project.color}30` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
        >
          ×
        </button>

        {/* Header */}
        <div
          className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4"
          style={{ background: `${project.color}20`, color: project.color }}
        >
          {project.category}
        </div>
        <h2 className="text-3xl font-semibold mb-2">{project.title}</h2>
        <p className="text-white/50 mb-8">{project.description}</p>

        {/* Three columns */}
        <div className="space-y-6">
          {[
            { label: 'Challenge', content: project.challenge },
            { label: 'Solution', content: project.solution },
          ].map(({ label, content }) => (
            <div key={label}>
              <span
                className="text-xs tracking-widest uppercase font-medium"
                style={{ color: project.color }}
              >
                {label}
              </span>
              <p className="mt-2 text-white/60 text-sm leading-relaxed">{content}</p>
            </div>
          ))}

          <div>
            <span
              className="text-xs tracking-widest uppercase font-medium"
              style={{ color: project.color }}
            >
              Results
            </span>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {project.results.map((result, i) => (
                <div
                  key={i}
                  className="rounded-xl p-3 text-sm font-medium"
                  style={{ background: `${project.color}10`, color: project.color }}
                >
                  {result}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-8 flex-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/30">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

interface ProjectGalleryProps {
  projects: Project[];
}

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-32 bg-bg-secondary">
      {/* Background lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '100% 120px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs tracking-[0.4em] text-white/30 uppercase">Selected Work</span>
            <div className="flex flex-col md:flex-row md:items-end justify-between mt-4 gap-4">
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
                Products That
                <br />
                <span className="gradient-text-orange">Define Industries.</span>
              </h2>
              <p className="text-white/40 max-w-xs text-sm leading-relaxed">
                Every project is an opportunity to redefine what&apos;s possible in its category.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Portal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectPortal
              key={project.id}
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12"
        >
          {[
            { value: '60+', label: 'Products Shipped' },
            { value: '$2.4B', label: 'Revenue Influenced' },
            { value: '99.9%', label: 'Uptime Average' },
            { value: '4.9★', label: 'App Store Rating' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl md:text-4xl font-semibold gradient-text-orange mb-1">
                {value}
              </div>
              <div className="text-sm text-white/30">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
