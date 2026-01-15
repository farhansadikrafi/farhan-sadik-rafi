import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Turbine wireframe component
function TurbineWireframe({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Create turbine blade geometry
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const bladeCount = 12;
    const rings = 8;
    
    // Create turbine rings
    for (let ring = 0; ring < rings; ring++) {
      const radius = 0.5 + ring * 0.3;
      const segments = 32;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          ring * 0.15 - 0.5
        ));
      }
    }
    
    // Create blade spokes
    for (let blade = 0; blade < bladeCount; blade++) {
      const angle = (blade / bladeCount) * Math.PI * 2;
      for (let ring = 0; ring < rings - 1; ring++) {
        const r1 = 0.5 + ring * 0.3;
        const r2 = 0.5 + (ring + 1) * 0.3;
        points.push(new THREE.Vector3(
          Math.cos(angle) * r1,
          Math.sin(angle) * r1,
          ring * 0.15 - 0.5
        ));
        points.push(new THREE.Vector3(
          Math.cos(angle + 0.05) * r2,
          Math.sin(angle + 0.05) * r2,
          (ring + 1) * 0.15 - 0.5
        ));
      }
    }
    
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.002;
      groupRef.current.rotation.x = mousePosition.y * 0.3;
      groupRef.current.rotation.y = mousePosition.x * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[3, 0, -2]}>
      <lineSegments ref={linesRef}>
        <bufferGeometry attach="geometry" {...geometry} />
        <lineBasicMaterial attach="material" color="#0ea5e9" opacity={0.4} transparent />
      </lineSegments>
    </group>
  );
}

// CFD Flow Lines - simulating airflow visualization
function CFDFlowLines({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const linesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  const flowLines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const lineCount = 20;
    
    for (let i = 0; i < lineCount; i++) {
      const line: THREE.Vector3[] = [];
      const y = (i - lineCount / 2) * 0.4;
      const z = Math.random() * 2 - 1;
      
      for (let x = -8; x <= 8; x += 0.5) {
        const turbulence = Math.sin(x * 0.5 + i * 0.3) * 0.3;
        const vortex = Math.cos(x * 0.3) * 0.2;
        line.push(new THREE.Vector3(
          x,
          y + turbulence + vortex,
          z + Math.sin(x * 0.2) * 0.5
        ));
      }
      lines.push(line);
    }
    return lines;
  }, []);

  // Particle system for flow visualization
  const particles = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * 16 - 8;
      positions[i * 3 + 1] = Math.random() * 8 - 4;
      positions[i * 3 + 2] = Math.random() * 4 - 2;
      velocities[i] = 0.02 + Math.random() * 0.03;
    }
    
    return { positions, velocities, count };
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = mousePosition.x * 0.1;
      linesRef.current.rotation.x = mousePosition.y * 0.05;
    }
    
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particles.count; i++) {
        positions[i * 3] += particles.velocities[i];
        if (positions[i * 3] > 8) {
          positions[i * 3] = -8;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={linesRef}>
      {flowLines.map((line, i) => (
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
            color={i % 2 === 0 ? "#0ea5e9" : "#14b8a6"} 
            opacity={0.3 + (i % 3) * 0.1} 
            transparent 
          />
        </line>
      ))}
      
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
          size={0.03} 
          color="#0ea5e9" 
          transparent 
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// 3D Vector Grid
function VectorGrid({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const gridRef = useRef<THREE.Group>(null);
  
  const gridLines = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const size = 12;
    const divisions = 20;
    const step = size / divisions;
    
    // Horizontal lines
    for (let i = 0; i <= divisions; i++) {
      const y = -size / 2 + i * step;
      lines.push({
        start: new THREE.Vector3(-size / 2, y, 0),
        end: new THREE.Vector3(size / 2, y, 0)
      });
    }
    
    // Vertical lines
    for (let i = 0; i <= divisions; i++) {
      const x = -size / 2 + i * step;
      lines.push({
        start: new THREE.Vector3(x, -size / 2, 0),
        end: new THREE.Vector3(x, size / 2, 0)
      });
    }
    
    return lines;
  }, []);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = -0.5 + mousePosition.y * 0.2;
      gridRef.current.rotation.y = mousePosition.x * 0.2;
      gridRef.current.position.z = -4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={gridRef} position={[0, 0, -5]}>
      {gridLines.map((line, i) => (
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
            opacity={0.4} 
            transparent 
          />
        </line>
      ))}
    </group>
  );
}

// Glowing orbs for ambient lighting effect
function GlowingOrbs() {
  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-4, 2, -3]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#0ea5e9" transparent opacity={0.8} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh position={[5, -1, -2]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh position={[2, 3, -4]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
        </mesh>
      </Float>
    </>
  );
}

// Main scene component
function Scene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#0ea5e9" />
      <pointLight position={[-10, -10, 5]} intensity={0.3} color="#14b8a6" />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={2000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />
      
      <VectorGrid mousePosition={mousePosition} />
      <CFDFlowLines mousePosition={mousePosition} />
      <TurbineWireframe mousePosition={mousePosition} />
      <GlowingOrbs />
    </>
  );
}

export function Aerospace3DBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0c1929 50%, #0a1628 100%)' }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 2]}
      >
        <Scene mousePosition={mousePosition} />
      </Canvas>
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 via-transparent to-slate-900/40 pointer-events-none" />
      
      {/* Vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(15, 23, 42, 0.4) 100%)'
        }}
      />
    </div>
  );
}
