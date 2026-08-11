import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FoliageMeshProps {
  status: 'ACT' | 'WAIT' | 'MONITOR';
  riskScore: number;
}

function FoliageMesh({ status, riskScore }: FoliageMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Smooth rotational motion driven by 3D frame loop
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1;
    }
  });

  // Dynamic status color mapping
  const color =
    status === 'ACT'
      ? '#267044' // Act Field Green
      : status === 'WAIT'
      ? '#A76B24' // Wait Amber
      : '#77796F'; // Monitor Neutral

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 3]} />
        <MeshWobbleMaterial
          color={color}
          factor={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.1}
          wireframe={riskScore > 70}
        />
      </mesh>

      {/* Outer Telemetry Signal Rings */}
      <Sphere args={[2.3, 16, 16]}>
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.15}
        />
      </Sphere>
    </Float>
  );
}

export const FieldCanvas3D: React.FC<{
  status?: 'ACT' | 'WAIT' | 'MONITOR';
  riskScore?: number;
  className?: string;
}> = ({ status = 'WAIT', riskScore = 78, className = '' }) => {
  return (
    <div className={`relative w-full h-[350px] sm:h-[420px] rounded-3xl overflow-hidden bg-[#10251B] border border-[#164B32]/40 shadow-2xl ${className}`}>
      
      {/* 3D WebGL Canvas Layer */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#A76B24" />

        <FoliageMesh status={status} riskScore={riskScore} />

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>

      {/* Overlay Technical Metadata */}
      <div className="absolute top-4 left-4 z-10 bg-[#10251B]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#164B32]/60 text-xs font-mono text-[#D7D2C6]">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#267044] animate-ping" />
          <span className="font-bold text-white uppercase">3D FIELD TELEMETRY CORE</span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 z-10 bg-[#10251B]/90 backdrop-blur-md px-3 py-1 rounded-lg border border-[#164B32]/40 text-[10px] font-mono text-[#718D79]">
        WebGL • 60 FPS • Real-Time Mesh
      </div>

    </div>
  );
};
