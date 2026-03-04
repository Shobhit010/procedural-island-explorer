import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const AmbientSound: React.FC<{ isMuted: boolean }> = ({ isMuted }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    if (isMuted) {
      if (audioCtxRef.current) {
        audioCtxRef.current.suspend();
      }
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Generate pink noise for wind/ocean feel
      const bufferSize = 2 * audioCtxRef.current.sampleRate;
      const noiseBuffer = audioCtxRef.current.createBuffer(1, bufferSize, audioCtxRef.current.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // volume
      }

      const noise = audioCtxRef.current.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = audioCtxRef.current.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, audioCtxRef.current.currentTime);
      filter.Q.setValueAtTime(1, audioCtxRef.current.currentTime);

      const gain = audioCtxRef.current.createGain();
      gain.gain.setValueAtTime(0.05, audioCtxRef.current.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      
      noise.start();
      sourceRef.current = noise;
    } else {
      audioCtxRef.current.resume();
    }

    return () => {
      // Don't stop, just suspend
    };
  }, [isMuted]);

  return null;
};
