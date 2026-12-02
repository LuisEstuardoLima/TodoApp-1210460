/* Modelo de datos y almacenamiento de las tareas */

export type TipoTarea = 'trabajo' | 'casa' | 'negocios';

export interface Tarea {
  id: string;
  nombre: string;
  descripcion: string;
  tipo: TipoTarea;
  completada: boolean;
  creada: string;        // fecha ISO
  completadaEl?: string; // fecha ISO
}

export const TIPOS: { valor: TipoTarea; etiqueta: string }[] = [
  { valor: 'trabajo', etiqueta: 'Trabajo' },
  { valor: 'casa', etiqueta: 'Casa' },
  { valor: 'negocios', etiqueta: 'Negocios' }
];

export function etiquetaTipo(tipo: TipoTarea): string {
  return TIPOS.find((t) => t.valor === tipo)?.etiqueta ?? tipo;
}

const CLAVE = 'todoapp.tareas';

/* Las tareas se guardan en el almacenamiento local del dispositivo,
   por lo que se conservan al cerrar y volver a abrir la app. */
export function cargarTareas(): Tarea[] {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (!texto) return [];
    const datos = JSON.parse(texto);
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

export function guardarTareas(tareas: Tarea[]): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(tareas));
  } catch {
    // Si el almacenamiento no esta disponible, la app sigue funcionando en memoria
  }
}

export function nuevaTarea(nombre: string, descripcion: string, tipo: TipoTarea): Tarea {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    tipo,
    completada: false,
    creada: new Date().toISOString()
  };
}

export function formatearFecha(iso?: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleString('es-GT', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}
