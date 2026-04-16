import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, FileAudio, BarChart2, Settings, Mic2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Recordings', icon: FileAudio, href: '/' },
  { name: 'Analytics', icon: BarChart2, href: '/analytics' },
  { name: 'Settings', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-[240px] border-r border-[#E2E8F0] bg-white transition-transform">
      <div className="flex h-full flex-col overflow-y-auto">
        {/* Logo Section */}
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-blue text-white">
              <Mic2 size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-midnight-navy">
              CallRecords
            </span>
          </Link>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                item.name === 'Recordings' 
                  ? "bg-[#F1F5F9] text-primary-blue" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* User / Branding Section */}
        <div className="border-t p-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              System Version
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">v1.2.4-stable</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
