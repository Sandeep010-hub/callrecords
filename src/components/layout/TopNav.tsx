import React from 'react';
import { Download, RefreshCw, Search, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-midnight-navy px-8 text-white">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold tracking-tight">Recordings Dashboard</h1>
        <div className="relative ml-8 hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input 
            placeholder="Search recordings..." 
            className="h-9 w-64 border-slate-700 bg-slate-800/50 pl-10 text-white placeholder:text-slate-500 focus-visible:ring-primary-blue"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="mr-4 flex items-center gap-1 border-r border-slate-700 pr-4">
          <Button variant="ghost" size="icon" className="text-slate-300 hover:bg-slate-800 hover:text-white">
            <Bell size={20} />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button 
            size="sm" 
            className="bg-primary-blue text-white hover:bg-blue-600"
          >
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>
    </header>
  );
}
