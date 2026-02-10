
export interface HereditaryCondition {
  condition: string;
  si: boolean;
  no: boolean;
  padre: boolean;
  madre: boolean;
  otro: boolean;
}

export interface FormState {
  // Datos Personales
  nombre: string;
  fechaNacimiento: string;
  sexo: 'Hombre' | 'Mujer' | '';
  direccion: string;
  ocupacion: string;
  telefono: string;

  // Domicilio
  calle: string;
  numInterior: string;
  numExterior: string;
  colonia: string;
  cp: string;
  estado: string;
  municipio: string;
  localidad: string;

  // Antecedentes Heredofamiliares
  antecedentesHeredofamiliares: HereditaryCondition[];
  otraEnfermedad: string;
  especifiqueOtraEnfermedad: string;

  // Antecedentes Personales Patológicos
  padeceEnfermedad: string;
  tomaMedicamento: 'Si' | 'No' | '';
  cualMedicamento: string;
  queDosis: string;

  // Antropometría
  peso: number | '';
  talla: number | '';
  imc: number | 0;

  // Evaluación Dietética
  comidasAlDia: '2' | '3' | '4 o mas' | '';
  vasosAgua: 'Nada' | '1 a 2' | '3 a 4' | '5 o mas' | '';
  apetito: 'Bueno' | 'Malo' | 'Regular' | '';
  horaMayorApetito: 'Mañana' | 'Medio día' | 'Tarde' | 'Noche' | '';
  acompanadoSolo: 'Acompañado' | 'Solo' | '';
  conQuien: string;
  porqueSolo: string;
  tiempoConsumo: '15 min' | '20 min' | '30 min' | '1 h' | '';
  dispositivoEntretenimiento: 'Si' | 'No' | '';
  cualesDispositivos: string[];
  agregaSal: 'Si' | 'No' | '';
  alimentosPreferidos: string;
  alimentosDesagradan: string;
  alergicoIntolerante: string;
  cualAlergia: string;

  // Estilos de Vida
  horasSueno: '5 a 7 h' | '8h' | '10 h' | '';
  problemasSueno: 'Si' | 'No' | 'Rara vez' | '';
  actividadFisica: 'Si' | 'No' | 'Rara vez' | '';
  diasSemanaActividad: string;
  duracionActividad: '20 min' | '30 min' | '1h o mas' | '';
  practicaDeporte: 'Si' | 'No' | '';
  cualDeporte: string;
  diasSemanaDeporte: string;
  duracionDeporte: '20 min' | '30 min' | '1h o mas' | '';
}
