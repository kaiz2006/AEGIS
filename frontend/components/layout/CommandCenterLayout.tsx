 'use client';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function CommandCenterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex flex-col">
      <Topbar />
      <div className="flex flex-1 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <Sidebar />
        <main className="flex-1 overflow-auto p-4 space-y-4">{children}</main>
      </div>
    </div>
  );
}

