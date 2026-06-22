'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PHASES = [
  {
    number: '01',
    name: 'Discover',
    tagline: 'Clarity before code.',
    description:
      'We start with deep discovery — your market, users, competitors, and constraints. We map the terrain before drawing the map.',
    deliverables: ['Strategy Brief', 'User Research', 'Competitive Analysis', 'Technical Audit'],
    color: '#FF4400',
    duration: '1–2 weeks',
  },
  {
    number: '02',
    name: 'Design',
    tagline: 'Systems, not screens.',
    description:
      'Architecture first, aesthetics second. We design systems that scale: design tokens, component libraries, interaction models, and information architecture.',
    deliverables: ['Design System', 'Interactive Prototype', 'Motion Spec', 'Dev Handoff'],
    color: '#FF6633',
    duration: '2–3 weeks',
  },
  {
    number: '03',
    name: 'Build',
    tagline: 'Engineering with intent.',
    description:
      'Production-grade code, not demos. Our engineers build with the same precision as our designers. Every commit has purpose.',
    deliverables: ['Production Codebase', 'API Integration', 'Testing Suite', 'CI/CD Pipeline'],
    color: '#1677FF',
    duration: '4–12 weeks',
  },
  {
    number: '04',
    name: 'Launch',
    tagline: 'Ship with confidence.',
    description:
      'We manage every aspect of release — infrastructure, monitoring, load testing, and rollout strategy. Your launch is never an experiment.',
    deliverables: ['Launch Plan', 'Infrastructure Setup', 'Monitoring', 'Rollout Strategy'],
    color: '#2F7BFF',
    duration: '1 week',
  },
  {
    number: '05',
    name: 'Scale',
    tagline: 'Growth is the product.',
    description:
      'Post-launch is where the real work begins. We optimize, iterate, and scale based on real data. We stay until the numbers move.',
    deliverables: ['Analytics Dashboard', 'A/B Testing', 'Performance Optimization', 'Growth Roadmap'],
    color: '#9B6DFF',
    duration: 'Ongoing',
  },
];

interface PhaseCardProps {
  phase: typeof PHASES[0];
  index: number;
}

function PhaseCard({ phase, index }: PhaseCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-8 md:gap-16 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Number + node */}
      <div className="flex-shrink-0 flex flex-col items-center gap-4">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Outer glow ring */}
          <motion.div
            animate={inView ? { scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
            className="absolute inset-0 rounded-full"
            style={{ background: phase.color, filter: 'blur(8px)' }}
          />
          <div
            className="relative w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold"
            style={{
              background: `${phase.color}20`,
              border: `2px solid ${phase.color}60`,
              color: phase.color,
            }}
          >
            {phase.number}
          </div>
        </motion.div>
      </div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 glass rounded-2xl p-6 md:p-8 gradient-border"
      >
        <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
          <div>
            <div
              className="text-xs font-medium tracking-widest uppercase mb-2"
              style={{ color: phase.color }}
            >
              {phase.tagline}
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold">{phase.name}</h3>
          </div>
          <span className="text-xs text-white/30 glass px-3 py-1.5 rounded-full">
            {phase.duration}
          </span>
        </div>

        <p className="text-white/50 leading-relaxed mb-6 text-sm md:text-base">
          {phase.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {phase.deliverables.map((d) => (
            <span
              key={d}
              className="text-xs px-3 py-1.5 rounded-full"
              style={{ background: `${phase.color}12`, color: `${phase.color}90` }}
            >
              {d}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function ProcessPath() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    gsap.fromTo(
      pathRef.current,
      { scaleY: 0, transformOrigin: 'top' },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="process" className="relative py-32 bg-bg">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs tracking-[0.4em] text-white/30 uppercase">Process</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            How We Work
          </h2>
          <p className="mt-4 text-white/40 max-w-md mx-auto">
            A battle-tested process that consistently delivers exceptional products on time.
          </p>
        </motion.div>

        {/* Process path */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-px bg-white/5">
            <div
              ref={pathRef}
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, #FF4400, #2F7BFF, #9B6DFF)',
                transformOrigin: 'top',
                scaleY: 0,
              }}
            />
          </div>

          <div className="space-y-16">
            {PHASES.map((phase, i) => (
              <PhaseCard key={phase.name} phase={phase} index={i} />
            ))}
          </div>
        </div>

        {/* Timeline CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/30 text-sm mb-6">
            Most products launch in 8–16 weeks from kick-off.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors group"
          >
            See our full methodology
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
