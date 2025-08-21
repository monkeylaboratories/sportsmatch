'use client';
import React from 'react';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export default function Button({ variant = 'primary', size = 'md', className, children, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={clsx(
        'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
        variant === 'primary' && 'bg-teal-500 text-white hover:bg-teal-600 focus:ring-teal-300',
        variant === 'ghost' && 'bg-transparent text-gray-800 hover:bg-gray-100',
        size === 'sm' && 'px-2 py-1 text-sm',
        size === 'md' && 'px-3 py-2 text-base',
        size === 'lg' && 'px-4 py-3 text-lg',
        className
      )}
    >
      {children}
    </button>
  );
}