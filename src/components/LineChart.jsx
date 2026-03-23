
import { LineChart as RLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Dot } from 'recharts';

const data = [
  { name: 'Jun 22', real: 17000, flex: 7200 },
  { name: 'Jun 23', real: 17400, flex: 7300 },
  { name: 'Jun 24', real: 17200, flex: 7100 },
  { name: 'M25', real: 7800, flex: 7000 },
  { name: 'A25', real: 7600, flex: 6900 },
  { name: 'M25', real: 16800, flex: 7100 },
  { name: 'J25', real: 5200, flex: 6800 },
  { name: 'A25', real: 7500, flex: 6900 },
  { name: 'S25', real: 7400, flex: 6800 },
  { name: 'N25', real: 16900, flex: 7000 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className='bg-zinc-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl min-w-[110px]'>
      <p className='font-semibold mb-1 text-zinc-300'>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className='font-bold' style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function LineChart() {
  return (
    <div className='bg-white border border-zinc-100 rounded-xl shadow-sm p-5'>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-sm font-semibold text-zinc-900'>Evoluci\u00f3n Headcount</h3>
        <div className='flex items-center gap-4 text-xs text-zinc-500'>
          <span className='flex items-center gap-1.5'><span className='w-3 h-0.5 bg-amber-500 rounded inline-block'/> PROPIOS REAL</span>
          <span className='flex items-center gap-1.5'><span className='w-3 h-0.5 bg-zinc-400 rounded inline-block'/> PROPIOS FLEX</span>
        </div>
      </div>
      <ResponsiveContainer width='100%' height={220}>
        <RLineChart data={data}>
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
            tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type='monotone'
            dataKey='real'
            name='PROPIOS REAL'
            stroke='#f59e0b'
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
          <Line
            type='monotone'
            dataKey='flex'
            name='PROPIOS FLEX'
            stroke='#a1a1aa'
            strokeWidth={2}
            strokeDasharray='4 3'
            dot={{ r: 3, fill: '#a1a1aa', strokeWidth: 0 }}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        </RLineChart>
      </ResponsiveContainer>
    </div>
  );
} 
