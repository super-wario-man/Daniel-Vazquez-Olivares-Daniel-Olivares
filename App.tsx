
import React, { useState, useEffect } from 'react';
import { FormState, HereditaryCondition } from './types';
import { INITIAL_STATE } from './constants';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [activeStep, setActiveStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);

  // Calcular IMC automáticamente
  useEffect(() => {
    if (formData.peso && formData.talla) {
      const heightInMeters = Number(formData.talla) / 100;
      const calculatedImc = Number(formData.peso) / (heightInMeters * heightInMeters);
      setFormData(prev => ({ ...prev, imc: parseFloat(calculatedImc.toFixed(2)) }));
    }
  }, [formData.peso, formData.talla]);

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
      if (!formData.nombre) newErrors.push("El nombre es obligatorio");
      if (!formData.fechaNacimiento) newErrors.push("La fecha de nacimiento es obligatoria");
      if (!formData.sexo) newErrors.push("El sexo es obligatorio");
      if (!formData.telefono) newErrors.push("El teléfono es obligatorio");
      if (!formData.calle) newErrors.push("La calle es obligatoria");
      if (!formData.numExterior) newErrors.push("El número exterior es obligatorio");
      if (!formData.colonia) newErrors.push("La colonia es obligatoria");
      if (!formData.cp) newErrors.push("El código postal es obligatorio");
      if (!formData.municipio) newErrors.push("El municipio es obligatorio");
      if (!formData.estado) newErrors.push("El estado es obligatorio");
    } else if (activeStep === 2) {
      if (!formData.tomaMedicamento) newErrors.push("Debe indicar si toma algún medicamento");
    } else if (activeStep === 3) {
      if (!formData.peso) newErrors.push("El peso es obligatorio");
      if (!formData.talla) newErrors.push("La talla es obligatoria");
      if (!formData.comidasAlDia) newErrors.push("Indique comidas al día");
      if (!formData.vasosAgua) newErrors.push("Indique vasos de agua");
      if (!formData.apetito) newErrors.push("Indique su apetito");
      if (!formData.horaMayorApetito) newErrors.push("Indique hora de mayor apetito");
      if (!formData.acompanadoSolo) newErrors.push("Indique si come solo o acompañado");
      if (!formData.tiempoConsumo) newErrors.push("Indique tiempo dedicado a comer");
    } else if (activeStep === 4) {
      if (!formData.horasSueno) newErrors.push("Indique las horas de sueño");
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (activeStep < 4) {
        setActiveStep(prev => prev + 1);
        window.scrollTo(0, 0);
      } else {
        alert("Historial clínico guardado exitosamente.");
        console.log("FINAL DATA:", formData);
      }
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <i className="fa-solid fa-user-doctor mr-2 text-blue-600"></i>
          Datos Personales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Nombre Completo *</label>
            <input type="text" value={formData.nombre} onChange={e => handleInputChange('nombre', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.nombre && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Ej. Juan Pérez" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Fecha de Nacimiento *</label>
            <input type="date" value={formData.fechaNacimiento} onChange={e => handleInputChange('fechaNacimiento', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.fechaNacimiento && errors.length > 0 ? 'border-red-500' : ''}`} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Sexo *</label>
            <select value={formData.sexo} onChange={e => handleInputChange('sexo', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.sexo && errors.length > 0 ? 'border-red-500' : ''}`}>
              <option value="">Seleccione...</option>
              <option value="Hombre">Hombre</option>
              <option value="Mujer">Mujer</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-600 mb-1">Ocupación</label>
            <input type="text" value={formData.ocupacion} onChange={e => handleInputChange('ocupacion', e.target.value)} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Profesión u oficio" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Teléfono *</label>
            <input type="tel" value={formData.telefono} onChange={e => handleInputChange('telefono', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.telefono && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="10 dígitos" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <i className="fa-solid fa-house-medical mr-2 text-blue-600"></i>
          Domicilio del Paciente
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-600 mb-1">Calle *</label>
            <input type="text" value={formData.calle} onChange={e => handleInputChange('calle', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.calle && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Nombre de la calle" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">C.P. *</label>
            <input type="text" value={formData.cp} onChange={e => handleInputChange('cp', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.cp && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Código Postal" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Num Exterior *</label>
            <input type="text" value={formData.numExterior} onChange={e => handleInputChange('numExterior', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.numExterior && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="No. Ext" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Num Interior</label>
            <input type="text" value={formData.numInterior} onChange={e => handleInputChange('numInterior', e.target.value)} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Depto/Suite" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Colonia *</label>
            <input type="text" value={formData.colonia} onChange={e => handleInputChange('colonia', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.colonia && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Colonia o barrio" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Municipio *</label>
            <input type="text" value={formData.municipio} onChange={e => handleInputChange('municipio', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.municipio && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Municipio o delegación" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Estado *</label>
            <input type="text" value={formData.estado} onChange={e => handleInputChange('estado', e.target.value)} className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${!formData.estado && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="Estado" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Localidad</label>
            <input type="text" value={formData.localidad} onChange={e => handleInputChange('localidad', e.target.value)} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Localidad" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Antecedentes Heredofamiliares</h2>
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 border">Condición</th>
              <th className="p-3 border text-center">Si</th>
              <th className="p-3 border text-center">No</th>
              <th className="p-3 border text-center">Padre</th>
              <th className="p-3 border text-center">Madre</th>
              <th className="p-3 border text-center">Otro</th>
            </tr>
          </thead>
          <tbody>
            {formData.antecedentesHeredofamiliares.map((item, idx) => (
              <tr key={idx}>
                <td className="p-3 border font-medium text-slate-700">{item.condition}</td>
                <td className="p-3 border text-center"><input type="checkbox" checked={item.si} onChange={e => handleHereditaryChange(idx, 'si', e.target.checked)} className="h-5 w-5" /></td>
                <td className="p-3 border text-center"><input type="checkbox" checked={item.no} onChange={e => handleHereditaryChange(idx, 'no', e.target.checked)} className="h-5 w-5" /></td>
                <td className="p-3 border text-center"><input type="checkbox" checked={item.padre} disabled={!item.si} onChange={e => handleHereditaryChange(idx, 'padre', e.target.checked)} className="h-5 w-5" /></td>
                <td className="p-3 border text-center"><input type="checkbox" checked={item.madre} disabled={!item.si} onChange={e => handleHereditaryChange(idx, 'madre', e.target.checked)} className="h-5 w-5" /></td>
                <td className="p-3 border text-center"><input type="checkbox" checked={item.otro} disabled={!item.si} onChange={e => handleHereditaryChange(idx, 'otro', e.target.checked)} className="h-5 w-5" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Medicamentos *</h2>
        <select value={formData.tomaMedicamento} onChange={e => handleInputChange('tomaMedicamento', e.target.value)} className={`w-full p-2 border rounded-lg ${!formData.tomaMedicamento && errors.length > 0 ? 'border-red-500' : ''}`}>
          <option value="">¿Toma medicamentos?</option>
          <option value="Si">Si</option>
          <option value="No">No</option>
        </select>
        {formData.tomaMedicamento === 'Si' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-fadeIn">
            <input type="text" placeholder="¿Cuál medicamento?" value={formData.cualMedicamento} onChange={e => handleInputChange('cualMedicamento', e.target.value)} className="p-2 border rounded-lg" />
            <input type="text" placeholder="Dosis y frecuencia" value={formData.queDosis} onChange={e => handleInputChange('queDosis', e.target.value)} className="p-2 border rounded-lg" />
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
          <i className="fa-solid fa-weight-scale mr-2 text-blue-600"></i>
          Antropometría
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-slate-600 mb-1">Peso (kg) *</label>
            <input type="number" value={formData.peso} onChange={e => handleInputChange('peso', e.target.value)} className={`w-full p-2 border rounded-lg text-lg font-bold text-blue-600 outline-none ${!formData.peso && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="0.0" />
          </div>
          <div className="bg-slate-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-slate-600 mb-1">Talla (cm) *</label>
            <input type="number" value={formData.talla} onChange={e => handleInputChange('talla', e.target.value)} className={`w-full p-2 border rounded-lg text-lg font-bold text-blue-600 outline-none ${!formData.talla && errors.length > 0 ? 'border-red-500' : ''}`} placeholder="170" />
          </div>
          <div className="bg-blue-600 p-4 rounded-lg flex flex-col justify-center items-center text-white">
            <label className="text-xs font-bold uppercase tracking-wider opacity-80">IMC</label>
            <div className="text-3xl font-black">{formData.imc || '--'}</div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
          <i className="fa-solid fa-utensils mr-2 text-blue-600"></i>
          Evaluación Dietética
        </h2>
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">¿Cuántas comidas realiza al día? *</label>
              <div className="flex flex-wrap gap-2">
                {['2', '3', '4 o mas'].map(val => (
                  <button key={val} onClick={() => handleInputChange('comidasAlDia', val)} 
                    className={`px-4 py-2 rounded-lg border font-medium transition-all ${formData.comidasAlDia === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">¿Vasos de agua consume al día? *</label>
              <div className="flex flex-wrap gap-2">
                {['Nada', '1 a 2', '3 a 4', '5 o mas'].map(val => (
                  <button key={val} onClick={() => handleInputChange('vasosAgua', val)} 
                    className={`px-4 py-2 rounded-lg border font-medium transition-all ${formData.vasosAgua === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">Su apetito es: *</label>
              <div className="flex gap-2">
                {['Bueno', 'Malo', 'Regular'].map(val => (
                  <button key={val} onClick={() => handleInputChange('apetito', val)} 
                    className={`flex-1 px-4 py-2 rounded-lg border font-medium transition-all ${formData.apetito === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">Mayor apetito en: *</label>
              <div className="flex flex-wrap gap-2">
                {['Mañana', 'Medio día', 'Tarde', 'Noche'].map(val => (
                  <button key={val} onClick={() => handleInputChange('horaMayorApetito', val)} 
                    className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${formData.horaMayorApetito === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">¿Come acompañado o solo? *</label>
              <div className="flex gap-2">
                {['Acompañado', 'Solo'].map(val => (
                  <button key={val} onClick={() => handleInputChange('acompanadoSolo', val)} 
                    className={`flex-1 px-4 py-2 rounded-lg border font-medium transition-all ${formData.acompanadoSolo === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">Tiempo dedicado a comer *</label>
              <div className="flex flex-wrap gap-2">
                {['15 min', '20 min', '30 min', '1 h'].map(val => (
                  <button key={val} onClick={() => handleInputChange('tiempoConsumo', val)} 
                    className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${formData.tiempoConsumo === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Estilos de Vida</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-600">¿Horas de sueño? *</label>
            <div className="flex gap-2">
              {['5 a 7 h', '8h', '10 h'].map(val => (
                <button key={val} onClick={() => handleInputChange('horasSueno', val)} 
                  className={`flex-1 p-2 rounded-lg border font-medium ${formData.horasSueno === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                  {val}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-600">¿Realiza actividad física?</label>
            <div className="flex gap-2">
              {['Si', 'No', 'Rara vez'].map(val => (
                <button key={val} onClick={() => handleInputChange('actividadFisica', val)} 
                  className={`flex-1 p-2 rounded-lg border font-medium ${formData.actividadFisica === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-28">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-center items-center">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map(s => (
              <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${activeStep === s ? 'bg-blue-600 text-white scale-110 shadow-md' : 'bg-slate-100 text-slate-400'}`}>
                {s}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {errors.length > 0 && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 animate-fadeIn">
            <span className="font-bold flex items-center"><i className="fa-solid fa-triangle-exclamation mr-2"></i> Campos requeridos:</span>
            <ul className="text-sm mt-1 list-disc list-inside">
              {errors.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${(activeStep / 4) * 100}%` }}></div>
          </div>
        </div>

        {activeStep === 1 && renderStep1()}
        {activeStep === 2 && renderStep2()}
        {activeStep === 3 && renderStep3()}
        {activeStep === 4 && renderStep4()}

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-20 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
          <div className="max-w-4xl mx-auto flex justify-between gap-4">
            <button disabled={activeStep === 1} onClick={() => { setActiveStep(s => s - 1); setErrors([]); window.scrollTo(0,0); }} 
              className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 disabled:opacity-0 transition-all">
              Anterior
            </button>
            <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg active:scale-95 transition-all">
              {activeStep === 4 ? 'Finalizar Historial' : 'Siguiente Paso'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
