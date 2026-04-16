"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, User, Headset, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { usePlayerStore } from '@/store/usePlayerStore';
import { mockTranscript } from '@/lib/mockTranscript';
import { cn } from '@/lib/utils';

export function TranscriptDrawer() {
  const { isExpanded, toggleExpanded, currentTime } = usePlayerStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTranscript = mockTranscript.filter(line => 
    line.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (time: number) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      {isExpanded && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-20 left-[240px] right-0 z-30 h-[450px] border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgb(0,0,0,0.08)] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-4 border-b border-slate-100 bg-white/50">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-bold text-slate-900">AI Transcript Engine</h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search keywords (e.g., Refund)..." 
                  className="h-9 pl-9 bg-slate-50 border-none text-sm"
                />
              </div>
            </div>
            <button 
              onClick={toggleExpanded}
              className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Transcript Content */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {filteredTranscript.length > 0 ? (
              filteredTranscript.map((line) => {
                const isActive = currentTime >= line.startTime && currentTime <= line.endTime;
                
                return (
                  <div 
                    key={line.id} 
                    className={cn(
                      "flex gap-6 p-4 rounded-xl transition-all duration-300 border border-transparent",
                      isActive ? "bg-blue-50/50 border-blue-100 shadow-sm" : "hover:bg-slate-50"
                    )}
                  >
                    {/* Timestamp & Speaker Icon */}
                    <div className="flex flex-col items-center gap-2 w-16 flex-shrink-0 pt-1">
                      <span className="text-xs font-mono font-medium text-slate-400">
                        {formatTime(line.startTime)}
                      </span>
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center shadow-sm",
                        line.speaker === 'Agent' ? "bg-indigo-50 text-indigo-600" : "bg-slate-100 text-slate-600"
                      )}>
                        {line.speaker === 'Agent' ? <Headset size={16} /> : <User size={16} />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "text-[11px] font-bold uppercase tracking-wider",
                          line.speaker === 'Agent' ? "text-indigo-600" : "text-slate-500"
                        )}>
                          {line.speaker}
                        </span>
                        {isActive && (
                          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                        )}
                      </div>
                      <p className={cn(
                        "text-sm leading-relaxed",
                        isActive ? "text-slate-900 font-medium" : "text-slate-600"
                      )}>
                        {line.text}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                <p className="text-sm font-medium">No results found for "{searchQuery}"</p>
                <button onClick={() => setSearchQuery('')} className="text-xs text-blue-500 hover:underline">Clear search</button>
              </div>
            )}
          </div>

          {/* Footer / Stats */}
          <div className="px-8 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <Clock size={12} />
                Duration: 04:32
              </div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <User size={12} />
                Speakers: 2
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              AI Confidence: 98.4%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
