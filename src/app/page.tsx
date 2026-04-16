"use client";

import React, { useState } from 'react';
import { FilterSidebar } from '@/components/dashboard/FilterSidebar';
import { RecordingTable } from '@/components/dashboard/RecordingTable';
import { FilterChips } from '@/components/dashboard/FilterChips';
import { useRecordings, FilterState } from '@/hooks/useRecordings';

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: 'Today',
    logic: 'all',
    ani: [],
    dnis: [],
    callFlow: 'all',
    mediaType: 'all',
  });

  const { recordings, isLoading, filteredCount } = useRecordings(filters);

  return (
    <div className="flex flex-col gap-8">
      {/* Dashboard Header & Stats Summary */}
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome, Agent</h2>
          <p className="text-slate-500">
            Manage your call recordings, analyze performance, and optimize your workflow.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Recordings', value: '1,284', delta: '+12% from last week' },
            { label: 'Avg Duration', value: '4m 32s', delta: '-5% from last week' },
            { label: 'Active Agents', value: '48', delta: '0 from last week' },
            { label: 'Success Rate', value: '92.4%', delta: '+2.1% from last week' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-1 text-xs text-green-600 font-medium">{stat.delta}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Main Content: Filter Sidebar + Table */}
      <div className="flex gap-8 items-start min-h-[600px]">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        
        <div className="flex-1 flex flex-col gap-2">
          <RecordingTable 
            recordings={recordings} 
            isLoading={isLoading} 
            filteredCount={filteredCount} 
            filters={filters}
            setFilters={setFilters}
          />
        </div>
      </div>

    </div>
  );
}
