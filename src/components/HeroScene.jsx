import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Floating wireframe icosahedron – the central hero element
const CentralIcosahedron = () => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.15;
    meshRef.current.rotation.y = t * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#4280F4"
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
};

// Glowing inner sphere
const InnerGlow = () => {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.scale.setScalar(0.85 + Math.sin(t * 1.2) * 0.08);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 32, 32]} />
      <MeshDistortMaterial
        color="#4280F4"
        transparent
        opacity={0.15}
        distort={0.3}
        speed={2}
        roughness={0}
      />
    </mesh>
  );
};

// Orbiting small geometry shapes
const OrbitingDot = ({ radius, speed, offset, size = 0.12, color = '#4280F4', elevation = 0 }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 0.7) * 0.6 + elevation;
    ref.current.rotation.x += 0.02;
    ref.current.rotation.y += 0.03;
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[size]} />
      <meshStandardMaterial color={color} transparent opacity={0.85} />
    </mesh>
  );
};

// Rotating ring
const OrbitRing = ({ radius, tilt = 0, speed = 0.3, color = '#4280F4', opacity = 0.3 }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.z = clock.getElapsedTime() * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 16, 120]} />
      <meshStandardMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
};

// Floating small cubes in background
const FloatingCube = ({ position, speed, size = 0.1 }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 1.3;
    ref.current.rotation.y = t * 0.9;
    ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3;
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color="#D9D9D9" transparent opacity={0.5} />
    </mesh>
  );
};

const cubePositions = [
  [-3.5, 1.2, -1], [3.8, -0.8, -1.5], [-2.8, -2, -0.5],
  [4, 2, -2], [-4.2, 0.3, -1], [3, -2.2, -1],
  [-3, 2.5, -0.5], [2.5, 1.8, -2],
];

// Scene wrapper
const Scene = () => (
  <>
    <ambientLight intensity={0.4} />
    <pointLight position={[5, 5, 5]} intensity={2} color="#4280F4" />
    <pointLight position={[-5, -5, 3]} intensity={1} color="#FFFFFF" />
    <pointLight position={[0, 0, 6]} intensity={0.8} color="#EBF2FF" />

    {/* Stars background */}
    <Stars radius={60} depth={50} count={600} factor={2} saturation={0} fade speed={0.4} />

    {/* Central composition */}
    <CentralIcosahedron />
    <InnerGlow />

    {/* Orbit rings */}
    <OrbitRing radius={2.8} tilt={Math.PI / 2} speed={0.25} opacity={0.25} />
    <OrbitRing radius={3.5} tilt={Math.PI / 3} speed={-0.18} color="#FFFFFF" opacity={0.12} />
    <OrbitRing radius={2.2} tilt={Math.PI / 6} speed={0.35} opacity={0.2} />

    {/* Orbiting dots */}
    <OrbitingDot radius={2.8} speed={0.6} offset={0} size={0.14} color="#4280F4" elevation={0.4} />
    <OrbitingDot radius={3.5} speed={-0.45} offset={2.1} size={0.1} color="#FFFFFF" elevation={-0.4} />
    <OrbitingDot radius={2.2} speed={0.8} offset={4.2} size={0.08} color="#93B4F8" elevation={0.2} />
    <OrbitingDot radius={4} speed={0.35} offset={1} size={0.12} color="#4280F4" elevation={-0.6} />

    {/* Background floating cubes */}
    {cubePositions.map((pos, i) => (
      <FloatingCube key={i} position={pos} speed={0.3 + i * 0.05} size={0.08 + (i % 3) * 0.04} />
    ))}
  </>
);

const HeroScene = () => (
  <Canvas
    camera={{ position: [0, 0, 9], fov: 42 }}
    style={{ background: 'transparent' }}
    gl={{ antialias: true, alpha: true }}
    dpr={[1, 2]}
  >
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  </Canvas>
);

export default HeroScene;
