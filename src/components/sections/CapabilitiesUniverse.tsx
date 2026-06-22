'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, MeshDistortMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import type { Service } from '@/types/cms';

interface ServiceIslandProps {
  service: Service;
  position: [number, number, number];
  index: number;
  onHover: (service: Service | null) => void;
  isHovered: boolean;
}

function ServiceIsland({ service, position, index, onHover, isHovered }: ServiceIslandProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const color = service.color;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.3 + index;
    meshRef.current.rotation.x = Math.sin(t * 0.5 + index) * 0.1;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.5;
      ringRef.current.scale.setScalar(isHovered ? 1.2 : 1);
    }
  });

  const geometries = [
    <icosahedronGeometry key="ico" args={[0.6, 1]} />,
    <octahedronGeometry key="oct" args={[0.65]} />,
    <dodecahedronGeometry key="dod" args={[0.55]} />,
    <tetrahedronGeometry key="tet" args={[0.7]} />,
    <sphereGeometry key="sph" args={[0.6, 16, 16]} />,
    <cylinderGeometry key="cyl" args={[0.4, 0.5, 0.8, 6]} />,
  ];

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5} position={position}>
      <group
        onPointerEnter={() => onHover(service)}
        onPointerLeave={() => onHover(null)}
      >
        {/* Main shape */}
        <mesh ref={meshRef} castShadow>
          {geometries[index % geometries.length]}
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHovered ? 0.6 : 0.3}
            roughness={0.1}
            metalness={0.6}
            wireframe={index % 3 === 2}
          />
        </mesh>

        {/* Orbit ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.01, 8, 64]} />
          <meshBasicMaterial color={color} transparent opacity={isHovered ? 0.5 : 0.15} />
        </mesh>

        {/* Glow sphere */}
        <mesh scale={isHovered ? 1.8 : 1.5}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.04} />
        </mesh>

        {/* Particles around island */}
        <IslandParticles color={color} count={20} />
      </group>
    </Float>
  );
}

function IslandParticles({ color, count }: { color: string; count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useRef(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const r = 0.8 + Math.random() * 0.6;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    return pos;
  }).current;

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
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
      <pointsMaterial size={0.03} color={color} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function UniverseGrid() {
  const gridRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y = -3;
      (gridRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.08 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.02;
    }
  });
  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[20, 20, 20, 20]} />
      <meshBasicMaterial color="#1677FF" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

// Island layout positions
const ISLAND_POSITIONS: [number, number, number][] = [
  [-3.5, 0.5, 0],
  [-1.2, 1, 1],
  [1.2, -0.5, 0.5],
  [3.5, 0.8, 0],
  [-2, -1, -1],
  [2.2, -1, -0.5],
];

interface CapabilitiesUniverseProps {
  services: Service[];
}

export function CapabilitiesUniverse({ services }: CapabilitiesUniverseProps) {
  const [hoveredService, setHoveredService] = useState<Service | null>(null);

  return (
    <section id="services" className="relative min-h-screen bg-bg overflow-hidden py-24">
      {/* Section Header */}
      <div className="relative z-10 text-center mb-0 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] text-white/30 uppercase">Capabilities</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            What We Build
          </h2>
          <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
            Six specialized disciplines. One seamlessly integrated studio.
          </p>
        </motion.div>
      </div>

      {/* 3D Canvas */}
      <div className="relative h-[60vh] md:h-[70vh]">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 1, 9], fov: 60 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.2} />
            <pointLight position={[0, 5, 5]} intensity={2} color="#ffffff" />
            {services.map((service, i) => (
              <ServiceIsland
                key={service.id}
                service={service}
                position={ISLAND_POSITIONS[i] || [0, 0, 0]}
                index={i}
                onHover={setHoveredService}
                isHovered={hoveredService?.id === service.id}
              />
            ))}
            <UniverseGrid />
          </Canvas>
        </Suspense>

        {/* Hover tooltip */}
        <AnimatePresence>
          {hoveredService && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-8 left-1/2 -translate-x-1/2 glass rounded-2xl p-5 max-w-xs text-center pointer-events-none"
            >
              <div
                className="text-sm font-semibold mb-1"
                style={{ color: hoveredService.color }}
              >
                {hoveredService.title}
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                {hoveredService.description.split('.')[0]}.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-0">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass rounded-2xl p-6 group cursor-default hover:border-white/10 transition-all duration-300 gradient-border"
            onMouseEnter={() => setHoveredService(service)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div
              className="w-2 h-2 rounded-full mb-4 transition-all duration-300 group-hover:scale-150"
              style={{ background: service.color }}
            />
            <h3 className="text-lg font-semibold mb-2 group-hover:text-white/90 transition-colors">
              {service.title}
            </h3>
            <p className="text-sm text-white/40 leading-relaxed mb-4">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {service.features.slice(0, 3).map((f) => (
                <span
                  key={f}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/30"
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
