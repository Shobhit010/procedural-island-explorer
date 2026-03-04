import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createNoiseGenerator, IslandConfig, BIOMES } from '../utils/noise';

interface VegetationProps {
  config: IslandConfig;
}

export const Vegetation: React.FC<VegetationProps> = ({ config }) => {
  const { seed, size, resolution, biome, heightScale } = config;
  const biomeConfig = BIOMES[biome];
  const count = Math.floor(1000 * biomeConfig.vegetationDensity);
  
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const instances = useMemo(() => {
    const noise2D = createNoiseGenerator(seed + '_veg');
    const terrainNoise = createNoiseGenerator(seed);
    const data: { position: THREE.Vector3; scale: number; rotation: number }[] = [];
    
    for (let i = 0; i < count; i++) {
      // Random position on the island
      const x = (Math.random() - 0.5) * size;
      const z = (Math.random() - 0.5) * size;
      
      // Calculate height at this position (simplified version of terrain logic)
      const nx = x / size;
      const nz = z / size;
      const dist = Math.sqrt(nx * nx + nz * nz) * 2;
      const mask = Math.max(0, 1 - Math.pow(dist, 2.5));
      
      let h = 0;
      h += terrainNoise(nx * 2, nz * 2) * 1.0;
      h += terrainNoise(nx * 4, nz * 4) * 0.5;
      h += terrainNoise(nx * 8, nz * 8) * 0.25;
      h += terrainNoise(nx * 16, nz * 16) * 0.125;
      h = (h + 1) / 2;
      h *= mask;
      h = Math.pow(h, 1.5) * heightScale;

      // Only place vegetation if it's above water and below snow line
      if (h > 0.2 * heightScale && h < 0.6 * heightScale) {
        // Use noise to decide if we place something here (density)
        const density = noise2D(x * 0.1, z * 0.1);
        if (density > 0.2) {
          data.push({
            position: new THREE.Vector3(x, h, z),
            scale: 0.5 + Math.random() * 1.5,
            rotation: Math.random() * Math.PI * 2
          });
        }
      }
    }
    return data;
  }, [seed, size, heightScale]);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      for (let i = 0; i < count; i++) {
        const instance = instances[i];
        if (instance) {
          dummy.position.copy(instance.position);
          dummy.rotation.set(
            Math.sin(time + i) * 0.05,
            instance.rotation,
            Math.cos(time + i) * 0.05
          );
          dummy.scale.setScalar(instance.scale);
        } else {
          dummy.scale.setScalar(0);
        }
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
      <coneGeometry args={[0.2, 1, 4]} />
      <meshStandardMaterial color="#2d5a27" roughness={0.9} />
    </instancedMesh>
  );
};
