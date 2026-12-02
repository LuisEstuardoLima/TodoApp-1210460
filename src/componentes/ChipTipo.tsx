import { IonIcon } from '@ionic/react';
import { briefcaseOutline, homeOutline, storefrontOutline } from 'ionicons/icons';
import { TipoTarea, etiquetaTipo } from '../datos/tareas';

export const ICONO_TIPO: Record<TipoTarea, string> = {
  trabajo: briefcaseOutline,
  casa: homeOutline,
  negocios: storefrontOutline
};

/* Etiqueta de color que identifica el tipo de tarea */
const ChipTipo: React.FC<{ tipo: TipoTarea }> = ({ tipo }) => (
  <span className={`chip-tipo chip-${tipo}`}>
    <IonIcon icon={ICONO_TIPO[tipo]} aria-hidden="true" />
    {etiquetaTipo(tipo)}
  </span>
);

export default ChipTipo;
