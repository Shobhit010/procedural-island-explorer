import React, { useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerformanceMonitor } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { Island } from './components/Island';
import { Water } from './components/Water';
import { Atmosphere } from './components/Atmosphere';
import { Vegetation } from './components/Vegetation';
import { Clouds } from './components/Clouds';
import { AmbientSound } from './components/AmbientSound';
import { UI } from './components/UI';
import { IslandConfig, generateSeed, BIOMES, BiomeType } from './utils/noise';

const INITIAL_CONFIG: IslandConfig = {
  seed: generateSeed(),
  size: 40,
  resolution: 128,
  biome: 'temperate',
  heightScale: 8,
};

export default function App() {
  const [config, setConfig] = useState<IslandConfig>(INITIAL_CONFIG);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCinematic, setIsCinematic] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [dpr, setDpr] = useState(1);

  const handleRegenerate = useCallback(() => {
    setIsGenerating(true);
    // Simulate generation time for transition feel
    setTimeout(() => {
      const biomes: BiomeType[] = ['tropical', 'volcanic', 'misty', 'arctic', 'desert', 'temperate'];
      const randomBiome = biomes[Math.floor(Math.random() * biomes.length)];
      
      setConfig(prev => ({
        ...prev,
        seed: generateSeed(),
        biome: randomBiome,
      }));
      setIsGenerating(false);
    }, 1200);
  }, []);

  const handleBiomeChange = useCallback((biome: BiomeType) => {
    setConfig(prev => ({ ...prev, biome }));
  }, []);

  return (
    <div className="w-full h-screen bg-black overflow-hidden select-none">
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-center"
            >
              <h1 className="text-5xl font-light tracking-[0.5em] uppercase mb-4">
                Procedural Island
              </h1>
              <p className="text-sm text-white/40 tracking-[0.3em] uppercase mb-12">
                A Digital Nature Expedition
              </p>
              <button
                onClick={() => setHasStarted(true)}
                className="px-12 py-4 border border-white/20 rounded-full text-xs tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-700"
              >
                Begin Discovery
              </button>
            </motion.div>
            
            <div className="absolute bottom-12 text-[10px] text-white/20 tracking-widest uppercase text-center max-w-md px-8 leading-relaxed">
              Every island is unique. Every visit is a new world.
              <br />
              Wander. Observe. Explore.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <UI 
        config={config} 
        onRegenerate={handleRegenerate} 
        onBiomeChange={handleBiomeChange}
        isGenerating={isGenerating}
        isCinematic={isCinematic}
        onToggleCinematic={() => setIsCinematic(!isCinematic)}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
      />

      <AmbientSound isMuted={isMuted || !hasStarted} />

      <Canvas
        shadows
        dpr={dpr}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [40, 30, 40], fov: 45 }}
      >
        <PerformanceMonitor onIncline={() => setDpr(2)} onDecline={() => setDpr(1)} />
        
        <Suspense fallback={null}>
          <Atmosphere biome={config.biome} />
          
          <group key={config.seed}>
            <Island config={config} />
            <Vegetation config={config} />
          </group>

          <Water size={config.size} biome={config.biome} />
          <Clouds />
          
          <OrbitControls 
            makeDefault 
            autoRotate={isCinematic && !isGenerating}
            autoRotateSpeed={0.5}
            enableDamping
            dampingFactor={0.05}
            minDistance={10}
            maxDistance={80}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Suspense>
      </Canvas>

      {/* Overlay for transitions */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/20 backdrop-blur-3xl z-40 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Vignette effect */}
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.5)] z-10" />
    </div>
  );
}
