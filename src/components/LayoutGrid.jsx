export default function LayoutGrid() {
  const cards = [
    { title: 'PROPIOS REAL', value: '0', sub: '\u03944,720', color: 'text-amber-500' },
    { title: 'EYM', value: '0', sub: '\u03944,720', color: 'text-amber-500' },
    { title: 'SYO', value: '0', sub: '\u03940', color: 'text-zinc-400' },
    { title: 'FLEX \u0394', value: '4,720', sub: 'Total', color: 'text-indigo-500' },
  ];
  return (
    <div className='flex flex-col gap-4'>
      {/* 2-col grid */}
      <div className='grid grid-cols-2 gap-3'>
        {cards.map(card => (
          <div key={card.title} className='bg-white border border-zinc-100 rounded-xl shadow-sm p-4 flex flex-col gap-1'>
            <p className='text-xs font-semibold uppercase tracking-widest text-zinc-400'>{card.title}</p>
            <p className={`text-2xl font-bold text-zinc-900 tabular-nums`}>{card.value}</p>
            <p className={`text-xs font-medium tabular-nums ${card.color}`}>{card.sub}</p>
          </div>
        ))}
      </div>
      {/* 3-col grid */}
      <div className='grid grid-cols-3 gap-3'>
        {['Jun 22', 'Jun 23', 'Jun 24'].map(period => (
          <div key={period} className='bg-zinc-50 border border-zinc-100 rounded-xl p-3 flex flex-col items-center gap-0.5'>
            <div className='w-full h-12 bg-amber-400/80 rounded-md mb-2' />
            <span className='text-xs text-zinc-500 font-medium'>{period}</span>
          </div>
        ))}
      </div>
    </div>
  );
} 