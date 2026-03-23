const items = [
  { label: 'Area Manager', value: '1,894', delta: '+2.1%', positive: true },
  { label: 'Funcionales', value: '1,895', delta: '+0.5%', positive: true },
  { label: 'Proyectos', value: '444', delta: '-1.2%', positive: false },
  { label: 'Otros', value: '460', delta: '\u00b10%', positive: null },
];

export default function InfoList() {
  return (
    <div className='bg-white border border-zinc-100 rounded-xl shadow-sm overflow-hidden'>
      <div className='px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-zinc-900'>Distribuci\u00f3n de Headcount</h3>
        <span className='text-xs text-zinc-400 font-medium uppercase tracking-wider'>TX</span>
      </div>
      <ul className='divide-y divide-zinc-50'>
        {items.map(item => (
          <li key={item.label} className='flex items-center justify-between px-5 py-3 hover:bg-zinc-50 transition-colors'>
            <div className='flex items-center gap-3'>
              <span className='w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0' />
              <span className='text-sm text-zinc-700 font-medium'>{item.label}</span>
            </div>
            <div className='flex items-center gap-4'>
              <span className='text-sm font-semibold text-zinc-900 tabular-nums'>{item.value}</span>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full tabular-nums ${
                  item.positive === true
                    ? 'text-emerald-600 bg-emerald-50'
                    : item.positive === false
                    ? 'text-red-500 bg-red-50'
                    : 'text-zinc-500 bg-zinc-100'
                }`}
              >
                {item.delta}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className='px-5 py-3 border-t border-zinc-100 flex items-center justify-between bg-zinc-50'>
        <span className='text-xs text-zinc-500 font-medium'>Total</span>
        <span className='text-sm font-bold text-zinc-900 tabular-nums'>4,693</span>
      </div>
    </div>
  );
} 