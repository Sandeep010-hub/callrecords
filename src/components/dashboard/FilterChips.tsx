"use client";

import React from 'react';
import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FilterState } from '@/hooks/useRecordings';

interface FilterChipsProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export function FilterChips({ filters, setFilters }: FilterChipsProps) {
  const removeTag = (key: 'ani' | 'dnis', tagToRemove: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].filter(tag => tag !== tagToRemove)
    }));
  };

  const removeLogic = () => setFilters(prev => ({ ...prev, logic: 'all' }));
  const removeCallFlow = () => setFilters(prev => ({ ...prev, callFlow: 'all' }));
  const removeMediaType = () => setFilters(prev => ({ ...prev, mediaType: 'all' }));

  const hasFilters = filters.ani.length > 0 || filters.dnis.length > 0 || filters.callFlow !== 'all' || filters.mediaType !== 'all';

  if (!hasFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
      {filters.ani.map(tag => (
        <Badge key={`ani-${tag}`} className="bg-slate-100 text-slate-600 border-none hover:bg-slate-200 gap-1.5 px-3 py-1 font-medium">
          ANI: {tag}
          <button onClick={() => removeTag('ani', tag)}><X size={12} /></button>
        </Badge>
      ))}

      {filters.dnis.map(tag => (
        <Badge key={`dnis-${tag}`} className="bg-slate-100 text-slate-600 border-none hover:bg-slate-200 gap-1.5 px-3 py-1 font-medium">
          DNIS: {tag}
          <button onClick={() => removeTag('dnis', tag)}><X size={12} /></button>
        </Badge>
      ))}

      {filters.callFlow !== 'all' && (
        <Badge className="bg-blue-50 text-primary-blue border-none hover:bg-blue-100 gap-1.5 px-3 py-1 font-medium">
          Flow: {filters.callFlow}
          <button onClick={removeCallFlow}><X size={12} /></button>
        </Badge>
      )}

      {filters.mediaType !== 'all' && (
        <Badge className="bg-purple-50 text-purple-600 border-none hover:bg-purple-100 gap-1.5 px-3 py-1 font-medium">
          Media: {filters.mediaType}
          <button onClick={removeMediaType}><X size={12} /></button>
        </Badge>
      )}
    </div>
  );
}
