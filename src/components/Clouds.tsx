import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cloud, Clouds as CloudsContainer } from '@react-three/drei';
import * as THREE from 'three';

export const Clouds: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      <CloudsContainer material={THREE.MeshLambertMaterial}>
        <Cloud 
          seed={1} 
          scale={2} 
          volume={5} 
          color="#ffffff" 
          fade={100} 
          speed={0.1} 
          growth={4} 
          segments={20} 
          position={[20, 15, 20]} 
        />
        <Cloud 
          seed={2} 
          scale={3} 
          volume={8} 
          color="#f0f0f0" 
          fade={100} 
          speed={0.1} 
          growth={4} 
          segments={20} 
          position={[-20, 20, -20]} 
        />
        <Cloud 
          seed={3} 
          scale={2.5} 
          volume={6} 
          color="#e0e0e0" 
          fade={100} 
          speed={0.1} 
          growth={4} 
          segments={20} 
          position={[0, 25, -30]} 
        />
      </CloudsContainer>
    </group>
  );
};
