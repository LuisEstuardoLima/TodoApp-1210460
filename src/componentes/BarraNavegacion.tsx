import { IonFooter, IonIcon, IonToolbar } from '@ionic/react';
import { addCircle, homeOutline, listOutline } from 'ionicons/icons';

export type Seccion = 'inicio' | 'lista' | 'agregar';

interface Props {
  activa: Seccion;
  pendientes: number;
  alCambiar: (seccion: Seccion) => void;
}

const OPCIONES: { seccion: Seccion; texto: string; icono: string }[] = [
  { seccion: 'inicio', texto: 'Inicio', icono: homeOutline },
  { seccion: 'lista', texto: 'Tareas', icono: listOutline },
  { seccion: 'agregar', texto: 'Agregar', icono: addCircle }
];

/* Barra inferior para moverse entre Inicio, Tareas y Agregar */
const BarraNavegacion: React.FC<Props> = ({ activa, pendientes, alCambiar }) => (
  <IonFooter className="barra">
    <IonToolbar>
      <nav className="barra-opciones">
        {OPCIONES.map((o) => (
          <button
            key={o.seccion}
            type="button"
            className={`barra-boton ${activa === o.seccion ? 'activa' : ''}`}
            aria-current={activa === o.seccion ? 'page' : undefined}
            onClick={() => alCambiar(o.seccion)}
          >
            <span className="barra-icono">
              <IonIcon icon={o.icono} aria-hidden="true" />
              {o.seccion === 'lista' && pendientes > 0 && (
                <span className="barra-contador">{pendientes}</span>
              )}
            </span>
            {o.texto}
          </button>
        ))}
      </nav>
    </IonToolbar>
  </IonFooter>
);

export default BarraNavegacion;
