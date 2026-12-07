import React, { useState, useEffect, useMemo } from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts';
import {
  BatteryCharging, Zap, ShieldAlert, CheckCircle2,
  ChevronRight, ChevronLeft, Maximize2, Minimize2, BookOpen, Calculator,
  AlertTriangle, Info, Compass,
  TrendingDown, Award, Layers, ArrowRight, RotateCcw,
  Users, Wrench, HelpCircle, ExternalLink,
  Fuel, BatteryFull, Calendar, Cable, FlaskConical, Scale
} from 'lucide-react';

// ============================================================================
// DATOS EXACTOS EXTRAÍDOS DEL DOCUMENTO Y CSV ORIGINALES
// ============================================================================

// 1. Afluencia Línea 8 (3 al 27 de febrero de 2026 - 19 fechas Lunes a Viernes)
const DATA_AFLUENCIA = [
  { fecha: '03/02/2026', corta: '03 Feb', boleto: 0, prepago: 9934, gratuidad: 287.3783216, total: 10221.3783216 },
  { fecha: '04/02/2026', corta: '04 Feb', boleto: 0, prepago: 7412, gratuidad: 212.7410411, total: 7624.7410411 },
  { fecha: '05/02/2026', corta: '05 Feb', boleto: 0, prepago: 8091, gratuidad: 235.9868061, total: 8326.9868061 },
  { fecha: '06/02/2026', corta: '06 Feb', boleto: 0, prepago: 7795, gratuidad: 227.2951650, total: 8022.2951650 },
  { fecha: '09/02/2026', corta: '09 Feb', boleto: 0, prepago: 8053, gratuidad: 234.8784760, total: 8287.8784760 },
  { fecha: '10/02/2026', corta: '10 Feb', boleto: 0, prepago: 8663, gratuidad: 252.6700904, total: 8915.6700904 },
  { fecha: '11/02/2026', corta: '11 Feb', boleto: 0, prepago: 9492, gratuidad: 276.8491859, total: 9768.8491859 },
  { fecha: '12/02/2026', corta: '12 Feb', boleto: 0, prepago: 9369, gratuidad: 273.2616965, total: 9642.2616965 },
  { fecha: '13/02/2026', corta: '13 Feb', boleto: 0, prepago: 9305, gratuidad: 271.3950353, total: 9576.3950353 },
  { fecha: '16/02/2026', corta: '16 Feb', boleto: 0, prepago: 9853, gratuidad: 287.3783216, total: 10140.3783216 },
  { fecha: '17/02/2026', corta: '17 Feb', boleto: 0, prepago: 9760, gratuidad: 284.6658296, total: 10044.6658296 },
  { fecha: '18/02/2026', corta: '18 Feb', boleto: 0, prepago: 9867, gratuidad: 287.9324867, total: 10154.9324867 },
  { fecha: '19/02/2026', corta: '19 Feb', boleto: 0, prepago: 9543, gratuidad: 278.4241813, total: 9821.4241813 },
  { fecha: '20/02/2026', corta: '20 Feb', boleto: 0, prepago: 8127, gratuidad: 237.1826359, total: 8364.1826359 },
  { fecha: '23/02/2026', corta: '23 Feb', boleto: 0, prepago: 5937, gratuidad: 173.1619908, total: 6110.1619908 },
  { fecha: '24/02/2026', corta: '24 Feb', boleto: 0, prepago: 7890, gratuidad: 230.1243233, total: 8120.1243233 },
  { fecha: '25/02/2026', corta: '25 Feb', boleto: 0, prepago: 8593, gratuidad: 250.6284297, total: 8843.6284297 },
  { fecha: '26/02/2026', corta: '26 Feb', boleto: 0, prepago: 7683, gratuidad: 224.0868411, total: 7907.0868411 },
  { fecha: '27/02/2026', corta: '27 Feb', boleto: 0, prepago: 5586, gratuidad: 162.9245209, total: 5748.9245209 },
];

// 2. Temperaturas CONAGUA (CEADF, GCNDF, SJADF) - Ventana 19 fechas
const DATA_TEMPERATURA = [
  { fecha: '03/02', CEADF_Amb: 7, CEADF_Max: 22, CEADF_Min: 6, GCNDF_Amb: 6, GCNDF_Max: 21, GCNDF_Min: 4, SJADF_Amb: 6, SJADF_Max: 22.5, SJADF_Min: 5.5 },
  { fecha: '04/02', CEADF_Amb: null, CEADF_Max: null, CEADF_Min: null, GCNDF_Amb: null, GCNDF_Max: null, GCNDF_Min: null, SJADF_Amb: null, SJADF_Max: null, SJADF_Min: null },
  { fecha: '05/02', CEADF_Amb: 11, CEADF_Max: 25, CEADF_Min: 9, GCNDF_Amb: null, GCNDF_Max: null, GCNDF_Min: null, SJADF_Amb: null, SJADF_Max: null, SJADF_Min: null },
  { fecha: '06/02', CEADF_Amb: 7, CEADF_Max: 21, CEADF_Min: 7, GCNDF_Amb: 4, GCNDF_Max: 19, GCNDF_Min: 3, SJADF_Amb: 6, SJADF_Max: 19.5, SJADF_Min: 5.5 },
  { fecha: '09/02', CEADF_Amb: 8, CEADF_Max: 28, CEADF_Min: 6, GCNDF_Amb: 6, GCNDF_Max: 25, GCNDF_Min: 4, SJADF_Amb: 5.5, SJADF_Max: 26.5, SJADF_Min: 4.5 },
  { fecha: '10/02', CEADF_Amb: null, CEADF_Max: null, CEADF_Min: null, GCNDF_Amb: null, GCNDF_Max: null, GCNDF_Min: null, SJADF_Amb: null, SJADF_Max: null, SJADF_Min: null },
  { fecha: '11/02', CEADF_Amb: 11, CEADF_Max: 30, CEADF_Min: 9, GCNDF_Amb: 9, GCNDF_Max: 28, GCNDF_Min: 7, SJADF_Amb: 9, SJADF_Max: 29, SJADF_Min: 5.5 },
  { fecha: '12/02', CEADF_Amb: 10, CEADF_Max: 31, CEADF_Min: 10, GCNDF_Amb: 10, GCNDF_Max: 27, GCNDF_Min: 7, SJADF_Amb: 9, SJADF_Max: 30, SJADF_Min: 8.5 },
  { fecha: '13/02', CEADF_Amb: 10, CEADF_Max: 28, CEADF_Min: 9, GCNDF_Amb: 9, GCNDF_Max: 28, GCNDF_Min: 7, SJADF_Amb: 8, SJADF_Max: 28.5, SJADF_Min: 7.5 },
  { fecha: '16/02', CEADF_Amb: null, CEADF_Max: null, CEADF_Min: null, GCNDF_Amb: null, GCNDF_Max: null, GCNDF_Min: null, SJADF_Amb: null, SJADF_Max: null, SJADF_Min: null },
  { fecha: '17/02', CEADF_Amb: 12, CEADF_Max: 30, CEADF_Min: 11, GCNDF_Amb: 10, GCNDF_Max: 29, GCNDF_Min: 7, SJADF_Amb: 9.5, SJADF_Max: 29.5, SJADF_Min: 9 },
  { fecha: '18/02', CEADF_Amb: 11, CEADF_Max: 29, CEADF_Min: 10, GCNDF_Amb: 9, GCNDF_Max: 28, GCNDF_Min: 7, SJADF_Amb: 9, SJADF_Max: 29, SJADF_Min: 8.5 },
  { fecha: '19/02', CEADF_Amb: 10, CEADF_Max: 32, CEADF_Min: 10, GCNDF_Amb: 11, GCNDF_Max: 31, GCNDF_Min: 8, SJADF_Amb: 9.5, SJADF_Max: 31, SJADF_Min: 8 },
  { fecha: '20/02', CEADF_Amb: 11, CEADF_Max: 30, CEADF_Min: 10, GCNDF_Amb: 10, GCNDF_Max: 30, GCNDF_Min: 7, SJADF_Amb: 9.5, SJADF_Max: 31, SJADF_Min: 9 },
  { fecha: '23/02', CEADF_Amb: 3, CEADF_Max: 15, CEADF_Min: 2, GCNDF_Amb: 7, GCNDF_Max: 18, GCNDF_Min: 4, SJADF_Amb: 2.5, SJADF_Max: 15.5, SJADF_Min: 2 },
  { fecha: '24/02', CEADF_Amb: 4, CEADF_Max: 22, CEADF_Min: 4, GCNDF_Amb: 2, GCNDF_Max: 21, GCNDF_Min: -1, SJADF_Amb: 2, SJADF_Max: 21.5, SJADF_Min: 1.5 },
  { fecha: '25/02', CEADF_Amb: 7, CEADF_Max: 24, CEADF_Min: 4, GCNDF_Amb: 6, GCNDF_Max: 23, GCNDF_Min: 2, SJADF_Amb: 5, SJADF_Max: 24, SJADF_Min: 1.5 },
  { fecha: '26/02', CEADF_Amb: 9, CEADF_Max: 27, CEADF_Min: 7, GCNDF_Amb: 9, GCNDF_Max: 25, GCNDF_Min: 7, SJADF_Amb: 7.5, SJADF_Max: 26.5, SJADF_Min: 4.5 },
  { fecha: '27/02', CEADF_Amb: 11, CEADF_Max: 29, CEADF_Min: 9, GCNDF_Amb: 10, GCNDF_Max: 28, GCNDF_Min: 8, SJADF_Amb: 9.5, SJADF_Max: 29, SJADF_Min: 9 },
];

const ESTACIONES_STATS = [
  {
    clave: 'CEADF',
    nombre: 'Campamento Amealco',
    validas: '16 / 19',
    faltantes: '04, 10, 16 Feb',
    tempAmbMean: '8.88 °C',
    tempAmbRange: '3 – 12 °C',
    tempMaxMean: '26.44 °C',
    tempMinMean: '7.69 °C',
    rangosExt: '15–32 / 2–11 °C'
  },
  {
    clave: 'GCNDF',
    nombre: 'km 6+250 Gran Canal',
    validas: '15 / 19',
    faltantes: '04, 05, 10, 16 Feb',
    tempAmbMean: '7.87 °C',
    tempAmbRange: '2 – 11 °C',
    tempMaxMean: '25.40 °C',
    tempMinMean: '5.40 °C',
    rangosExt: '18–31 / -1–8 °C'
  },
  {
    clave: 'SJADF',
    nombre: 'San Juan de Aragón',
    validas: '15 / 19',
    faltantes: '04, 05, 10, 16 Feb',
    tempAmbMean: '7.17 °C',
    tempAmbRange: '2 – 9.5 °C',
    tempMaxMean: '26.20 °C',
    tempMinMean: '6.00 °C',
    rangosExt: '15.5–31 / 1.5–9 °C'
  }
];

// Datos Sintéticos Base para Métodos Numéricos
const SPLINE_POINTS = [
  { t: 0, P: 20 },
  { t: 15, P: 40 },
  { t: 30, P: 30 },
  { t: 45, P: 40 },
  { t: 60, P: 20 }
];

const SOH_INITIAL_DATA = [
  { x: 0, H: 100 },
  { x: 1, H: 96 },
  { x: 2, H: 91 },
  { x: 3, H: 86 },
  { x: 4, H: 82 }
];

const SECTIONS = [
  { id: 'inicio', num: '01', title: 'Inicio', short: 'Inicio', note: 'Presenta el título, autores y el contexto general: aplicar métodos numéricos a una problemática real de transporte eléctrico, separando siempre datos medidos de ejemplos sintéticos.' },
  { id: 'problematica', num: '02', title: 'Problemática', short: 'Problemática', note: 'Destaca los 4 factores operativos y la diferencia clave: la catenaria alimenta al trolebús la mayor parte del tiempo, pero en segmentos autónomos la batería sufre ciclos críticos.' },
  { id: 'objetivos', num: '03', title: 'Objetivos y Alcance', short: 'Objetivos', note: 'Aclara que el alcance del proyecto es metodológico e ilustrativo (Línea 8 Zacatenco), vinculado de forma condicionada con los ODS 7.3 y 11.2.' },
  { id: 'datos', num: '04', title: 'Datos del Proyecto', short: 'Datos', note: 'Enfatiza que la afluencia (165,641.965 en 19 días, ≈8,718 por día) es de TODA la Línea 8: en 4.2 se reparte entre ≈6 unidades estimadas (≈1,453 entradas por trolebús y ≈61 por vuelta). Cada unidad da ≈24 vueltas al día (≈261 km), muy por encima de los 75 km de autonomía con batería, por lo que la catenaria aporta la mayor parte de la energía. Las temperaturas CONAGUA son contexto ambiental, no temperatura de celda.'},
  { id: 'modelo', num: '05', title: 'Modelo del Sistema', short: 'Modelo', note: 'Explica la convención de signos: Pb > 0 es descarga, Pb < 0 es carga. Recalca que no toda carga es regeneración si el bus sigue conectado a catenaria.' },
  { id: 'metodos', num: '06', title: 'Métodos Numéricos', short: 'Métodos', note: 'Núcleo matemático: demuestra interactivamente los 5 métodos (Splines, Regresión No Lineal, Simpson 1/3, Diferencias Finitas y Newton-Raphson) con sus valores exactos.' },
  { id: 'resultados', num: '07', title: 'Resultados Integrados', short: 'Resultados', note: 'Conecta Simpson (33.75 kWh) con el escenario de batería (82.32 kWh disponibles -> 48.57 kWh remanentes) y el análisis de sensibilidad de autonomía.' },
  { id: 'escenarios', num: '08', title: 'Análisis de Escenarios', short: 'Escenarios', note: 'Muestra cómo varía la masa total (hasta 18,225 kg con 70 pasajeros) y explica por qué no se inventan consumos sin perfiles calibrados.' },
  { id: 'propuesta', num: '09', title: 'Propuesta de Solución', short: 'Propuesta', note: 'Muestra el flujo de 7 etapas y la matriz de decisión (Casos A a E) para convertir resultados numéricos en criterios de mantenimiento preventivo.' },
  { id: 'alternativas', num: '10', title: 'Alternativas Evaluadas', short: 'Alternativas', note: 'Responde la pregunta obvia del público: ¿por qué no cambiar la química de la batería o hacer el trolebús híbrido? Ninguna alternativa elimina la degradación y todas necesitan datos del estado de la batería para decidirse bien; la propuesta es el paso previo que permite evaluarlas.' },
  { id: 'limitaciones', num: '11', title: 'Limitaciones', short: 'Limitaciones', note: 'Rigor científico: enumera las 8 brechas de datos actuales (sin telemetría BMS, sin SOH histórico por unidad) y qué se puede o no afirmar.' },
  { id: 'conclusiones', num: '12', title: 'Conclusiones', short: 'Conclusiones', note: 'Cierra sintetizando cómo los métodos numéricos articulan una metodología reproducible para la gestión de flotas eléctricas.' },
  { id: 'referencias', num: '13', title: 'Referencias', short: 'Referencias', note: 'Fuentes institucionales (STE, CONAGUA, SEDEMA, ONU) y bibliografía base (Chapra y Canale, 2007).' }
];

// Alternativas técnicas evaluadas frente a la propuesta de gestión numérica (Sección 10).
// Análisis cualitativo: describe características generales de cada tecnología, no cifras medidas del STE.
const ALTERNATIVAS = [
  {
    id: 'quimica',
    icon: FlaskConical,
    title: 'Cambiar la química de la batería',
    sub: 'NMC, LTO o ion-sodio en lugar de LFP',
    idea: 'Sustituir los paquetes de Litio-Hierro-Fosfato (LFP) por otra química con mayor densidad de energía (NMC), mayor vida en ciclos y carga ultrarrápida (LTO) o sin litio (ion-sodio).',
    ventajas: [
      'NMC almacena más energía por kilogramo: más autonomía con el mismo peso.',
      'LTO tolera muchos más ciclos y cargas muy rápidas.',
      'Ion-sodio reduce la dependencia del litio y se comporta bien con frío.'
    ],
    contras: [
      'LFP ya es la química que suele preferirse en autobuses por su estabilidad térmica y larga vida útil; NMC es menos estable ante sobrecalentamiento y en uso urbano intenso tiende a degradarse más rápido.',
      'LTO tiene baja densidad de energía y un costo por kWh mucho mayor: para la misma autonomía el paquete pesa y cuesta más.',
      'Ion-sodio aún tiene poca experiencia en flotas pesadas de transporte público.',
      'Cambiar paquetes que todavía funcionan implica una gran inversión, adaptar el BMS y el cargador, y volver a validar la unidad.',
      'Cualquier química nueva también pierde capacidad con el tiempo: el problema de estimar el SOH y planear el reemplazo no desaparece.'
    ],
    relacion: 'Sin telemetría ni historial de SOH no se puede demostrar que la batería actual sea la causa del problema. Nuestra metodología genera justamente los datos (consumo real, tasa de degradación, fecha estimada de umbral) que harían falta para decidir si un cambio de química se justifica y cuándo.'
  },
  {
    id: 'hibrido',
    icon: Fuel,
    title: 'Convertir el trolebús en híbrido',
    sub: 'Motor de combustión + batería',
    idea: 'Agregar un generador o motor de combustión (diésel o gas) que recargue la batería o mueva la unidad en los tramos sin catenaria.',
    ventajas: [
      'Mayor autonomía fuera de la catenaria, sin depender solo de la batería.',
      'Respaldo ante cortes de energía o desvíos largos.'
    ],
    contras: [
      'Reintroduce emisiones locales y ruido en un sistema que hoy no emite gases en la calle, en contra de los ODS 7.3 y 11.2 con los que se vincula el proyecto.',
      'Agrega motor, tanque, escape y combustible: más piezas que mantener y un nuevo costo de operación.',
      'Aumenta la masa del vehículo (Ec. 2) y con ello la energía necesaria por kilómetro.',
      'El trolebús circula conectado a la catenaria la mayor parte del tiempo; los tramos autónomos son cortos, así que una batería bien gestionada suele bastar.',
      'Un híbrido también lleva batería y esa batería también se degrada.'
    ],
    relacion: 'La propuesta ataca la causa real de la incertidumbre (no conocer el estado de la batería) sin modificar la unidad ni sumar emisiones. Si los datos mostraran que la batería no alcanza para un tramo, la primera respuesta sería reasignar la unidad o planear el reemplazo, no volver a la combustión.'
  },
  {
    id: 'capacidad',
    icon: BatteryFull,
    title: 'Instalar una batería más grande',
    sub: 'Sobredimensionar la energía nominal',
    idea: 'Aumentar la energía nominal del paquete (más módulos) para tener más margen de autonomía.',
    ventajas: [
      'Más energía disponible desde el primer día.',
      'Mayor margen ante contingencias sin catenaria.'
    ],
    contras: [
      'Más módulos significan más peso, más costo y más espacio ocupado en la unidad.',
      'El peso extra aumenta el consumo por kilómetro, lo que reduce parte del beneficio.',
      'La batería grande se degrada igual: con el tiempo el problema regresa.',
      'Sin telemetría no se conoce el consumo real del tramo autónomo, así que no se sabe cuánta capacidad hace falta: se corre el riesgo de pagar de más.'
    ],
    relacion: 'La Ec. (27) muestra que la energía disponible depende del SOH y del SOC, no solo de la energía nominal. Gestionar bien esas dos variables con nuestra metodología puede dar el margen necesario sin comprar capacidad extra.'
  },
  {
    id: 'calendario',
    icon: Calendar,
    title: 'Reemplazar por calendario fijo',
    sub: 'Cambiar todas las baterías cada N años',
    idea: 'Fijar un periodo de reemplazo igual para toda la flota, sin medir el estado de cada paquete.',
    ventajas: [
      'Muy simple de administrar y de presupuestar.',
      'No requiere sensores ni análisis adicional.'
    ],
    contras: [
      'Ignora que cada batería se degrada a distinto ritmo según su uso, la ruta y la temperatura.',
      'Algunas baterías se cambian antes de tiempo (se desperdicia vida útil y dinero).',
      'Otras se cambian demasiado tarde (riesgo de quedarse sin autonomía en servicio).',
      'No detecta un deterioro acelerado hasta que aparece la falla.'
    ],
    relacion: 'Es exactamente lo que la propuesta mejora: las diferencias finitas detectan deterioro acelerado, la regresión estima la tendencia de cada paquete y Newton-Raphson estima cuándo cruzará el umbral, para reemplazar según el estado real (Casos C y D de la matriz de decisión).'
  },
  {
    id: 'catenaria',
    icon: Cable,
    title: 'Extender la catenaria',
    sub: 'Eliminar los tramos autónomos',
    idea: 'Construir línea aérea adicional para que la unidad nunca dependa de la batería en su recorrido.',
    ventajas: [
      'Elimina la descarga de la batería en esos tramos.',
      'Aprovecha la tecnología que el STE ya opera.'
    ],
    contras: [
      'Requiere obra civil, postes, subestaciones y permisos: es la opción más costosa y lenta.',
      'Tiene impacto urbano y visual, y no siempre es posible en todas las calles.',
      'La batería sigue siendo necesaria para cortes de energía, desvíos y maniobras, así que su gestión sigue haciendo falta.'
    ],
    relacion: 'Puede ser una decisión de largo plazo, pero no resuelve la gestión de la batería que ya existe. La propuesta se aplica desde ahora, con la infraestructura actual.'
  }
];

// Matriz comparativa cualitativa. nivel: 'bueno' | 'medio' | 'malo' (solo para el color)
const MATRIZ_ALTERNATIVAS = {
  columnas: ['Propuesta (gestión numérica)', 'Cambiar química', 'Híbrido', 'Batería más grande', 'Calendario fijo', 'Extender catenaria'],
  filas: [
    {
      criterio: 'Inversión inicial',
      valores: [['Baja–media', 'bueno'], ['Alta', 'malo'], ['Alta', 'malo'], ['Alta', 'malo'], ['Media', 'medio'], ['Muy alta', 'malo']]
    },
    {
      criterio: 'Emisiones locales',
      valores: [['Ninguna', 'bueno'], ['Ninguna', 'bueno'], ['Sí (combustión)', 'malo'], ['Ninguna', 'bueno'], ['Ninguna', 'bueno'], ['Ninguna', 'bueno']]
    },
    {
      criterio: 'Tiempo para implementarla',
      valores: [['Corto', 'bueno'], ['Largo', 'malo'], ['Largo', 'malo'], ['Medio', 'medio'], ['Inmediato', 'bueno'], ['Muy largo', 'malo']]
    },
    {
      criterio: '¿Evita que la batería se degrade?',
      valores: [['No, pero la mide', 'medio'], ['No', 'malo'], ['No', 'malo'], ['No', 'malo'], ['No', 'malo'], ['Reduce su uso', 'medio']]
    },
    {
      criterio: '¿Genera datos del estado de cada batería?',
      valores: [['Sí', 'bueno'], ['No', 'malo'], ['No', 'malo'], ['No', 'malo'], ['No', 'malo'], ['No', 'malo']]
    },
    {
      criterio: 'Usa la flota e infraestructura actual',
      valores: [['Sí', 'bueno'], ['Parcial', 'medio'], ['No', 'malo'], ['Parcial', 'medio'], ['Sí', 'bueno'], ['Parcial', 'medio']]
    }
  ]
};

// ============================================================================
// FUNCIONES MATEMÁTICAS EXACTAS Y REPRODUCIBLES
// ============================================================================

// Evaluación de los Splines Cúbicos Naturales del documento
function evaluateSplineDoc(t) {
  if (t <= 15) {
    const z = t / 15;
    return { val: 20 + 30 * z - 10 * Math.pow(z, 3), interval: 0, z, eq: 'S₀(t) = 20 + 30z - 10z³' };
  } else if (t <= 30) {
    const z = (t - 15) / 15;
    return { val: 40 - 30 * Math.pow(z, 2) + 20 * Math.pow(z, 3), interval: 1, z, eq: 'S₁(t) = 40 - 30z² + 20z³' };
  } else if (t <= 45) {
    const z = (t - 30) / 15;
    return { val: 30 + 30 * Math.pow(z, 2) - 20 * Math.pow(z, 3), interval: 2, z, eq: 'S₂(t) = 30 + 30z² - 20z³' };
  } else {
    const z = (t - 45) / 15;
    return { val: 40 - 30 * Math.pow(z, 2) + 10 * Math.pow(z, 3), interval: 3, z, eq: 'S₃(t) = 40 - 30z² + 10z³' };
  }
}

// Optimización por búsqueda de la sección áurea (Golden Section Search) para J(k)
// Reproduce el resultado de scipy.optimize.minimize_scalar(..., bounds=(0, 1), method="bounded", xatol=1e-12)
// (k = 0.204099, SSE = 5.13777); el algoritmo interno de SciPy es Brent acotado, aquí se usa sección áurea pura.
function fitNonlinearSOH(dataPoints, H0 = 100, Hmin = 70) {
  const J = (k) => {
    let sum = 0;
    for (let i = 0; i < dataPoints.length; i++) {
      const pred = Hmin + (H0 - Hmin) * Math.exp(-k * dataPoints[i].x);
      const r = dataPoints[i].H - pred;
      sum += r * r;
    }
    return sum;
  };

  let a = 0.0;
  let b = 1.0;
  const tol = 1e-12;
  const invphi = (Math.sqrt(5) - 1) / 2;
  const invphi2 = (3 - Math.sqrt(5)) / 2;

  let h = b - a;
  let c = a + invphi2 * h;
  let d = a + invphi * h;
  let yc = J(c);
  let yd = J(d);

  let iter = 0;
  while (h > tol && iter < 1000) {
    iter++;
    if (yc < yd) {
      b = d;
      d = c;
      yd = yc;
      h = invphi * h;
      c = a + invphi2 * h;
      yc = J(c);
    } else {
      a = c;
      c = d;
      yc = yd;
      h = invphi * h;
      d = a + invphi * h;
      yd = J(d);
    }
  }

  const kOpt = (a + b) / 2;
  const sse = J(kOpt);
  const rmse = Math.sqrt(sse / dataPoints.length);

  const details = dataPoints.map((pt) => {
    const pred = Hmin + (H0 - Hmin) * Math.exp(-kOpt * pt.x);
    return {
      x: pt.x,
      H: pt.H,
      pred,
      res: pt.H - pred
    };
  });

  return { k: kOpt, sse, rmse, details };
}

// Integración por Regla Compuesta de Simpson 1/3
function simpsonComposite(nSubintervals) {
  // nSubintervals debe ser par
  const n = nSubintervals % 2 === 0 ? nSubintervals : nSubintervals + 1;
  const T_hours = 1.0; // 60 minutos = 1 hora
  const h = T_hours / n; // paso en horas
  const dt_min = 60.0 / n;

  let sum = evaluateSplineDoc(0).val + evaluateSplineDoc(60).val;
  const nodes = [];

  for (let i = 0; i <= n; i++) {
    const t_min = i * dt_min;
    const p_val = evaluateSplineDoc(t_min).val;
    let coeff = 1;
    if (i > 0 && i < n) {
      coeff = i % 2 === 1 ? 4 : 2;
      sum += coeff * p_val;
    }
    nodes.push({ i, t_min, t_hr: t_min / 60, P: p_val, coeff });
  }

  const energy = (h / 3) * sum;
  return { energy, n, h, dt_min, nodes };
}

// Método de Newton-Raphson para H(x) - umbral = 0
function solveNewtonRaphson(k, threshold, x0 = 4.0, H0 = 100, Hmin = 70) {
  const iterations = [];
  let x = x0;
  const maxIter = 25;
  const tolF = 1e-8;
  const tolX = 1e-5;
  let status = 'max_iter';

  if (threshold <= Hmin || threshold >= H0) {
    return { iterations: [], root: null, status: 'out_of_bounds' };
  }

  for (let j = 0; j < maxIter; j++) {
    const fx = Hmin + (H0 - Hmin) * Math.exp(-k * x) - threshold;
    const dfx = -(H0 - Hmin) * k * Math.exp(-k * x);

    if (Math.abs(dfx) < 1e-14) {
      status = 'zero_derivative';
      break;
    }

    const xNext = x - fx / dfx;
    const errX = Math.abs(xNext - x);

    iterations.push({
      j,
      x,
      fx,
      dfx,
      xNext,
      errX
    });

    if (Math.abs(fx) <= tolF && errX <= tolX) {
      x = xNext;
      status = 'converged';
      break;
    }
    x = xNext;
  }

  const analytical = -Math.log((threshold - Hmin) / (H0 - Hmin)) / k;
  return { iterations, root: x, analytical, status };
}

// ============================================================================
// COMPONENTES DE INTERFAZ Y DISEÑO
// ============================================================================

// Etiqueta de clasificación de datos (Obligatoria según prompt)
const DataBadge = ({ type }) => {
  const styles = {
    documentado: {
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-800',
      dot: 'bg-emerald-600',
      label: 'Dato Documentado (Fuente Institucional)'
    },
    sintetico: {
      bg: 'bg-amber-50 border-amber-300 text-amber-800',
      dot: 'bg-amber-500',
      label: 'Dato Sintético / Supuesto Didáctico'
    },
    pendiente: {
      bg: 'bg-slate-100 border-slate-300 text-slate-700',
      dot: 'bg-slate-500',
      label: 'Dato Pendiente / No Disponible'
    },
    complementario: {
      bg: 'bg-sky-50 border-sky-300 text-sky-800',
      dot: 'bg-sky-600',
      label: 'Explicación / Modelo Complementario'
    }
  };
  const cfg = styles[type] || styles.documentado;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

// ----------------------------------------------------------------------------
// Mini-renderizador de notación matemática (sin dependencias externas)
//   x_{i}  → subíndice      x^{2} → superíndice
//   \frac{num}{den}          → fracción apilada
//   \op{∑}{abajo}{arriba}    → operador grande con límites (∑, ∫)
// ----------------------------------------------------------------------------
const readGroup = (str, i) => {
  // str[i] debe ser '{'; devuelve [contenido, índice siguiente]
  let depth = 0;
  for (let j = i; j < str.length; j++) {
    if (str[j] === '{') depth++;
    else if (str[j] === '}') {
      depth--;
      if (depth === 0) return [str.slice(i + 1, j), j + 1];
    }
  }
  return [str.slice(i + 1), str.length];
};

const parseMath = (str, keyPrefix = 'm') => {
  const out = [];
  let buf = '';
  let k = 0;
  const flush = () => {
    if (buf) out.push(buf);
    buf = '';
  };
  let i = 0;
  while (i < str.length) {
    const ch = str[i];
    if ((ch === '_' || ch === '^') && str[i + 1] === '{') {
      flush();
      const [g, next] = readGroup(str, i + 1);
      const Tag = ch === '_' ? 'sub' : 'sup';
      out.push(
        <Tag key={`${keyPrefix}-${k++}`} className="text-[0.68em] not-italic">
          {parseMath(g, `${keyPrefix}-${k}`)}
        </Tag>
      );
      i = next;
    } else if (str.startsWith('\\frac{', i)) {
      flush();
      const [num, n1] = readGroup(str, i + 5);
      const [den, n2] = readGroup(str, n1);
      out.push(
        <span key={`${keyPrefix}-${k++}`} className="inline-flex flex-col items-center align-middle mx-1 text-[0.92em] leading-tight">
          <span className="px-1 pb-0.5">{parseMath(num, `${keyPrefix}-n${k}`)}</span>
          <span className="px-1 pt-0.5 border-t border-current w-full text-center">{parseMath(den, `${keyPrefix}-d${k}`)}</span>
        </span>
      );
      i = n2;
    } else if (str.startsWith('\\op{', i)) {
      flush();
      const [sym, n1] = readGroup(str, i + 3);
      const [lo, n2] = readGroup(str, n1);
      const [hi, n3] = readGroup(str, n2);
      out.push(
        <span key={`${keyPrefix}-${k++}`} className="inline-flex flex-col items-center align-middle mx-1 leading-none">
          <span className="text-[0.55em] h-[1.1em]">{parseMath(hi, `${keyPrefix}-h${k}`)}</span>
          <span className="text-[1.45em] leading-none">{sym}</span>
          <span className="text-[0.55em] h-[1.1em]">{parseMath(lo, `${keyPrefix}-l${k}`)}</span>
        </span>
      );
      i = n3;
    } else {
      buf += ch;
      i++;
    }
  }
  flush();
  return out;
};

const MATH_FONT = { fontFamily: "'STIX Two Math', 'STIX Two Text', 'Cambria Math', 'Latin Modern Math', 'Times New Roman', serif" };

const MathText = ({ children, className = '' }) => (
  <span className={className} style={MATH_FONT}>
    {parseMath(String(children))}
  </span>
);


// Panel desplegable que explica qué significa cada dato de una parte interactiva
const DataGuide = ({ title = '¿Qué significa cada dato?', intro, items, dark = false }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-xl border ${
        dark ? 'border-slate-600 bg-slate-800/60' : 'border-sky-200 bg-sky-50/70'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-xs sm:text-sm font-semibold transition ${
          dark ? 'text-teal-200 hover:bg-slate-700/40' : 'text-sky-900 hover:bg-sky-100/70'
        } rounded-xl`}
      >
        <span className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 shrink-0" />
          {title}
        </span>
        <span
          className={`text-[11px] px-2 py-0.5 rounded-md border ${
            dark ? 'border-teal-400/40 bg-teal-500/10' : 'border-sky-300 bg-white'
          }`}
        >
          {open ? 'Ocultar datos' : 'Ver datos'}
        </span>
      </button>
      {open && (
        <div className={`px-4 pb-4 space-y-3 text-xs sm:text-sm ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
          {intro && (
            <p className={`leading-relaxed p-3 rounded-lg ${dark ? 'bg-slate-900/60' : 'bg-white border border-sky-100'}`}>
              {intro}
            </p>
          )}
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
            {items.map((it, i) => (
              <div key={i}>
                <dt className={`font-bold ${dark ? 'text-teal-300' : 'text-sky-900'}`}>{it.term}</dt>
                <dd className="leading-snug">{it.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
};

// Bloque de ecuaciones: cada elemento de `lines` es { tex, note? } y se muestra en su propio renglón
const EquationBox = ({ lines, number, label, variables }) => {
  const [open, setOpen] = useState(false);
  const showLetters = lines.length > 1;
  return (
    <div className="my-5 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 text-slate-50 overflow-hidden shadow-md">
      <div className="px-4 sm:px-5 pt-3.5 pb-2.5 flex flex-wrap items-start justify-between gap-2 border-b border-slate-700/70">
        {label && (
          <div className="text-[11px] sm:text-xs uppercase tracking-wider text-teal-300 font-semibold leading-snug max-w-xl">
            {label}
          </div>
        )}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {number && (
            <span className="text-[11px] font-mono bg-slate-950/60 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700">
              Ec. ({number})
            </span>
          )}
          {variables && (
            <button
              onClick={() => setOpen(!open)}
              className="text-[11px] bg-teal-500/15 hover:bg-teal-500/25 text-teal-200 border border-teal-400/40 px-2.5 py-0.5 rounded-md transition flex items-center gap-1"
              aria-expanded={open}
            >
              <Info className="w-3.5 h-3.5" />
              {open ? 'Ocultar variables' : 'Ver variables'}
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-slate-700/50">
        {lines.map((ln, idx) => (
          <div key={idx} className="px-4 sm:px-5 py-3 flex items-center gap-3">
            {showLetters && (
              <span className="shrink-0 w-6 h-6 rounded-full bg-slate-950/70 border border-slate-600 text-[11px] font-mono text-teal-300 flex items-center justify-center">
                {String.fromCharCode(97 + idx)}
              </span>
            )}
            <div className="flex-1 min-w-0 overflow-x-auto">
              <div className="w-max mx-auto sm:mx-0 py-1">
                <MathText className="text-lg sm:text-[1.35rem] text-white whitespace-nowrap">{ln.tex}</MathText>
              </div>
            </div>
            {ln.note && (
              <span className="hidden md:inline shrink-0 text-xs text-slate-400 italic max-w-[12rem] text-right">
                <MathText>{ln.note}</MathText>
              </span>
            )}
          </div>
        ))}
      </div>

      {lines.some((l) => l.note) && (
        <div className="md:hidden px-4 pb-3 text-[11px] text-slate-400 space-y-0.5">
          {lines.map((ln, idx) =>
            ln.note ? (
              <div key={idx}>
                {showLetters ? `(${String.fromCharCode(97 + idx)}) ` : ''}
                <MathText>{ln.note}</MathText>
              </div>
            ) : null
          )}
        </div>
      )}

      {open && variables && (
        <div className="bg-slate-950/40 px-4 sm:px-5 py-3 border-t border-slate-700 text-xs sm:text-sm text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          {variables.map((v, idx) => (
            <div key={idx} className="flex items-baseline gap-2">
              <MathText className="text-teal-300 font-semibold shrink-0 text-base">{v.sym}</MathText>
              <span className="text-slate-500">—</span>
              <span>{v.desc}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Ilustración técnica SVG de Trolebús + Catenaria + Batería + Flujo de Energía
const TrolleybusDiagram = ({ catenariaConnected = true, powerFlow = 'discharge' }) => {
  // Con catenaria conectada, la energía que entra al paquete puede venir de la catenaria
  // o del frenado; solo en segmento autónomo (Pc = 0) se atribuye al frenado regenerativo.
  const chargeLabel = catenariaConnected ? 'CARGA' : 'REGEN';
  return (
    <div className="w-full bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl p-4 sm:p-6 border border-slate-700 shadow-lg text-white relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            Esquema Técnico del Sistema Electromecánico (Ref. Yutong ZK5120C-2020)
          </span>
        </div>
        <div className="text-xs text-slate-400 font-mono">
          {catenariaConnected ? 'MODO: CONECTADO A CATENARIA' : 'MODO: SEGMENTO AUTÓNOMO (Pc = 0)'}
        </div>
      </div>

      <svg viewBox="0 0 800 260" className="w-full h-auto max-h-72 select-none" role="img" aria-label="Esquema del trolebús con catenaria, batería, tracción y auxiliares">
        <defs>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
          </marker>
          <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
          </marker>
          <marker id="arrowSky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
          </marker>
        </defs>
        {/* Catenaria superior */}
        <line x1="20" y1="28" x2="780" y2="28" stroke={catenariaConnected ? '#38bdf8' : '#475569'} strokeWidth="4" strokeDasharray={catenariaConnected ? 'none' : '8,6'} />
        <line x1="20" y1="36" x2="780" y2="36" stroke={catenariaConnected ? '#0284c7' : '#334155'} strokeWidth="2" />
        <text x="30" y="20" fill={catenariaConnected ? '#7dd3fc' : '#94a3b8'} fontSize="12" fontFamily="monospace" fontWeight="bold">
          LÍNEA DE CATENARIA (Pc) {catenariaConnected ? '— ACTIVA' : '— DESCONECTADA (Pc = 0)'}
        </text>

        {/* Trole / Pértigas */}
        {catenariaConnected ? (
          <g>
            <line x1="330" y1="85" x2="250" y2="28" stroke="#38bdf8" strokeWidth="4" />
            <line x1="345" y1="85" x2="265" y2="36" stroke="#0ea5e9" strokeWidth="3" />
            <circle cx="250" cy="28" r="5" fill="#bae6fd" />
            <circle cx="265" cy="36" r="5" fill="#bae6fd" />
          </g>
        ) : (
          <g>
            <line x1="330" y1="85" x2="230" y2="75" stroke="#64748b" strokeWidth="4" />
            <line x1="345" y1="85" x2="245" y2="78" stroke="#475569" strokeWidth="3" />
          </g>
        )}

        {/* Chasis del Trolebús */}
        <rect x="130" y="85" width="540" height="125" rx="18" fill="#1e293b" stroke="#475569" strokeWidth="3" />
        {/* Franja institucional */}
        <rect x="132" y="148" width="536" height="14" fill="#0d9488" opacity="0.85" />
        {/* Ventanas */}
        <rect x="155" y="102" width="75" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="242" y="102" width="85" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="339" y="102" width="85" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="436" y="102" width="85" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="533" y="102" width="115" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />

        {/* Ruedas */}
        <circle cx="235" cy="212" r="24" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="235" cy="212" r="10" fill="#475569" />
        <circle cx="565" cy="212" r="24" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="565" cy="212" r="10" fill="#475569" />

        {/* Suelo / Vía */}
        <line x1="40" y1="238" x2="760" y2="238" stroke="#475569" strokeWidth="3" />

        {/* Bloques internos del sistema */}
        {/* Paquete de Baterías LFP */}
        <rect x="290" y="166" width="170" height="36" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
        <text x="375" y="182" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
          BATERÍA LFP (147 kWh ref.)
        </text>
        <text x="375" y="196" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="monospace">
          Pb(t): {powerFlow === 'charge' ? '< 0 (Carga)' : '> 0 (Descarga)'}
        </text>

        {/* Sistema de Tracción / Motor */}
        <rect x="515" y="166" width="125" height="36" rx="6" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
        <text x="577" y="182" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="bold">
          TRACCIÓN / MOTOR
        </text>
        <text x="577" y="196" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontFamily="monospace">
          Ptrac(t)
        </text>

        {/* Sistemas Auxiliares */}
        <rect x="155" y="166" width="110" height="36" rx="6" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
        <text x="210" y="182" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold">
          AUXILIARES
        </text>
        <text x="210" y="196" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
          Paux(t)
        </text>

        {/* Flechas de flujo energético */}
        {powerFlow === 'discharge' ? (
          <g>
            {/* Batería -> Tracción */}
            <path d="M 462 184 L 510 184" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowGreen)" />
            {/* Batería -> Auxiliares */}
            <path d="M 288 184 L 269 184" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrowAmber)" />
          </g>
        ) : (
          <g>
            {/* Tracción (frenado) o catenaria -> Batería */}
            <path d="M 512 184 L 465 184" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowSky)" />
            <text x="488" y="176" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="bold">{chargeLabel}</text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// APLICACIÓN PRINCIPAL
// ============================================================================

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [presentationMode, setPresentationMode] = useState(false);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estados interactivos para Sección 4 (Datos)
  const [dataCategoryFilter, setDataCategoryFilter] = useState('documentado');
  const [selectedStation, setSelectedStation] = useState('ALL');

  // Estados interactivos para Sección 5 (Modelo)
  const [simCatenaria, setSimCatenaria] = useState(false);
  const [simPowerMode, setSimPowerMode] = useState('discharge');

  // Estados interactivos para Sección 6 (Métodos Numéricos)
  const [activeMethodTab, setActiveMethodTab] = useState('splines');

  // 6.1 Splines
  const [splineTime, setSplineTime] = useState(7.5);
  const [showSplinePoints, setShowSplinePoints] = useState(true);
  const [showSplineCurve, setShowSplineCurve] = useState(true);

  // 6.2 Regresión No Lineal
  const [sohData, setSohData] = useState(SOH_INITIAL_DATA);
  const [evalYear, setEvalYear] = useState(5.0);
  const [showRegPoints, setShowRegPoints] = useState(true);
  const [showRegCurve, setShowRegCurve] = useState(true);

  // 6.3 Simpson
  const [simpsonN, setSimpsonN] = useState(8);

  // 6.4 Diferencias Finitas
  const [fdSelectedYear, setFdSelectedYear] = useState(2);

  // 6.5 Newton-Raphson
  const [nrThreshold, setNrThreshold] = useState(80);
  const [nrX0, setNrX0] = useState(4.0);

  // Estados interactivos para Sección 7 y 8 (Autonomía y Escenarios)
  const [autoEnom, setAutoEnom] = useState(147);
  const [autoSoh, setAutoSoh] = useState(80);
  const [autoSoc, setAutoSoc] = useState(90);
  const [autoSocMin, setAutoSocMin] = useState(20);
  const [autoConsumo, setAutoConsumo] = useState(1.2);
  const [selectedPassengers, setSelectedPassengers] = useState(45);

  // Estados interactivos para Sección 4.2 (Operación de la Línea 8)
  const [opCiclo, setOpCiclo] = useState(42); // min por vuelta (Transit/Moovit)
  const [opHeadway, setOpHeadway] = useState(8); // min entre salidas (Transit)
  const [opHoras, setOpHoras] = useState(19); // h de servicio, 05:00–00:00 (STE)
  const [opDaut, setOpDaut] = useState(1); // km sin catenaria por vuelta (supuesto didáctico)

  // Estados interactivos para Sección 9 (Propuesta de solución)
  const [selectedPipelineStep, setSelectedPipelineStep] = useState(0);

  // Estado interactivo para Sección 10 (Alternativas)
  const [selectedAlt, setSelectedAlt] = useState('quimica');

  // Navegación con teclado (Flechas izquierda y derecha)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const idx = SECTIONS.findIndex((s) => s.id === activeSection);
      if (e.key === 'ArrowRight' && idx < SECTIONS.length - 1) {
        setActiveSection(SECTIONS[idx + 1].id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        setActiveSection(SECTIONS[idx - 1].id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection]);

  const navigateTo = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = SECTIONS.findIndex((s) => s.id === activeSection);
  const currentSectionObj = SECTIONS[currentIdx] || SECTIONS[0];
  const progressPercent = ((currentIdx + 1) / SECTIONS.length) * 100;

  // Cálculos memoizados para los módulos numéricos
  const splineChartData = useMemo(() => {
    const arr = [];
    for (let t = 0; t <= 60; t += 1.5) {
      const res = evaluateSplineDoc(t);
      const exactPt = SPLINE_POINTS.find((p) => p.t === t);
      arr.push({
        t,
        spline: Number(res.val.toFixed(4)),
        observado: exactPt ? exactPt.P : null
      });
    }
    return arr;
  }, []);

  const currentSplineEval = useMemo(() => evaluateSplineDoc(splineTime), [splineTime]);

  const regressionResult = useMemo(() => fitNonlinearSOH(sohData, 100, 70), [sohData]);

  const regressionChartData = useMemo(() => {
    const arr = [];
    for (let x = 0; x <= 7; x += 0.25) {
      const pred = 70 + 30 * Math.exp(-regressionResult.k * x);
      const obs = sohData.find((d) => d.x === x);
      arr.push({
        x,
        curva: Number(pred.toFixed(3)),
        observado: obs ? obs.H : null
      });
    }
    return arr;
  }, [regressionResult, sohData]);

  const simpsonResult = useMemo(() => simpsonComposite(simpsonN), [simpsonN]);

  const finiteDiffData = useMemo(() => {
    // Datos exactos del documento: H = [100, 96, 91, 86, 82], h = 1
    return [
      { x: 0, H: 100, d1: -4.0, d2: null, formula: 'Progresiva: (H₁ - H₀)/h = (96 - 100)/1', tipo: 'Extremo inicial' },
      { x: 1, H: 96, d1: -4.5, d2: -1.0, formula: 'Centrada: (H₂ - H₀)/(2h) = (91 - 100)/2', tipo: 'Punto interior 1' },
      { x: 2, H: 91, d1: -5.0, d2: 0.0, formula: 'Centrada: (H₃ - H₁)/(2h) = (86 - 96)/2', tipo: 'Punto interior 2' },
      { x: 3, H: 86, d1: -4.5, d2: 1.0, formula: 'Centrada: (H₄ - H₂)/(2h) = (82 - 91)/2', tipo: 'Punto interior 3' },
      { x: 4, H: 82, d1: -4.0, d2: null, formula: 'Regresiva: (H₄ - H₃)/h = (82 - 86)/1', tipo: 'Extremo final' }
    ];
  }, []);

  const nrResult = useMemo(
    () => solveNewtonRaphson(regressionResult.k, nrThreshold, nrX0, 100, 70),
    [regressionResult.k, nrThreshold, nrX0]
  );

  // Estimación operativa de la Línea 8 (Sección 4.2)
  const operacion = useMemo(() => {
    const AFLUENCIA_DIA = 165641.9653788 / 19; // entradas promedio por día hábil (toda la línea)
    const L_KM = 11; // longitud del circuito (STE)
    const N = Math.max(1, Math.ceil(opCiclo / opHeadway));
    const salidas = (opHoras * 60) / opHeadway;
    const vueltasU = salidas / N;
    const kmU = vueltasU * L_KM;
    const entradasU = AFLUENCIA_DIA / N;
    const entradasV = AFLUENCIA_DIA / salidas;
    const eBatDia = vueltasU * opDaut * 1.2; // kWh/día por unidad con eb = 1.2 kWh/km
    const ciclosDia = eBatDia / 147;
    return { N, salidas, vueltasU, kmU, entradasU, entradasV, eBatDia, ciclosDia, ciclosAnio: ciclosDia * 365 };
  }, [opCiclo, opHeadway, opHoras, opDaut]);

  // Cálculo de autonomía simplificada (Sección 7 / 12)
  const autonomyCalc = useMemo(() => {
    const effectiveFrac = Math.max(0, (autoSoc - autoSocMin) / 100);
    const eDisp = autoEnom * (autoSoh / 100) * effectiveFrac;
    const aRest = autoConsumo > 0 ? eDisp / autoConsumo : 0;
    return { eDisp, aRest };
  }, [autoEnom, autoSoh, autoSoc, autoSocMin, autoConsumo]);

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans ${presentationMode ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
      {/* BARRA SUPERIOR DE CONTROL Y PROGRESO */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${presentationMode ? 'hidden' : 'lg:hidden'} p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200`}
              aria-label="Menú"
              aria-expanded={mobileMenuOpen}
            >
              <Layers className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('inicio')}>
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-bold">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-sm tracking-tight block leading-none">STE · Línea 8 Zacatenco</span>
                <span className="text-[11px] text-teal-400 font-mono">Gestión Numérica de Baterías</span>
              </div>
            </div>
          </div>

          {/* Indicador de sección actual en modo exposición */}
          <div className="flex items-center gap-2 bg-slate-800/90 px-3 py-1 rounded-full border border-slate-700">
            <span className="text-xs font-mono text-teal-400 font-bold">{currentSectionObj.num}/{String(SECTIONS.length).padStart(2, '0')}</span>
            <span className="text-xs sm:text-sm font-medium text-slate-100 truncate max-w-[160px] sm:max-w-xs">
              {currentSectionObj.title}
            </span>
          </div>

          {/* Controles de Exposición y Notas */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 ${
                showSpeakerNotes
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
              title="Mostrar/Ocultar guía rápida para el expositor"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Notas Expositor</span>
            </button>

            <button
              onClick={() => setPresentationMode(!presentationMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                presentationMode
                  ? 'bg-teal-500 text-slate-950 shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/40'
              }`}
              title="Alternar Modo Exposición (oculta barra lateral y amplía contenido)"
            >
              {presentationMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{presentationMode ? 'Salir Exposición' : 'Modo Exposición'}</span>
            </button>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="w-full h-1 bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* PANEL DESPLEGABLE DE NOTAS DEL EXPOSITOR */}
      {showSpeakerNotes && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-amber-950 shadow-inner">
          <div className="max-w-5xl mx-auto flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">
                  Guía de Exposición — Apartado {currentSectionObj.num}: {currentSectionObj.title}
                </span>
                <p className="text-sm mt-0.5">{currentSectionObj.note}</p>
              </div>
            </div>
            <button onClick={() => setShowSpeakerNotes(false)} className="text-xs text-amber-700 hover:underline shrink-0">
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* CONTENEDOR PRINCIPAL: SIDEBAR + ÁREA DE CONTENIDO */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Fondo para cerrar el menú en móvil */}
        {!presentationMode && mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* NAVEGACIÓN LATERAL (Oculta en Modo Exposición) */}
        {!presentationMode && (
          <aside
            className={`${
              mobileMenuOpen
                ? 'fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl pt-16 overflow-y-auto lg:static lg:z-auto lg:shadow-none lg:pt-4 lg:bg-white/80 lg:shrink-0'
                : 'hidden lg:block w-64 shrink-0 bg-white/80'
            } border-r border-slate-200 p-4`}
          >
            <div className="sticky top-20 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                Índice de Presentación
              </div>
              {SECTIONS.map((sec) => {
                const active = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    onClick={() => navigateTo(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-2.5 ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className={`font-mono text-xs ${active ? 'text-teal-400 font-bold' : 'text-slate-400'}`}>
                      {sec.num}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-slate-200 px-3">
                <div className="text-[11px] text-slate-500 space-y-1.5">
                  <div className="font-semibold text-slate-700">Convención Visual:</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Documentado (STE/CONAGUA)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Sintético / Supuesto</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    <span>Pendiente de medir</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* ÁREA PRINCIPAL DE CONTENIDO */}
        <main className={`flex-1 p-4 sm:p-6 lg:p-8 ${presentationMode ? 'max-w-5xl mx-auto' : 'max-w-4xl'}`}>
          {/* ================================================================
              SECCIÓN 1: INICIO / PORTADA
          ================================================================ */}
          {activeSection === 'inicio' && (
            <div className="space-y-6">
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-4">
                  <span>Asignatura: Métodos Numéricos</span>
                  <span>•</span>
                  <span>23 de noviembre de 2026</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white mb-3">
                  Gestión numérica de baterías en la red de trolebuses de la Ciudad de México
                </h1>
                <p className="text-lg sm:text-xl text-teal-300 font-medium mb-6">
                  Aplicación ilustrativa al Circuito Politécnico de Zacatenco (Línea 8)
                </p>

                <p className="text-slate-300 leading-relaxed max-w-3xl mb-8 text-sm sm:text-base">
                  «El proyecto utiliza métodos numéricos para analizar el comportamiento energético y el deterioro de las baterías de los trolebuses, con el propósito de construir una propuesta de apoyo a la estimación de autonomía y la planeación del mantenimiento».
                </p>

                {/* Ilustración central */}
                <div className="mb-8">
                  <TrolleybusDiagram catenariaConnected={true} powerFlow="discharge" />
                </div>

                {/* Créditos académicos */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-800/70 p-4 rounded-2xl border border-slate-700 mb-8 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Integrantes del Equipo</span>
                    <ul className="font-medium text-slate-100 space-y-0.5">
                      <li>• Amaya López Jesús</li>
                      <li>• Eduardo Duarte Sierra</li>
                      <li>• Labastida Rico Víctor Horacio</li>
                    </ul>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Docente</span>
                      <span className="font-semibold text-white">Eduardo Gutiérrez Aldana</span>
                    </div>
                    <div className="mt-2">
                      <span className="text-slate-400 block text-xs uppercase tracking-wider mb-0.5">Fecha de referencia</span>
                      <span className="font-mono text-teal-300">23 de noviembre de 2026</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => navigateTo('problematica')}
                    className="px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm sm:text-base"
                  >
                    <span>Comenzar presentación</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigateTo('metodos')}
                    className="px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-600 transition flex items-center gap-2 text-sm"
                  >
                    <Calculator className="w-4 h-4 text-teal-400" />
                    <span>Ir directo a Métodos Numéricos</span>
                  </button>
                </div>
              </div>

              {/* Secuencia narrativa */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Secuencia Narrativa de la Exposición
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium">
                  {[
                    { label: '1. Problema', id: 'problematica' },
                    { label: '2. Datos', id: 'datos' },
                    { label: '3. Modelo Matemático', id: 'modelo' },
                    { label: '4. Métodos Numéricos', id: 'metodos' },
                    { label: '5. Resultados', id: 'resultados' },
                    { label: '6. Interpretación', id: 'escenarios' },
                    { label: '7. Propuesta de Solución', id: 'propuesta' },
                    { label: '8. Alternativas', id: 'alternativas' }
                  ].map((step, i, arr) => (
                    <React.Fragment key={step.id}>
                      <button
                        onClick={() => navigateTo(step.id)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 transition"
                      >
                        {step.label}
                      </button>
                      {i < arr.length - 1 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 2: PLANTEAMIENTO DE LA PROBLEMÁTICA
          ================================================================ */}
          {activeSection === 'problematica' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 02</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Planteamiento de la Problemática</h2>
                </div>
                <DataBadge type="documentado" />
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <p className="text-slate-700 leading-relaxed">
                  La operación de autobuses eléctricos en corredores urbanos somete sus baterías a ciclos de descarga, recarga rápida, tráfico de parada y arranque, pendientes y temperaturas variables. Cuando no se integra la telemetría con el historial de mantenimiento, la autonomía disponible y la fecha de reemplazo se estiman con incertidumbre, lo que puede afectar la continuidad del servicio y la planeación presupuestaria.
                </p>
                <div className="p-4 bg-sky-50 border-l-4 border-sky-600 rounded-r-xl text-sm text-sky-950">
                  <strong>Distinción operativa clave:</strong> En un trolebús, cuando la unidad circula conectada a la catenaria, no es correcto atribuir toda la demanda del vehículo a la batería. En un segmento autónomo (sin catenaria), en cambio, resultan críticos la descarga real, la energía recuperada por frenado regenerativo y la reserva disponible.
                </div>
              </div>

              {/* 4 Factores de la Problemática */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    num: '1',
                    title: 'Demanda energética variable',
                    desc: 'Recorridos de igual distancia difieren drásticamente por aceleraciones, detenciones frecuentes, pendientes, ocupación de pasajeros y uso de sistemas auxiliares.',
                    icon: Zap,
                    color: 'text-amber-600 bg-amber-50 border-amber-200'
                  },
                  {
                    num: '2',
                    title: 'Deterioro progresivo de la batería',
                    desc: 'La capacidad máxima disminuye con el tiempo y los ciclos (pérdida de SOH). Confundir un SOC bajo momentáneo con pérdida permanente de capacidad lleva a diagnósticos erróneos.',
                    icon: TrendingDown,
                    color: 'text-rose-600 bg-rose-50 border-rose-200'
                  },
                  {
                    num: '3',
                    title: 'Incertidumbre sobre la autonomía',
                    desc: 'Un consumo nominal fijo (kWh/km) no basta para garantizar que una unidad complete un tramo autónomo sin comprometer su reserva mínima de seguridad.',
                    icon: HelpCircle,
                    color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
                  },
                  {
                    num: '4',
                    title: 'Dificultad para planear mantenimiento',
                    desc: 'Sin series históricas vinculadas por paquete y vehículo, las inspecciones y sustituciones tienden a ser reactivas en lugar de programarse preventivamente.',
                    icon: Wrench,
                    color: 'text-teal-600 bg-teal-50 border-teal-200'
                  }
                ].map((f) => {
                  const IconComp = f.icon;
                  return (
                    <div key={f.num} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${f.color}`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-mono text-slate-400">Factor 0{f.num}</span>
                            <h3 className="font-bold text-slate-900">{f.title}</h3>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Comparación Visual: Situación Actual vs Objetivo de la Propuesta */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-rose-800 font-bold mb-3">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                    <span>Situación sin gestión numérica adecuada</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-rose-950">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-rose-600">✕</span>
                      <span><strong>Información dispersa:</strong> registros de afluencia, clima y operación sin integración por unidad.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-rose-600">✕</span>
                      <span><strong>Estado real desconocido:</strong> dificultad para separar el efecto de catenaria del desgaste de batería.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-rose-600">✕</span>
                      <span><strong>Incertidumbre sobre la autonomía:</strong> riesgo de subestimar energía requerida en contingencias autónomas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-rose-600">✕</span>
                      <span><strong>Mantenimiento reactivo:</strong> atención tras fallas o sin criterios cuantitativos de umbral.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold mb-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Situación que busca apoyar el proyecto</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-emerald-950">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span><strong>Organización de datos:</strong> trazabilidad sincronizada por vehículo, paquete y tramo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span><strong>Estimación energética:</strong> reconstrucción de perfiles e integración de descarga y regeneración.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span><strong>Seguimiento del SOH:</strong> evaluación de tasas locales de degradación mediante diferencias finitas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span><strong>Predicción de tendencias y criterios preventivos:</strong> ajuste no lineal y localización de umbrales.</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-3 border-t border-emerald-200 text-xs text-emerald-800 italic">
                    * Nota metodológica: Esta segunda columna representa el objetivo de la propuesta metodológica y no una implementación ya realizada en el STE.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 3: OBJETIVOS Y ALCANCE
          ================================================================ */}
          {activeSection === 'objetivos' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 03</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Objetivos, Alcance y Vínculo Agenda 2030</h2>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">Objetivo General</div>
                <p className="text-base sm:text-lg leading-relaxed text-slate-100">
                  Diseñar una propuesta metodológica de gestión numérica de baterías para trolebuses que integre telemetría e historial de mantenimiento para analizar energía, autonomía y degradación, desarrollándola de manera ilustrativa en el contexto del Circuito Politécnico de Zacatenco (Línea 8), y distinguiendo datos observados, datos pendientes y escenarios sintéticos.
                </p>
              </div>

              {/* Mapa de Objetivos Específicos -> Sección de la Página */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-teal-600" />
                  <span>Objetivos Específicos y su Desarrollo Interactivo</span>
                </h3>
                <div className="space-y-2.5">
                  {[
                    { obj: 'Delimitar el recorrido (Línea 8) y describir afluencia y temperatura (3–27 feb 2026).', target: 'datos', targetLabel: 'Sec. 04: Datos del Proyecto' },
                    { obj: 'Identificar variables de batería, operación, ocupación, temperatura y mantenimiento.', target: 'modelo', targetLabel: 'Sec. 05: Modelo del Sistema' },
                    { obj: 'Clasificar registros como documentados, pendientes o supuestos sin inferir ocupación.', target: 'datos', targetLabel: 'Sec. 04: Taxonomía de Datos' },
                    { obj: 'Desarrollar balance energético y reconstrucción de potencia + integración numérica.', target: 'metodos', targetLabel: 'Sec. 06: Splines y Simpson' },
                    { obj: 'Aplicar diferencias finitas, regresión no lineal y Newton-Raphson a serie sintética de SOH.', target: 'metodos', targetLabel: 'Sec. 06: Métodos SOH' },
                    { obj: 'Aplicar ejemplo hipotético de energía disponible y autonomía (SOC, SOH, consumo).', target: 'resultados', targetLabel: 'Sec. 07: Resultados y Autonomía' },
                    { obj: 'Especificar integración y depuración de telemetría e historial por unidad y recorrido.', target: 'propuesta', targetLabel: 'Sec. 09: Propuesta de Solución' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-sm text-slate-700">{item.obj}</span>
                      <button
                        onClick={() => navigateTo(item.target)}
                        className="shrink-0 px-3 py-1 bg-teal-600/10 hover:bg-teal-600/20 text-teal-800 border border-teal-600/30 rounded-lg text-xs font-semibold transition flex items-center gap-1 self-start sm:self-center"
                      >
                        <span>{item.targetLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alcance y Qué NO se puede comprobar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-3">Alcance del Estudio</h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li>• <strong>Aplicación ilustrativa:</strong> Circuito Politécnico de Zacatenco (47 registros institucionales de parada/sentido en Línea 8).</li>
                    <li>• <strong>Contextualización:</strong> Afluencia diaria de Línea 8 (repartida entre las unidades estimadas), operación publicada de la línea (11 km, horario) y registros meteorológicos CONAGUA (CEADF, GCNDF, SJADF).</li>
                    <li>• <strong>Referencia técnica:</strong> Ficha del trolebús Yutong ZK5120C-2020 (147 kWh nominales).</li>
                    <li>• <strong>Demostración matemática:</strong> Ejecución verificable con series sintéticas explícitas.</li>
                  </ul>
                </div>

                <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200">
                  <h3 className="font-bold text-amber-950 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Lo que NO puede comprobarse con datos actuales</span>
                  </h3>
                  <ul className="space-y-2 text-sm text-amber-900">
                    <li>• No se calcula una simulación energética real del circuito (faltan perfiles medidos de velocidad y aceleración).</li>
                    <li>• No se asigna ocupación real a bordo desde el CSV de afluencia.</li>
                    <li>• No se demuestra que la unidad Yutong operara en las fechas analizadas ni que el circuito opere sin catenaria de forma habitual.</li>
                  </ul>
                </div>
              </div>

              {/* Vínculo Agenda 2030 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">Vínculo Condicionado con la Agenda 2030</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Los indicadores operativos locales propuestos no sustituyen los indicadores oficiales de Naciones Unidas ni permiten afirmar porcentajes de mejora sin una línea base medida.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-teal-700 block mb-1">ODS 7 · Meta 7.3 (Eficiencia Energética)</span>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Indicador local propuesto: energía de descarga por kilómetro autónomo (E<sub>b,desc</sub> / d<sub>aut</sub>) y fracción regenerativa confirmada, controlando ruta, carga y temperatura.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-sky-700 block mb-1">ODS 11 · Meta 11.2 (Transporte Sostenible)</span>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Indicador local propuesto: proporción de viajes programados completados e interrupciones atribuibles a batería por cada 1,000 viajes programados.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 4: DATOS DEL PROYECTO
          ================================================================ */}
          {activeSection === 'datos' && (
            <div className="space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 04</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Datos del Proyecto y Taxonomía de Fuentes</h2>
              </div>

              {/* 4.1 AFLUENCIA DE LÍNEA 8 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">4.1. Afluencia Reportada — Línea 8 (3 al 27 de febrero de 2026)</h3>
                    <p className="text-xs text-slate-500">Fuente: CSV institucional (57 filas, 19 fechas de lunes a viernes, excluyendo fines de semana).</p>
                  </div>
                  <DataBadge type="documentado" />
                </div>

                <DataGuide
                  intro="Son las entradas registradas en toda la Línea 8 durante los 19 días hábiles del 3 al 27 de febrero de 2026. Es la suma de todas las unidades que dan servicio en la línea, no de un solo trolebús."
                  items={[
                    { term: "Total reportado (165,641.965)", desc: "Suma de todas las entradas de los 19 días. Los decimales vienen así del archivo original del gobierno." },
                    { term: "Total redondeado (165,642)", desc: "El mismo total sin decimales, para leerlo más fácil." },
                    { term: "Promedio por fecha (8,718)", desc: "Entradas promedio en un día hábil en toda la línea: 165,641.965 ÷ 19." },
                    { term: "Fechas analizadas (19 días)", desc: "Días de lunes a viernes del periodo; los fines de semana no vienen en el archivo." },
                    { term: "Prepago (barras verdes)", desc: "Entradas pagadas con tarjeta de movilidad integrada." },
                    { term: "Gratuidad (barras azules)", desc: "Entradas sin costo (por ejemplo, adultos mayores o personas con discapacidad)." },
                    { term: "Boleto", desc: "Pago en efectivo; en este periodo vale 0 en todos los días." }
                  ]}
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-900 text-white">
                    <span className="text-[11px] text-slate-400 uppercase block">Total Reportado</span>
                    <span className="text-lg sm:text-xl font-mono font-bold text-teal-400">165,641.965</span>
                    <span className="text-[11px] text-slate-400 block">Exacto CSV</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[11px] text-slate-500 uppercase block">Total Redondeado</span>
                    <span className="text-lg sm:text-xl font-mono font-bold text-slate-900">165,642</span>
                    <span className="text-[11px] text-slate-500 block">57 registros</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[11px] text-slate-500 uppercase block">Promedio por Fecha</span>
                    <span className="text-lg sm:text-xl font-mono font-bold text-slate-900">8,718</span>
                    <span className="text-[11px] text-slate-500 block">8,717.998 exacto</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-[11px] text-slate-500 uppercase block">Fechas Analizadas</span>
                    <span className="text-lg sm:text-xl font-mono font-bold text-slate-900">19 días</span>
                    <span className="text-[11px] text-slate-500 block">Lun–Vie (Feb 2026)</span>
                  </div>
                </div>

                {/* Gráfica interactiva de barras */}
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DATA_AFLUENCIA} margin={{ top: 10, right: 15, left: 0, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="corta" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip
                        formatter={(value, name) => [Number(value).toLocaleString('es-MX', { maximumFractionDigits: 4 }), name]}
                        labelFormatter={(label, payload) => payload?.[0]?.payload?.fecha || label}
                        contentStyle={{ borderRadius: '12px', borderColor: '#cbd5e1' }}
                      />
                      <Legend verticalAlign="top" height={32} />
                      <Bar dataKey="prepago" name="Prepago" stackId="a" fill="#0f766e" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="gratuidad" name="Gratuidad" stackId="a" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Aclaración obligatoria */}
                <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Aclaración metodológica indispensable:</strong> La afluencia de Línea 8 es un indicador contextual de demanda agregada. <strong>No equivale</strong> al número de pasajeros de una unidad específica, a la ocupación simultánea del trolebús ni a pasajeros por viaje (los valores decimales provienen del reporte original). Por rigor científico, no se utiliza para calcular energía consumida por pasajero.
                  </div>
                </div>
              </div>

              {/* 4.2 OPERACIÓN DE LA LÍNEA 8 Y REPARTO DE LA AFLUENCIA */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">4.2. Operación de la Línea 8: Unidades, Vueltas y Reparto de la Afluencia</h3>
                    <p className="text-xs text-slate-500">La afluencia de 4.1 es de toda la línea. Aquí se estima cuántos trolebuses la atienden y cuántas vueltas da cada uno, para no atribuirle todo a una sola unidad.</p>
                  </div>
                  <DataBadge type="complementario" />
                </div>

                {/* Datos de entrada con su fuente */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Longitud del circuito', val: '11 km', src: 'STE (oficial)', ok: true },
                    { label: 'Horario lunes a sábado', val: '05:00 – 00:00 h', src: 'STE (oficial)', ok: true },
                    { label: 'Tiempo de una vuelta', val: '≈ 42–43 min', src: 'Transit / Moovit', ok: false },
                    { label: 'Intervalo entre salidas', val: '≈ 8 min', src: 'Transit', ok: false }
                  ].map((d) => (
                    <div key={d.label} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">{d.label}</span>
                      <span className="font-bold text-slate-900 text-sm block">{d.val}</span>
                      <span className={`text-[10px] font-semibold ${d.ok ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {d.ok ? '● ' : '○ '}{d.src}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
                  <strong>Dato no publicado:</strong> el STE no informa cuántas unidades opera la Línea 8 (en 2022 se entregaron 100 trolebuses para las Líneas 4, 5, 6 y 8 sin desglose por línea). Por eso el número de unidades se <strong>estima</strong> con la relación estándar de planeación de transporte entre tiempo de vuelta e intervalo. El tiempo de vuelta y el intervalo provienen de horarios programados en aplicaciones de movilidad, no de mediciones del STE.
                </div>

                <EquationBox
                  label="Relaciones de Operación de una Línea de Transporte"
                  lines={[
                    { tex: 'N_{u} = ⌈ \\frac{T_{v}}{H} ⌉', note: 'Unidades necesarias (redondeo hacia arriba)' },
                    { tex: 'V_{día} = \\frac{60 · h_{serv}}{H}', note: 'Vueltas (salidas) de toda la línea al día' },
                    { tex: 'V_{u} = \\frac{V_{día}}{N_{u}}   ,   d_{u} = V_{u} · L', note: 'Vueltas y km por unidad al día' },
                    { tex: 'A_{u} = \\frac{A_{día}}{N_{u}}   ,   A_{v} = \\frac{A_{día}}{V_{día}}', note: 'Afluencia por unidad y por vuelta' }
                  ]}
                  number="4.1–4.4"
                  variables={[
                    { sym: 'T_{v}', desc: 'Tiempo de una vuelta completa al circuito (min).' },
                    { sym: 'H', desc: 'Intervalo entre salidas de trolebuses (min).' },
                    { sym: 'h_{serv}', desc: 'Horas de servicio al día.' },
                    { sym: 'L', desc: 'Longitud del circuito (11 km).' },
                    { sym: 'A_{día}', desc: 'Entradas promedio por día hábil de toda la línea (8,718).' },
                    { sym: '⌈ ⌉', desc: 'Redondeo hacia arriba: no puede haber fracciones de trolebús.' }
                  ]}
                />

                <DataGuide
                  intro="Mueve los deslizadores para ver cómo cambia la estimación. Los valores iniciales son los publicados; si el STE proporcionara los datos reales (por ejemplo, mediante una solicitud de transparencia), bastaría con ajustarlos aquí."
                  items={[
                    { term: 'Tiempo de una vuelta (Tv)', desc: 'Minutos que tarda un trolebús en recorrer el circuito completo y regresar a la terminal de Zacatenco.' },
                    { term: 'Intervalo entre salidas (H)', desc: 'Cada cuántos minutos sale un trolebús de la terminal. Puede variar entre horas pico y horas valle.' },
                    { term: 'Horas de servicio', desc: 'Duración de la operación diaria. El horario oficial de lunes a sábado (05:00 a 00:00) da 19 h; fuentes anteriores reportan 06:09 a 22:24 (≈16 h).' },
                    { term: 'Unidades estimadas (Nu)', desc: 'Trolebuses que deben circular a la vez para mantener ese intervalo.' },
                    { term: 'Vueltas totales al día', desc: 'Salidas de toda la línea en un día.' },
                    { term: 'Vueltas por unidad', desc: 'Cuántas veces recorre el circuito cada trolebús en el día (si todas las unidades trabajan todo el horario).' },
                    { term: 'Km por unidad al día', desc: 'Distancia diaria de cada trolebús: vueltas por unidad × 11 km.' },
                    { term: 'Entradas por unidad', desc: 'Parte de la afluencia diaria que le corresponde a cada trolebús.' },
                    { term: 'Entradas por vuelta', desc: 'Personas que abordan en promedio durante una vuelta. No es la ocupación simultánea, porque a lo largo de 47 paradas unos suben y otros bajan.' },
                    { term: 'Km sin catenaria por vuelta', desc: 'Supuesto didáctico: distancia de cada vuelta que se recorrería solo con batería. No hay dato oficial; con 0 km la batería casi no trabaja.' },
                    { term: 'Ciclos equivalentes de batería', desc: 'Cuántas veces al día (y al año) se gastaría el equivalente a una batería completa de 147 kWh. Es lo que envejece la batería (Ec. 9).' }
                  ]}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Controles */}
                  <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Tiempo de una vuelta (Tv):</span>
                        <span className="font-mono text-teal-700">{opCiclo} min</span>
                      </div>
                      <input type="range" min="30" max="60" step="1" value={opCiclo} onChange={(e) => setOpCiclo(Number(e.target.value))} className="w-full accent-teal-600" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Intervalo entre salidas (H):</span>
                        <span className="font-mono text-sky-700">{opHeadway} min</span>
                      </div>
                      <input type="range" min="4" max="15" step="1" value={opHeadway} onChange={(e) => setOpHeadway(Number(e.target.value))} className="w-full accent-sky-600" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Horas de servicio al día:</span>
                        <span className="font-mono text-amber-700">{opHoras} h</span>
                      </div>
                      <input type="range" min="12" max="19" step="0.25" value={opHoras} onChange={(e) => setOpHoras(Number(e.target.value))} className="w-full accent-amber-600" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Km sin catenaria por vuelta (supuesto):</span>
                        <span className="font-mono text-rose-700">{opDaut.toFixed(1)} km</span>
                      </div>
                      <input type="range" min="0" max="11" step="0.5" value={opDaut} onChange={(e) => setOpDaut(Number(e.target.value))} className="w-full accent-rose-600" />
                    </div>
                    <button
                      onClick={() => { setOpCiclo(42); setOpHeadway(8); setOpHoras(19); setOpDaut(1); }}
                      className="text-xs text-teal-700 hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Restaurar valores publicados
                    </button>
                  </div>

                  {/* Resultados */}
                  <div className="grid grid-cols-2 gap-3 content-start">
                    {[
                      { label: 'Unidades estimadas', val: operacion.N, unit: 'trolebuses', dark: true },
                      { label: 'Vueltas totales al día', val: Math.round(operacion.salidas), unit: 'salidas de la línea' },
                      { label: 'Vueltas por unidad', val: operacion.vueltasU.toFixed(1), unit: 'vueltas / día', dark: true },
                      { label: 'Km por unidad', val: Math.round(operacion.kmU), unit: 'km / día' },
                      { label: 'Entradas por unidad', val: Math.round(operacion.entradasU).toLocaleString('es-MX'), unit: 'personas / día' },
                      { label: 'Entradas por vuelta', val: operacion.entradasV.toFixed(1), unit: 'personas / vuelta' },
                      { label: 'Energía de batería por unidad', val: operacion.eBatDia.toFixed(1), unit: 'kWh / día (eb = 1.2)' },
                      { label: 'Ciclos equivalentes', val: operacion.ciclosDia.toFixed(2), unit: `por día · ${Math.round(operacion.ciclosAnio)} por año` }
                    ].map((r) => (
                      <div key={r.label} className={`p-3.5 rounded-xl ${r.dark ? 'bg-slate-900 text-white' : 'bg-slate-50 border border-slate-200'}`}>
                        <span className={`text-[11px] block ${r.dark ? 'text-slate-400' : 'text-slate-500'}`}>{r.label}</span>
                        <span className={`font-mono text-xl font-extrabold block ${r.dark ? 'text-teal-400' : 'text-slate-900'}`}>{r.val}</span>
                        <span className={`text-[11px] ${r.dark ? 'text-slate-300' : 'text-slate-500'}`}>{r.unit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-950">
                    <strong>Reparto de la afluencia:</strong> con los valores publicados, las ≈8,718 entradas diarias se reparten entre unas {operacion.N} unidades: ≈{Math.round(operacion.entradasU).toLocaleString('es-MX')} por trolebús y ≈{Math.round(operacion.entradasV)} por vuelta. Atribuir las 8,718 a un solo trolebús lo sobreestimaría unas {operacion.N} veces.
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <strong>Vueltas y batería:</strong> cada unidad recorre ≈{Math.round(operacion.kmU)} km al día, mucho más que los 75 km de autonomía con batería de la ficha. Esto confirma que la catenaria aporta la mayor parte de la energía; lo que desgasta la batería son los km sin catenaria de cada vuelta multiplicados por las vueltas del día, y eso determina cuántos ciclos acumula por año.
                  </div>
                </div>
              </div>

              {/* 4.3 INFORMACIÓN METEOROLÓGICA */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">4.3. Información Meteorológica (Estaciones CONAGUA)</h3>
                    <p className="text-xs text-slate-500">Registros en Gustavo A. Madero (febrero 2026). Sin imputación de celdas vacías.</p>
                  </div>
                  <DataBadge type="documentado" />
                </div>

                <DataGuide
                  intro="Temperaturas de tres estaciones de CONAGUA cercanas a la ruta (alcaldía Gustavo A. Madero). Describen el clima de la zona, no la temperatura dentro de la batería."
                  items={[
                    { term: "Clave (CEADF, GCNDF, SJADF)", desc: "Identificador de cada estación meteorológica." },
                    { term: "Válidas (16/19, 15/19)", desc: "Días con dato registrado de los 19 analizados." },
                    { term: "TempAmb prom.", desc: "Promedio de la temperatura ambiente registrada (°C)." },
                    { term: "Rango TempAmb", desc: "Valor mínimo y máximo de la temperatura ambiente en el periodo." },
                    { term: "TempMax / TempMin prom.", desc: "Promedio de la temperatura más alta y más baja de cada día." },
                    { term: "Faltantes", desc: "Días sin registro. No se rellenaron con valores inventados." }
                  ]}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ESTACIONES_STATS.map((st) => (
                    <div key={st.clave} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-base text-slate-900">{st.clave}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-semibold">
                          {st.validas} válidas
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">{st.nombre}</div>
                      <div className="pt-2 border-t border-slate-200 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-600">TempAmb prom.:</span>
                          <span className="font-mono font-bold text-slate-900">{st.tempAmbMean}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Rango TempAmb:</span>
                          <span className="font-mono text-slate-800">{st.tempAmbRange}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">TempMax prom.:</span>
                          <span className="font-mono text-rose-700 font-semibold">{st.tempMaxMean}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">TempMin prom.:</span>
                          <span className="font-mono text-sky-700 font-semibold">{st.tempMinMean}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 pt-1">
                          Faltantes: {st.faltantes}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selector y gráfica comparativa de TempAmb */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600">Filtrar vista TempAmb (°C):</span>
                  {['ALL', 'CEADF', 'GCNDF', 'SJADF'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedStation(opt)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                        selectedStation === opt
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt === 'ALL' ? 'Todas las estaciones' : opt}
                    </button>
                  ))}
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={DATA_TEMPERATURA} margin={{ top: 10, right: 15, left: 0, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="fecha" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 15]} unit="°C" tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend />
                      {(selectedStation === 'ALL' || selectedStation === 'CEADF') && (
                        <Line type="monotone" dataKey="CEADF_Amb" name="CEADF TempAmb" stroke="#0f766e" strokeWidth={2.5} connectNulls={false} dot={{ r: 4 }} />
                      )}
                      {(selectedStation === 'ALL' || selectedStation === 'GCNDF') && (
                        <Line type="monotone" dataKey="GCNDF_Amb" name="GCNDF TempAmb" stroke="#0284c7" strokeWidth={2.5} connectNulls={false} dot={{ r: 4 }} />
                      )}
                      {(selectedStation === 'ALL' || selectedStation === 'SJADF') && (
                        <Line type="monotone" dataKey="SJADF_Amb" name="SJADF TempAmb" stroke="#d97706" strokeWidth={2.5} connectNulls={false} dot={{ r: 4 }} />
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="p-4 bg-slate-100 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-700 space-y-1">
                  <p>
                    <strong>Sobre TempAmb:</strong> Corresponde al promedio aritmético de los valores disponibles en esa columna (en los 15 días coincidentes entre las tres estaciones: CEADF 8.73 °C, GCNDF 7.87 °C y SJADF 7.17 °C). Al no especificarse hora ni protocolo de lectura en el CSV, no se denomina «media diaria».
                  </p>
                  <p className="text-amber-900 font-medium">
                    <strong>Aclaración indispensable:</strong> Estos registros representan contexto ambiental regional y <u>no</u> equivalen a la temperatura interna del paquete de baterías.
                  </p>
                </div>
              </div>

              {/* 4.4 TROLEBÚS DE REFERENCIA */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">4.4. Trolebús de Referencia: Yutong ZK5120C–2020</h3>
                    <p className="text-xs text-slate-500">Parámetros nominales publicados en la ficha técnica institucional del STE.</p>
                  </div>
                  <DataBadge type="documentado" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Longitud', val: '12.0 m' },
                    { label: 'Masa en vacío (m₀)', val: '12.9 toneladas' },
                    { label: 'Química de batería', val: 'Litio-Hierro-Fosfato (LFP)' },
                    { label: 'Energía nominal (Enom)', val: '147 kWh*' },
                    { label: 'Capacidad nominal', val: '85 pasajeros + operador' },
                    { label: 'Autonomía publicada', val: '75 km (ficha)' },
                    { label: 'Consumo publicado', val: '0.8 kWh/km (ficha)' },
                    { label: 'Identificador Ruta', val: 'Línea 8 (antes Línea CP)' }
                  ].map((spec, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">{spec.label}</span>
                      <span className="font-bold text-slate-900 text-sm">{spec.val}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 space-y-1">
                  <p>
                    * La ficha original imprime literalmente «147 kw/h»; se normaliza provisionalmente como 147 kWh sujeto a confirmación técnica.
                  </p>
                  <p>
                    <strong>Limitación documental:</strong> Esta ficha describe una configuración técnica de referencia, pero <u>no demuestra</u> que dicha unidad haya operado en el Circuito Politécnico durante febrero de 2026, ni sus cifras publicadas (75 km, 0.8 kWh/km) se presentan como resultados del modelo matemático.
                  </p>
                </div>
              </div>

              {/* 4.5 CLASIFICACIÓN INTERACTIVA DE LOS DATOS */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">4.5. Clasificación Interactiva de Información del Estudio</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Selecciona una categoría para inspeccionar qué variables están respaldadas por fuentes, cuáles son supuestos didácticos y cuáles faltan por recopilar:
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'documentado', label: '1. Documentados / Procesados', color: 'emerald' },
                    { id: 'sintetico', label: '2. Supuestos o Series Sintéticas', color: 'amber' },
                    { id: 'pendiente', label: '3. Pendientes de Obtener o Verificar', color: 'slate' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setDataCategoryFilter(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                        dataCategoryFilter === tab.id
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  {dataCategoryFilter === 'documentado' && (
                    <div className="space-y-3">
                      <DataBadge type="documentado" />
                      <ul className="space-y-2 text-sm text-slate-700">
                        <li>• <strong>Operación publicada por el STE:</strong> circuito de 11 km; servicio de lunes a sábado de 05:00 a 00:00 h y domingo de 06:00 a 23:30 h.</li>
                        <li>• <strong>Listado institucional STE:</strong> Relación de 47 registros de parada/sentido de la Línea 8 (Circuito Politécnico Zacatenco).</li>
                        <li>• <strong>Afluencia diaria Línea 8:</strong> 57 filas de lunes a viernes (3 al 27 de febrero de 2026) desglosadas en boleto, prepago y gratuidad.</li>
                        <li>• <strong>Climatología CONAGUA:</strong> Descriptivos de TempAmb, TempMax y TempMin de CEADF (16/19), GCNDF (15/19) y SJADF (15/19).</li>
                        <li>• <strong>Ficha técnica Yutong ZK5120C–2020:</strong> Dimensiones, masa en vacío (12.9 t), química LFP y capacidad nominal (147 kWh).</li>
                      </ul>
                    </div>
                  )}

                  {dataCategoryFilter === 'sintetico' && (
                    <div className="space-y-3">
                      <DataBadge type="sintetico" />
                      <ul className="space-y-2 text-sm text-slate-700">
                        <li>• <strong>Serie de potencia de batería:</strong> 5 muestras discretas cada 15 min: (0, 20), (15, 40), (30, 30), (45, 40), (60, 20) kW.</li>
                        <li>• <strong>Serie de degradación SOH:</strong> 5 puntos anuales: (0, 100%), (1, 96%), (2, 91%), (3, 86%), (4, 82%).</li>
                        <li>• <strong>Estimación operativa (Sec. 4.2):</strong> ≈6 unidades, ≈24 vueltas por unidad al día y reparto de la afluencia, calculados con tiempo de vuelta (≈42 min) e intervalo (≈8 min) de horarios programados en aplicaciones de movilidad; km sin catenaria por vuelta como supuesto.</li>
                        <li>• <strong>Escenarios de ocupación y masa:</strong> N = 20, 45 y 70 pasajeros con masa supuesta m<sub>p</sub> = 75 kg/pasajero.</li>
                        <li>• <strong>Contingencia sin catenaria y consumo ilustrativo:</strong> P<sub>c</sub>(t) = 0, consumo específico e<sub>b</sub> = 1.2 kWh/km y umbral ilustrativo de SOH = 80%.</li>
                      </ul>
                    </div>
                  )}

                  {dataCategoryFilter === 'pendiente' && (
                    <div className="space-y-3">
                      <DataBadge type="pendiente" />
                      <ul className="space-y-2 text-sm text-slate-700">
                        <li>• <strong>Operación real de la Línea 8:</strong> número de unidades asignadas, intervalo por franja horaria, vueltas reales por unidad y kilómetros recorridos sin catenaria (no publicados por el STE).</li>
                        <li>• <strong>Telemetría eléctrica sincronizada:</strong> Voltaje V<sub>b</sub>(t), corriente I<sub>b</sub>(t), potencia P<sub>b</sub>(t) y estado de conexión a catenaria.</li>
                        <li>• <strong>Diagnóstico del BMS:</strong> Temperatura interna del paquete de baterías T<sub>b</sub>, SOC real y mediciones repetidas de capacidad (SOH) bajo protocolo uniforme.</li>
                        <li>• <strong>Dinámica del recorrido:</strong> Perfiles de velocidad v(t) y aceleración a(t), y ocupación observada por parada.</li>
                        <li>• <strong>Protocolo meteorológico y REDMET:</strong> Hora exacta de lectura de TempAmb, coordenadas verificadas y auditoría del archivo 2026TMP.xls.</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 5: MODELO DEL SISTEMA Y VARIABLES
          ================================================================ */}
          {activeSection === 'modelo' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 05</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Modelo del Sistema y Balance Energético</h2>
              </div>

              {/* Control interactivo del diagrama electro-mecánico */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">Esquema Interactivo de Flujo de Energía</h3>
                    <p className="text-xs text-slate-500">Alterna la conexión a catenaria y el sentido de potencia para visualizar la convención de signos.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSimCatenaria(!simCatenaria)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        simCatenaria ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}
                    >
                      Catenaria: {simCatenaria ? 'Conectada' : 'Desconectada (Pc=0)'}
                    </button>
                    <button
                      onClick={() => setSimPowerMode(simPowerMode === 'discharge' ? 'charge' : 'discharge')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        simPowerMode === 'discharge' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-indigo-600 text-white border-indigo-600'
                      }`}
                    >
                      Batería: {simPowerMode === 'discharge' ? 'Pb > 0 (Descarga)' : 'Pb < 0 (Carga/Regen)'}
                    </button>
                  </div>
                </div>

                <TrolleybusDiagram catenariaConnected={simCatenaria} powerFlow={simPowerMode} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <strong>Convención Pb(t) &gt; 0 (Descarga):</strong> La batería entrega potencia eléctrica hacia tracción y/o sistemas auxiliares.
                  </div>
                  <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-950">
                    <strong>Convención Pb(t) &lt; 0 (Carga):</strong> Entra potencia al paquete. Solo se etiqueta como <em>regenerativa</em> si se confirma que proviene del frenado y no de catenaria.
                  </div>
                </div>
              </div>

              {/* Ecuaciones del Balance Energético */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">5.1. Balance de Potencia y Separación de Energías</h3>
                <p className="text-sm text-slate-600">
                  La potencia suministrada por la catenaria P<sub>c</sub>(t) debe registrarse por separado de la potencia en terminales de batería P<sub>b</sub>(t):
                </p>

                <EquationBox
                  label="Balance General de Potencia"
                  lines={[{ tex: 'P_{c}(t) + P_{b}(t) = P_{trac}(t) + P_{aux}(t) + P_{loss}(t)' }]}
                  number="3"
                  variables={[
                    { sym: 'P_{c}(t)', desc: 'Potencia eléctrica suministrada por la catenaria (kW).' },
                    { sym: 'P_{b}(t)', desc: 'Potencia en terminales de batería: >0 descarga, <0 carga (kW).' },
                    { sym: 'P_{trac}(t)', desc: 'Potencia neta de tracción: >0 consumo, <0 frenado (kW).' },
                    { sym: 'P_{aux}(t)', desc: 'Potencia de sistemas auxiliares (climatización, iluminación, control).' },
                    { sym: 'P_{loss}(t)', desc: 'Pérdidas eléctricas y mecánicas agregadas del sistema.' }
                  ]}
                />

                <EquationBox
                  label="Integrales de Energía Descargada, Entrante y Neta Extraída"
                  lines={[
                    { tex: 'E_{b,desc} = \\op{∫}{t_{0}}{t_{f}} max(P_{b}(t), 0) dt', note: 'Energía descargada' },
                    { tex: 'E_{b,carga} = \\op{∫}{t_{0}}{t_{f}} max(−P_{b}(t), 0) dt', note: 'Energía que entra al paquete' },
                    { tex: 'E_{b,neta,ext} = E_{b,desc} − E_{b,carga}', note: 'Cambio neto extraído' }
                  ]}
                  number="4–6"
                  variables={[
                    { sym: 'E_{b,desc}', desc: 'Energía bruta extraída de la batería durante descarga (kWh).' },
                    { sym: 'E_{b,carga}', desc: 'Energía total que entra al paquete (kWh).' },
                    { sym: 'E_{b,neta,ext}', desc: 'Cambio neto extraído de la batería; ΔU_b ≈ −E_b,neta,ext.' }
                  ]}
                />

                <EquationBox
                  label="Estado de Salud (SOH) y Ciclos Equivalentes Completos (NEFC)"
                  lines={[
                    { tex: 'SOH [%] = 100 · \\frac{Q_{max}}{Q_{nom}}' },
                    { tex: 'N_{EFC}(t) = \\frac{\\op{∑}{j}{} E_{b,desc,j}}{E_{nom}}' }
                  ]}
                  number="8–9"
                  variables={[
                    { sym: 'Q_{max}', desc: 'Capacidad máxima medida actual bajo protocolo repetible (Ah).' },
                    { sym: 'Q_{nom}', desc: 'Capacidad nominal de referencia del fabricante (Ah).' },
                    { sym: 'N_{EFC}(t)', desc: 'Número acumulado de ciclos equivalentes completos de descarga.' }
                  ]}
                />
              </div>

              {/* Flujo Computacional */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">5.2. Flujo Computacional del Análisis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {[
                    { step: '1. Preparación', desc: 'Sincronización de relojes, unidades y signo de Pb y Pc.' },
                    { step: '2. Reconstrucción', desc: 'Spline cúbico por intervalos para perfil continuo.' },
                    { step: '3. Integración', desc: 'Regla de Simpson para Eb,desc, Eb,carga y neta.' },
                    { step: '4. Análisis SOH', desc: 'Diferencias finitas y regresión no lineal.' },
                    { step: '5. Umbral', desc: 'Newton-Raphson para estimar tiempo de cruce.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900 text-white border border-slate-700 flex flex-col justify-between">
                      <span className="text-xs font-bold text-teal-400 mb-1">{item.step}</span>
                      <span className="text-xs text-slate-300 leading-snug">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modelo Mecánico Simplificado */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">5.3. Modelo Mecánico Simplificado de Demanda</h3>
                  <DataBadge type="sintetico" />
                </div>

                <p className="text-sm text-slate-600">
                  Para un trolebús urbano, que circula a baja velocidad y con paradas frecuentes, el modelo se reduce a la <strong>segunda ley de Newton</strong>: la fuerza que debe dar el motor depende de la masa del vehículo (con pasajeros) y de cuánto acelera.
                </p>

                <EquationBox
                  label="Fuerza de Tracción y Potencia en Ruedas (Segunda Ley de Newton)"
                  lines={[
                    { tex: 'F(t) = m · a(t)', note: 'Fuerza de tracción [N]' },
                    { tex: 'P_{ruedas}(t) = \\frac{F(t) v(t)}{1000}', note: 'Potencia en ruedas [kW]' }
                  ]}
                  number="10"
                  variables={[
                    { sym: 'm', desc: 'Masa total = m₀ (12,900 kg) + m_op + N·m_p (kg). Cambia con el número de pasajeros N.' },
                    { sym: 'a(t)', desc: 'Aceleración del trolebús (m/s²). Positiva al arrancar, negativa al frenar.' },
                    { sym: 'v(t)', desc: 'Velocidad del trolebús (m/s).' },
                    { sym: '1000', desc: 'Convierte watts (N·m/s) a kilowatts.' }
                  ]}
                />

                <EquationBox
                  label="Potencia en Batería (Segmento Autónomo Pc = 0) y Carga Auxiliar"
                  lines={[
                    { tex: 'P_{b}(t) = \\frac{P_{ruedas}(t)}{η_{t}} + P_{aux}', note: 'si P_{ruedas} ≥ 0 (tracción)' },
                    { tex: 'P_{b}(t) = η_{r} P_{ruedas}(t) + P_{aux}', note: 'si P_{ruedas} < 0 (frenado)' }
                  ]}
                  number="11–12"
                  variables={[
                    { sym: 'η_{t}', desc: 'Eficiencia de tracción: fracción de la energía de la batería que llega a las ruedas (0 < η < 1).' },
                    { sym: 'η_{r}', desc: 'Eficiencia regenerativa: fracción de la energía de frenado que regresa a la batería (0 < η < 1).' },
                    { sym: 'P_{aux}', desc: 'Potencia auxiliar constante: iluminación, puertas, ventilación y sistemas de control (kW).' }
                  ]}
                />

                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
                  <strong>Simplificación adoptada:</strong> se omiten la resistencia aerodinámica (relevante a altas velocidades, no en un recorrido urbano con paradas), la resistencia a la rodadura y la pendiente, y la potencia auxiliar se toma constante en lugar de depender de la temperatura. Las eficiencias η<sub>t</sub>, η<sub>r</sub> y la potencia P<sub>aux</sub> no están calibradas para el Circuito Politécnico: son parámetros didácticos, no mediciones reales.
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 6: MÉTODOS NUMÉRICOS (NÚCLEO INTERACTIVO)
          ================================================================ */}
          {activeSection === 'metodos' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 06 · Núcleo Matemático</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Métodos Numéricos Aplicados</h2>
                </div>
                <DataBadge type="sintetico" />
              </div>

              {/* Selector de los 5 métodos */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { id: 'splines', num: '6.1', title: 'Splines Cúbicos', sub: 'Perfil de potencia' },
                  { id: 'regresion', num: '6.2', title: 'Regresión No Lineal', sub: 'Tendencia SOH' },
                  { id: 'simpson', num: '6.3', title: 'Simpson 1/3', sub: 'Cálculo de energía' },
                  { id: 'diferencias', num: '6.4', title: 'Diferencias Finitas', sub: 'Tasa de cambio SOH' },
                  { id: 'newton', num: '6.5', title: 'Newton-Raphson', sub: 'Cruce umbral 80%' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveMethodTab(m.id)}
                    className={`p-3 rounded-xl border text-left transition ${
                      activeMethodTab === m.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    <span className={`text-[11px] font-mono block ${activeMethodTab === m.id ? 'text-teal-400' : 'text-slate-400'}`}>
                      Método {m.num}
                    </span>
                    <span className="font-bold text-xs sm:text-sm block leading-tight mt-0.5">{m.title}</span>
                    <span className={`text-[11px] block mt-0.5 ${activeMethodTab === m.id ? 'text-slate-300' : 'text-slate-500'}`}>
                      {m.sub}
                    </span>
                  </button>
                ))}
              </div>

              {/* ------------------------------------------------------------
                  MÓDULO 6.1: SPLINES CÚBICOS
              ------------------------------------------------------------ */}
              {activeMethodTab === 'splines' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">6.1. Interpolación mediante Splines Cúbicos Naturales</h3>
                      <DataBadge type="sintetico" />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      <strong>¿Qué problema resuelve?</strong> Reconstruye un perfil continuo y suave de potencia P<sub>b</sub>(t) a partir de mediciones discretas espaciadas cada 15 minutos, sin introducir oscilaciones de un polinomio global de grado alto.
                    </p>
                  </div>

                  {/* Fundamento y Ecuaciones */}
                  <div className="space-y-2 text-sm text-slate-700">
                    <p>
                      En cada subintervalo [t<sub>i</sub>, t<sub>i+1</sub>], se ajusta un polinomio cúbico S<sub>i</sub>(t) imponiendo continuidad en el valor, primera derivada S′ y segunda derivada S″ en los nodos interiores, más la condición de frontera natural <strong>M₀ = M₄ = 0</strong>. Con h<sub>i</sub> = 15 min, el sistema tridiagonal arroja <strong>(M₁, M₂, M₃) = (-4/15, 4/15, -4/15)</strong>.
                    </p>
                    <EquationBox
                      label="Polinomios por Tramos con Variable Normalizada z = (t - tᵢ) / 15"
                      lines={[
                        { tex: 'S_{0}(t) = 20 + 30z − 10z^{3}', note: '0 ≤ t ≤ 15 min' },
                        { tex: 'S_{1}(t) = 40 − 30z^{2} + 20z^{3}', note: '15 ≤ t ≤ 30 min' },
                        { tex: 'S_{2}(t) = 30 + 30z^{2} − 20z^{3}', note: '30 ≤ t ≤ 45 min' },
                        { tex: 'S_{3}(t) = 40 − 30z^{2} + 10z^{3}', note: '45 ≤ t ≤ 60 min' }
                      ]}
                      number="15–16"
                    />
                  </div>

                  <DataGuide
                    intro="Ejemplo sintético: imagina que durante 1 hora (60 min) de recorrido sin catenaria se midió la potencia que entrega la batería cada 15 minutos: 20, 40, 30, 40 y 20 kW. Entre esas mediciones no sabemos qué pasó; el spline une los puntos con una curva suave para estimar la potencia en cualquier minuto intermedio."
                    items={[
                      { term: "Tiempo seleccionado (ej. 7.5 min)", desc: "Minuto del recorrido en el que quieres conocer la potencia. 7.5 min está a la mitad entre la medición del minuto 0 y la del minuto 15, donde no hay dato medido." },
                      { term: "Muestras sintéticas (puntos azules)", desc: "Las 5 mediciones supuestas: minutos 0, 15, 30, 45 y 60." },
                      { term: "Tramo activo / Intervalo", desc: "Cuál de los 4 pedazos de 15 min contiene al tiempo elegido. Cada pedazo tiene su propio polinomio (S₀ a S₃)." },
                      { term: "Puntos medios de referencia", desc: "Atajos al centro de cada tramo (7.5, 22.5, 37.5 y 52.5 min), que son los valores verificados en el reporte." },
                      { term: "Polinomio del tramo", desc: "Fórmula cúbica que se usa en ese pedazo para calcular la potencia." },
                      { term: "Coordenada local z", desc: "Posición del tiempo dentro de su tramo, de 0 (inicio) a 1 (final): z = (t − inicio del tramo) ÷ 15. Con 7.5 min, z = 0.5 (a la mitad)." },
                      { term: "Potencia interpolada Pb(t)", desc: "Resultado: potencia que la batería estaría entregando en ese minuto según el spline (kW)." },
                      { term: "Línea punteada naranja", desc: "Marca en la gráfica el tiempo que elegiste." }
                    ]}
                  />

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 text-sm">Evaluador Interactivo de Potencia Interpolada</span>
                      <div className="flex items-center gap-3 text-xs">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input type="checkbox" checked={showSplinePoints} onChange={(e) => setShowSplinePoints(e.target.checked)} className="rounded text-teal-600" />
                          <span>Puntos discretos</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input type="checkbox" checked={showSplineCurve} onChange={(e) => setShowSplineCurve(e.target.checked)} className="rounded text-teal-600" />
                          <span>Curva Spline</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Tiempo seleccionado: <span className="font-mono text-teal-700 text-sm">{splineTime.toFixed(1)} min</span></span>
                        <span>Tramo activo: <span className="font-mono text-slate-900">Intervalo {currentSplineEval.interval} ({currentSplineEval.interval * 15}–{(currentSplineEval.interval + 1) * 15} min)</span></span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="60"
                        step="0.5"
                        value={splineTime}
                        onChange={(e) => setSplineTime(parseFloat(e.target.value))}
                        className="w-full accent-teal-600 cursor-pointer"
                      />
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-xs text-slate-500 mr-1">Puntos medios de referencia:</span>
                        {[7.5, 22.5, 37.5, 52.5].map((tm) => (
                          <button
                            key={tm}
                            onClick={() => setSplineTime(tm)}
                            className="px-2 py-0.5 text-xs font-mono bg-white border border-slate-300 hover:border-teal-500 rounded"
                          >
                            t={tm} min
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-[11px] text-slate-500 block">Polinomio del tramo</span>
                        <span className="font-mono text-xs sm:text-sm font-bold text-slate-900">{currentSplineEval.eq}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Coordenada local z</span>
                        <span className="font-mono text-sm font-bold text-sky-700">z = {currentSplineEval.z.toFixed(4)}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block">Potencia Interpolada Pb(t)</span>
                        <span className="font-mono text-lg font-extrabold text-teal-600">{currentSplineEval.val.toFixed(4)} kW</span>
                      </div>
                    </div>

                    {/* Gráfica Spline */}
                    <div className="h-64 w-full bg-white p-3 rounded-xl border border-slate-200">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={splineChartData} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="t" type="number" domain={[0, 60]} unit=" min" tick={{ fontSize: 11 }} />
                          <YAxis domain={[15, 45]} unit=" kW" tick={{ fontSize: 11 }} />
                          <Tooltip />
                          <Legend />
                          <ReferenceLine x={splineTime} stroke="#f59e0b" strokeDasharray="4 4" />
                          {showSplineCurve && (
                            <Line type="monotone" dataKey="spline" name="Spline Cúbico S(t)" stroke="#0f766e" strokeWidth={3} dot={false} />
                          )}
                          {showSplinePoints && (
                            <Line type="monotone" dataKey="observado" name="Muestras sintéticas (15 min)" stroke="#0284c7" strokeWidth={0} dot={{ r: 6, fill: '#0284c7' }} />
                          )}
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Tabla de puntos medios y limitaciones */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-2">Puntos Medios Verificados (Ref. Sec. 3.1.1)</h4>
                      <ul className="space-y-1 font-mono text-xs text-slate-700">
                        <li>• Tramo 0 (t = 7.5 min, z = 0.5): <strong>33.75 kW</strong></li>
                        <li>• Tramo 1 (t = 22.5 min, z = 0.5): <strong>35.00 kW</strong></li>
                        <li>• Tramo 2 (t = 37.5 min, z = 0.5): <strong>35.00 kW</strong></li>
                        <li>• Tramo 3 (t = 52.5 min, z = 0.5): <strong>33.75 kW</strong></li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                      <h4 className="font-bold mb-1">Limitación del Spline Natural</h4>
                      <p className="text-xs leading-relaxed">
                        La condición M₀ = M₄ = 0 es una elección matemática de frontera, no afirma curvatura física nula. Además, en telemetría ruidosa o con cambios bruscos, un spline exacto puede sobrepasar máximos/mínimos o introducir oscilaciones artificiales. Serie 100% hipotética.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------
                  MÓDULO 6.2: REGRESIÓN NO LINEAL
              ------------------------------------------------------------ */}
              {activeMethodTab === 'regresion' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">6.2. Regresión No Lineal para el Estado de Salud (SOH)</h3>
                      <DataBadge type="sintetico" />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      <strong>¿Por qué regresión y no interpolación?</strong> Mientras la interpolación reconstruye entre nodos sin error residual, la regresión captura la tendencia global de degradación minimizando la suma de cuadrados de los residuos J(k), permitiendo proyectar hacia el futuro.
                    </p>
                  </div>

                  <EquationBox
                    label="Modelo Exponencial Decreciente con Asíntota Fija (H₀ = 100%, Hmin = 70%)"
                    lines={[
                      { tex: 'Ĥ(x) = 70 + 30 e^{−kx}', note: 'Modelo de degradación' },
                      { tex: 'J(k) = \\op{∑}{i=0}{4} [ H_{i} − (70 + 30 e^{−k x_{i}}) ]^{2}', note: 'Función objetivo a minimizar' }
                    ]}
                    number="17–19"
                    variables={[
                      { sym: 'x', desc: 'Tiempo de servicio en años (o ciclos equivalentes NEFC).' },
                      { sym: 'H_{0}, H_{min}', desc: 'SOH inicial (100%) y asíntota inferior fijada (70%).' },
                      { sym: 'k', desc: 'Tasa de degradación estimada por minimización escalar acotada (año⁻¹).' }
                    ]}
                  />

                  <DataGuide
                    intro="Ejemplo sintético: una batería a la que se le mide su estado de salud (SOH) una vez al año durante 4 años: 100, 96, 91, 86 y 82 %. La regresión busca la curva exponencial que mejor pasa cerca de esos puntos para proyectar cómo seguirá perdiendo capacidad."
                    items={[
                      { term: "SOH (estado de salud)", desc: "Capacidad que conserva la batería comparada con la de nueva. 100 % = nueva; 80 % = guarda 80 % de su energía original." },
                      { term: "Parámetro k", desc: "Velocidad de degradación que encuentra el método. Entre más grande, más rápido pierde capacidad la batería." },
                      { term: "SSE", desc: "Suma de los errores al cuadrado entre los datos y la curva. Es lo que el método hace lo más pequeño posible." },
                      { term: "RMSE", desc: "Error típico de la curva en puntos porcentuales: en promedio se separa unos 1.01 % de los datos." },
                      { term: "SOH estimado en x", desc: "Valor de la curva en el año que eliges con el deslizador; sirve para proyectar a futuro (por ejemplo, el año 5 o 6)." },
                      { term: "Año (xᵢ)", desc: "Años de servicio de la batería; 0 = recién instalada." },
                      { term: "SOH Obs (%)", desc: "Dato sintético medido ese año. Puedes editarlo y el ajuste se recalcula." },
                      { term: "Ajustado (%)", desc: "Lo que la curva predice para ese año." },
                      { term: "Residuo", desc: "Diferencia entre el dato y la curva (observado − ajustado)." },
                      { term: "Línea roja punteada (80 %)", desc: "Umbral ilustrativo que después usa Newton-Raphson." }
                    ]}
                  />

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-900 text-white">
                      <span className="text-[11px] text-slate-400 block">Parámetro k estimado</span>
                      <span className="font-mono text-base sm:text-lg font-bold text-teal-400">{regressionResult.k.toFixed(6)}</span>
                      <span className="text-[11px] text-slate-400 block">Ref: 0.204099 año⁻¹</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">Suma Errores Cuad. (SSE)</span>
                      <span className="font-mono text-base sm:text-lg font-bold text-slate-900">{regressionResult.sse.toFixed(5)}</span>
                      <span className="text-[11px] text-slate-500 block">Ref: 5.13777</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">Error RMSE</span>
                      <span className="font-mono text-base sm:text-lg font-bold text-slate-900">{regressionResult.rmse.toFixed(5)}</span>
                      <span className="text-[11px] text-slate-500 block">Ref: 1.01368 p.p.</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200">
                      <span className="text-[11px] text-teal-800 block">SOH Estimado en x={evalYear}a</span>
                      <span className="font-mono text-base sm:text-lg font-bold text-teal-700">
                        {(70 + 30 * Math.exp(-regressionResult.k * evalYear)).toFixed(2)} %
                      </span>
                      <span className="text-[11px] text-teal-700 block">Evaluación continua</span>
                    </div>
                  </div>

                  {/* Controles interactivos: editar datos y recalcular + evaluar año */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs uppercase tracking-wider text-slate-700">Datos Sintéticos (Editables con recálculo real)</span>
                        <button
                          onClick={() => setSohData(SOH_INITIAL_DATA)}
                          className="text-xs text-teal-700 hover:underline flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Restaurar originales
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                          <thead>
                            <tr className="border-b border-slate-300 text-slate-500">
                              <th className="py-1.5">Año (xᵢ)</th>
                              <th className="py-1.5">SOH Obs (%)</th>
                              <th className="py-1.5">Ajustado (%)</th>
                              <th className="py-1.5">Residuo</th>
                            </tr>
                          </thead>
                          <tbody>
                            {regressionResult.details.map((row, idx) => (
                              <tr key={row.x} className="border-b border-slate-200">
                                <td className="py-1.5 font-mono font-bold">{row.x}</td>
                                <td className="py-1.5">
                                  <input
                                    key={`${row.x}-${row.H}`}
                                    type="number"
                                    min="70.5"
                                    max="100"
                                    step="0.5"
                                    defaultValue={row.H}
                                    title="Valor entre 70.5 y 100. Se aplica al salir del campo o al presionar Enter."
                                    onBlur={(e) => {
                                      const val = parseFloat(e.target.value);
                                      if (!isNaN(val) && val > 70 && val <= 100) {
                                        if (val !== row.H) {
                                          const next = [...sohData];
                                          next[idx] = { ...next[idx], H: val };
                                          setSohData(next);
                                        }
                                      } else {
                                        e.target.value = row.H;
                                      }
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') e.currentTarget.blur();
                                    }}
                                    className="w-16 px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono"
                                  />
                                </td>
                                <td className="py-1.5 font-mono text-teal-700">{row.pred.toFixed(2)}</td>
                                <td className="py-1.5 font-mono text-slate-600">{row.res >= 0 ? `+${row.res.toFixed(2)}` : row.res.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="pt-2">
                        <label className="text-xs font-semibold text-slate-700 flex justify-between">
                          <span>Evaluar SOH en año x = {evalYear.toFixed(1)} años</span>
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="7"
                          step="0.1"
                          value={evalYear}
                          onChange={(e) => setEvalYear(parseFloat(e.target.value))}
                          className="w-full accent-teal-600 mt-1"
                        />
                      </div>
                    </div>

                    {/* Gráfica de Regresión */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-2 text-xs">
                        <span className="font-bold text-slate-800">Curva Ajustada Ĥ(x) vs Puntos</span>
                        <div className="flex gap-3">
                          <label className="flex items-center gap-1 cursor-pointer">
                            <input type="checkbox" checked={showRegPoints} onChange={(e) => setShowRegPoints(e.target.checked)} />
                            <span>Puntos</span>
                          </label>
                          <label className="flex items-center gap-1 cursor-pointer">
                            <input type="checkbox" checked={showRegCurve} onChange={(e) => setShowRegCurve(e.target.checked)} />
                            <span>Curva</span>
                          </label>
                        </div>
                      </div>

                      <div className="h-56 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={regressionChartData} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="x" type="number" domain={[0, 7]} unit=" a" tick={{ fontSize: 11 }} />
                            <YAxis domain={[70, 102]} unit="%" tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Umbral 80%', position: 'insideBottomLeft', fontSize: 10, fill: '#ef4444' }} />
                            <ReferenceLine x={evalYear} stroke="#0284c7" strokeDasharray="3 3" />
                            {showRegCurve && (
                              <Line type="monotone" dataKey="curva" name="Modelo Ĥ(x)" stroke="#0f766e" strokeWidth={3} dot={false} />
                            )}
                            {showRegPoints && (
                              <Line type="monotone" dataKey="observado" name="SOH sintético" stroke="#d97706" strokeWidth={0} dot={{ r: 6, fill: '#d97706' }} />
                            )}
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------
                  MÓDULO 6.3: INTEGRACIÓN NUMÉRICA MEDIANTE SIMPSON 1/3
              ------------------------------------------------------------ */}
              {activeMethodTab === 'simpson' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">6.3. Integración Numérica mediante Simpson 1/3 Compuesto</h3>
                      <DataBadge type="sintetico" />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      <strong>¿Qué problema resuelve?</strong> Calcula la energía eléctrica acumulada (kWh) como el área bajo la curva de potencia reconstruida P<sub>b</sub>(t) durante el intervalo de 1 hora (60 min).
                    </p>
                  </div>

                  <EquationBox
                    label="Regla Compuesta de Simpson 1/3 (n par, paso h en horas)"
                    lines={[
                      { tex: 'E = \\op{∫}{0}{1 h} P_{b}(t) dt ≈ \\frac{h}{3} [ P_{0} + P_{n} + 4 \\op{∑}{i impar}{} P_{i} + 2 \\op{∑}{i par}{} P_{i} ]' }
                    ]}
                    number="20–22"
                    variables={[
                      { sym: 'h', desc: 'Paso temporal en horas. Para n = 8 (cada 7.5 min), h = 7.5 / 60 = 0.125 h.' },
                      { sym: 'Unidades', desc: 'Potencia en [kW] × Tiempo en [h] = Energía en [kWh].' }
                    ]}
                  />

                  <DataGuide
                    intro="Usa la misma curva de potencia del spline (la hora de recorrido del ejemplo). La energía que entrega la batería es el área bajo esa curva; Simpson calcula esa área dividiéndola en pedazos pequeños."
                    items={[
                      { term: "n (subintervalos)", desc: "En cuántos pedazos se divide la hora. Debe ser par. Con n = 8 cada pedazo dura 7.5 min." },
                      { term: "Paso h", desc: "Ancho de cada pedazo, en horas (y en minutos entre paréntesis). Se usa en horas para que el resultado salga en kWh." },
                      { term: "Energía calculada (kWh)", desc: "Energía que la batería entregó durante la hora del ejemplo: potencia (kW) × tiempo (h)." },
                      { term: "Referencia documento (33.75 kWh)", desc: "Valor del reporte, para comparar." },
                      { term: "Puntos en la gráfica", desc: "Valores de potencia que la regla usa en cada nodo." },
                      { term: "¿Por qué n = 4 da 35 kWh?", desc: "Con n = 4 cada par de pedazos abarca dos tramos distintos del spline y la regla deja de ser exacta. Desde n = 8 el resultado ya es exacto." }
                    ]}
                  />

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase text-slate-500 block">Número de subintervalos pares (n)</span>
                        <div className="flex items-center gap-2 mt-1">
                          {[4, 8, 16, 32].map((val) => (
                            <button
                              key={val}
                              onClick={() => setSimpsonN(val)}
                              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border transition ${
                                simpsonN === val
                                  ? 'bg-teal-600 text-white border-teal-600'
                                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              n = {val} {val === 8 ? '(Ref. Doc)' : ''}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <span className="text-[11px] text-slate-500 block">Paso h (horas)</span>
                          <span className="font-mono font-bold text-slate-900">{simpsonResult.h.toFixed(4)} h</span>
                          <span className="text-[10px] text-slate-400 block">({simpsonResult.dt_min.toFixed(2)} min)</span>
                        </div>
                        <div className="bg-slate-900 text-white p-3 rounded-xl">
                          <span className="text-[11px] text-slate-400 block">Energía Calculada</span>
                          <span className="font-mono font-bold text-lg text-teal-400">{simpsonResult.energy.toFixed(4)} kWh</span>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                          <span className="text-[11px] text-emerald-800 block">Referencia Documento</span>
                          <span className="font-mono font-bold text-lg text-emerald-700">33.7500 kWh</span>
                        </div>
                      </div>
                    </div>

                    {/* Gráfica de Área bajo la curva */}
                    <div className="h-64 w-full bg-white p-3 rounded-xl border border-slate-200">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={simpsonResult.nodes} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                          <defs>
                            <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0d9488" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#0d9488" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="t_min" unit=" min" tick={{ fontSize: 11 }} />
                          <YAxis domain={[0, 45]} unit=" kW" tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(val) => [`${Number(val).toFixed(2)} kW`, 'Potencia Pb(t)']} />
                          <Area type="monotone" dataKey="P" stroke="#0f766e" strokeWidth={2.5} fillOpacity={1} fill="url(#colorEnergy)" dot={{ r: 4, fill: '#0f766e' }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Propiedad exacta:</strong> Como cada par de subintervalos para n = 8 cubre un polinomio cúbico exacto del spline y la regla de Simpson 1/3 integra de manera exacta cualquier polinomio de grado ≤ 3, el resultado permanece invariante en <strong>33.75 kWh</strong> al refinar la malla (n = 8, 16, 32). Con <strong>n = 4</strong> se obtienen 35.00 kWh porque cada par de subintervalos (30 min) abarca dos cúbicas distintas del spline y la regla ya no es exacta.
                    </p>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------
                  MÓDULO 6.4: DIFERENCIAS FINITAS
              ------------------------------------------------------------ */}
              {activeMethodTab === 'diferencias' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">6.4. Derivación Numérica mediante Diferencias Finitas</h3>
                      <DataBadge type="sintetico" />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      <strong>¿Qué problema resuelve?</strong> Estima la velocidad local de degradación del SOH (puntos porcentuales por año) entre inspecciones periódicas sin depender de una forma funcional global.
                    </p>
                  </div>

                  <EquationBox
                    label="Diferencias Finitas Progresiva, Centrada y Regresiva (h = 1 año)"
                    lines={[
                      { tex: 'H′(x_{0}) ≈ \\frac{H_{1} − H_{0}}{h}', note: 'Progresiva (extremo inicial)' },
                      { tex: 'H′(x_{i}) ≈ \\frac{H_{i+1} − H_{i−1}}{2h}', note: 'Centrada (puntos interiores)' },
                      { tex: 'H′(x_{n}) ≈ \\frac{H_{n} − H_{n−1}}{h}', note: 'Regresiva (extremo final)' },
                      { tex: 'H″(x_{i}) ≈ \\frac{H_{i+1} − 2H_{i} + H_{i−1}}{h^{2}}', note: 'Segunda derivada centrada' }
                    ]}
                    number="23–24"
                  />

                  <DataGuide
                    intro="Con los mismos 5 datos anuales de SOH, se calcula qué tan rápido pierde salud la batería en cada año, sin suponer ninguna curva."
                    items={[
                      { term: "Botones Año 0 a 4", desc: "Año en el que quieres calcular la velocidad de pérdida." },
                      { term: "Progresiva / Centrada / Regresiva", desc: "En los extremos (año 0 y 4) solo hay un vecino, por eso se usa la diferencia hacia adelante o hacia atrás; en los años intermedios se usan ambos vecinos." },
                      { term: "SOH = ...%", desc: "Estado de salud sintético de ese año." },
                      { term: "Tasa local H′(x)", desc: "Puntos porcentuales de salud que se pierden por año en ese momento. −5.0 significa que la batería pierde 5 % de capacidad por año." },
                      { term: "Segunda derivada H″(x)", desc: "Indica si la pérdida se acelera (valor negativo) o se frena (valor positivo)." },
                      { term: "Barras rojas", desc: "Tasa de pérdida en cada año; entre más larga, más rápido se degrada." }
                    ]}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase text-slate-500 block">Selecciona un nodo anual para inspeccionar:</span>
                      <div className="flex gap-2">
                        {finiteDiffData.map((item) => (
                          <button
                            key={item.x}
                            onClick={() => setFdSelectedYear(item.x)}
                            className={`flex-1 py-2 rounded-xl font-mono text-xs font-bold border transition ${
                              fdSelectedYear === item.x
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            Año {item.x}
                          </button>
                        ))}
                      </div>

                      {(() => {
                        const sel = finiteDiffData[fdSelectedYear];
                        return (
                          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-teal-700">{sel.tipo} (x = {sel.x} años)</span>
                              <span className="text-xs font-mono bg-white px-2 py-0.5 rounded border border-slate-200">SOH = {sel.H}%</span>
                            </div>
                            <div className="font-mono text-xs bg-slate-900 text-teal-300 p-2.5 rounded-lg">
                              {sel.formula}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-xs text-slate-600">Tasa local estimada H′(x):</span>
                              <span className="font-mono text-lg font-extrabold text-rose-600">{sel.d1.toFixed(1)} p.p./año</span>
                            </div>
                            {sel.d2 !== null && (
                              <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-200 pt-1">
                                <span>Segunda derivada H″(x):</span>
                                <span className="font-mono font-semibold">{sel.d2.toFixed(1)} p.p./año²</span>
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950">
                        <strong>Interpretación operativa:</strong> Una tasa H′(x) negativa indica pérdida de capacidad. En datos reales, si H′(x) se vuelve persistentemente más negativa (aceleración de deterioro), se debe priorizar inspección física tras verificar el protocolo de prueba.
                      </div>
                    </div>

                    <div className="h-64 w-full bg-white p-3 rounded-xl border border-slate-200">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={finiteDiffData} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="x" unit=" a" tick={{ fontSize: 11 }} />
                          <YAxis domain={[-6, 0]} unit=" p.p./a" tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(v) => [`${v} puntos porcentuales/año`, 'Tasa H′(x)']} />
                          <Bar dataKey="d1" name="Tasa de cambio SOH (p.p./año)" fill="#e11d48" radius={[0, 0, 6, 6]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------
                  MÓDULO 6.5: NEWTON-RAPHSON
              ------------------------------------------------------------ */}
              {activeMethodTab === 'newton' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">6.5. Localización del Umbral mediante Newton-Raphson</h3>
                      <DataBadge type="sintetico" />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      <strong>¿Qué problema resuelve?</strong> Encuentra el instante x* en que la curva ajustada de SOH alcanza un umbral operativo definido (por ejemplo, 80%), resolviendo la ecuación no lineal f(x) = Ĥ(x) - H<sub>lim</sub> = 0.
                    </p>
                  </div>

                  <EquationBox
                    label="Fórmula Iterativa de Newton-Raphson y Derivada Analítica"
                    lines={[
                      { tex: 'f(x) = 70 + 30 e^{−kx} − H_{lim} = 0', note: 'Ecuación a resolver' },
                      { tex: 'f′(x) = −30 k e^{−kx}', note: 'Derivada analítica' },
                      { tex: 'x_{j+1} = x_{j} − \\frac{f(x_{j})}{f′(x_{j})}', note: 'Iteración de Newton-Raphson' }
                    ]}
                    number="25–26"
                  />

                  <DataGuide
                    intro="Con la curva de la regresión, Newton-Raphson encuentra en qué año la salud de la batería llegará a un límite elegido, para planear su reemplazo con anticipación."
                    items={[
                      { term: "Umbral SOH (Hlim)", desc: "Nivel de salud que se toma como límite para planear el reemplazo. 80 % es un valor ilustrativo, no una norma del STE." },
                      { term: "Estimación inicial (x₀)", desc: "Año desde el que el método empieza a buscar. Con un buen punto de partida llega a la respuesta en pocas iteraciones." },
                      { term: "Raíz x* obtenida", desc: "Año en que la curva cruza el umbral. 5.38 años ≈ 5 años y 4.6 meses." },
                      { term: "Analítica / Ref. doc", desc: "Valor exacto obtenido despejando la fórmula, para comprobar que Newton-Raphson llegó bien." },
                      { term: "Iteración (j)", desc: "Número de intento del método." },
                      { term: "xⱼ", desc: "Aproximación del año en ese intento." },
                      { term: "f(xⱼ)", desc: "Qué tan lejos está la curva del umbral en ese año. Cuando vale ≈ 0, se encontró la respuesta." },
                      { term: "f′(xⱼ)", desc: "Pendiente de la curva; el método la usa para decidir cuánto moverse." },
                      { term: "Error", desc: "Cuánto cambió la aproximación respecto al intento anterior; cuando es muy pequeño, el método se detiene." }
                    ]}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <label className="text-xs font-bold text-slate-700 flex justify-between">
                        <span>Umbral SOH (Hlim):</span>
                        <span className="font-mono text-rose-600">{nrThreshold}%</span>
                      </label>
                      <input
                        type="range"
                        min="72"
                        max="95"
                        step="1"
                        value={nrThreshold}
                        onChange={(e) => setNrThreshold(parseFloat(e.target.value))}
                        className="w-full accent-rose-600 mt-1"
                      />
                      <span className="text-[11px] text-slate-500">Valor referencia doc: 80%</span>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 flex justify-between">
                        <span>Estimación inicial (x₀):</span>
                        <span className="font-mono text-sky-700">{nrX0.toFixed(1)} años</span>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="8"
                        step="0.5"
                        value={nrX0}
                        onChange={(e) => setNrX0(parseFloat(e.target.value))}
                        className="w-full accent-sky-600 mt-1"
                      />
                      <span className="text-[11px] text-slate-500">Valor referencia doc: 4.0 años</span>
                    </div>

                    <div className="bg-slate-900 text-white p-3 rounded-xl flex flex-col justify-center">
                      <span className="text-[11px] text-slate-400">Raíz x* obtenida:</span>
                      <span className="font-mono text-lg font-extrabold text-teal-400">
                        {nrResult.root !== null ? `${nrResult.root.toFixed(6)} años` : 'Fuera de dominio'}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {nrThreshold === 80 ? 'Ref. doc: 5.382732 años' : `Analítica: ${nrResult.analytical?.toFixed(6)} a`}
                      </span>
                      <span className={`text-[10px] ${nrResult.status === 'converged' ? 'text-emerald-400' : 'text-amber-300'}`}>
                        {nrResult.status === 'converged'
                          ? `Convergió en ${nrResult.iterations.length} iteraciones`
                          : 'No alcanzó la tolerancia en 25 iteraciones'}
                      </span>
                    </div>
                  </div>

                  {/* Tabla de iteraciones */}
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3">Iteración (j)</th>
                          <th className="py-2 px-3">xⱼ (años)</th>
                          <th className="py-2 px-3">f(xⱼ) (p.p.)</th>
                          <th className="py-2 px-3">f′(xⱼ)</th>
                          <th className="py-2 px-3">Error |xⱼ₊₁ - xⱼ|</th>
                        </tr>
                      </thead>
                      <tbody>
                        {nrResult.iterations.map((it) => (
                          <tr key={it.j} className="border-b border-slate-100 font-mono">
                            <td className="py-2 px-3 font-bold">{it.j}</td>
                            <td className="py-2 px-3 text-slate-900">{it.x.toFixed(6)}</td>
                            <td className="py-2 px-3 text-rose-700">{it.fx.toExponential(4)}</td>
                            <td className="py-2 px-3 text-slate-600">{it.dfx.toFixed(4)}</td>
                            <td className="py-2 px-3 text-teal-700">{it.errX.toExponential(3)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-950 flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Advertencia académica obligatoria:</strong> El 80 % es un umbral puramente ilustrativo, no un criterio universal de retiro ni una norma del STE. El cruce a 5.383 años es una extrapolación matemática sobre una serie sintética y no representa una fecha real de sustitución de batería.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              SECCIÓN 7: RESULTADOS INTEGRADOS Y ESTIMACIÓN DE AUTONOMÍA
          ================================================================ */}
          {activeSection === 'resultados' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 07</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Resultados Integrados y Estimación de Autonomía</h2>
                </div>
                <DataBadge type="sintetico" />
              </div>

              {/* Comprobación integrada de suficiencia energética (Sec. 6.2.2) */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-teal-300">7.1. Comprobación Integrada de Suficiencia Energética (Sec. 6.2.2)</h3>
                  <span className="text-xs font-mono bg-slate-800 px-2.5 py-1 rounded border border-slate-700">Ec. (29)–(31)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Reuniendo bajo una hipótesis didáctica común un paquete con E<sub>nom</sub> = 147 kWh, SOH = 80%, SOC = 90% y reserva S<sub>min</sub> = 20%, frente al servicio sintético integrado por Simpson (33.75 kWh):
                </p>

                <DataGuide
                  dark
                  intro="Une los resultados anteriores: ¿alcanza la batería para el recorrido del ejemplo sin tocar su reserva?"
                  items={[
                    { term: "Enom = 147 kWh", desc: "Energía que guarda la batería nueva, según la ficha del trolebús." },
                    { term: "SOH = 80 %", desc: "La batería conserva 80 % de su capacidad original." },
                    { term: "SOC = 90 %", desc: "Nivel de carga actual, como el porcentaje de batería de un celular." },
                    { term: "Reserva Smin = 20 %", desc: "Carga que no se debe usar para proteger la batería y tener margen de seguridad." },
                    { term: "Energía utilizable inicial (82.32 kWh)", desc: "Lo que realmente se puede usar: 147 × 0.80 × (0.90 − 0.20)." },
                    { term: "Consumo del servicio (33.75 kWh)", desc: "Energía gastada en la hora del ejemplo, calculada con Simpson." },
                    { term: "Remanente utilizable (48.57 kWh)", desc: "Lo que queda después del recorrido sin tocar la reserva: 82.32 − 33.75." }
                  ]}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                    <span className="text-xs text-slate-400 block">1. Energía Utilizable Inicial</span>
                    <span className="font-mono text-2xl font-extrabold text-white">82.32 kWh</span>
                    <span className="text-[11px] text-slate-400 block mt-1">147 × 0.80 × (0.90 - 0.20)</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                    <span className="text-xs text-slate-400 block">2. Consumo Servicio (Simpson)</span>
                    <span className="font-mono text-2xl font-extrabold text-amber-400">- 33.75 kWh</span>
                    <span className="text-[11px] text-slate-400 block mt-1">Integral perfil 60 min</span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40">
                    <span className="text-xs text-emerald-300 block">3. Remanente Utilizable</span>
                    <span className="font-mono text-2xl font-extrabold text-emerald-400">48.57 kWh</span>
                    <span className="text-[11px] text-emerald-300/80 block mt-1">Por encima de reserva Smin</span>
                  </div>
                </div>
              </div>

              {/* Simulador Interactivo de Energía Disponible y Autonomía (Sec. 6.2 y 12) */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">7.2. Calculadora Simplificada de Energía Disponible y Autonomía</h3>
                    <p className="text-xs text-slate-500">Modifica los parámetros operativos para observar su sensibilidad bajo las ecuaciones (27) y (28).</p>
                  </div>
                  <DataBadge type="complementario" />
                </div>

                <EquationBox
                  label="Aproximación Simplificada de Energía Utilizable y Autonomía Restante"
                  lines={[
                    { tex: 'E_{disp} ≈ E_{nom} · \\frac{SOH}{100} · max(0, \\frac{SOC − SOC_{min}}{100})', note: 'Energía utilizable [kWh]' },
                    { tex: 'A_{restante} ≈ \\frac{E_{disp}}{e_{b}}', note: 'Autonomía restante [km]' }
                  ]}
                  number="27–28"
                  variables={[
                    { sym: 'E_{nom}', desc: 'Energía nominal del paquete (147 kWh de referencia).' },
                    { sym: 'SOH, SOC', desc: 'Estado de salud (%) y estado de carga actual (%).' },
                    { sym: 'SOC_{min}', desc: 'Reserva mínima protegida definida por operador/fabricante (%).' },
                    { sym: 'e_{b}', desc: 'Consumo específico de batería en segmento autónomo (kWh/km).' }
                  ]}
                />

                <DataGuide
                  intro="Mueve los deslizadores para ver cuánta energía útil tiene la batería y cuántos kilómetros podría recorrer sin catenaria."
                  items={[
                    { term: "Estado de Salud (SOH)", desc: "Capacidad que conserva la batería frente a la de nueva." },
                    { term: "Estado de Carga (SOC)", desc: "Qué tan cargada está la batería en este momento." },
                    { term: "Reserva Mínima (SOCmin)", desc: "Porcentaje que se deja sin usar por seguridad." },
                    { term: "Consumo específico (eb)", desc: "kWh que gasta la batería por cada km sin catenaria. 1.2 kWh/km es un supuesto del reporte; la ficha dice 0.8, pero no está validado para tramos autónomos." },
                    { term: "Energía Disponible (Edisp)", desc: "kWh que se pueden usar antes de llegar a la reserva." },
                    { term: "Autonomía Estimada", desc: "Kilómetros que podría recorrer sin catenaria: Edisp ÷ eb." },
                    { term: "Botones de escenarios", desc: "Cargan los 4 casos del Cuadro 9 del reporte." },
                    { term: "Cuadro 9", desc: "Tabla de referencia con los resultados del reporte para comparar." }
                  ]}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Sliders */}
                  <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Estado de Salud (SOH):</span>
                        <span className="font-mono text-teal-700">{autoSoh}%</span>
                      </div>
                      <input type="range" min="60" max="100" step="1" value={autoSoh} onChange={(e) => setAutoSoh(Number(e.target.value))} className="w-full accent-teal-600" />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Estado de Carga Actual (SOC):</span>
                        <span className="font-mono text-sky-700">{autoSoc}%</span>
                      </div>
                      <input type="range" min="10" max="100" step="1" value={autoSoc} onChange={(e) => setAutoSoc(Number(e.target.value))} className="w-full accent-sky-600" />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Reserva Mínima (SOCmin):</span>
                        <span className="font-mono text-amber-700">{autoSocMin}%</span>
                      </div>
                      <input type="range" min="5" max="40" step="1" value={autoSocMin} onChange={(e) => setAutoSocMin(Number(e.target.value))} className="w-full accent-amber-600" />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Consumo Específico Supuesto (eb):</span>
                        <span className="font-mono text-rose-700">{autoConsumo.toFixed(2)} kWh/km</span>
                      </div>
                      <input type="range" min="0.8" max="2.2" step="0.05" value={autoConsumo} onChange={(e) => setAutoConsumo(Number(e.target.value))} className="w-full accent-rose-600" />
                      <span className="text-[11px] text-slate-500">Ref. sensibilidad documento: 1.20 kWh/km (no usar 0.8 kWh/km de ficha sin validar tramo autónomo).</span>
                    </div>

                    {/* Botones de escenarios rápidos del Cuadro 9 */}
                    <div className="pt-2 border-t border-slate-200">
                      <span className="text-[11px] font-bold text-slate-500 block mb-1.5">Cargar escenarios del Cuadro 9 (eb = 1.2 kWh/km):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: 'Ref (100/90)', soh: 100, soc: 90 },
                          { label: 'Umbral (80/90)', soh: 80, soc: 90 },
                          { label: 'SOH 70% (70/90)', soh: 70, soc: 90 },
                          { label: 'SOC bajo (80/60)', soh: 80, soc: 60 }
                        ].map((sc, idx) => (
                          <button
                            key={idx}
                            onClick={() => { setAutoSoh(sc.soh); setAutoSoc(sc.soc); setAutoSocMin(20); setAutoConsumo(1.2); setAutoEnom(147); }}
                            className="px-2.5 py-1 bg-white border border-slate-300 hover:border-teal-500 rounded-lg text-xs font-medium"
                          >
                            {sc.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Resultados de la calculadora */}
                  <div className="flex flex-col justify-between space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-slate-900 text-white">
                        <span className="text-xs text-slate-400 block">Energía Disponible (Edisp)</span>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-teal-400">
                          {autonomyCalc.eDisp.toFixed(2)}
                        </span>
                        <span className="text-xs text-slate-300 block">kWh utilizables</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-sky-950 text-white">
                        <span className="text-xs text-sky-300 block">Autonomía Estimada</span>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-sky-300">
                          {autonomyCalc.aRest.toFixed(1)}
                        </span>
                        <span className="text-xs text-sky-200 block">km en modo autónomo</span>
                      </div>
                    </div>

                    {/* Tabla de referencia Cuadro 9 */}
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                      <div className="font-bold text-slate-800 mb-2">Cuadro 9: Sensibilidad Documentada (Enom=147 kWh, Smin=20%, eb=1.2 kWh/km)</div>
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-slate-300 text-slate-500">
                            <th className="py-1">Escenario</th>
                            <th className="py-1">H / S</th>
                            <th className="py-1">Edisp</th>
                            <th className="py-1">Autonomía</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-slate-200">
                            <td className="py-1 font-sans">Referencia hipotética</td>
                            <td>100% / 90%</td>
                            <td>102.90 kWh</td>
                            <td>85.8 km</td>
                          </tr>
                          <tr className="border-b border-slate-200">
                            <td className="py-1 font-sans">Cruce umbral 80%</td>
                            <td>80% / 90%</td>
                            <td>82.32 kWh</td>
                            <td>68.6 km</td>
                          </tr>
                          <tr className="border-b border-slate-200">
                            <td className="py-1 font-sans">SOH menor, SOC igual</td>
                            <td>70% / 90%</td>
                            <td>72.03 kWh</td>
                            <td>60.0 km</td>
                          </tr>
                          <tr>
                            <td className="py-1 font-sans">SOC menor con SOH 80%</td>
                            <td>80% / 60%</td>
                            <td>47.04 kWh</td>
                            <td>39.2 km</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 8: ANÁLISIS DE ESCENARIOS (OCUPACIÓN Y TEMPERATURA)
          ================================================================ */}
          {activeSection === 'escenarios' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 08</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Análisis de Escenarios: Ocupación y Temperatura</h2>
                </div>
                <DataBadge type="sintetico" />
              </div>

              {/* Simulador de Masa Total por Escenario de Ocupación */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <h3 className="text-lg font-bold text-slate-900">8.1. Escenarios Didácticos de Ocupación y Masa Total</h3>
                <p className="text-sm text-slate-600">
                  Conforme a la ecuación (2) del documento: <strong>m = m₀ + mop + N · mp</strong>, tomando la masa en vacío de ficha <strong>m₀ = 12,900 kg</strong>, masa supuesta por pasajero <strong>mp = 75 kg</strong> y masa del operador <strong>mop = 75 kg</strong> (supuesto explícito):
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { n: 20, label: 'Ocupación Baja (N = 20)', desc: '23.5% de capacidad nominal (85)' },
                    { n: 45, label: 'Ocupación Media (N = 45)', desc: '52.9% de capacidad nominal (85)' },
                    { n: 70, label: 'Ocupación Alta (N = 70)', desc: '82.4% de capacidad nominal (85)' }
                  ].map((sc) => {
                    const mPas = sc.n * 75;
                    const mTot = 12900 + 75 + mPas;
                    const active = selectedPassengers === sc.n;
                    return (
                      <button
                        key={sc.n}
                        onClick={() => setSelectedPassengers(sc.n)}
                        className={`p-4 rounded-2xl border text-left transition ${
                          active ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-500'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-bold ${active ? 'text-teal-400' : 'text-teal-700'}`}>{sc.label}</span>
                          <Users className="w-4 h-4 opacity-75" />
                        </div>
                        <div className="font-mono text-xl font-extrabold mt-1">{mTot.toLocaleString('es-MX')} kg</div>
                        <div className={`text-xs mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                          Carga pasajeros: +{mPas.toLocaleString('es-MX')} kg
                        </div>
                        <div className="text-[11px] mt-0.5 text-slate-400">{sc.desc}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-sky-950">
                  <strong>¿Son razonables estos escenarios?</strong> Según la estimación de la Sec. 4.2, en cada vuelta abordan en promedio ≈{Math.round(operacion.entradasV)} personas. Como a lo largo de 47 paradas unos suben y otros bajan, la ocupación simultánea suele ser menor que ese número, por lo que N = 20, 45 y 70 cubren un rango plausible (de baja ocupación a hora pico). Siguen siendo supuestos: no hay conteos de ocupación a bordo.
                </div>

                <DataGuide
                  intro="Muestra cómo cambia el peso total del trolebús según cuántos pasajeros lleva. Ese peso es la m de la fórmula F = m · a: a más masa, más fuerza y energía para acelerar."
                  items={[
                    { term: "N (pasajeros)", desc: "Número de pasajeros a bordo en cada escenario: 20, 45 o 70." },
                    { term: "m₀ = 12,900 kg", desc: "Peso del trolebús vacío, según su ficha técnica." },
                    { term: "mp = 75 kg", desc: "Peso supuesto de cada pasajero." },
                    { term: "mop = 75 kg", desc: "Peso supuesto del operador." },
                    { term: "Masa total", desc: "m₀ + mop + N · mp. Por ejemplo, con 70 pasajeros: 12,900 + 75 + 70 × 75 = 18,225 kg." },
                    { term: "% de capacidad nominal", desc: "Qué tan lleno va respecto a los 85 pasajeros que admite la unidad." },
                    { term: "Barra de composición", desc: "Proporción del peso que corresponde al vehículo y a las personas." }
                  ]}
                />

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Composición de Masa Total para N = {selectedPassengers} pasajeros:</span>
                    <span className="font-mono">{(12900 + 75 + selectedPassengers * 75).toLocaleString('es-MX')} kg ({((12900 + 75 + selectedPassengers * 75) / 1000).toFixed(3)} t)</span>
                  </div>
                  <div className="w-full h-5 rounded-full overflow-hidden flex bg-slate-200">
                    <div
                      className="bg-slate-800 h-full flex items-center justify-center text-[10px] text-white font-mono"
                      style={{ width: `${(12900 / (12900 + 75 + selectedPassengers * 75)) * 100}%` }}
                    >
                      Vacío (12.9 t)
                    </div>
                    <div
                      className="bg-teal-600 h-full flex items-center justify-center text-[10px] text-white font-mono"
                      style={{ width: `${((75 + selectedPassengers * 75) / (12900 + 75 + selectedPassengers * 75)) * 100}%` }}
                    >
                      Pasajeros + Op. ({((75 + selectedPassengers * 75) / 1000).toFixed(2)} t)
                    </div>
                  </div>
                </div>

                {/* Rigor científico: Por qué no se inventan consumos */}
                <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl text-xs sm:text-sm text-amber-950 space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-600" />
                    <span>Rigor Metodológico (Cuadro 6: Diseño de Escenarios Propuesto, No Ejecutado)</span>
                  </div>
                  <p>
                    En el estudio original <strong>no se calculan consumos energéticos distintos para N = 20, 45 o 70 pasajeros ni por temperatura</strong>, debido a que no existen perfiles medidos de velocidad v(t), aceleración a(t), pendiente θ(t) ni eficiencias calibradas (η<sub>t</sub>, η<sub>r</sub>, P<sub>aux</sub>). Inventar un porcentaje de aumento de consumo sin telemetría violaría la integridad científica del proyecto.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 9: PROPUESTA DE SOLUCIÓN
          ================================================================ */}
          {activeSection === 'propuesta' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 09</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Propuesta de Solución e Integración Operativa</h2>
                </div>
                <DataBadge type="complementario" />
              </div>

              {/* Diagrama interactivo de 7 pasos */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">9.1. Arquitectura de Gestión en 7 Etapas (Haz clic en cada etapa)</h3>

                <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
                  {[
                    { num: '1', title: 'Recopilación', detail: 'Obtención sincronizada de SOC, SOH, voltaje, corriente, potencia, temperatura interna del paquete, historial de mantenimiento y estado de catenaria por unidad.' },
                    { num: '2', title: 'Reconstrucción', detail: 'Aplicación de splines cúbicos para reconstruir perfiles continuos de potencia a partir de muestreos discretos, verificando que no existan oscilaciones espurias.' },
                    { num: '3', title: 'Estimación Energía', detail: 'Aplicación de Simpson compuesto para calcular por separado energía descargada (Eb,desc), energía entrante (Eb,carga) y energía neta extraída.' },
                    { num: '4', title: 'Seguimiento SOH', detail: 'Aplicación de diferencias finitas (tasa local H′) y regresión no lineal para analizar la tendencia histórica de envejecimiento.' },
                    { num: '5', title: 'Predicción Umbral', detail: 'Aplicación de Newton-Raphson sobre el modelo validado para estimar cuándo se alcanzará un límite operativo definido (Hlim).' },
                    { num: '6', title: 'Evaluación Operativa', detail: 'Cálculo de energía utilizable (Edisp) y autonomía restante (Arestante) cuando se cuente con consumo específico comparable.' },
                    { num: '7', title: 'Toma Decisiones', detail: 'Generación de alertas revisables para inspección física, asignación de ruta y planeación presupuestaria de reemplazo.' }
                  ].map((st, idx) => (
                    <button
                      key={st.num}
                      onClick={() => setSelectedPipelineStep(idx)}
                      className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                        selectedPipelineStep === idx
                          ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                      }`}
                    >
                      <span className={`font-mono text-xs font-bold ${selectedPipelineStep === idx ? 'text-teal-100' : 'text-teal-600'}`}>
                        Paso 0{st.num}
                      </span>
                      <span className="font-bold text-xs mt-1 leading-tight">{st.title}</span>
                    </button>
                  ))}
                </div>

                {/* Detalle de la etapa seleccionada */}
                <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700">
                  <div className="text-xs font-mono text-teal-400 mb-1">
                    Etapa 0{selectedPipelineStep + 1} Seleccionada
                  </div>
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {[
                      '1. Recopilación de datos: Obtención de SOC, SOH, voltaje, corriente, potencia, temperatura interna del BMS, historial de mantenimiento y condiciones del recorrido.',
                      '2. Reconstrucción del comportamiento energético: Aplicación de splines cúbicos para reconstruir perfiles de potencia entre muestras discretas.',
                      '3. Estimación de energía: Aplicación de Simpson 1/3 compuesto para calcular la energía intercambiada con la batería (descarga vs carga).',
                      '4. Seguimiento del deterioro: Aplicación de diferencias finitas y regresión no lineal para analizar la evolución del SOH.',
                      '5. Predicción del umbral: Aplicación de Newton-Raphson para estimar cuándo podría alcanzarse un límite de capacidad definido.',
                      '6. Evaluación operativa: Estimación de energía disponible y autonomía restante, cuando se cuente con los datos necesarios.',
                      '7. Toma de decisiones: Generación de criterios para inspección, mantenimiento y planeación del reemplazo.'
                    ][selectedPipelineStep]}
                  </p>
                </div>
              </div>

              {/* Tabla de Decisiones (Cuadro 10) */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">9.2. Matriz de Decisiones para Operación y Mantenimiento (Cuadro 10)</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-slate-900 text-white">
                      <tr>
                        <th className="py-3 px-4">Condición</th>
                        <th className="py-3 px-4">Interpretación</th>
                        <th className="py-3 px-4">Acción Propuesta</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-emerald-50/40">
                        <td className="py-3 px-4 font-bold text-emerald-900">A. Autonomía suficiente</td>
                        <td className="py-3 px-4 text-slate-700">La energía estimada cubre el requerimiento del tramo autónomo y su reserva.</td>
                        <td className="py-3 px-4 text-slate-800">Considerar la unidad para operación, sujeto a los demás controles técnicos.</td>
                      </tr>
                      <tr className="bg-amber-50/40">
                        <td className="py-3 px-4 font-bold text-amber-900">B. Autonomía cercana al límite</td>
                        <td className="py-3 px-4 text-slate-700">Reserva operativa reducida frente al recorrido previsto.</td>
                        <td className="py-3 px-4 text-slate-800">Revisar carga, reserva y tramo sin catenaria antes de asignar.</td>
                      </tr>
                      <tr className="bg-orange-50/40">
                        <td className="py-3 px-4 font-bold text-orange-900">C. Deterioro acelerado</td>
                        <td className="py-3 px-4 text-slate-700">Pérdida de SOH (diferencias finitas) mayor a la tendencia esperada.</td>
                        <td className="py-3 px-4 text-slate-800">Priorizar inspección física y verificar protocolo de prueba de capacidad.</td>
                      </tr>
                      <tr className="bg-rose-50/40">
                        <td className="py-3 px-4 font-bold text-rose-900">D. Próximo al umbral</td>
                        <td className="py-3 px-4 text-slate-700">El modelo (Newton-Raphson) estima un cruce próximo de H<sub>lim</sub>.</td>
                        <td className="py-3 px-4 text-slate-800">Programar evaluación y planear presupuesto de reemplazo (no retirar automáticamente).</td>
                      </tr>
                      <tr className="bg-slate-100">
                        <td className="py-3 px-4 font-bold text-slate-900">E. Datos insuficientes</td>
                        <td className="py-3 px-4 text-slate-700">No existe estimación confiable (señales faltantes o sin sincronizar).</td>
                        <td className="py-3 px-4 text-slate-800">Obtener mediciones y revisar sensores antes de recomendar acción.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950">
                  <strong>Aclaración institucional:</strong> Esta matriz constituye una propuesta metodológica académica y no un sistema actualmente implementado en el Servicio de Transportes Eléctricos (STE).
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 10: ALTERNATIVAS EVALUADAS
          ================================================================ */}
          {activeSection === 'alternativas' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 10</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Alternativas Evaluadas</h2>
                </div>
                <DataBadge type="complementario" />
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <p className="text-slate-700 leading-relaxed">
                  Ante el problema de autonomía y deterioro de baterías surgen soluciones aparentemente más directas: cambiar la batería por otra tecnología, convertir el trolebús en híbrido o instalar más capacidad. Aquí se analiza cada una y por qué <strong>ninguna sustituye</strong> a la gestión numérica propuesta.
                </p>
                <div className="p-4 bg-sky-50 border-l-4 border-sky-600 rounded-r-xl text-sm text-sky-950">
                  <strong>Idea clave:</strong> todas las alternativas siguen dependiendo de una batería que pierde capacidad con el tiempo, y todas necesitan conocer el consumo real y el SOH para decidirse bien. Esa información es precisamente la que produce nuestra metodología.
                </div>
              </div>

              {/* Selector de alternativas */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">10.1. Análisis de cada alternativa (haz clic para ver el detalle)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {ALTERNATIVAS.map((alt) => {
                    const IconComp = alt.icon;
                    const active = selectedAlt === alt.id;
                    return (
                      <button
                        key={alt.id}
                        onClick={() => setSelectedAlt(alt.id)}
                        className={`p-3 rounded-xl border text-left transition flex flex-col gap-2 ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                        }`}
                      >
                        <IconComp className={`w-5 h-5 ${active ? 'text-teal-400' : 'text-slate-500'}`} />
                        <span className="font-bold text-xs sm:text-sm leading-tight">{alt.title}</span>
                        <span className={`text-[11px] leading-snug ${active ? 'text-slate-300' : 'text-slate-500'}`}>{alt.sub}</span>
                      </button>
                    );
                  })}
                </div>

                {(() => {
                  const alt = ALTERNATIVAS.find((a) => a.id === selectedAlt) || ALTERNATIVAS[0];
                  return (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">¿En qué consiste?</span>
                        {alt.idea}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Lo que ofrece</span>
                          </div>
                          <ul className="space-y-1.5 text-sm text-emerald-950">
                            {alt.ventajas.map((v, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-emerald-600 font-bold">+</span>
                                <span>{v}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                          <div className="flex items-center gap-2 text-rose-900 font-bold text-sm mb-2">
                            <AlertTriangle className="w-4 h-4 text-rose-600" />
                            <span>Por qué no es mejor que la propuesta</span>
                          </div>
                          <ul className="space-y-1.5 text-sm text-rose-950">
                            {alt.contras.map((c, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-rose-600 font-bold">−</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700 flex items-start gap-3">
                        <Scale className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 block mb-1">Frente a nuestra propuesta</span>
                          <p className="text-sm text-slate-100 leading-relaxed">{alt.relacion}</p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Matriz comparativa */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900">10.2. Comparación cualitativa</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-slate-900 text-white">
                      <tr>
                        <th className="py-3 px-3 font-semibold">Criterio</th>
                        {MATRIZ_ALTERNATIVAS.columnas.map((col, ci) => (
                          <th key={col} className={`py-3 px-3 font-semibold ${ci === 0 ? 'bg-teal-700' : ''}`}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {MATRIZ_ALTERNATIVAS.filas.map((fila) => (
                        <tr key={fila.criterio}>
                          <td className="py-2.5 px-3 font-semibold text-slate-800 bg-slate-50">{fila.criterio}</td>
                          {fila.valores.map(([txt, nivel], ci) => (
                            <td key={ci} className={`py-2.5 px-3 ${ci === 0 ? 'bg-teal-50/60' : ''}`}>
                              <span
                                className={`inline-block px-2 py-0.5 rounded-md text-xs font-medium border ${
                                  nivel === 'bueno'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : nivel === 'medio'
                                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                                    : 'bg-rose-50 text-rose-800 border-rose-200'
                                }`}
                              >
                                {txt}
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500">
                  Valoración cualitativa basada en características generales de cada tecnología. No son costos ni mediciones del STE; una comparación económica formal requeriría cotizaciones y datos de operación reales.
                </p>
              </div>

              {/* Conclusión de la sección */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-3">
                <h3 className="text-lg font-bold text-teal-300">10.3. ¿Por qué elegir la gestión numérica?</h3>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Ataca la causa:</strong> el problema no es solo la batería, sino no saber cuánta energía y vida útil le quedan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Menor costo y menor riesgo:</strong> trabaja con la flota y la infraestructura actuales, sin modificar las unidades.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Cero emisiones adicionales:</strong> mantiene el carácter eléctrico del sistema, alineado con los ODS 7.3 y 11.2.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">No es excluyente:</strong> si en el futuro se cambia la química o la capacidad, la misma metodología se aplica a la nueva batería, y sus datos ayudan a justificar ese cambio.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 11: LIMITACIONES E INFORMACIÓN PENDIENTE
          ================================================================ */}
          {activeSection === 'limitaciones' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 11 · Rigor Científico</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Limitaciones e Información Pendiente</h2>
              </div>

              {/* 8 Limitaciones del proyecto */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Brechas de Información Identificadas en el Estudio</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {[
                    '1. Ausencia de telemetría real de batería (potencia, SOC y estado de catenaria).',
                    '2. Falta de registros sincronizados de voltaje y corriente en terminales.',
                    '3. Ausencia de mediciones repetidas de SOH de una unidad identificada.',
                    '4. Falta de ocupación observada por parada y viaje (solo afluencia diaria de toda la línea), y el número de unidades de la Línea 8 no está publicado: se estima en ≈6.',
                    '5. Falta de perfiles medidos de velocidad y aceleración del recorrido.',
                    '6. Falta de temperatura interna del paquete de baterías (solo TempAmb regional).',
                    '7. Falta de historial de mantenimiento vinculado con cada paquete instalado.',
                    '8. Falta de calibración de parámetros físicos del modelo mecánico y auxiliar.'
                  ].map((lim, i) => (
                    <div key={i} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 text-amber-950 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{lim}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparación de Honestidad Científica */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                  <h4 className="font-bold text-emerald-900 text-sm mb-2">Lo que ya se demuestra matemáticamente</h4>
                  <ul className="space-y-2 text-xs text-emerald-950">
                    <li>• Reproducibilidad exacta de los 5 métodos numéricos (spline, Simpson 33.75 kWh, ajuste k=0.204099, diferencias finitas y raíz 5.383 años).</li>
                    <li>• Descriptivos auditados de afluencia (165,641.965) y temperaturas CONAGUA sin imputación falsa.</li>
                    <li>• Coherencia lógica del flujo computacional propuesto.</li>
                  </ul>
                </div>

                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5">
                  <h4 className="font-bold text-sky-900 text-sm mb-2">Lo que podría estimarse con datos adicionales</h4>
                  <ul className="space-y-2 text-xs text-sky-950">
                    <li>• Consumo real (kWh/km) exclusivo de batería por tramo autónomo.</li>
                    <li>• Fracción confirmada de energía regenerativa frente a alimentación de catenaria.</li>
                    <li>• Curvas de degradación multivariadas (incluyendo temperatura de celda y profundidad de descarga) con intervalos de confianza.</li>
                  </ul>
                </div>

                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5">
                  <h4 className="font-bold text-rose-900 text-sm mb-2">Lo que todavía no puede afirmarse</h4>
                  <ul className="space-y-2 text-xs text-rose-950">
                    <li>• No puede afirmarse cuál es el consumo real ni la autonomía actual de los trolebuses de la Línea 8.</li>
                    <li>• No puede fijarse una fecha real de reemplazo de baterías (5.383 años es sintético).</li>
                    <li>• No se cuantifican ahorros económicos ni reducción de interrupciones en la flota.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 12: CONCLUSIONES
          ================================================================ */}
          {activeSection === 'conclusiones' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 12</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Conclusiones del Proyecto</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-teal-800 mb-2">1. Aportaciones de los Métodos Numéricos</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Permiten articular una cadena cuantitativa trazable: los splines cúbicos reconstruyen señales discretas, Simpson integra energía, las diferencias finitas detectan cambios locales de salud, la regresión no lineal modela tendencias globales y Newton-Raphson localiza umbrales operativos.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-sky-800 mb-2">2. Resultados Verificados</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Se auditaron 57 registros de afluencia de Línea 8 (165,641.965) y 3 estaciones CONAGUA. En el bloque numérico se verificaron 33.75 kWh de descarga sintética, un remanente de 48.57 kWh bajo supuestos explícitos, k = 0.204099 año⁻¹ y cruce de umbral a 5.382732 años.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-indigo-800 mb-2">3. Utilidad Potencial para la Gestión</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    La matriz de decisión conecta los indicadores numéricos con acciones revisables de operación y mantenimiento preventivo, evitando confundir estados temporales de carga (SOC) con degradación permanente (SOH).
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-amber-800 mb-2">4. Requerimientos para Implementación Real</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Para llevar esta metodología a la flota real del STE se requiere instrumentar telemetría sincronizada por unidad (BMS, tracción, GPS, catenaria), temperatura interna del paquete y pruebas periódicas estandarizadas de capacidad.
                  </p>
                </div>
              </div>

              {/* Idea Central de Cierre */}
              <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-lg text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 mx-auto">
                  <BatteryCharging className="w-6 h-6" />
                </div>
                <blockquote className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-100 max-w-3xl mx-auto">
                  «Los métodos numéricos permiten construir una metodología de apoyo para estimar el comportamiento energético, analizar el deterioro de las baterías y generar criterios para mejorar la planeación del mantenimiento y reemplazo de los trolebuses».
                </blockquote>
              </div>
            </div>
          )}

          {/* ================================================================
              SECCIÓN 13: REFERENCIAS BIBLIOGRÁFICAS
          ================================================================ */}
          {activeSection === 'referencias' && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Sección 13</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Referencias Documentales y Bibliográficas</h2>
                <p className="text-xs text-slate-500 mt-1">Fuentes exactas consignadas en el documento original del proyecto.</p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-200">
                {[
                  {
                    id: '[1]',
                    text: 'Chapra, S. C. y Canale, R. P. Métodos numéricos para ingenieros. Quinta edición. McGraw-Hill, 2007.',
                    url: null
                  },
                  {
                    id: '[2]',
                    text: 'Servicio de Transportes Eléctricos de la Ciudad de México. Línea 8 / Circuito Politécnico y relación de paradas (publicado también como Línea CP).',
                    url: 'https://www.ste.cdmx.gob.mx/linea-8'
                  },
                  {
                    id: '[3]',
                    text: 'Servicio de Transportes Eléctricos de la Ciudad de México. Trolebús de nueva generación Yutong: ficha técnica del modelo ZK5120C-2020.',
                    url: 'https://www.ste.cdmx.gob.mx/storage/app/media/Licitacion%20PpAT/ste-nuevo-trolebas-ejecutivo.pdf'
                  },
                  {
                    id: '[4]',
                    text: 'Gobierno de la Ciudad de México. Afluencia diaria del Servicio de Transportes Eléctricos. Copia recibida 48fdccd2-f910-4328-2018-df25b6a05b0b.csv.',
                    url: null
                  },
                  {
                    id: '[5]',
                    text: 'Secretaría del Medio Ambiente de la Ciudad de México (SEDEMA). Bases de datos de la Red de Meteorología y Radiación Solar (REDMET): especificaciones de temperatura (TMP).',
                    url: 'https://aire.cdmx.gob.mx/descargas/datos/excel/REDMETxls.pdf'
                  },
                  {
                    id: '[6]',
                    text: 'Servicio Meteorológico Nacional. Glosario de términos meteorológicos: temperatura ambiente, máxima y mínima.',
                    url: 'https://smn.conagua.gob.mx/es/smn/glosario'
                  },
                  {
                    id: '[7–9]',
                    text: 'Comisión Nacional del Agua (CONAGUA). Datos históricos climatológicos diarios: estaciones CEADF (Campamento Amealco), GCNDF (km 6+250 Gran Canal) y SJADF (San Juan de Aragón). Portal SIH.',
                    url: 'https://sih.conagua.gob.mx/climas.html'
                  },
                  {
                    id: '[10]',
                    text: 'Secretaría del Medio Ambiente de la Ciudad de México, REDMET. Archivo 2026TMP.xls (contenido y cobertura no auditados en el procesamiento).',
                    url: null
                  },
                  {
                    id: '[13]',
                    text: 'Servicio de Transportes Eléctricos de la Ciudad de México. Ficha de la Línea 8: longitud de 11 km y horario de servicio (lunes a sábado 05:00–00:00 h; domingo 06:00–23:30 h). Consultado el 7 de diciembre de 2026.',
                    url: 'https://www.ste.cdmx.gob.mx/linea-8'
                  },
                  {
                    id: '[14]',
                    text: 'Transit. Trolebús 8 de STE (Circuito Politécnico): salidas cada 8 minutos, 47 paradas y recorrido de ≈42 min (horario programado). Consultado el 7 de diciembre de 2026.',
                    url: 'https://transitapp.com/es/region/mexico-city/ste/troleb%C3%BAs-8'
                  },
                  {
                    id: '[15]',
                    text: 'Moovit. Ruta L8 Trolebús (Terminal Zacatenco): línea circular de ≈43 min. Consultado el 7 de diciembre de 2026.',
                    url: 'https://moovitapp.com/index/es-419/transporte_p%C3%BAblico-line-l8-Ciudad_de_Mexico-822-10388-21543224-0'
                  },
                  {
                    id: '[11–12]',
                    text: 'Naciones Unidas. Objetivos de Desarrollo Sostenible: Objetivo 7 (Meta 7.3) y Objetivo 11 (Meta 11.2).',
                    url: 'https://sdgs.un.org/goals'
                  }
                ].map((ref) => (
                  <div key={ref.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-bold text-teal-700 shrink-0">{ref.id}</span>
                      <span className="text-slate-700">{ref.text}</span>
                    </div>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200 self-start sm:self-center"
                      >
                        <span>Enlace institucional</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BARRA INFERIOR DE NAVEGACIÓN (ANTERIOR / SIGUIENTE / INICIO) */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => currentIdx > 0 && navigateTo(SECTIONS[currentIdx - 1].id)}
              disabled={currentIdx === 0}
              className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 border transition ${
                currentIdx === 0
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100 shadow-sm'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{currentIdx > 0 ? `Anterior: ${SECTIONS[currentIdx - 1].short}` : 'Inicio'}</span>
            </button>

            <button
              onClick={() => navigateTo('inicio')}
              className="px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition"
            >
              Volver a Portada
            </button>

            <button
              onClick={() => currentIdx < SECTIONS.length - 1 && navigateTo(SECTIONS[currentIdx + 1].id)}
              disabled={currentIdx === SECTIONS.length - 1}
              className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 transition ${
                currentIdx === SECTIONS.length - 1
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
              }`}
            >
              <span>{currentIdx < SECTIONS.length - 1 ? `Siguiente: ${SECTIONS[currentIdx + 1].short}` : 'Fin de presentación'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}