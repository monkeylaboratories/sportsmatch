// src/components/Layout.tsx
import React from 'react';
import { UI_CONFIG } from '@/config/ui';
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-3">
            {UI_CONFIG.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={UI_CONFIG.logoUrl} alt={UI_CONFIG.siteName} className="h-8 w-8 object-contain" />
            ) : (
              <div className="h-8 w-8 rounded bg-teal-400" />
            )}
            <span className="font-semibold">{UI_CONFIG.siteName}</span>
          </Link>

          <nav>
            <ul className="flex gap-3 items-center">
              <li>
                <Link href="/dashboard" className="text-sm">Dashboard</Link>
              </li>
              <li>
                <Link href="/teams/new" className="text-sm">チーム登録</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">{children}</main>

      <footer className="mt-8 border-t bg-white">
        <div className="max-w-4xl mx-auto p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">© {new Date().getFullYear()} {UI_CONFIG.siteName}</div>
          <div className="w-full sm:w-auto text-sm text-gray-500">
            {/* 広告は現在無効です */}
          </div>
        </div>
      </footer>
    </div>
  );
}
