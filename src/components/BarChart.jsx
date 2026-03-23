
import { BarChart as RBarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jun 22', value: 17000 },
  { name: 'Jun 23', value: 17400 },
  { name: 'Jun 24', value: 17200 },
  { name: 'M25', value: 7800 },
  { name: 'A25', value: 7600 },
  { name: 'M25', value: 7500 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className='bg-zinc-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl'>
      <p className='font-semibold mb-0.5'>{label}</p>
      <p className='text-amber-400 font-bold'>{payload[0].value.toLocaleString()}</p>
    </div>
  );
};

export default function BarChart() {
  return (
    <div className='bg-white border border-zinc-100 rounded-xl shadow-sm p-5'>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-sm font-semibold text-zinc-900'>Evoluci\u00f3n Headcount</h3>
        <span className='text-xs text-zinc-400 font-medium'>Personas</span>
      </div>
      <ResponsiveContainer width='100%' height={220}>
        <RBarChart data={data} barSize={32}>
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
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f4f4f5', radius: 6 }} />
          <Bar dataKey='value' fill='#f59e0b' radius={[6, 6, 0, 0]} />
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
} 
