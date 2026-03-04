import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BIOMES, BiomeType } from '../utils/noise';

interface WaterProps {
  size: number;
  biome: BiomeType;
}

export const Water: React.FC<WaterProps> = ({ size, biome }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const biomeConfig = BIOMES[biome];

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Subtle wave animation could be added here via shader, 
      // but for now we'll just use a nice material
      meshRef.current.position.y = Math.sin(time * 0.5) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[size * 4, size * 4, 32, 32]} />
      <meshStandardMaterial 
        color={biomeConfig.waterColor} 
        transparent 
        opacity={0.8} 
        roughness={0.1} 
        metalness={0.8}
      />
    </mesh>
  );
};
