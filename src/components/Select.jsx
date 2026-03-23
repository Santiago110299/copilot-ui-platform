export default function Select() {
  return (
    <div className='flex flex-col gap-4 max-w-sm'>
      <div className='flex flex-col gap-1'>
        <label className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Categoría</label>
        <div className='relative'>
          <select className='w-full appearance-none bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition pr-9 cursor-pointer'>
            <option value=''>Seleccioná una opción</option>
            <option value='a'>Area Manager</option>
            <option value='b'>Funcionales</option>
            <option value='c'>Proyectos</option>
            <option value='d'>Otros</option>
          </select>
          <span className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400'>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
            </svg>
          </span>
        </div>
      </div>
      <div className='flex flex-col gap-1'>
        <label className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Período</label>
        <div className='relative'>
          <select className='w-full appearance-none bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition pr-9 cursor-pointer'>
            <option>2024/25</option>
            <option>2023/24</option>
            <option>2022/23</option>
          </select>
          <span className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400'>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
} 