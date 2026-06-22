'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function MergingSpheres({ scrollProgress }: { scrollProgress: number }) {
  const orangeSphereRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null);
  const blueSphereRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null);
  const mergedRef = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null);
  const groupRef = useRef<THREE.Group>(null);

  const orangeMat = useRef(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FF4400'),
      emissive: new THREE.Color('#FF2200'),
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.3,
    })
  );
  const blueMat = useRef(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1677FF'),
      emissive: new THREE.Color('#0055CC'),
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.3,
    })
  );
  const mergedMat = useRef(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8855FF'),
      emissive: new THREE.Color('#6633CC'),
      emissiveIntensity: 0.8,
      roughness: 0.05,
      metalness: 0.5,
    })
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress;

    if (orangeSphereRef.current) {
      orangeSphereRef.current.position.x = -2.5 + p * 2.5;
      orangeSphereRef.current.position.y = Math.sin(t * 0.8) * 0.15;
      orangeSphereRef.current.scale.setScalar(1 - p * 0.6);
      orangeSphereRef.current.material.opacity = 1 - p * 2;
      orangeSphereRef.current.material.transparent = true;
    }
    if (blueSphereRef.current) {
      blueSphereRef.current.position.x = 2.5 - p * 2.5;
      blueSphereRef.current.position.y = Math.sin(t * 0.8 + Math.PI) * 0.15;
      blueSphereRef.current.scale.setScalar(1 - p * 0.6);
      blueSphereRef.current.material.opacity = 1 - p * 2;
      blueSphereRef.current.material.transparent = true;
    }
    if (mergedRef.current) {
      const mergeProgress = Math.max(0, (p - 0.4) / 0.6);
      mergedRef.current.scale.setScalar(mergeProgress * 1.2);
      mergedRef.current.rotation.y = t * 0.5;
      mergedRef.current.rotation.x = t * 0.3;
      mergedRef.current.material.emissiveIntensity = 0.4 + Math.sin(t * 2) * 0.2;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={orangeSphereRef} material={orangeMat.current}>
        <sphereGeometry args={[0.9, 64, 64]} />
      </mesh>
      <mesh ref={blueSphereRef} material={blueMat.current}>
        <sphereGeometry args={[0.9, 64, 64]} />
      </mesh>
      <mesh ref={mergedRef} scale={0} material={mergedMat.current}>
        <icosahedronGeometry args={[1, 4]} />
      </mesh>
      <HeroParticles scrollProgress={scrollProgress} />
    </group>
  );
}

function HeroParticles({ scrollProgress }: { scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 400;

  const positions = useRef(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }).current;

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.04;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions()}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#ffffff"
        transparent
        opacity={0.3 + scrollProgress * 0.2}
        sizeAttenuation
      />
    </points>
  );
}

function HeroLights() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[-4, 2, 2]} color="#FF4400" intensity={3} distance={10} />
      <pointLight position={[4, 2, 2]} color="#1677FF" intensity={3} distance={10} />
      <pointLight position={[0, -2, 3]} color="#ffffff" intensity={0.5} distance={8} />
    </>
  );
}

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      },
    });

    if (headlineRef.current) {
      tl.to(headlineRef.current, { y: -120, opacity: 0, ease: 'none' }, 0);
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative h-[200vh] bg-bg">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 6], fov: 55 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <HeroLights />
              <MergingSpheres scrollProgress={scrollProgressRef.current} />
            </Canvas>
          </Suspense>
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, #050505 100%)',
          }}
        />

        <div
          ref={headlineRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
          >
            <span className="text-xs tracking-[0.4em] text-white/30 uppercase">
              Premium Product Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none mb-6 max-w-5xl"
          >
            We Build Digital
            <br />
            <span className="gradient-text-orange">Products</span> That
            <br />
            Move Business{' '}
            <span className="gradient-text-blue">Forward.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/40 max-w-xl leading-relaxed mb-10"
          >
            Websites · Apps · AI Systems · SaaS · VR Experiences · Automation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-4 pointer-events-auto"
          >
            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-orange hover:bg-orange-light transition-all duration-300 text-white font-medium text-sm tracking-wide"
            >
              Start a Project
            </a>
            <a
              href="#work"
              className="px-8 py-4 rounded-full glass hover:border-white/20 transition-all duration-300 text-white font-medium text-sm tracking-wide"
            >
              View Work
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.3em] text-white/20 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
