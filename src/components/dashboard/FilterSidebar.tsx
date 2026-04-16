"use client";

import React from 'react';
import { TagInput } from './TagInput';
import { FilterState } from '@/hooks/useRecordings';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const datePresets = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Custom Range'];

export function FilterSidebar({ filters, setFilters }: FilterSidebarProps) {
  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-[280px] flex-shrink-0 bg-white border-r border-slate-200 h-full overflow-y-auto">
      <div className="p-6 space-y-8">
        {/* Date Range Presets */}
        <section className="space-y-4">
          <label className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
            Date Range
          </label>
          <div className="flex flex-col gap-1.5">
            {datePresets.map((preset) => (
              <button
                key={preset}
                onClick={() => updateFilter('dateRange', preset)}
                className={cn(
                  "text-left px-3 py-2 text-sm font-medium rounded-md transition-all",
                  filters.dateRange === preset 
                    ? "bg-[#F1F5F9] text-primary-blue" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {preset}
              </button>
            ))}
          </div>
        </section>

        <Separator className="bg-slate-100" />

        {/* Logic Toggle */}
        <section className="space-y-4">
          <label className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
            Advanced Logic
          </label>
          <Tabs 
            value={filters.logic} 
            onValueChange={(val) => updateFilter('logic', val as 'all' | 'any')} 
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 bg-slate-100 p-1 h-9">
              <TabsTrigger 
                value="all" 
                className="text-xs data-[state=active]:bg-white data-[state=active]:text-primary-blue data-[state=active]:shadow-sm"
              >
                Match all
              </TabsTrigger>
              <TabsTrigger 
                value="any"
                className="text-xs data-[state=active]:bg-white data-[state=active]:text-primary-blue data-[state=active]:shadow-sm"
              >
                Match any
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </section>


        <Separator className="bg-slate-100" />

        {/* Tag Inputs */}
        <TagInput 
          label="ANI (Caller Number)" 
          tags={filters.ani} 
          setTags={(tags) => updateFilter('ani', tags)}
          placeholder="+1 xxx xxx xxxx"
        />

        <TagInput 
          label="DNIS (Dialed Number)" 
          tags={filters.dnis} 
          setTags={(tags) => updateFilter('dnis', tags)}
          placeholder="+1 xxx xxx xxxx"
        />

        {/* Dropdowns */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
              Call Flow
            </label>
            <Select 
              value={filters.callFlow} 
              onValueChange={(val) => updateFilter('callFlow', val)}
            >
              <SelectTrigger className="w-full bg-white border-slate-200">
                <SelectValue placeholder="All Flows" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Flows</SelectItem>
                <SelectItem value="Main Support">Main Support</SelectItem>
                <SelectItem value="Billing">Billing</SelectItem>
                <SelectItem value="Outbound Sales">Outbound Sales</SelectItem>
                <SelectItem value="Technical Escalation">Technical Escalation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
              Media Type
            </label>
            <Select 
              value={filters.mediaType} 
              onValueChange={(val) => updateFilter('mediaType', val)}
            >
              <SelectTrigger className="w-full bg-white border-slate-200">
                <SelectValue placeholder="All Media" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Media</SelectItem>
                <SelectItem value="Audio">Audio</SelectItem>
                <SelectItem value="Video">Video</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="pt-4">
          <button 
            onClick={() => setFilters({
              dateRange: 'Today',
              logic: 'all',
              ani: [],
              dnis: [],
              callFlow: 'all',
              mediaType: 'all',
            })}
            className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </aside>
  );
}
