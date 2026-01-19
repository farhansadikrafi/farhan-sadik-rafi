import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

// Floating data nodes
function DataNodes() {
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
              color={i % 3 === 0 ? "#0ea5e9" : i % 3 === 1 ? "#06b6d4" : "#14b8a6"} 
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
function FloatingShapes() {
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
          <meshBasicMaterial color="#0ea5e9" wireframe transparent opacity={0.4} />
        </mesh>
      </Float>
      
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[5, -1, -4]}>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshBasicMaterial color="#14b8a6" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh position={[0, 3, -6]}>
          <dodecahedronGeometry args={[0.2, 0]} />
          <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

// Subtle grid floor
function GridFloor() {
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
        color="#0c4a6e" 
        wireframe 
        transparent 
        opacity={0.08} 
      />
    </mesh>
  );
}

// Scene composition
function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#0ea5e9" />
      <pointLight position={[-10, -5, 5]} intensity={0.2} color="#14b8a6" />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={1500} 
        factor={3} 
        saturation={0.1} 
        fade 
        speed={0.3}
      />
      
      <DataNodes />
      <FloatingShapes />
      <GridFloor />
    </>
  );
}

export function Contact3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ 
        background: 'radial-gradient(ellipse at 50% 30%, #0a1628 0%, #020617 50%, #010409 100%)' 
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
      
      {/* Depth gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-[#020617]/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-transparent to-transparent pointer-events-none" />
      
      {/* Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(2, 6, 23, 0.5) 100%)'
        }}
      />
    </div>
  );
}
