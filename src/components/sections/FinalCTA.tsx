'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function FinalOrb() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  const outerMat = new THREE.MeshStandardMaterial({
    color: '#FF4400',
    emissive: '#FF2200',
    emissiveIntensity: 0.5,
    roughness: 0.1,
    metalness: 0.7,
    wireframe: true,
  });

  const innerMat = new THREE.MeshStandardMaterial({
    color: '#FF6600',
    emissive: '#FF4400',
    emissiveIntensity: 1,
    roughness: 0,
    metalness: 0.8,
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.3;
      outerRef.current.rotation.z = t * 0.15;
      outerRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.04);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.4;
      innerRef.current.rotation.x = t * 0.2;
      (innerRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.8 + Math.sin(t * 2) * 0.3;
    }
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.5;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.3;
      ring2.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer wireframe */}
      <mesh ref={outerRef} material={outerMat}>
        <icosahedronGeometry args={[2, 2]} />
      </mesh>

      {/* Inner solid */}
      <mesh ref={innerRef} material={innerMat}>
        <icosahedronGeometry args={[1.2, 4]} />
      </mesh>

      {/* Rings */}
      <mesh ref={ring1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.5, 0.015, 8, 128]} />
        <meshBasicMaterial color="#FF4400" transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[3, 0.01, 8, 128]} />
        <meshBasicMaterial color="#1677FF" transparent opacity={0.2} />
      </mesh>

      {/* Ambient particles */}
      <CTAParticles />
    </group>
  );
}

function CTAParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 3 + Math.random() * 2;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#FF4400" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-bg flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,68,0,0.08), transparent)',
        }}
      />

      {/* 3D Canvas */}
      <div className="absolute inset-0 opacity-70">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 55 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.1} />
            <pointLight position={[0, 0, 4]} color="#FF4400" intensity={4} />
            <pointLight position={[-4, 4, 2]} color="#1677FF" intensity={2} />
            <FinalOrb />
          </Canvas>
        </Suspense>
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 20%, #050505 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo mark */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full bg-orange opacity-80 animate-pulse-glow" />
              <div className="absolute inset-1.5 rounded-full bg-bg" />
              <div className="absolute inset-3 rounded-full bg-orange opacity-70" />
            </div>
            <span className="text-2xl font-semibold tracking-[0.2em] text-white/80">
              TRUTUTU
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none mb-8">
            Let&apos;s Build
            <br />
            <span className="gradient-text-orange">Something</span>
            <br />
            <span className="text-white/80">Remarkable.</span>
          </h2>

          <p className="text-white/40 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
            From idea to market in weeks, not months. Tell us what you&apos;re building.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="mailto:hello@trututu.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-5 rounded-full bg-orange hover:bg-orange-light transition-all duration-300 text-white font-medium text-base tracking-wide shadow-2xl"
              style={{ boxShadow: '0 0 60px rgba(255,68,0,0.3)' }}
            >
              Start a Project →
            </motion.a>
            <motion.a
              href="https://cal.com/trututu"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-5 rounded-full glass hover:border-white/20 transition-all duration-300 text-white font-medium text-base tracking-wide"
            >
              Book a Call
            </motion.a>
          </div>

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-col sm:flex-row gap-6 justify-center text-sm text-white/25"
          >
            <a href="mailto:hello@trututu.com" className="hover:text-white/60 transition-colors">
              hello@trututu.com
            </a>
            <span className="hidden sm:inline text-white/10">·</span>
            <span>Toronto, Canada</span>
            <span className="hidden sm:inline text-white/10">·</span>
            <span>Response within 24 hours</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
