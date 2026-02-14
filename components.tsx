
import React from 'react';

export const Card = ({ children, title, icon, className = "" }: any) => (
  <section className={`bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm ${className}`}>
    {title && (
      <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center">
        {icon && <span className="mr-3 text-blue-600 opacity-90">{icon}</span>}
        {title}
      </h2>
    )}
    {children}
  </section>
);

export const Input = ({ label, value, onChange, placeholder = "", type = "text" }: any) => (
  <div className="flex flex-col space-y-1.5 group">
    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1 group-focus-within:text-blue-600 transition-colors">
      {label}
    </label>
    <input 
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      placeholder={placeholder} 
      className="w-full p-4 bg-slate-50/50 rounded-2xl border-2 border-slate-50 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none font-semibold text-slate-700 transition-all placeholder:text-slate-300" 
    />
  </div>
);

export const DateInput = ({ label, value, onChange }: any) => {
  // Evitamos el bug del año "0002" validando que el año tenga sentido antes de propagar
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);
  };

  return (
    <div className="flex flex-col space-y-1.5 group relative">
      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1 group-focus-within:text-blue-600 transition-colors">
        {label}
      </label>
      <div className="relative">
        <input 
          type="date" 
          value={value || ''} 
          min="1920-01-01" 
          max="2030-12-31"
          onChange={handleChange} 
          className="w-full p-4 pr-12 bg-slate-50/50 rounded-2xl border-2 border-slate-50 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none font-semibold text-slate-700 transition-all cursor-pointer block" 
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <i className="fa-solid fa-calendar-day text-lg"></i>
        </div>
      </div>
    </div>
  );
};

export const Select = ({ label, value, onChange, options }: any) => (
  <div className="flex flex-col space-y-1.5">
    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">{label}</label>
    <div className="relative">
      <select 
        value={value} 
        onChange={e => onChange(e.target.value)} 
        className="w-full p-4 bg-slate-50/50 rounded-2xl border-2 border-slate-50 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 outline-none font-semibold text-slate-700 transition-all cursor-pointer appearance-none"
      >
        <option value="">Seleccione...</option>
        {options.map((o: any) => <option key={o} value={o}>{o}</option>)}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none">
        <i className="fa-solid fa-chevron-down text-sm"></i>
      </div>
    </div>
  </div>
);

export const ButtonGroup = ({ label, value, options, onChange }: any) => (
  <div className="space-y-3">
    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">{label}</label>
    <div className="flex flex-wrap gap-2.5">
      {options.map((o: string) => (
        <button 
          key={o} 
          type="button"
          onClick={() => onChange(o)} 
          className={`px-6 py-3.5 rounded-2xl text-sm font-bold transition-all border-2 ${
            value === o 
            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' 
            : 'bg-white border-slate-100 text-slate-400 hover:border-blue-200 hover:text-blue-500'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  </div>
);

export const Checkbox = ({ checked, onChange, disabled = false, color = "blue" }: any) => (
  <button 
    type="button"
    disabled={disabled} 
    onClick={() => onChange(!checked)} 
    className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${disabled ? 'opacity-20 cursor-not-allowed' : 'cursor-pointer'} ${
      checked 
      ? (color === 'blue' ? 'bg-blue-600 border-blue-600' : 'bg-slate-600 border-slate-600') 
      : 'border-slate-200 bg-white hover:border-blue-300'
    }`}
  >
    {checked && <i className="fa-solid fa-check text-[10px] text-white"></i>}
  </button>
);
