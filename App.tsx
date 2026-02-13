
import React, { useState, useEffect, useMemo } from 'react';
import { FormState, HereditaryCondition } from './types';
import { INITIAL_STATE } from './constants';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [activeStep, setActiveStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);

  // Lógica de IMC calculada (Memoizada para rendimiento)
  const imcValue = useMemo(() => {
    if (formData.peso && formData.talla) {
      const heightInMeters = Number(formData.talla) / 100;
      return parseFloat((Number(formData.peso) / (heightInMeters * heightInMeters)).toFixed(2));
    }
    return 0;
  }, [formData.peso, formData.talla]);

  useEffect(() => {
    setFormData(prev => ({ ...prev, imc: imcValue }));
  }, [imcValue]);

  const handleInputChange = (field: keyof FormState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors.length > 0) setErrors([]);
  };

  const handleHereditaryChange = (index: number, field: keyof HereditaryCondition, value: boolean) => {
    const updated = [...formData.antecedentesHeredofamiliares];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'si' && value) updated[index].no = false;
    if (field === 'no' && value) {
      updated[index].si = false;
      updated[index].padre = false;
      updated[index].madre = false;
      updated[index].otro = false;
    }
    setFormData(prev => ({ ...prev, antecedentesHeredofamiliares: updated }));
  };

  const validateStep = () => {
    const newErrors: string[] = [];
    if (activeStep === 1) {
      if (!formData.nombre) newErrors.push("Nombre");
      if (!formData.telefono) newErrors.push("Teléfono");
      if (!formData.calle) newErrors.push("Calle");
      if (!formData.numExterior) newErrors.push("Número Exterior");
      if (!formData.colonia) newErrors.push("Colonia");
      if (!formData.cp) newErrors.push("Código Postal");
      if (!formData.municipio) newErrors.push("Municipio");
      if (!formData.estado) newErrors.push("Estado");
    } else if (activeStep === 2) {
      if (!formData.tomaMedicamento) newErrors.push("Información de medicamentos");
    } else if (activeStep === 3) {
      if (!formData.peso || !formData.talla) newErrors.push("Peso y Talla");
      if (!formData.comidasAlDia) newErrors.push("Comidas al día");
      if (!formData.apetito) newErrors.push("Apetito");
    }
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const downloadData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `historial_${formData.nombre.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleFinalize = () => {
    if (validateStep()) {
      alert("¡Historial completado! Se descargará el archivo con la información.");
      downloadData();
    }
  };

  // Vistas de Pasos
  const Step1 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Información Personal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Nombre Completo *" value={formData.nombre} onChange={v => handleInputChange('nombre', v)} placeholder="Nombre" />
          <Input label="Teléfono *" value={formData.telefono} onChange={v => handleInputChange('telefono', v)} placeholder="10 dígitos" />
          <div className="grid grid-cols-2 gap-2">
             <Input label="F. Nacimiento" type="date" value={formData.fechaNacimiento} onChange={v => handleInputChange('fechaNacimiento', v)} />
             <Select label="Sexo" value={formData.sexo} onChange={v => handleInputChange('sexo', v)} options={['Hombre', 'Mujer']} />
          </div>
          <Input label="Ocupación" value={formData.ocupacion} onChange={v => handleInputChange('ocupacion', v)} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Dirección Detallada</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2"><Input label="Calle *" value={formData.calle} onChange={v => handleInputChange('calle', v)} /></div>
          <Input label="C.P. *" value={formData.cp} onChange={v => handleInputChange('cp', v)} />
          <Input label="Núm. Ext *" value={formData.numExterior} onChange={v => handleInputChange('numExterior', v)} />
          <Input label="Núm. Int" value={formData.numInterior} onChange={v => handleInputChange('numInterior', v)} />
          <Input label="Colonia *" value={formData.colonia} onChange={v => handleInputChange('colonia', v)} />
          <Input label="Municipio *" value={formData.municipio} onChange={v => handleInputChange('municipio', v)} />
          <Input label="Estado *" value={formData.estado} onChange={v => handleInputChange('estado', v)} />
          <Input label="Localidad" value={formData.localidad} onChange={v => handleInputChange('localidad', v)} />
        </div>
      </div>
    </div>
  );

  const Step2 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Antecedentes Familiares</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 border-b">
              <th className="text-left py-2">Condición</th>
              <th className="text-center px-2">Sí</th>
              <th className="text-center px-2">No</th>
              <th className="text-center px-2">Padre</th>
              <th className="text-center px-2">Madre</th>
            </tr>
          </thead>
          <tbody>
            {formData.antecedentesHeredofamiliares.map((item, idx) => (
              <tr key={idx} className="border-b border-slate-50 last:border-0">
                <td className="py-3 font-medium text-slate-700">{item.condition}</td>
                <td className="text-center"><input type="checkbox" checked={item.si} onChange={e => handleHereditaryChange(idx, 'si', e.target.checked)} /></td>
                <td className="text-center"><input type="checkbox" checked={item.no} onChange={e => handleHereditaryChange(idx, 'no', e.target.checked)} /></td>
                <td className="text-center"><input type="checkbox" disabled={!item.si} checked={item.padre} onChange={e => handleHereditaryChange(idx, 'padre', e.target.checked)} /></td>
                <td className="text-center"><input type="checkbox" disabled={!item.si} checked={item.madre} onChange={e => handleHereditaryChange(idx, 'madre', e.target.checked)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Salud Actual</h3>
        <Select label="¿Toma algún medicamento? *" value={formData.tomaMedicamento} onChange={v => handleInputChange('tomaMedicamento', v)} options={['Si', 'No']} />
        {formData.tomaMedicamento === 'Si' && (
          <div className="grid grid-cols-2 gap-4 mt-4 animate-fadeIn">
            <Input label="¿Cuál?" value={formData.cualMedicamento} onChange={v => handleInputChange('cualMedicamento', v)} />
            <Input label="Dosis" value={formData.queDosis} onChange={v => handleInputChange('queDosis', v)} />
          </div>
        )}
      </div>
    </div>
  );

  const Step3 = () => (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="bg-blue-600 p-6 rounded-2xl text-white flex justify-around items-center shadow-lg">
        <div className="text-center">
          <span className="text-xs font-bold uppercase opacity-70">Peso (kg)</span>
          <input type="number" value={formData.peso} onChange={e => handleInputChange('peso', e.target.value)} className="block w-20 bg-transparent text-2xl font-black text-center border-b-2 border-white/30 outline-none" />
        </div>
        <div className="text-center">
          <span className="text-xs font-bold uppercase opacity-70">Talla (cm)</span>
          <input type="number" value={formData.talla} onChange={e => handleInputChange('talla', e.target.value)} className="block w-20 bg-transparent text-2xl font-black text-center border-b-2 border-white/30 outline-none" />
        </div>
        <div className="text-center bg-white/20 p-3 rounded-xl px-6">
          <span className="text-xs font-bold uppercase opacity-70">IMC</span>
          <div className="text-2xl font-black">{formData.imc || '--'}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <h3 className="text-lg font-bold text-slate-800">Evaluación Dietética</h3>
        <ButtonGroup label="Comidas al día *" value={formData.comidasAlDia} options={['2', '3', '4 o mas']} onChange={v => handleInputChange('comidasAlDia', v)} />
        <ButtonGroup label="Apetito *" value={formData.apetito} options={['Bueno', 'Malo', 'Regular']} onChange={v => handleInputChange('apetito', v)} />
        <ButtonGroup label="Mayor apetito en *" value={formData.horaMayorApetito} options={['Mañana', 'Medio día', 'Tarde', 'Noche']} onChange={v => handleInputChange('horaMayorApetito', v)} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
          <ButtonGroup label="¿Come solo?" value={formData.acompanadoSolo} options={['Solo', 'Acompañado']} onChange={v => handleInputChange('acompanadoSolo', v)} />
          <ButtonGroup label="Agua al día" value={formData.vasosAgua} options={['Nada', '1-2', '3-4', '5+']} onChange={v => handleInputChange('vasosAgua', v)} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 pt-6 pb-32 min-h-screen">
      {/* Header Minimalista */}
      <div className="flex justify-center mb-8">
        <div className="flex gap-3">
          {[1, 2, 3, 4].map(s => (
            <button key={s} onClick={() => s < activeStep && setActiveStep(s)} className={`w-10 h-10 rounded-full font-bold transition-all ${activeStep === s ? 'bg-blue-600 text-white shadow-lg scale-110' : activeStep > s ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Errores */}
      {errors.length > 0 && (
        <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium animate-fadeIn">
          Por favor complete los campos obligatorios: {errors.join(", ")}
        </div>
      )}

      {/* Cuerpo del Formulario */}
      <div className="mb-10">
        {activeStep === 1 && <Step1 />}
        {activeStep === 2 && <Step2 />}
        {activeStep === 3 && <Step3 />}
        {activeStep === 4 && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <i className="fa-solid fa-check"></i>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">¡Todo Listo!</h2>
            <p className="text-slate-500">Revise que la información sea correcta antes de finalizar y descargar el reporte.</p>
            <div className="grid grid-cols-2 gap-4 text-left p-4 bg-slate-50 rounded-xl">
               <div><span className="text-xs font-bold text-slate-400">PACIENTE</span><div className="font-bold">{formData.nombre || 'Sin nombre'}</div></div>
               <div><span className="text-xs font-bold text-slate-400">IMC</span><div className="font-bold">{formData.imc || '--'}</div></div>
            </div>
          </div>
        )}
      </div>

      {/* Navegación Fija Inferior */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-100 p-4 z-50">
        <div className="max-w-3xl mx-auto flex justify-between gap-4">
          <button disabled={activeStep === 1} onClick={() => setActiveStep(s => s - 1)} className="px-8 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-50 disabled:opacity-0 transition-all">Anterior</button>
          {activeStep < 4 ? (
            <button onClick={() => validateStep() && setActiveStep(s => s + 1)} className="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">Siguiente</button>
          ) : (
            <button onClick={handleFinalize} className="bg-green-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-green-700 active:scale-95 transition-all">Finalizar y Descargar</button>
          )}
        </div>
      </div>
    </div>
  );
};

// Componentes Atómicos Reutilizables
const Input = ({ label, value, onChange, type = "text", placeholder = "" }: any) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-slate-500 uppercase ml-1">{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700" />
  </div>
);

const Select = ({ label, value, onChange, options }: any) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-slate-500 uppercase ml-1">{label}</label>
    <select value={value} onChange={e => onChange(e.target.value)} className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700">
      <option value="">Seleccione...</option>
      {options.map((o: any) => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const ButtonGroup = ({ label, value, options, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-bold text-slate-500 uppercase ml-1">{label}</label>
    <div className="flex flex-wrap gap-2">
      {options.map((o: string) => (
        <button key={o} onClick={() => onChange(o)} className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${value === o ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'}`}>
          {o}
        </button>
      ))}
    </div>
  </div>
);

export default App;
