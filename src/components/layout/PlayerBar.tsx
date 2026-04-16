"use client";

import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Download,
  MoreVertical,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { usePlayerStore } from '@/store/usePlayerStore';
import { Badge } from '@/components/ui/badge';
import { Waveform } from '@/components/dashboard/Waveform';
import { TranscriptDrawer } from '@/components/dashboard/TranscriptDrawer';
import { cn } from '@/lib/utils';

export function PlayerBar() {
  const { isPlaying, togglePlay, currentTrack, volume, setVolume, currentTime, duration, isExpanded, toggleExpanded } = usePlayerStore();

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Transcript Drawer appears above the player bar when expanded */}
      <TranscriptDrawer />

      <div className="fixed bottom-0 left-[240px] right-0 z-40 flex h-20 items-center border-t border-[#E2E8F0] bg-white px-8 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
        {/* Current Info */}
        <div className="flex w-[25%] items-center gap-4">
          {currentTrack ? (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-slate-100 text-slate-500">
                <Play size={20} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-slate-900 truncate max-w-[150px]">
                  {currentTrack.title}
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] text-slate-500 font-mono">ID: {currentTrack.id}</p>
                  <Badge variant="outline" className="h-4 px-1 text-[9px] font-bold border-emerald-200 text-emerald-600 bg-emerald-50">
                    LIVE
                  </Badge>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-400 italic">No recording selected</p>
          )}
        </div>

        {/* Controls & Waveform */}
        <div className="flex flex-1 items-center gap-8 px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
              <SkipBack size={18} />
            </Button>
            <Button 
              onClick={togglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-blue text-white shadow-lg shadow-blue-200 transition-all hover:scale-105 hover:bg-blue-600"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-0.5" fill="currentColor" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
              <SkipForward size={18} />
            </Button>
          </div>
          
          <div className="flex-1 flex flex-col gap-1 pt-2">
             <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 px-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <Waveform />
          </div>
        </div>

        {/* Tools */}
        <div className="flex w-[25%] items-center justify-end gap-5 text-slate-500">
          <div className="flex items-center gap-2 w-24">
            <Volume2 size={16} />
            <Slider 
              value={[volume]} 
              onValueChange={(val) => {
                if (Array.isArray(val)) {
                  setVolume(val[0]);
                }
              }}
              max={100} 
              step={1} 
              className="cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-1 border-l border-slate-200 pl-4">
             <Button 
              onClick={toggleExpanded}
              variant="ghost" 
              size="sm" 
              className={cn(
                "h-8 px-2 gap-2 text-xs font-bold uppercase tracking-wider transition-colors",
                isExpanded ? "text-primary-blue bg-blue-50" : "text-slate-500 hover:text-slate-900"
              )}
            >
              Transcript
              {isExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-50">
              <Download size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-50">
              <MoreVertical size={16} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
