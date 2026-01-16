import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// High-tech CFD Streamlines - Sharp, thin airflow visualization
function CFDStreamlines({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  // Create sharp, precise streamlines
  const streamlines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const lineCount = 35;
    
    for (let i = 0; i < lineCount; i++) {
      const line: THREE.Vector3[] = [];
      const yOffset = (i - lineCount / 2) * 0.35;
      const zOffset = Math.sin(i * 0.5) * 1.5;
      
      for (let x = -12; x <= 12; x += 0.3) {
        // CFD-style turbulence simulation
        const turbulence = Math.sin(x * 0.4 + i * 0.2) * 0.25 * Math.exp(-Math.abs(x) * 0.03);
        const vortex = Math.cos(x * 0.25 + i * 0.15) * 0.15;
        const wake = Math.sin(x * 0.8) * 0.1 * Math.exp(-Math.abs(x - 2) * 0.1);
        
        line.push(new THREE.Vector3(
          x,
          yOffset + turbulence + vortex + wake,
          zOffset + Math.sin(x * 0.15 + i * 0.1) * 0.6
        ));
      }
      lines.push(line);
    }
    return lines;
  }, []);

  // Flow particles for depth
  const particles = useMemo(() => {
    const count = 800;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * 24 - 12;
      positions[i * 3 + 1] = Math.random() * 10 - 5;
      positions[i * 3 + 2] = Math.random() * 6 - 3;
      velocities[i] = 0.015 + Math.random() * 0.025;
      sizes[i] = Math.random() * 0.5 + 0.5;
    }
    
    return { positions, velocities, sizes, count };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = mousePosition.x * 0.08;
      groupRef.current.rotation.x = mousePosition.y * 0.04;
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
    
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particles.count; i++) {
        positions[i * 3] += particles.velocities[i];
        if (positions[i * 3] > 12) {
          positions[i * 3] = -12;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Sharp CFD streamlines */}
      {streamlines.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={line.length}
              array={new Float32Array(line.flatMap(v => [v.x, v.y, v.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial 
            color={i % 3 === 0 ? "#0ea5e9" : i % 3 === 1 ? "#06b6d4" : "#14b8a6"} 
            opacity={0.15 + (i % 4) * 0.05} 
            transparent 
            linewidth={1}
          />
        </line>
      ))}
      
      {/* Flow particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.count}
            array={particles.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.02} 
          color="#0ea5e9" 
          transparent 
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// Satellite Network / Technical Grid
function TechnicalGrid({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const gridRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Points>(null);
  
  // Create precise grid with nodes
  const grid = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const size = 16;
    const divisions = 24;
    const step = size / divisions;
    
    for (let i = 0; i <= divisions; i++) {
      const pos = -size / 2 + i * step;
      // Horizontal
      lines.push({
        start: new THREE.Vector3(-size / 2, pos, 0),
        end: new THREE.Vector3(size / 2, pos, 0)
      });
      // Vertical
      lines.push({
        start: new THREE.Vector3(pos, -size / 2, 0),
        end: new THREE.Vector3(pos, size / 2, 0)
      });
    }
    return lines;
  }, []);

  // Grid intersection nodes
  const nodes = useMemo(() => {
    const positions: number[] = [];
    const size = 16;
    const divisions = 24;
    const step = size / divisions;
    
    for (let i = 0; i <= divisions; i += 2) {
      for (let j = 0; j <= divisions; j += 2) {
        if (Math.random() > 0.7) {
          positions.push(
            -size / 2 + i * step,
            -size / 2 + j * step,
            0
          );
        }
      }
    }
    return new Float32Array(positions);
  }, []);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = -0.6 + mousePosition.y * 0.15;
      gridRef.current.rotation.y = mousePosition.x * 0.15;
      gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2, -8]}>
      {grid.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                line.start.x, line.start.y, line.start.z,
                line.end.x, line.end.y, line.end.z
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial 
            color="#0c4a6e" 
            opacity={0.25} 
            transparent 
          />
        </line>
      ))}
      
      {/* Glowing nodes */}
      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodes.length / 3}
            array={nodes}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.08} 
          color="#0ea5e9" 
          transparent 
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// Rotating turbine wireframe - engineering precision
function TurbineCore({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const bladeCount = 16;
    const rings = 10;
    
    // Precision turbine rings
    for (let ring = 0; ring < rings; ring++) {
      const radius = 0.3 + ring * 0.25;
      const segments = 48;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          ring * 0.12 - 0.5
        ));
      }
    }
    
    // Sharp blade spokes
    for (let blade = 0; blade < bladeCount; blade++) {
      const angle = (blade / bladeCount) * Math.PI * 2;
      for (let ring = 0; ring < rings - 1; ring++) {
        const r1 = 0.3 + ring * 0.25;
        const r2 = 0.3 + (ring + 1) * 0.25;
        const twist = ring * 0.03;
        points.push(new THREE.Vector3(
          Math.cos(angle + twist) * r1,
          Math.sin(angle + twist) * r1,
          ring * 0.12 - 0.5
        ));
        points.push(new THREE.Vector3(
          Math.cos(angle + twist + 0.04) * r2,
          Math.sin(angle + twist + 0.04) * r2,
          (ring + 1) * 0.12 - 0.5
        ));
      }
    }
    
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.003;
      groupRef.current.rotation.x = 0.3 + mousePosition.y * 0.2;
      groupRef.current.rotation.y = mousePosition.x * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[4.5, 0.5, -3]} scale={1.2}>
      <lineSegments>
        <bufferGeometry attach="geometry" {...geometry} />
        <lineBasicMaterial attach="material" color="#0ea5e9" opacity={0.35} transparent />
      </lineSegments>
      
      {/* Core glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// Ambient floating elements
function AmbientElements() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
        <mesh position={[-6, 3, -4]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#0ea5e9" transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
        <mesh position={[6, -2, -3]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.6} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
        <mesh position={[-3, -3, -5]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} />
        </mesh>
      </Float>
    </>
  );
}

// Main scene
function Scene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.4} color="#0ea5e9" />
      <pointLight position={[-10, -5, 5]} intensity={0.2} color="#14b8a6" />
      
      <Stars 
        radius={120} 
        depth={60} 
        count={1500} 
        factor={3} 
        saturation={0} 
        fade 
        speed={0.3}
      />
      
      <TechnicalGrid mousePosition={mousePosition} />
      <CFDStreamlines mousePosition={mousePosition} />
      <TurbineCore mousePosition={mousePosition} />
      <AmbientElements />
    </>
  );
}

export function Aerospace3DBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition(prev => ({
        x: prev.x + (x - prev.x) * 0.05,
        y: prev.y + (y - prev.y) * 0.05
      }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        background: 'radial-gradient(ellipse at 30% 20%, #0c1929 0%, #080f1a 50%, #050a12 100%)' 
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 1.5]}
      >
        <Scene mousePosition={mousePosition} />
      </Canvas>
      
      {/* Subtle depth gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050a12]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050a12]/30 via-transparent to-[#050a12]/30 pointer-events-none" />
      
      {/* Premium vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5, 10, 18, 0.5) 100%)'
        }}
      />
    </div>
  );
}
