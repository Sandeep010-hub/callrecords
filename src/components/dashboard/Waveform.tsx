"use client";

import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { usePlayerStore } from '@/store/usePlayerStore';

export function Waveform() {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveSurferRef = useRef<WaveSurfer | null>(null);
  const { isPlaying, volume, setCurrentTime, setDuration, currentTrack } = usePlayerStore();
  
  useEffect(() => {
    if (containerRef.current && !waveSurferRef.current) {
      waveSurferRef.current = WaveSurfer.create({
        container: containerRef.current,
        waveColor: '#CBD5E1',
        progressColor: '#2563EB',
        cursorColor: '#2563EB',
        barWidth: 2,
        barRadius: 3,
        height: 40,
        normalize: true,
      });

      waveSurferRef.current.on('audioprocess', (time) => {
        setCurrentTime(time);
      });

      waveSurferRef.current.on('ready', () => {
        setDuration(waveSurferRef.current?.getDuration() || 0);
      });

      // Load a sample or the track's URL
      // Since we don't have real audio files, we'll use a silent mock if needed
      // or just wait for currentTrack
    }

    return () => {
      if (waveSurferRef.current) {
        waveSurferRef.current.destroy();
        waveSurferRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (waveSurferRef.current && currentTrack) {
      // In a real app: waveSurferRef.current.load(currentTrack.url);
      // For demo, we can load a small sample or generate dummy buffer
      waveSurferRef.current.load('https://www.w3schools.com/html/horse.mp3'); 
    }
  }, [currentTrack]);

  useEffect(() => {
    if (waveSurferRef.current) {
      if (isPlaying) {
        waveSurferRef.current.play();
      } else {
        waveSurferRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (waveSurferRef.current) {
      waveSurferRef.current.setVolume(volume / 100);
    }
  }, [volume]);

  return (
    <div className="w-full">
      <div ref={containerRef} />
    </div>
  );
}
