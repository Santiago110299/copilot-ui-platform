import { useState } from 'react';

export default function Button() {
  const variants = [
    { label: 'Primary', className: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm' },
    { label: 'Secondary', className: 'bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-sm' },
    { label: 'Danger', className: 'bg-red-500 hover:bg-red-600 text-white shadow-sm' },
    { label: 'Ghost', className: 'bg-transparent hover:bg-zinc-100 text-zinc-600 border border-transparent' },
  ];
  return (
    <div className='flex flex-wrap gap-3 items-center'>
      {variants.map(v => (
        <button
          key={v.label}
          className={`inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${v.className}`}
        >
          {v.label}
        </button>
      ))}
      <button disabled className='inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-zinc-100 text-zinc-400 cursor-not-allowed'>
        Disabled
      </button>
    </div>
  );
} 