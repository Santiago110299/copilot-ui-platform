import { useState } from 'react';

export default function Toggle() {
  const [states, setStates] = useState({
    estructura: true,
    ubicacion: false,
    notificaciones: true,
  });
  const toggle = key => setStates(s => ({ ...s, [key]: !s[key] }));
  const items = [
    { key: 'estructura', label: 'Estructura' },
    { key: 'ubicacion', label: 'Ubicación' },
    { key: 'notificaciones', label: 'Notificaciones' },
  ];
  return (
    <div className='flex flex-col gap-4'>
      {items.map(item => (
        <div key={item.key} className='flex items-center justify-between gap-8 bg-white border border-zinc-100 rounded-lg px-4 py-3 shadow-sm'>
          <span className='text-sm font-medium text-zinc-700'>{item.label}</span>
          <button
            onClick={() => toggle(item.key)}
            className={`relative inline-flex w-11 h-6 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
              states[item.key] ? 'bg-amber-500' : 'bg-zinc-200'
            }`}
            role='switch'
            aria-checked={states[item.key]}
          >
            <span
              className={`inline-block w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-200 ${
                states[item.key] ? 'translate-x-[22px]' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  );
} 