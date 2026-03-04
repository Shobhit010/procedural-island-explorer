import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { createNoiseGenerator, IslandConfig, BIOMES } from '../utils/noise';

interface IslandProps {
  config: IslandConfig;
}

export const Island: React.FC<IslandProps> = ({ config }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { seed, size, resolution, biome, heightScale } = config;
  const biomeConfig = BIOMES[biome];

  const terrainData = useMemo(() => {
    const noise2D = createNoiseGenerator(seed);
    const vertices: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];
    
    const step = size / resolution;
    const halfSize = size / 2;

    // Generate height map and colors
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = i * step - halfSize;
        const z = j * step - halfSize;
        
        // Multi-layered noise for more realistic terrain
        const nx = i / resolution - 0.5;
        const nz = j / resolution - 0.5;
        const dist = Math.sqrt(nx * nx + nz * nz) * 2; // Distance from center (0 to 1)
        
        // Island shape: mask noise with a radial gradient
        const mask = Math.max(0, 1 - Math.pow(dist, 2.5));
        
        let h = 0;
        h += noise2D(nx * 2, nz * 2) * 1.0;
        h += noise2D(nx * 4, nz * 4) * 0.5;
        h += noise2D(nx * 8, nz * 8) * 0.25;
        h += noise2D(nx * 16, nz * 16) * 0.125;
        
        // Normalize and scale height
        h = (h + 1) / 2; // 0 to 1
        h *= mask; // Apply island mask
        
        // Apply height curve (flatter beaches, steeper mountains)
        h = Math.pow(h, 1.5) * heightScale;
        
        vertices.push(x, h, z);

        // Biome-based coloring
        const color = new THREE.Color();
        if (h < 0.1 * heightScale) {
          color.set(biomeConfig.sandColor);
        } else if (h < 0.4 * heightScale) {
          color.set(biomeConfig.grassColor);
          // Add some variation
          const noise = noise2D(nx * 10, nz * 10);
          if (noise > 0.5) color.lerp(new THREE.Color(biomeConfig.rockColor), 0.3);
        } else if (h < 0.7 * heightScale) {
          color.set(biomeConfig.rockColor);
        } else {
          color.set(biomeConfig.snowColor);
        }
        
        colors.push(color.r, color.g, color.b);
      }
    }

    // Generate indices for triangles
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const a = i * (resolution + 1) + j;
        const b = (i + 1) * (resolution + 1) + j;
        const c = (i + 1) * (resolution + 1) + (j + 1);
        const d = i * (resolution + 1) + (j + 1);
        
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    return {
      vertices: new Float32Array(vertices),
      colors: new Float32Array(colors),
      indices: new Uint32Array(indices),
    };
  }, [seed, size, resolution, biome, heightScale, biomeConfig]);

  useEffect(() => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry;
      geometry.setAttribute('position', new THREE.BufferAttribute(terrainData.vertices, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(terrainData.colors, 3));
      geometry.setIndex(new THREE.BufferAttribute(terrainData.indices, 1));
      geometry.computeVertexNormals();
    }
  }, [terrainData]);

  return (
    <mesh ref={meshRef} receiveShadow castShadow>
      <bufferGeometry />
      <meshStandardMaterial vertexColors roughness={0.8} metalness={0.1} />
    </mesh>
  );
};
