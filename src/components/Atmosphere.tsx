import React from 'react';
import { Sky, Stars, ContactShadows, Environment } from '@react-three/drei';
import { BIOMES, BiomeType } from '../utils/noise';

interface AtmosphereProps {
  biome: BiomeType;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({ biome }) => {
  const biomeConfig = BIOMES[biome];

  return (
    <>
      <color attach="background" args={[biomeConfig.fogColor]} />
      <fog attach="fog" args={[biomeConfig.fogColor, 10, 100]} />
      
      <Sky 
        sunPosition={[100, 20, 100]} 
        turbidity={0.1} 
        rayleigh={0.5} 
        mieCoefficient={0.005} 
        mieDirectionalG={0.8} 
      />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[50, 50, 50]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize={[2048, 2048]} 
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      
      <Environment preset="sunset" />
      
      {/* Subtle shadows on the ground */}
      <ContactShadows 
        position={[0, -0.2, 0]} 
        opacity={0.4} 
        scale={100} 
        blur={2} 
        far={10} 
        resolution={256} 
        color="#000000" 
      />
    </>
  );
};
