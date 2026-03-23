import { useState } from 'react';

export default function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2'
      >
        <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' d='M12 4v16m8-8H4' />
        </svg>
        Abrir Modal
      </button>

      {open && (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          {/* Backdrop */}
          <div
            className='absolute inset-0 bg-black/40 backdrop-blur-sm'
            onClick={() => setOpen(false)}
          />
          {/* Panel */}
          <div className='relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 z-10'>
            <div className='flex items-start justify-between mb-4'>
              <div>
                <h2 className='text-lg font-bold text-zinc-900'>Confirmar acción</h2>
                <p className='text-sm text-zinc-500 mt-0.5'>Esta acción no se puede deshacer.</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className='ml-4 p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 hover:text-zinc-600 transition-colors'
              >
                <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
                </svg>
              </button>
            </div>
            <p className='text-sm text-zinc-600 mb-6'>
              ¿Estás seguro de que querés continuar? Se eliminarán todos los datos asociados a este registro.
            </p>
            <div className='flex justify-end gap-3'>
              <button
                onClick={() => setOpen(false)}
                className='px-4 py-2 rounded-lg text-sm font-medium bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 transition-colors'
              >
                Cancelar
              </button>
              <button
                onClick={() => setOpen(false)}
                className='px-4 py-2 rounded-lg text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition-colors shadow-sm'
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 