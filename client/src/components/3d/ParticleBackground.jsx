import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Stars() {
  const ref = useRef();
  const sphere = useMemo(() => {
    const positions = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      positions[i] = (Math.random() - 0.5) * 15;
    }
    return positions;
  }, []);

  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.03;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#6366f1" size={0.025} sizeAttenuation depthWrite={false} opacity={0.5} />
    </Points>
  );
}

function FloatingGeometry({ position, rotation, color }) {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 + rotation[0];
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4 + rotation[1];
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[0.4, 0]} />
      <meshStandardMaterial color={color} wireframe opacity={0.3} transparent />
    </mesh>
  );
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
        <Stars />
        <FloatingGeometry position={[-3, 1, -2]} rotation={[0, 0, 0]} color="#6366f1" />
        <FloatingGeometry position={[3, -1, -3]} rotation={[1, 0.5, 0]} color="#8b5cf6" />
        <FloatingGeometry position={[0, 2, -4]} rotation={[0.5, 1, 0]} color="#06b6d4" />
        <FloatingGeometry position={[-2, -2, -2]} rotation={[0.2, 0.8, 0]} color="#10b981" />
      </Canvas>
    </div>
  );
}
