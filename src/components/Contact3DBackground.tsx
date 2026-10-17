import { useRef, useMemo, useEffect, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { Pause, Play, RotateCcw, Zap } from 'lucide-react';

type Motion = { x: number; y: number; impulse: number; paused: boolean; reduced: boolean };
type Palette = { primary: string; accent: string; secondary: string };

// Floating data nodes
function DataNodes({ palette }: { palette: Palette }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodes = useMemo(() => {
    const positions: { x: number; y: number; z: number; size: number }[] = [];
    const count = 30;
    
    for (let i = 0; i < count; i++) {
      positions.push({
        x: Math.random() * 20 - 10,
        y: Math.random() * 12 - 6,
        z: Math.random() * 8 - 4,
        size: 0.02 + Math.random() * 0.04
      });
    }
    
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <Float key={i} speed={1 + i * 0.1} rotationIntensity={0.1} floatIntensity={0.5}>
          <mesh position={[node.x, node.y, node.z]}>
            <sphereGeometry args={[node.size, 8, 8]} />
            <meshBasicMaterial 
              color={i % 3 === 0 ? palette.primary : palette.accent}
              transparent 
              opacity={0.6} 
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Connection lines between nodes
function ConnectionLines() {
  const linesRef = useRef<THREE.Group>(null);
  
  const lines = useMemo(() => {
    const connections: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const count = 15;
    
    for (let i = 0; i < count; i++) {
      connections.push({
        start: new THREE.Vector3(
          Math.random() * 16 - 8,
          Math.random() * 10 - 5,
          Math.random() * 6 - 3
        ),
        end: new THREE.Vector3(
          Math.random() * 16 - 8,
          Math.random() * 10 - 5,
          Math.random() * 6 - 3
        )
      });
    }
    
    return connections;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, i) => {
        const points = [line.start, line.end];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        
        return (
          <line key={i}>
            <bufferGeometry attach="geometry" {...geometry} />
            <lineBasicMaterial 
              attach="material" 
              color="#0c4a6e" 
              transparent 
              opacity={0.2} 
            />
          </line>
        );
      })}
    </group>
  );
}

// Floating geometric shapes
function FloatingShapes({ palette }: { palette: Palette }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh position={[-6, 2, -5]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshBasicMaterial color={palette.primary} wireframe transparent opacity={0.4} />
        </mesh>
      </Float>
      
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[5, -1, -4]}>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshBasicMaterial color={palette.accent} wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh position={[0, 3, -6]}>
          <dodecahedronGeometry args={[0.2, 0]} />
          <meshBasicMaterial color={palette.accent} wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

// Subtle grid floor
function GridFloor({ palette }: { palette: Palette }) {
  const gridRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -4, -5]}>
      <planeGeometry args={[30, 20, 20, 15]} />
      <meshBasicMaterial 
        color={palette.secondary}
        wireframe 
        transparent 
        opacity={0.08} 
      />
    </mesh>
  );
}

// Scene composition
function Scene({ palette, motion }: { palette: Palette; motion: MutableRefObject<Motion> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, rawDelta) => {
    if (!group.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const current = motion.current;
    current.impulse *= Math.exp(-2 * dt);
    const blend = 1 - Math.exp(-4 * dt);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, current.x * 0.22 + current.impulse * 0.16, blend);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, current.y * 0.12, blend);
    group.current.scale.setScalar(1 + current.impulse * 0.07);
  });
  return (
    <group ref={group}>
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color={palette.primary} />
      <pointLight position={[-10, -5, 5]} intensity={0.2} color={palette.accent} />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={1500} 
        factor={3} 
        saturation={0.1} 
        fade 
        speed={0.3}
      />
      
      <DataNodes palette={palette} />
      <FloatingShapes palette={palette} />
      <GridFloor palette={palette} />
    </group>
  );
}

export function Contact3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({ x: 0, y: 0, impulse: 0, paused: false, reduced: false });
  const [paused, setPaused] = useState(false);
  const [palette, setPalette] = useState<Palette>();
  useEffect(() => {
    const container = containerRef.current;
    const section = container?.closest('section');
    if (!container || !section) return;
    const css = getComputedStyle(container);
    const token = (name: string) => `hsl(${css.getPropertyValue(name).trim().split(/\s+/).join(', ')})`;
    setPalette({ primary: token('--primary'), accent: token('--accent'), secondary: token('--secondary') });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateReduced = () => { motion.current.reduced = reduced.matches; motion.current.paused = reduced.matches; setPaused(reduced.matches); };
    updateReduced();
    reduced.addEventListener('change', updateReduced);
    const move = (event: PointerEvent) => {
      if (motion.current.reduced || motion.current.paused) return;
      const rect = section.getBoundingClientRect();
      motion.current.x = (event.clientX - rect.left) / rect.width * 2 - 1;
      motion.current.y = (event.clientY - rect.top) / rect.height * 2 - 1;
    };
    const click = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest('a,button,input,textarea,label') || motion.current.reduced || motion.current.paused) return;
      move(event);
      motion.current.impulse = 1;
    };
    section.addEventListener('pointermove', move);
    section.addEventListener('pointerdown', click);
    return () => {
      reduced.removeEventListener('change', updateReduced);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerdown', click);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="contact-scene absolute inset-0 w-full h-full bg-background"
    >
      {palette && <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 1.5]}
        frameloop={paused ? 'demand' : 'always'}
      >
        <Scene palette={palette} motion={motion} />
      </Canvas>}
      
      {/* Depth gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
      
      {/* Vignette */}
      <div className="contact-vignette absolute inset-0 pointer-events-none" />
      <div className="absolute top-4 right-6 z-20 flex gap-1" role="toolbar" aria-label="Background motion controls">
        <Button variant="ghost" size="icon" title={paused ? 'Play motion' : 'Pause motion'} aria-label={paused ? 'Play motion' : 'Pause motion'} onClick={() => { motion.current.paused = !paused; setPaused(!paused); }}>{paused ? <Play /> : <Pause />}</Button>
        <Button variant="ghost" size="icon" title="Pulse motion" aria-label="Pulse motion" disabled={paused} onClick={() => { motion.current.impulse = 1; }}><Zap /></Button>
        <Button variant="ghost" size="icon" title="Reset view" aria-label="Reset view" onClick={() => { motion.current.x = 0; motion.current.y = 0; motion.current.impulse = 0; motion.current.paused = motion.current.reduced; setPaused(motion.current.reduced); }}><RotateCcw /></Button>
      </div>
    </div>
  );
}
