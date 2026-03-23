
import { useParams, Link } from 'react-router-dom';
import * as Components from '../components';
import catalog from '../catalog.json';

// Each entry: { canonical: string, variants: Array<{ title: string, code: string }> }
const usageExamples = {
  Button: {
    canonical:
`import Button from './components/Button';

<Button variant="primary" onClick={() => console.log('click')}>
  Guardar cambios
</Button>`,
    variants: [
      {
        title: 'Variante secundaria',
        code:
`<Button variant="secondary">
  Cancelar
</Button>`,
      },
      {
        title: 'Variante danger con estado de carga',
        code:
`<Button variant="danger" disabled={isLoading}>
  {isLoading ? 'Eliminando...' : 'Eliminar registro'}
</Button>`,
      },
      {
        title: 'Variante ghost',
        code: `<Button variant="ghost">Ver detalle →</Button>`,
      },
    ],
  },

  Card: {
    canonical:
`import Card from './components/Card';

<Card
  title="Total Usuarios"
  value={4720}
  delta="+12.5%"
  positive
/>`,
    variants: [
      {
        title: 'Card de acento',
        code:
`<Card
  title="Pendientes"
  value={444}
  accent
/>`,
      },
      {
        title: 'Composición manual',
        code:
`<Card>
  <h3 className="text-sm font-semibold">Headcount TX</h3>
  <p className="text-3xl font-bold mt-2">1,895</p>
</Card>`,
      },
    ],
  },

  Input: {
    canonical:
`import Input from './components/Input';
import { useState } from 'react';

const [nombre, setNombre] = useState('');

<Input
  label="Nombre completo"
  value={nombre}
  onChange={e => setNombre(e.target.value)}
  placeholder="Ej: Juan García"
/>`,
    variants: [
      {
        title: 'Con validación de error',
        code:
`<Input
  label="Correo electrónico"
  type="email"
  value={email}
  onChange={e => setEmail(e.target.value)}
  error={error}
  placeholder="correo@ejemplo.com"
/>`,
      },
      {
        title: 'Deshabilitado',
        code:
`<Input
  label="ID de usuario"
  value="USR-00482"
  disabled
/>`,
      },
    ],
  },

  Select: {
    canonical:
`import Select from './components/Select';
import { useState } from 'react';

const [categoria, setCategoria] = useState('');

<Select
  label="Categoría"
  value={categoria}
  onChange={e => setCategoria(e.target.value)}
  options={[
    { value: 'am',  label: 'Area Manager' },
    { value: 'fun', label: 'Funcionales'  },
    { value: 'pry', label: 'Proyectos'    },
    { value: 'otr', label: 'Otros'        },
  ]}
  placeholder="Seleccioná una opción"
/>`,
    variants: [
      {
        title: 'Select de período (sin placeholder)',
        code:
`<Select
  label="Período"
  value={periodo}
  onChange={e => setPeriodo(e.target.value)}
  options={['2024/25', '2023/24', '2022/23'].map(v => ({ value: v, label: v }))}
/>`,
      },
    ],
  },

  Checkbox: {
    canonical:
`import Checkbox from './components/Checkbox';
import { useState } from 'react';

const [checked, setChecked] = useState(false);

<Checkbox
  label="Area Manager"
  checked={checked}
  onChange={setChecked}
/>`,
    variants: [
      {
        title: 'Selección múltiple desde array',
        code:
`const [selected, setSelected] = useState(['am', 'pry']);

const opciones = [
  { value: 'am',  label: 'Area Manager' },
  { value: 'fun', label: 'Funcionales'  },
  { value: 'pry', label: 'Proyectos'    },
  { value: 'otr', label: 'Otros', disabled: true },
];

opciones.map(op => (
  <Checkbox
    key={op.value}
    label={op.label}
    checked={selected.includes(op.value)}
    disabled={op.disabled}
    onChange={checked =>
      setSelected(prev =>
        checked ? [...prev, op.value] : prev.filter(v => v !== op.value)
      )
    }
  />
))`,
      },
    ],
  },

  Toggle: {
    canonical:
`import Toggle from './components/Toggle';
import { useState } from 'react';

const [activo, setActivo] = useState(true);

<Toggle
  label="Vista por Estructura"
  checked={activo}
  onChange={setActivo}
/>`,
    variants: [
      {
        title: 'Múltiples toggles independientes',
        code:
`const [estructura, setEstructura] = useState(true);
const [ubicacion, setUbicacion]   = useState(false);

<Toggle label="Vista por Estructura" checked={estructura} onChange={setEstructura} />
<Toggle label="Vista por Ubicación"  checked={ubicacion}  onChange={setUbicacion}  />`,
      },
      {
        title: 'Toggle deshabilitado',
        code:
`<Toggle
  label="Modo avanzado"
  checked={false}
  disabled
/>`,
      },
    ],
  },

  Modal: {
    canonical:
`import Modal from './components/Modal';
import { useState } from 'react';

const [open, setOpen] = useState(false);

<button onClick={() => setOpen(true)}>
  Eliminar registro
</button>

<Modal
  open={open}
  title="Confirmar acción"
  description="¿Estás seguro de que querés continuar? Esta acción no se puede deshacer."
  onClose={() => setOpen(false)}
  onConfirm={() => { deleteRecord(id); setOpen(false); }}
  confirmLabel="Eliminar"
  confirmVariant="danger"
/>`,
    variants: [],
  },

  Sidebar: {
    canonical:
`import Sidebar from './components/Sidebar';

<Sidebar
  items={[
    { key: 'dashboard',     label: 'Dashboard',      icon: <DashboardIcon /> },
    { key: 'headcount',     label: 'Headcount',       icon: <UsersIcon />     },
    { key: 'reportes',      label: 'Reportes',        icon: <ChartIcon />     },
    { key: 'configuracion', label: 'Configuración',   icon: <SettingsIcon />  },
  ]}
  active={currentPage}
  onNavigate={key => navigate('/' + key)}
  user={{ name: 'Juan García', role: 'Admin', initials: 'JG' }}
/>`,
    variants: [],
  },

  InfoList: {
    canonical:
`import InfoList from './components/InfoList';

<InfoList
  title="Distribución de Headcount"
  badge="TX"
  items={[
    { label: 'Area Manager', value: 1894, delta: '+2.1%', positive: true  },
    { label: 'Funcionales',  value: 1895, delta: '+0.5%', positive: true  },
    { label: 'Proyectos',    value: 444,  delta: '-1.2%', positive: false },
    { label: 'Otros',        value: 460,  delta: '±0%',   positive: null  },
  ]}
  total={4693}
/>`,
    variants: [],
  },

  LayoutGrid: {
    canonical:
`import LayoutGrid from './components/LayoutGrid';

<LayoutGrid cols={2} gap={4}>
  <StatCard title="PROPIOS REAL" value="0"     sub="Δ4,720" />
  <StatCard title="EYM"          value="0"     sub="Δ4,720" />
  <StatCard title="SYO"          value="0"     sub="Δ0"     />
  <StatCard title="FLEX Δ"       value="4,720" sub="Total" accent />
</LayoutGrid>`,
    variants: [
      {
        title: 'Grid de 3 columnas',
        code:
`<LayoutGrid cols={3} gap={3}>
  <PeriodCard label="Jun 22" />
  <PeriodCard label="Jun 23" />
  <PeriodCard label="Jun 24" />
</LayoutGrid>`,
      },
    ],
  },

  BarChart: {
    canonical:
`import BarChart from './components/BarChart';

const data = [
  { name: 'Jun 22', value: 17000 },
  { name: 'Jun 23', value: 17400 },
  { name: 'Jun 24', value: 17200 },
];

<BarChart
  data={data}
  dataKey="value"
  title="Evolución Headcount"
  unit="Personas"
  color="#f59e0b"
  height={220}
/>`,
    variants: [
      {
        title: 'Con serie histórica completa',
        code:
`const data = [
  { name: 'Jun 22', value: 17000 },
  { name: 'Jun 23', value: 17400 },
  { name: 'Jun 24', value: 17200 },
  { name: 'M25',    value: 7800  },
  { name: 'A25',    value: 7600  },
  { name: 'M25',    value: 7500  },
];

<BarChart data={data} dataKey="value" title="Serie completa" height={220} />`,
      },
    ],
  },

  LineChart: {
    canonical:
`import LineChart from './components/LineChart';

const data = [
  { name: 'Jun 22', real: 17000, flex: 7200 },
  { name: 'Jun 23', real: 17400, flex: 7300 },
  { name: 'Jun 24', real: 17200, flex: 7100 },
];

<LineChart
  data={data}
  lines={[
    { key: 'real', label: 'PROPIOS REAL', color: '#f59e0b', strokeWidth: 2.5 },
    { key: 'flex', label: 'PROPIOS FLEX', color: '#a1a1aa', dashed: true     },
  ]}
  title="Evolución Headcount"
  height={220}
/>`,
    variants: [
      {
        title: 'Con serie histórica completa',
        code:
`const data = [
  { name: 'Jun 22', real: 17000, flex: 7200 },
  { name: 'Jun 23', real: 17400, flex: 7300 },
  { name: 'Jun 24', real: 17200, flex: 7100 },
  { name: 'M25',    real: 7800,  flex: 7000 },
  { name: 'A25',    real: 7600,  flex: 6900 },
  { name: 'N25',    real: 16900, flex: 7000 },
];

<LineChart data={data} lines={[ /* ... */ ]} height={220} />`,
      },
    ],
  },

  StackedBarChart: {
    canonical:
`import StackedBarChart from './components/StackedBarChart';

const data = [
  { name: '22/23', extras: 3.5, ausencias: 2.8 },
  { name: '23/24', extras: 1.8, ausencias: 1.2 },
  { name: '24/25', extras: 0.4, ausencias: 0.3 },
];

<StackedBarChart
  data={data}
  bars={[
    { key: 'extras',    label: 'Extras',    color: '#f59e0b' },
    { key: 'ausencias', label: 'Ausencias', color: '#71717a' },
  ]}
  title="Horas Extras y Ausencias No Planeadas"
  yUnit="%"
  height={240}
/>`,
    variants: [
      {
        title: 'Con serie histórica completa',
        code:
`const data = [
  { name: '22/23', extras: 3.5, ausencias: 2.8 },
  { name: '23/24', extras: 1.8, ausencias: 1.2 },
  { name: '24/25', extras: 0.4, ausencias: 0.3 },
  { name: 'M25',   extras: 0.1, ausencias: 0.1 },
  { name: 'J25',   extras: 0.0, ausencias: 0.1 },
];

<StackedBarChart data={data} bars={[ /* ... */ ]} yUnit="%" height={240} />`,
      },
    ],
  },
};

export default function ComponentPage() {
  const { name } = useParams();
  const Component = Components[name];
  const meta = catalog.components.find(c => c.name === name);

  if (!Component) return (
    <div className='min-h-screen bg-zinc-50 flex items-center justify-center'>
      <div className='text-center'>
        <p className='text-4xl font-bold text-zinc-200 mb-2'>404</p>
        <p className='text-sm text-zinc-500'>Componente no encontrado</p>
        <Link to='/' className='mt-4 inline-block text-xs text-amber-500 hover:underline'>\u2190 Volver al cat\u00e1logo</Link>
      </div>
    </div>
  );

  return (
    <div className='min-h-screen bg-zinc-50'>
      {/* Header */}
      <header className='bg-white border-b border-zinc-100 px-8 py-4 flex items-center gap-4 shadow-sm'>
        <Link
          to='/'
          className='flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-500 transition-colors font-medium'
        >
          <svg className='w-3.5 h-3.5' fill='none' stroke='currentColor' strokeWidth='2.5' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M15 19l-7-7 7-7' />
          </svg>
          Cat\u00e1logo
        </Link>
        <span className='text-zinc-200'>/</span>
        <span className='text-xs font-semibold text-zinc-900'>{name}</span>
      </header>

      <main className='px-8 py-8 max-w-4xl mx-auto'>
        {/* Title */}
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-zinc-900'>{name}</h1>
          {meta && <p className='text-sm text-zinc-500 mt-1'>{meta.description}</p>}
        </div>

        {/* Preview */}
        <div className='bg-white border border-zinc-100 rounded-2xl shadow-sm overflow-hidden mb-6'>
          <div className='flex items-center justify-between px-5 py-3.5 border-b border-zinc-50'>
            <span className='text-xs font-semibold uppercase tracking-widest text-zinc-400'>Vista previa</span>
            <span className='flex items-center gap-1'>
              <span className='w-2.5 h-2.5 rounded-full bg-red-300'/>
              <span className='w-2.5 h-2.5 rounded-full bg-amber-300'/>
              <span className='w-2.5 h-2.5 rounded-full bg-emerald-300'/>
            </span>
          </div>
          <div className='p-8 bg-gradient-to-br from-zinc-50 to-white'>
            <Component />
          </div>
        </div>

        {/* Uso canónico */}
        {(() => {
          const entry = usageExamples[name];
          const canonical = entry?.canonical ?? `<${name} />`;
          const variants  = entry?.variants ?? [];
          return (
            <>
              <div className='bg-zinc-900 rounded-xl overflow-hidden shadow-sm'>
                <div className='flex items-center justify-between px-5 py-3 border-b border-zinc-800'>
                  <span className='text-xs font-semibold uppercase tracking-widest text-zinc-500'>Uso</span>
                  <span className='text-xs text-zinc-600 font-mono'>JSX</span>
                </div>
                <pre className='px-5 py-4 text-sm font-mono text-emerald-400 overflow-x-auto leading-relaxed'>
                  {canonical}
                </pre>
              </div>

              {variants.length > 0 && (
                <div className='mt-6'>
                  <h2 className='text-sm font-semibold uppercase tracking-widest text-zinc-400 mb-3'>
                    Variantes
                  </h2>
                  <div className='flex flex-col gap-4'>
                    {variants.map((v, i) => (
                      <div key={i} className='bg-zinc-900 rounded-xl overflow-hidden shadow-sm'>
                        <div className='flex items-center justify-between px-5 py-3 border-b border-zinc-800'>
                          <span className='text-xs font-semibold text-zinc-400'>{v.title}</span>
                          <span className='text-xs text-zinc-600 font-mono'>JSX</span>
                        </div>
                        <pre className='px-5 py-4 text-sm font-mono text-sky-400 overflow-x-auto leading-relaxed'>
                          {v.code}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}
      </main>
    </div>
  );
}
