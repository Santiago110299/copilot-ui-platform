
import { BarChart as RBarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: '22/23', extras: 3.5, ausencias: 2.8 },
  { name: '23/24', extras: 1.8, ausencias: 1.2 },
  { name: '24/25', extras: 0.4, ausencias: 0.3 },
  { name: 'M25', extras: 0.1, ausencias: 0.1 },
  { name: 'A25', extras: 0.05, ausencias: 0.0 },
  { name: 'M25', extras: 0.1, ausencias: 0.05 },
  { name: 'J25', extras: 0.0, ausencias: 0.1 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className='bg-zinc-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl min-w-[120px]'>
      <p className='font-semibold mb-1 text-zinc-300'>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className='font-bold' style={{ color: p.fill }}>
          {p.name}: {p.value.toFixed(2)}%
        </p>
      ))}
    </div>
  );
};

const renderLegend = ({ payload }) => (
  <div className='flex items-center gap-4 text-xs text-zinc-500 mt-2'>
    {payload.map(entry => (
      <span key={entry.value} className='flex items-center gap-1.5'>
        <span className='w-3 h-3 rounded-sm inline-block' style={{ backgroundColor: entry.color }} />
        {entry.value}
      </span>
    ))}
  </div>
);

export default function StackedBarChart() {
  return (
    <div className='bg-white border border-zinc-100 rounded-xl shadow-sm p-5'>
      <div className='flex items-center justify-between mb-1'>
        <h3 className='text-sm font-semibold text-zinc-900'>Horas Extras y Ausencias No Planeadas</h3>
        <span className='text-xs text-zinc-400 font-medium uppercase tracking-wider'>Operarios</span>
      </div>
      <ResponsiveContainer width='100%' height={240}>
        <RBarChart data={data} barSize={26}>
          <CartesianGrid stroke='#f4f4f5' vertical={false} />
          <XAxis
            dataKey='name'
            tick={{ fontSize: 11, fill: '#a1a1aa' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#a1a1aa' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f4f4f5', radius: 4 }} />
          <Legend content={renderLegend} />
          <Bar dataKey='extras' name='Extras' stackId='a' fill='#f59e0b' radius={[0, 0, 0, 0]} />
          <Bar dataKey='ausencias' name='Ausencias' stackId='a' fill='#71717a' radius={[4, 4, 0, 0]} />
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
} 
