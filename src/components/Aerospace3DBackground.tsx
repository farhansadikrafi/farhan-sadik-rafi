import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Line } from '@react-three/drei';
import * as THREE from 'three';

// Atmospheric Nebula - Volumetric depth effect
function AtmosphericNebula() {
  const nebulaRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (nebulaRef.current) {
      nebulaRef.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <mesh ref={nebulaRef} position={[0, 0, -15]} scale={[25, 25, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <meshBasicMaterial 
        color="#0c4a6e" 
        transparent 
        opacity={0.15}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Enhanced CFD Streamlines with thermal gradient colors
function CFDStreamlines({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const glowParticlesRef = useRef<THREE.Points>(null);
  
  // Create sharp, precise streamlines with thermal gradient
  const streamlines = useMemo(() => {
    const lines: { points: THREE.Vector3[]; colorIndex: number }[] = [];
    const lineCount = 45;
    
    for (let i = 0; i < lineCount; i++) {
      const line: THREE.Vector3[] = [];
      const yOffset = (i - lineCount / 2) * 0.3;
      const zOffset = Math.sin(i * 0.5) * 2;
      
      for (let x = -14; x <= 14; x += 0.25) {
        // Enhanced CFD-style turbulence simulation
        const turbulence = Math.sin(x * 0.4 + i * 0.2) * 0.3 * Math.exp(-Math.abs(x) * 0.025);
        const vortex = Math.cos(x * 0.25 + i * 0.15) * 0.2;
        const wake = Math.sin(x * 0.8) * 0.15 * Math.exp(-Math.abs(x - 2) * 0.08);
        const separation = Math.sin(x * 0.6 + i * 0.3) * 0.1;
        
        line.push(new THREE.Vector3(
          x,
          yOffset + turbulence + vortex + wake + separation,
          zOffset + Math.sin(x * 0.12 + i * 0.08) * 0.8
        ));
      }
      lines.push({ points: line, colorIndex: i });
    }
    return lines;
  }, []);

  // Thermal color palette for streamlines
  const getStreamlineColor = (index: number, total: number): string => {
    const colors = [
      "#0ea5e9", // sky-500
      "#06b6d4", // cyan-500
      "#14b8a6", // teal-500
      "#22d3ee", // cyan-400
      "#38bdf8", // sky-400
      "#67e8f9", // cyan-300
    ];
    return colors[index % colors.length];
  };

  // Enhanced flow particles with glow
  const particles = useMemo(() => {
    const count = 1200;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * 28 - 14;
      positions[i * 3 + 1] = Math.random() * 12 - 6;
      positions[i * 3 + 2] = Math.random() * 8 - 4;
      velocities[i] = 0.02 + Math.random() * 0.03;
      
      // Thermal gradient colors
      const t = Math.random();
      colors[i * 3] = 0.05 + t * 0.1;     // R
      colors[i * 3 + 1] = 0.6 + t * 0.3;  // G
      colors[i * 3 + 2] = 0.8 + t * 0.2;  // B
    }
    
    return { positions, velocities, colors, count };
  }, []);

  // Glowing accent particles
  const glowParticles = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * 24 - 12;
      positions[i * 3 + 1] = Math.random() * 10 - 5;
      positions[i * 3 + 2] = Math.random() * 6 - 3;
    }
    
    return { positions, count };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = mousePosition.x * 0.1;
      groupRef.current.rotation.x = mousePosition.y * 0.05;
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.25) * 0.3;
    }
    
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particles.count; i++) {
        positions[i * 3] += particles.velocities[i];
        if (positions[i * 3] > 14) {
          positions[i * 3] = -14;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (glowParticlesRef.current) {
      glowParticlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      glowParticlesRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Enhanced CFD streamlines with thermal gradient */}
      {streamlines.map((lineData, i) => (
        <Line
          key={i}
          points={lineData.points}
          color={getStreamlineColor(i, streamlines.length)}
          opacity={0.12 + (i % 5) * 0.025}
          transparent
          lineWidth={1.2}
        />
      ))}
      
      {/* Flow particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particles.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.025} 
          transparent 
          opacity={0.5}
          sizeAttenuation
          vertexColors
        />
      </points>

      {/* Glowing accent particles */}
      <points ref={glowParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[glowParticles.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.08} 
          color="#22d3ee" 
          transparent 
          opacity={0.7}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Enhanced Technical Grid with depth
function TechnicalGrid({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const gridRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Points>(null);
  
  // Create precise grid with nodes
  const grid = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const size = 20;
    const divisions = 30;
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

  // Grid intersection nodes with pulsing effect
  const nodes = useMemo(() => {
    const positions: number[] = [];
    const size = 20;
    const divisions = 30;
    const step = size / divisions;
    
    for (let i = 0; i <= divisions; i += 2) {
      for (let j = 0; j <= divisions; j += 2) {
        if (Math.random() > 0.6) {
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
      gridRef.current.rotation.x = -0.65 + mousePosition.y * 0.18;
      gridRef.current.rotation.y = mousePosition.x * 0.18;
      gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.03;
    }
    
    if (nodesRef.current) {
      const material = nodesRef.current.material as THREE.PointsMaterial;
      material.opacity = 0.4 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2.5, -10]}>
      {grid.map((gridLine, i) => (
        <Line
          key={i}
          points={[gridLine.start, gridLine.end]}
          color="#0c4a6e"
          opacity={0.18}
          transparent
          lineWidth={1}
        />
      ))}
      
      {/* Pulsing nodes */}
      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodes, 3]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.1} 
          color="#0ea5e9" 
          transparent 
          opacity={0.5}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Enhanced Rotating Turbine with metallic effects
function TurbineCore({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const heatRingsRef = useRef<THREE.Group>(null);

  const lineSegments = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const bladeCount = 20;
    const rings = 12;
    
    // Precision turbine rings
    for (let ring = 0; ring < rings; ring++) {
      const radius = 0.25 + ring * 0.22;
      const segments = 64;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          ring * 0.1 - 0.55
        ));
      }
    }
    
    // Sharp blade spokes with twist
    for (let blade = 0; blade < bladeCount; blade++) {
      const angle = (blade / bladeCount) * Math.PI * 2;
      for (let ring = 0; ring < rings - 1; ring++) {
        const r1 = 0.25 + ring * 0.22;
        const r2 = 0.25 + (ring + 1) * 0.22;
        const twist = ring * 0.04;
        points.push(new THREE.Vector3(
          Math.cos(angle + twist) * r1,
          Math.sin(angle + twist) * r1,
          ring * 0.1 - 0.55
        ));
        points.push(new THREE.Vector3(
          Math.cos(angle + twist + 0.05) * r2,
          Math.sin(angle + twist + 0.05) * r2,
          (ring + 1) * 0.1 - 0.55
        ));
      }
    }
    
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({ 
      color: "#0ea5e9", 
      opacity: 0.25, 
      transparent: true 
    });
    return new THREE.LineSegments(geo, mat);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.004;
      groupRef.current.rotation.x = 0.35 + mousePosition.y * 0.25;
      groupRef.current.rotation.y = mousePosition.x * 0.25;
    }
    
    if (innerCoreRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.15;
      innerCoreRef.current.scale.setScalar(scale);
      const material = innerCoreRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
    }

    if (heatRingsRef.current) {
      heatRingsRef.current.rotation.z -= 0.002;
    }
  });

  return (
    <group ref={groupRef} position={[5, 0.5, -4]} scale={1.4}>
      <primitive object={lineSegments} />
      
      {/* Heat distortion rings */}
      <group ref={heatRingsRef}>
        <mesh rotation={[0, 0, 0]}>
          <ringGeometry args={[2.8, 3, 64]} />
          <meshBasicMaterial 
            color="#0c4a6e" 
            transparent 
            opacity={0.1} 
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[0, 0, 0.5]}>
          <ringGeometry args={[3.2, 3.4, 64]} />
          <meshBasicMaterial 
            color="#0369a1" 
            transparent 
            opacity={0.08} 
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      
      {/* Glowing inner core */}
      <mesh ref={innerCoreRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshBasicMaterial 
          color="#22d3ee" 
          transparent 
          opacity={0.8}
        />
      </mesh>

      {/* Core glow halo */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial 
          color="#06b6d4" 
          transparent 
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer glow */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial 
          color="#0ea5e9" 
          transparent 
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Floating Wing Cross-Section Wireframe
function WingCrossSection({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  const wingShape = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 60;
    
    // NACA airfoil shape
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = t * 3 - 1.5;
      // Simplified NACA 0012 profile
      const thickness = 0.12;
      const y = 5 * thickness * (0.2969 * Math.sqrt(Math.abs(t)) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
      
      points.push(new THREE.Vector3(x, y, 0));
    }
    
    // Lower surface
    for (let i = segments; i >= 0; i--) {
      const t = i / segments;
      const x = t * 3 - 1.5;
      const thickness = 0.12;
      const y = -5 * thickness * (0.2969 * Math.sqrt(Math.abs(t)) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
      
      points.push(new THREE.Vector3(x, y, 0));
    }
    
    return points;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3 + mousePosition.x * 0.2;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.1 + mousePosition.y * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[-5, 2, -6]} scale={0.8}>
      <Line
        points={wingShape}
        color="#14b8a6"
        opacity={0.4}
        transparent
        lineWidth={2}
      />
      {/* Chord line */}
      <Line
        points={[new THREE.Vector3(-1.5, 0, 0), new THREE.Vector3(1.5, 0, 0)]}
        color="#06b6d4"
        opacity={0.25}
        transparent
        lineWidth={1}
        dashed
      />
      {/* Camber indication points */}
      {[0.2, 0.4, 0.6, 0.8].map((t, i) => (
        <mesh key={i} position={[t * 3 - 1.5, 0, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

// Atmospheric dust particles for depth
function AtmosphericParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.random() * 40 - 20;
      positions[i * 3 + 1] = Math.random() * 30 - 15;
      positions[i * 3 + 2] = Math.random() * 20 - 10;
    }
    
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.015} 
        color="#94a3b8" 
        transparent 
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

// Enhanced ambient floating elements
function AmbientElements() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
        <mesh position={[-6, 3, -4]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#0ea5e9" transparent opacity={0.8} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
        <mesh position={[6, -2, -3]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
        <mesh position={[-3, -3, -5]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.9}>
        <mesh position={[4, 4, -6]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.7}>
        <mesh position={[-5, -1, -4]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.5} />
        </mesh>
      </Float>
    </>
  );
}

// Main scene
function Scene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#0ea5e9" />
      <pointLight position={[-10, -5, 5]} intensity={0.3} color="#14b8a6" />
      <pointLight position={[0, 5, -5]} intensity={0.2} color="#22d3ee" />
      
      <AtmosphericNebula />
      
      <Stars 
        radius={150} 
        depth={80} 
        count={2500} 
        factor={4} 
        saturation={0.1} 
        fade 
        speed={0.2}
      />
      
      <AtmosphericParticles />
      <TechnicalGrid mousePosition={mousePosition} />
      <CFDStreamlines mousePosition={mousePosition} />
      <TurbineCore mousePosition={mousePosition} />
      <WingCrossSection mousePosition={mousePosition} />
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
        background: 'radial-gradient(ellipse at 30% 20%, #0a1628 0%, #020617 40%, #010409 100%)' 
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 1.5]}
      >
        <Scene mousePosition={mousePosition} />
      </Canvas>
      
      {/* Enhanced depth gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020617]/95 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/40 via-transparent to-[#020617]/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#0a1628]/30 pointer-events-none" />
      
      {/* Premium vignette with enhanced depth */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 20%, rgba(2, 6, 23, 0.6) 100%)'
        }}
      />

      {/* Subtle lens flare effect */}
      <div 
        className="absolute pointer-events-none"
        style={{
          top: '15%',
          right: '20%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.08) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />
    </div>
  );
}
