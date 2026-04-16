"use client";

import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Play, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Recording } from '@/lib/mockData';
import { usePlayerStore } from '@/store/usePlayerStore';
import { cn } from '@/lib/utils';
import { FilterChips } from './FilterChips';
import { FilterState } from '@/hooks/useRecordings';

interface RecordingTableProps {
  recordings: Recording[];
  isLoading: boolean;
  filteredCount: number;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export function RecordingTable({ recordings, isLoading, filteredCount, filters, setFilters }: RecordingTableProps) {
  const { setTrack } = usePlayerStore();

  return (
    <div className="flex flex-col gap-4">
      {/* Table Header Section */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-6">
          <span className="text-sm font-semibold text-slate-900 flex-shrink-0">{filteredCount} records</span>
          <FilterChips filters={filters} setFilters={setFilters} />
        </div>
        <Badge variant="outline" className="text-[11px] font-medium border-slate-200 bg-white">
          Sorted by Start Time (Newest)
        </Badge>
      </div>


      {/* Main Table Container */}
      <div className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-[#F1F5F9]">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-12 px-4">
                <Checkbox />
              </TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">ANI</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">DNIS</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">Start Time</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">Call Flow</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Duration</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">Direction</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">Agent</TableHead>
              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">Queue</TableHead>
              <TableHead className="w-20 text-center"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="animate-pulse">
                  <TableCell colSpan={10} className="h-16 bg-slate-50/50" />
                </TableRow>
              ))
            ) : recordings.length > 0 ? (
              recordings.map((rec) => (
                <TableRow key={rec.id} className="group hover:bg-[#F8FAFC] transition-colors h-16">
                  <TableCell className="px-4">
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium text-slate-900">{rec.ani}</TableCell>
                  <TableCell className="text-slate-600">{rec.dnis}</TableCell>
                  <TableCell className="text-slate-600 text-xs">{rec.startTime}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal text-slate-500 border-slate-200 bg-slate-50/50">
                      {rec.callFlow}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center text-slate-600 font-mono text-xs">{rec.duration}</TableCell>
                  <TableCell>
                    {rec.direction === 'Inbound' ? (
                      <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#D1FAE5] text-[#065F46] w-fit">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[11px] font-bold uppercase">Inbound</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] w-fit">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        <span className="text-[11px] font-bold uppercase">Outbound</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7 border border-white shadow-sm">
                        <AvatarFallback className={cn("text-[10px] text-white font-bold flex items-center justify-center pt-[1px]", rec.agent.color)}>
                          {rec.agent.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-700 font-medium truncate max-w-[100px]">{rec.agent.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500 text-xs truncate max-w-[120px]">{rec.queue}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity pr-2">
                       <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 bg-primary-blue text-white hover:bg-blue-600 hover:text-white rounded-full shadow-md shadow-blue-100"
                        onClick={() => setTrack({ 
                          id: rec.id, 
                          title: `Recording for ${rec.ani}`, 
                          duration: 300, 
                          url: '#' 
                        })}
                      >
                        <Play size={14} fill="currentColor" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400">
                        <MoreHorizontal size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} className="h-64 text-center">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <p className="text-sm font-medium">No recordings found</p>
                    <p className="text-xs">Try adjusting your filters to find what you're looking for.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Container */}
      <div className="flex items-center justify-between px-1">
        <p className="text-xs text-slate-500 font-medium">
          Showing 1 to {recordings.length} of {filteredCount} records
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8 disabled:opacity-50" disabled>
            <ChevronLeft size={16} />
          </Button>
          <div className="flex items-center gap-1">
            <Button size="sm" className="h-8 w-8 bg-primary-blue text-white hover:bg-blue-600">1</Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 text-slate-600">2</Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 text-slate-600 font-bold">...</Button>
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
