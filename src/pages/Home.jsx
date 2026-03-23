
import catalog from '../catalog.json';
import { Link } from 'react-router-dom';

const categoryColors = [
  'bg-amber-400',
  'bg-indigo-400',
  'bg-emerald-400',
  'bg-rose-400',
  'bg-violet-400',
  'bg-sky-400',
];

export default function Home() {
  return (
    <div className='min-h-screen bg-zinc-50'>
      {/* Header */}
      <header className='bg-white border-b border-zinc-100 px-8 py-5 flex items-center justify-between shadow-sm'>
        <div className='flex items-center gap-3'>
          <span className='w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-white font-bold text-sm shadow-sm'>TX</span>
          <div>
            <h1 className='text-base font-bold text-zinc-900 leading-none'>Component Catalog</h1>
            <p className='text-xs text-zinc-400 mt-0.5'>Design System</p>
          </div>
        </div>
        <span className='text-xs text-zinc-400 font-medium'>{catalog.components.length} componentes</span>
      </header>

      {/* Grid */}
      <main className='px-8 py-8'>
        <p className='text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5'>Todos los componentes</p>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
          {catalog.components.map((c, i) => (
            <Link
              to={'/components/' + c.name}
              key={c.name}
              className='group bg-white border border-zinc-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-150 flex flex-col gap-3'
            >
              <span className={`self-start w-2 h-2 rounded-full ${categoryColors[i % categoryColors.length]}`} />
              <div>
                <h2 className='text-sm font-bold text-zinc-900 group-hover:text-amber-600 transition-colors'>{c.name}</h2>
                <p className='text-xs text-zinc-500 mt-1 leading-relaxed line-clamp-2'>{c.description}</p>
              </div>
              <span className='mt-auto self-end text-xs text-zinc-300 group-hover:text-amber-400 transition-colors'>
                <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
