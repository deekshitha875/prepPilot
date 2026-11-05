import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';

function AnimatedOrb({ score }) {
  const meshRef = useRef();
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#f43f5e';

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <Sphere ref={meshRef} args={[1.2, 64, 64]}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.1}
        metalness={0.5}
        transparent
        opacity={0.85}
      />
    </Sphere>
  );
}

export default function ReadinessOrb({ score = 0 }) {
  return (
    <div className="w-40 h-40 relative">
      <Canvas camera={{ position: [0, 0, 3.5] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-3, -3, -3]} intensity={0.5} color="#8b5cf6" />
        <AnimatedOrb score={score} />
      </Canvas>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-black text-white drop-shadow-lg">{score}</span>
        <span className="text-xs font-semibold text-white/80 drop-shadow">/ 100</span>
      </div>
    </div>
  );
}
