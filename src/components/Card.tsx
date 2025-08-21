import React from 'react';
import clsx from 'clsx';

export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('rounded-lg border p-4 shadow-sm bg-white', className)}>
      {children}
    </div>
  );
}
