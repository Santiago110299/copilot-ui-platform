export default function Checkbox() {
  const items = [
    { id: 'cb1', label: 'Area Manager', checked: true },
    { id: 'cb2', label: 'Funcionales', checked: false },
    { id: 'cb3', label: 'Proyectos', checked: true },
    { id: 'cb4', label: 'Otros', checked: false, disabled: true },
  ];
  return (
    <div className='flex flex-col gap-3'>
      {items.map(item => (
        <label
          key={item.id}
          className={`inline-flex items-center gap-3 cursor-pointer select-none group ${item.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
        >
          <span className='relative flex-shrink-0 flex w-5 h-5 items-center justify-center'>
            <input
              type='checkbox'
              defaultChecked={item.checked}
              disabled={item.disabled}
              className='peer sr-only'
            />
            <span className='absolute inset-0 rounded-md border-2 border-zinc-300 bg-white transition peer-checked:bg-amber-500 peer-checked:border-amber-500 peer-focus:ring-2 peer-focus:ring-amber-300 group-hover:border-amber-400' />
            <svg className='relative z-10 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition' viewBox='0 0 12 12' fill='none'>
              <path d='M2 6l3 3 5-5' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/>
            </svg>
          </span>
          <span className='text-sm text-zinc-700 font-medium'>{item.label}</span>
        </label>
      ))}
    </div>
  );
} 