import { create } from 'zustand';

interface Track {
  id: string;
  title: string;
  duration: number;
  url: string;
}

interface PlayerState {
  isPlaying: boolean;
  currentTrack: Track | null;
  volume: number;
  currentTime: number;
  duration: number;
  isExpanded: boolean;
  
  // Actions
  togglePlay: () => void;
  toggleExpanded: () => void;
  setTrack: (track: Track) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentTrack: null,
  volume: 80,
  currentTime: 0,
  duration: 0,
  isExpanded: false,

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  toggleExpanded: () => set((state) => ({ isExpanded: !state.isExpanded })),
  setTrack: (track) => set({ currentTrack: track, isPlaying: true, currentTime: 0 }),
  setVolume: (volume) => set({ volume }),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setDuration: (duration) => set({ duration }),
}));

