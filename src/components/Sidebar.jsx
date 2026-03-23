import { useState } from 'react';

const nav = [
  {
    icon: (
      <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M3 12l2-2m0 0l7-7 7 7m-9 9V9m4 11V9' />
      </svg>
    ),
    label: 'Dashboard',
    active: true,
  },
  {
    icon: (
      <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4a4 4 0 11-8 0 4 4 0 018 0z' />
      </svg>
    ),
    label: 'Headcount',
  },
  {
    icon: (
      <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' />
      </svg>
    ),
    label: 'Reportes',
  },
  {
    icon: (
      <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' />
        <path strokeLinecap='round' strokeLinejoin='round' d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
      </svg>
    ),
    label: 'Configuración',
  },
];

export default function Sidebar() {
  const [active, setActive] = useState('Dashboard');
  return (
    <div className='flex h-64 rounded-xl overflow-hidden shadow-sm border border-zinc-100'>
      <aside className='w-56 bg-zinc-900 text-white flex flex-col'>
        {/* Logo */}
        <div className='flex items-center gap-2 px-5 py-4 border-b border-zinc-800'>
          <span className='w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center text-white font-bold text-sm'>TX</span>
          <span className='text-sm font-semibold tracking-wide'>CatalogApp</span>
        </div>
        {/* Nav */}
        <nav className='flex-1 py-3 px-3 flex flex-col gap-1'>
          {nav.map(item => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium w-full text-left transition-colors ${
                active === item.label
                  ? 'bg-amber-500 text-white'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        {/* Footer */}
        <div className='px-4 py-3 border-t border-zinc-800'>
          <div className='flex items-center gap-2'>
            <span className='w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center text-xs font-bold text-white'>JG</span>
            <div className='leading-tight'>
              <p className='text-xs font-medium text-white'>Juan García</p>
              <p className='text-xs text-zinc-500'>Admin</p>
            </div>
          </div>
        </div>
      </aside>
      <div className='flex-1 bg-zinc-50 flex items-center justify-center'>
        <p className='text-sm text-zinc-400'>Contenido principal</p>
      </div>
    </div>
  );
} 