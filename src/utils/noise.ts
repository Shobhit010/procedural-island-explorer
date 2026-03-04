import { createNoise2D } from 'simplex-noise';

export type BiomeType = 'tropical' | 'volcanic' | 'misty' | 'arctic' | 'desert' | 'temperate';

export interface IslandConfig {
  seed: string;
  size: number;
  resolution: number;
  biome: BiomeType;
  heightScale: number;
}

export const BIOMES: Record<BiomeType, {
  waterColor: string;
  sandColor: string;
  grassColor: string;
  rockColor: string;
  snowColor: string;
  fogColor: string;
  skyColor: string;
  vegetationDensity: number;
}> = {
  tropical: {
    waterColor: '#0077be',
    sandColor: '#f2d2a9',
    grassColor: '#2d5a27',
    rockColor: '#5c4033',
    snowColor: '#ffffff',
    fogColor: '#a0d8ef',
    skyColor: '#87ceeb',
    vegetationDensity: 0.8,
  },
  volcanic: {
    waterColor: '#1a1a1a',
    sandColor: '#333333',
    grassColor: '#4a3728',
    rockColor: '#1a1a1a',
    snowColor: '#ffffff',
    fogColor: '#444444',
    skyColor: '#222222',
    vegetationDensity: 0.2,
  },
  misty: {
    waterColor: '#4a5d6a',
    sandColor: '#8e9eab',
    grassColor: '#3a4d39',
    rockColor: '#4a4a4a',
    snowColor: '#ffffff',
    fogColor: '#cbd5e0',
    skyColor: '#a0aec0',
    vegetationDensity: 0.6,
  },
  arctic: {
    waterColor: '#e0f2f1',
    sandColor: '#ffffff',
    grassColor: '#cfd8dc',
    rockColor: '#b0bec5',
    snowColor: '#ffffff',
    fogColor: '#ffffff',
    skyColor: '#e3f2fd',
    vegetationDensity: 0.1,
  },
  desert: {
    waterColor: '#00bcd4',
    sandColor: '#edc9af',
    grassColor: '#c2b280',
    rockColor: '#a67c52',
    snowColor: '#ffffff',
    fogColor: '#f4e4bc',
    skyColor: '#ffcc80',
    vegetationDensity: 0.05,
  },
  temperate: {
    waterColor: '#006994',
    sandColor: '#c2b280',
    grassColor: '#4f7942',
    rockColor: '#708090',
    snowColor: '#ffffff',
    fogColor: '#e2e8f0',
    skyColor: '#bae6fd',
    vegetationDensity: 0.5,
  },
};

export function generateSeed(): string {
  return Math.random().toString(36).substring(7);
}

export function createNoiseGenerator(seed: string) {
  // Simple hash function for the seed
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  
  const random = () => {
    const x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };

  return createNoise2D(random);
}
