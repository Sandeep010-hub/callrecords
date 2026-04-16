import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { PlayerBar } from './PlayerBar';

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Wrapper */}
      <div className="flex flex-1 flex-col pl-[240px]">
        {/* Top Navigation */}
        <TopNav />

        {/* Dynamic Content Area */}
        <main className="flex-1 px-8 py-6 pb-28">
          {children}
        </main>
        
        {/* Sticky Player Bar */}
        <PlayerBar />
      </div>
    </div>
  );
}
