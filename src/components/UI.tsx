import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Compass, Map, Info, Share2, Wind, Droplets, Sun, Volume2, VolumeX } from 'lucide-react';
import { IslandConfig, BIOMES } from '../utils/noise';

interface UIProps {
  config: IslandConfig;
  onRegenerate: () => void;
  onBiomeChange: (biome: any) => void;
  isGenerating: boolean;
  isCinematic: boolean;
  onToggleCinematic: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const UI: React.FC<UIProps> = ({ config, onRegenerate, onBiomeChange, isGenerating, isCinematic, onToggleCinematic, isMuted, onToggleMute }) => {
  const biomeConfig = BIOMES[config.biome];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col justify-between p-8 font-sans">
      {/* Top Header */}
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl pointer-events-auto"
        >
          <h1 className="text-2xl font-light tracking-widest text-white uppercase">
            Procedural Island Explorer
          </h1>
          <p className="text-xs text-white/60 mt-1 tracking-widest uppercase">
            Digital Nature Expedition — v1.0
          </p>
        </motion.div>

        <div className="flex gap-4 pointer-events-auto">
          <button 
            onClick={onToggleMute}
            className={`p-3 backdrop-blur-md border border-white/20 rounded-full text-white transition-all ${!isMuted ? 'bg-emerald-500/50' : 'bg-white/10 hover:bg-white/20'}`}
            title={isMuted ? "Unmute Ambient" : "Mute Ambient"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <button 
            onClick={onToggleCinematic}
            className={`p-3 backdrop-blur-md border border-white/20 rounded-full text-white transition-all ${isCinematic ? 'bg-emerald-500/50' : 'bg-white/10 hover:bg-white/20'}`}
            title="Cinematic Mode"
          >
            <Map size={20} />
          </button>
          <button className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all">
            <Info size={20} />
          </button>
          <button className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Center Info (Optional) */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence>
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-white text-center"
            >
              <RefreshCw className="animate-spin mx-auto mb-4" size={48} />
              <p className="text-xl font-light tracking-[0.3em] uppercase">Generating World...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="flex justify-between items-end">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black/20 backdrop-blur-xl border border-white/10 p-6 rounded-3xl pointer-events-auto w-80"
        >
          <div className="flex items-center gap-3 mb-6">
            <Compass className="text-white/80" size={20} />
            <span className="text-white/80 text-sm font-medium tracking-widest uppercase">Island Coordinates</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-xs uppercase tracking-wider">Seed</span>
              <span className="text-white font-mono text-sm">{config.seed}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-xs uppercase tracking-wider">Biome</span>
              <span className="text-white text-sm capitalize">{config.biome}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-xs uppercase tracking-wider">Elevation</span>
              <span className="text-white text-sm">{config.heightScale.toFixed(1)}m</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2">
            {(Object.keys(BIOMES) as Array<keyof typeof BIOMES>).map((b) => (
              <button
                key={b}
                onClick={() => onBiomeChange(b)}
                className={`h-2 rounded-full transition-all ${
                  config.biome === b ? 'bg-white scale-y-125' : 'bg-white/20 hover:bg-white/40'
                }`}
                title={b}
              />
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 pointer-events-auto"
        >
          <div className="flex gap-4 mb-4">
            <div className="flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                <Wind size={20} />
              </div>
              <span className="text-[10px] text-white/60 uppercase tracking-tighter">Wind</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                <Droplets size={20} />
              </div>
              <span className="text-[10px] text-white/60 uppercase tracking-tighter">Humid</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                <Sun size={20} />
              </div>
              <span className="text-[10px] text-white/60 uppercase tracking-tighter">UV</span>
            </div>
          </div>

          <button 
            onClick={onRegenerate}
            disabled={isGenerating}
            className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-medium tracking-widest uppercase hover:bg-emerald-400 transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`group-hover:rotate-180 transition-transform duration-700 ${isGenerating ? 'animate-spin' : ''}`} size={20} />
            Generate New World
          </button>
        </motion.div>
      </div>
    </div>
  );
};
