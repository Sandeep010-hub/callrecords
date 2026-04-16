import useSWR from 'swr';
import { Recording, mockRecordings } from '@/lib/mockData';
import { useMemo } from 'react';

// Simulate an API fetcher
const fetcher = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockRecordings;
};

export interface FilterState {
  dateRange: string;
  logic: 'all' | 'any';
  ani: string[];
  dnis: string[];
  callFlow: string;
  mediaType: string;
}

export function useRecordings(filters: FilterState) {
  const { data, error, isLoading } = useSWR('recordings', fetcher);

  const filteredRecordings = useMemo(() => {
    if (!data) return [];

    return data.filter((rec) => {
      const matchAni = filters.ani.length === 0 || filters.ani.some(tag => rec.ani.includes(tag));
      const matchDnis = filters.dnis.length === 0 || filters.dnis.some(tag => rec.dnis.includes(tag));
      const matchCallFlow = filters.callFlow === 'all' || rec.callFlow === filters.callFlow;
      const matchMediaType = filters.mediaType === 'all' || rec.mediaType === filters.mediaType;
      
      // Basic date filtering for "Today", etc. (mocked)
      // For more complex dates, we'd use date-fns and real timestamps
      let matchDate = true;
      if (filters.dateRange === 'Today') {
        matchDate = rec.startTime.includes('2026-04-16');
      } else if (filters.dateRange === 'Yesterday') {
        matchDate = rec.startTime.includes('2026-04-15');
      }

      if (filters.logic === 'all') {
        return matchAni && matchDnis && matchCallFlow && matchMediaType && matchDate;
      } else {
        return matchAni || matchDnis || matchCallFlow || matchMediaType || matchDate;
      }
    });
  }, [data, filters]);

  return {
    recordings: filteredRecordings,
    isLoading,
    isError: error,
    totalCount: data?.length || 0,
    filteredCount: filteredRecordings.length
  };
}
