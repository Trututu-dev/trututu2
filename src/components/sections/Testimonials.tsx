'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Testimonial } from '@/types/cms';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-32 bg-bg overflow-hidden">
      {/* Decorative */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: '#FF4400' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] text-white/30 uppercase">Client Stories</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            Remarkable Results
          </h2>
        </motion.div>

        {/* Testimonial display */}
        <div className="relative min-h-72">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center max-w-4xl mx-auto"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <span key={i} className="text-orange text-xl">★</span>
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl lg:text-3xl font-light text-white/80 leading-relaxed mb-10">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold text-white/60 mb-2">
                  {testimonials[active].name[0]}
                </div>
                <span className="font-medium text-white">{testimonials[active].name}</span>
                <span className="text-sm text-white/40">
                  {testimonials[active].role}, {testimonials[active].company}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
            >
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? '24px' : '6px',
                  height: '6px',
                  background: i === active ? '#FF4400' : 'rgba(255,255,255,0.2)',
                }}
              />
            </button>
          ))}
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center gap-4 mt-10">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300"
                style={{
                  background: i === active ? '#FF4400' : 'rgba(255,255,255,0.05)',
                  color: i === active ? '#fff' : 'rgba(255,255,255,0.3)',
                  border: i === active ? '2px solid #FF4400' : '2px solid transparent',
                }}
              >
                {t.name[0]}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
