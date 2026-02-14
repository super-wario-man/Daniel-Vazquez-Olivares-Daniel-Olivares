
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FormState, HereditaryCondition } from './types';
import { INITIAL_STATE } from './constants';
import { Card, Input, DateInput, Select, ButtonGroup, Checkbox } from './components';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [activeStep, setActiveStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);

  const imcValue = useMemo(() => {
    const p = parseFloat(String(formData.peso));
    const t = parseFloat(String(formData.talla));
    if (p > 0 && t > 0) {
      const heightInMeters = t / 100;
      return parseFloat((p / (heightInMeters * heightInMeters)).toFixed(2));
    }
    return 0;
  }, [formData.peso, formData.talla]);

  useEffect(() => {
    if (imcValue !== formData.imc) {
      setFormData(prev => ({ ...prev, imc: imcValue }));
    }
  }, [imcValue]);

  const handleInputChange = useCallback((field: keyof FormState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors.length > 0) setErrors([]);
  }, [errors]);

  const handleHereditaryChange = (index: number, field: keyof HereditaryCondition, value: boolean) => {
    setFormData(prev => {
      const updated = [...prev.antecedentesHeredofamiliares];
      const item = { ...updated[index], [field]: value };
      if (field === 'si' && value) item.no = false;
      if (field === 'no' && value) {
        item.si = false;
        item.padre = false;
        item.madre = false;
        item.otro = false;
      }
      updated[index] = item;
      return { ...prev, antecedentesHeredofamiliares: updated };
    });
  };

  const validateStep = () => {
    const newErrors: string[] = [];
    if (activeStep === 1) {
      if (!formData.nombre) newErrors.push("Nombre");
      if (!formData.fechaNacimiento) newErrors.push("Fecha de Nacimiento");
      if (!formData.telefono) newErrors.push("Teléfono");
      if (!formData.calle) newErrors.push("Calle");
    } else if (activeStep === 2) {
      if (!formData.tomaMedicamento) newErrors.push("Medicamentos");
    } else if (activeStep === 3) {
      if (!formData.peso || !formData.talla) newErrors.push("Peso/Talla");
    }
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const downloadReport = () => {
    const report = { ...formData, imc: imcValue, export_at: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Historial_${formData.nombre.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 pb-32">
      {/* Header Estilo Next.js */}
      <header className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Historial Clínico</h1>
        <p className="text-slate-500 font-medium">Gestión digital de expedientes médicos y nutricionales.</p>
      </header>

      {/* Stepper Progresivo */}
      <nav className="flex items-center justify-between mb-12 max-w-2xl mx-auto md:mx-0">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex items-center group cursor-pointer" onClick={() => s < activeStep && setActiveStep(s)}>
            <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center text-lg font-black transition-all ${activeStep === s ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200 scale-105' : activeStep > s ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-300 group-hover:bg-slate-200'}`}>
              {activeStep > s ? <i className="fa-solid fa-check"></i> : s}
            </div>
            {s < 4 && <div className={`w-12 h-0.5 mx-2 hidden md:block ${activeStep > s ? 'bg-green-200' : 'bg-slate-100'}`}></div>}
          </div>
        ))}
      </nav>

      {/* Alerta de Errores */}
      {errors.length > 0 && (
        <div className="mb-8 p-5 bg-rose-50 rounded-3xl border border-rose-100 text-rose-600 text-sm font-bold flex items-center animate-in slide-in-from-top-4">
          <i className="fa-solid fa-circle-exclamation mr-3 text-xl"></i>
          Revisa estos campos: {errors.join(", ")}
        </div>
      )}

      {/* Contenido Principal */}
      <main className="min-h-[500px]">
        {activeStep === 1 && (
          <div className="space-y-8 animate-in">
            <Card title="Identificación del Paciente" icon={<i className="fa-solid fa-address-card"></i>}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Nombre Completo *" value={formData.nombre} onChange={(v:any) => handleInputChange('nombre', v)} placeholder="Escriba el nombre" />
                <Input label="Número de Teléfono *" value={formData.telefono} onChange={(v:any) => handleInputChange('telefono', v)} placeholder="10 dígitos" />
                <div className="grid grid-cols-2 gap-4">
                  <DateInput label="Fecha de Nacimiento *" value={formData.fechaNacimiento} onChange={(v:any) => handleInputChange('fechaNacimiento', v)} />
                  <Select label="Sexo" value={formData.sexo} onChange={(v:any) => handleInputChange('sexo', v)} options={['Hombre', 'Mujer']} />
                </div>
                <Input label="Ocupación Principal" value={formData.ocupacion} onChange={(v:any) => handleInputChange('ocupacion', v)} placeholder="Profesión u oficio" />
              </div>
            </Card>
            <Card title="Ubicación y Domicilio" icon={<i className="fa-solid fa-map-location-dot"></i>}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2"><Input label="Calle *" value={formData.calle} onChange={(v:any) => handleInputChange('calle', v)} /></div>
                <Input label="Código Postal *" value={formData.cp} onChange={(v:any) => handleInputChange('cp', v)} />
                <Input label="Num Exterior *" value={formData.numExterior} onChange={(v:any) => handleInputChange('numExterior', v)} />
                <Input label="Num Interior" value={formData.numInterior} onChange={(v:any) => handleInputChange('numInterior', v)} />
                <Input label="Colonia *" value={formData.colonia} onChange={(v:any) => handleInputChange('colonia', v)} />
                <Input label="Municipio *" value={formData.municipio} onChange={(v:any) => handleInputChange('municipio', v)} />
                <Input label="Estado *" value={formData.estado} onChange={(v:any) => handleInputChange('estado', v)} />
              </div>
            </Card>
          </div>
        )}

        {activeStep === 2 && (
          <div className="space-y-8 animate-in">
            <Card title="Antecedentes Familiares" icon={<i className="fa-solid fa-dna"></i>}>
              <div className="overflow-x-auto -mx-6 md:mx-0">
                <table className="w-full">
                  <thead>
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                      <th className="pb-4 text-left pl-4">Enfermedad</th>
                      <th className="pb-4 text-center">Sí</th>
                      <th className="pb-4 text-center">No</th>
                      <th className="pb-4 text-center">Padre</th>
                      <th className="pb-4 text-center">Madre</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {formData.antecedentesHeredofamiliares.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 pl-4 font-bold text-slate-700">{item.condition}</td>
                        <td className="py-4 text-center"><Checkbox checked={item.si} onChange={(v:any) => handleHereditaryChange(idx, 'si', v)} /></td>
                        <td className="py-4 text-center"><Checkbox checked={item.no} color="slate" onChange={(v:any) => handleHereditaryChange(idx, 'no', v)} /></td>
                        <td className="py-4 text-center"><Checkbox checked={item.padre} disabled={!item.si} onChange={(v:any) => handleHereditaryChange(idx, 'padre', v)} /></td>
                        <td className="py-4 text-center"><Checkbox checked={item.madre} disabled={!item.si} onChange={(v:any) => handleHereditaryChange(idx, 'madre', v)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Estado Farmacológico" icon={<i className="fa-solid fa-pills"></i>}>
              <div className="max-w-md mb-8">
                <ButtonGroup label="¿Consume medicamentos actualmente? *" value={formData.tomaMedicamento} options={['Si', 'No']} onChange={(v:any) => handleInputChange('tomaMedicamento', v)} />
              </div>
              {formData.tomaMedicamento === 'Si' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-50 animate-in">
                  <Input label="¿Qué medicamentos?" value={formData.cualMedicamento} onChange={(v:any) => handleInputChange('cualMedicamento', v)} />
                  <Input label="Dosis y Frecuencia" value={formData.queDosis} onChange={(v:any) => handleInputChange('queDosis', v)} />
                </div>
              )}
            </Card>
          </div>
        )}

        {activeStep === 3 && (
          <div className="space-y-8 animate-in">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl flex flex-wrap justify-around items-center gap-10 border border-white/5">
              <div className="text-center group">
                <label className="text-[10px] font-black uppercase opacity-40 tracking-[0.2em] block mb-3">Peso Corporal</label>
                <div className="flex items-center justify-center">
                  <input type="number" value={formData.peso} onChange={e => handleInputChange('peso', e.target.value)} className="bg-transparent text-5xl font-black text-center w-28 focus:text-blue-400 outline-none border-b-2 border-white/10 focus:border-blue-400 transition-all" />
                  <span className="text-xl font-bold ml-2 opacity-50">kg</span>
                </div>
              </div>
              <div className="text-center group">
                <label className="text-[10px] font-black uppercase opacity-40 tracking-[0.2em] block mb-3">Estatura</label>
                <div className="flex items-center justify-center">
                  <input type="number" value={formData.talla} onChange={e => handleInputChange('talla', e.target.value)} className="bg-transparent text-5xl font-black text-center w-28 focus:text-blue-400 outline-none border-b-2 border-white/10 focus:border-blue-400 transition-all" />
                  <span className="text-xl font-bold ml-2 opacity-50">cm</span>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 min-w-[200px] text-center shadow-inner">
                <label className="text-[10px] font-black uppercase opacity-40 tracking-[0.2em] block mb-2">IMC Resultante</label>
                <div className={`text-6xl font-black ${imcValue > 25 ? 'text-amber-400' : 'text-emerald-400'}`}>{imcValue || '0.0'}</div>
              </div>
            </div>

            <Card title="Hábitos Alimenticios" icon={<i className="fa-solid fa-utensils"></i>}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <ButtonGroup label="Comidas al día *" value={formData.comidasAlDia} options={['2', '3', '4 o mas']} onChange={(v:any) => handleInputChange('comidasAlDia', v)} />
                <ButtonGroup label="Calidad del Apetito *" value={formData.apetito} options={['Bueno', 'Regular', 'Malo']} onChange={(v:any) => handleInputChange('apetito', v)} />
                <ButtonGroup label="Hidratación Diaria" value={formData.vasosAgua} options={['Nada', '1-2', '3-4', '5+']} onChange={(v:any) => handleInputChange('vasosAgua', v)} />
                <ButtonGroup label="Pico de Apetito" value={formData.horaMayorApetito} options={['Mañana', 'Medio día', 'Tarde', 'Noche']} onChange={(v:any) => handleInputChange('horaMayorApetito', v)} />
              </div>
            </Card>
          </div>
        )}

        {activeStep === 4 && (
          <div className="text-center bg-white p-12 md:p-24 rounded-[4rem] border border-slate-100 shadow-sm animate-in zoom-in-95">
             <div className="w-28 h-28 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-5xl mb-8 shadow-inner ring-8 ring-emerald-50/50">
                <i className="fa-solid fa-check"></i>
             </div>
             <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">¡Validación Exitosa!</h2>
             <p className="text-slate-400 text-lg mb-12 max-w-md mx-auto">El expediente del paciente <strong>{formData.nombre || 'N/A'}</strong> está listo para ser exportado.</p>
             <button onClick={downloadReport} className="bg-slate-900 text-white px-12 py-5 rounded-3xl font-black text-lg shadow-2xl hover:bg-slate-800 hover:-translate-y-1 active:scale-95 transition-all flex items-center mx-auto">
                <i className="fa-solid fa-file-export mr-3"></i> Exportar JSON Profesional
             </button>
          </div>
        )}
      </main>

      {/* Footer Navigation Fija */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/70 backdrop-blur-2xl border-t border-slate-100 p-6 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <button disabled={activeStep === 1} onClick={() => setActiveStep(s => s - 1)} className="px-8 py-4 rounded-2xl font-black text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-0 transition-all flex items-center">
            <i className="fa-solid fa-arrow-left mr-2"></i> Atrás
          </button>
          
          {activeStep < 4 ? (
            <button onClick={() => validateStep() && setActiveStep(s => s + 1)} className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all flex items-center">
              Siguiente Paso <i className="fa-solid fa-chevron-right ml-3 text-xs"></i>
            </button>
          ) : (
             <span className="text-emerald-500 font-black flex items-center gap-2">
               <i className="fa-solid fa-circle-check"></i> PROCESO FINALIZADO
             </span>
          )}
        </div>
      </footer>
    </div>
  );
};

export default App;
