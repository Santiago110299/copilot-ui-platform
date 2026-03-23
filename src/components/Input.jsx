export default function Input() {
  return (
    <div className='flex flex-col gap-4 max-w-sm'>
      <div className='flex flex-col gap-1'>
        <label className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Nombre</label>
        <input
          className='bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition'
          placeholder='Ej: Juan García'
        />
      </div>
      <div className='flex flex-col gap-1'>
        <label className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Correo electrónico</label>
        <input
          type='email'
          className='bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition'
          placeholder='correo@ejemplo.com'
        />
      </div>
      <div className='flex flex-col gap-1'>
        <label className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Con error</label>
        <input
          className='bg-white border border-red-400 rounded-lg px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition'
          placeholder='Campo requerido'
          defaultValue='valor inválido'
        />
        <p className='text-xs text-red-500 mt-0.5'>Este campo es requerido.</p>
      </div>
    </div>
  );
} 