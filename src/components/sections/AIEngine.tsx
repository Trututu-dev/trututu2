'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Neural network nodes
const NODE_COUNT = 28;
const LAYER_SIZES = [5, 8, 8, 7];

function generateNodes() {
  const nodes: { position: [number, number, number]; layer: number }[] = [];
  let nodeIndex = 0;
  const totalLayers = LAYER_SIZES.length;

  LAYER_SIZES.forEach((size, layerIndex) => {
    for (let i = 0; i < size; i++) {
      const x = (layerIndex / (totalLayers - 1)) * 6 - 3;
      const y = (i / (size - 1)) * 4 - 2;
      const z = (Math.random() - 0.5) * 0.5;
      nodes.push({ position: [x, y, z], layer: layerIndex });
    }
  });
  return nodes;
}

const NODES = generateNodes();

function NeuralNode({
  position,
  layer,
  index,
}: {
  position: [number, number, number];
  layer: number;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const colors = ['#FF4400', '#1677FF', '#2F7BFF', '#9B6DFF'];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const pulse = Math.sin(t * 2 + index * 0.4) * 0.5 + 0.5;
    meshRef.current.scale.setScalar(0.05 + pulse * 0.04);
    (meshRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4 + pulse * 0.6;
  });

  const color = colors[layer % colors.length];

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0.1}
        metalness={0.5}
      />
    </mesh>
  );
}

function NeuralConnections() {
  const linesRef = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (!linesRef.current) return;
    const positions: number[] = [];

    // Connect adjacent layers
    let srcStart = 0;
    for (let l = 0; l < LAYER_SIZES.length - 1; l++) {
      const srcCount = LAYER_SIZES[l];
      const dstCount = LAYER_SIZES[l + 1];
      const dstStart = srcStart + srcCount;

      for (let i = 0; i < srcCount; i++) {
        for (let j = 0; j < dstCount; j++) {
          // Skip some connections for visual clarity
          if (Math.random() > 0.6) continue;
          const src = NODES[srcStart + i];
          const dst = NODES[dstStart + j];
          positions.push(...src.position, ...dst.position);
        }
      }
      srcStart += srcCount;
    }

    const geo = linesRef.current.geometry;
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.08 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.04;
    }
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry />
      <lineBasicMaterial color="#2F7BFF" transparent opacity={0.1} />
    </lineSegments>
  );
}

function DataStreams() {
  const count = 30;
  const pointsRef = useRef<THREE.Points>(null);
  const offsets = useRef(Array.from({ length: count }, () => Math.random()));

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      const progress = ((t * 0.4 + offsets.current[i]) % 1);
      const x = progress * 7 - 3.5;
      const y = (Math.sin(progress * Math.PI * 2 + i) * 0.3);
      const z = (Math.cos(progress * Math.PI + i * 0.5) * 0.3);
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  });

  const initialPositions = new Float32Array(count * 3);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={initialPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#FF4400" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function NeuralScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {NODES.map((node, i) => (
        <NeuralNode key={i} {...node} index={i} />
      ))}
      <NeuralConnections />
      <DataStreams />
    </group>
  );
}

const AI_CAPABILITIES = [
  { label: 'LLM Fine-tuning', value: 97 },
  { label: 'RAG Pipelines', value: 94 },
  { label: 'Computer Vision', value: 89 },
  { label: 'Workflow Automation', value: 99 },
  { label: 'Real-time Inference', value: 92 },
];

const POWERED_BY = ['Websites', 'Apps', 'Automation', 'CRM Systems', 'Analytics', 'SaaS'];

export function AIEngine() {
  return (
    <section className="relative py-32 bg-bg-secondary overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(22,119,255,0.06), transparent)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] text-white/30 uppercase">Intelligence Layer</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            AI Engine
          </h2>
          <p className="mt-4 text-white/40 max-w-lg mx-auto">
            Every product we build has an intelligence layer. From simple automation to complex
            multi-modal AI, we engineer the systems that give your product an unfair advantage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Neural network visualization */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-72 md:h-96 rounded-2xl overflow-hidden glass gradient-border"
          >
            {/* Canvas */}
            <Suspense fallback={null}>
              <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.3} />
                <pointLight position={[3, 3, 3]} color="#1677FF" intensity={2} />
                <pointLight position={[-3, -3, 2]} color="#FF4400" intensity={1.5} />
                <NeuralScene />
              </Canvas>
            </Suspense>

            {/* Overlay labels */}
            <div className="absolute top-4 left-4">
              <span className="text-xs text-blue/70 tracking-widest uppercase">
                Neural Network
              </span>
            </div>
            <div className="absolute bottom-4 right-4 flex gap-2">
              {['Input', 'Hidden', 'Output'].map((l) => (
                <span key={l} className="text-xs text-white/20 glass px-2 py-1 rounded">
                  {l}
                </span>
              ))}
            </div>

            {/* Floating stats */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/2 right-4 -translate-y-1/2 glass rounded-xl p-3 text-center"
            >
              <div className="text-xl font-bold text-orange">99.2%</div>
              <div className="text-xs text-white/30">Accuracy</div>
            </motion.div>
          </motion.div>

          {/* Capabilities */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Intelligence that ships.
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                We don&apos;t just integrate AI — we architect it. Fine-tuned models, vector databases,
                RAG systems, and real-time inference pipelines built for production from day one.
              </p>
            </div>

            {/* Capability bars */}
            <div className="space-y-4">
              {AI_CAPABILITIES.map((cap, i) => (
                <motion.div
                  key={cap.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">{cap.label}</span>
                    <span className="text-white/30">{cap.value}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cap.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, #FF4400, #1677FF)`,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Powered by */}
            <div>
              <div className="text-xs text-white/20 uppercase tracking-widest mb-3">Powers</div>
              <div className="flex flex-wrap gap-2">
                {POWERED_BY.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(22,119,255,0.1)', color: '#2F7BFF' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
