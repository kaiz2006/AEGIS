import type { ReactNode } from 'react';
import './globals.css';
import { CommandCenterLayout } from '../components/layout/CommandCenterLayout';

export const metadata = {
  title: 'AEGIS Command Center',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <CommandCenterLayout>{children}</CommandCenterLayout>
      </body>
    </html>
  );
}

