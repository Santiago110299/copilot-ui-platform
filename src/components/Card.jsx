export default function Card() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
      {/* Stat card */}
      <div className='bg-white rounded-xl border border-zinc-100 shadow-sm p-5'>
        <p className='text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1'>Total Usuarios</p>
        <p className='text-3xl font-bold text-zinc-900'>4,720</p>
        <span className='inline-flex items-center gap-1 mt-2 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full'>
          ▲ 12.5%
        </span>
      </div>
      {/* Info card */}
      <div className='bg-white rounded-xl border border-zinc-100 shadow-sm p-5'>
        <p className='text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1'>Ejercicio</p>
        <p className='text-3xl font-bold text-zinc-900'>1,895</p>
        <span className='inline-flex items-center gap-1 mt-2 text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-full'>
          ▼ 3.2%
        </span>
      </div>
      {/* Accent card */}
      <div className='bg-amber-500 rounded-xl shadow-sm p-5 text-white'>
        <p className='text-xs font-semibold uppercase tracking-widest text-amber-100 mb-1'>Pendientes</p>
        <p className='text-3xl font-bold'>444</p>
        <span className='inline-flex items-center gap-1 mt-2 text-xs font-medium text-amber-100'>
          → Sin cambios
        </span>
      </div>
    </div>
  );
} 