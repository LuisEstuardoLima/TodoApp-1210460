import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { add, checkmarkCircle, chevronForward, ellipseOutline, trashOutline } from 'ionicons/icons';
import ChipTipo from '../componentes/ChipTipo';
import { Tarea } from '../datos/tareas';

type Filtro = 'pendientes' | 'completadas' | 'todas';

interface Props {
  tareas: Tarea[];
  alAlternar: (id: string) => void;
  alEliminar: (id: string) => void;
  alVer: (id: string) => void;
  alAgregar: () => void;
}

/* Lista de tareas: marcar como completada, eliminar y abrir el detalle */
const ListaTareas: React.FC<Props> = ({ tareas, alAlternar, alEliminar, alVer, alAgregar }) => {
  const [filtro, setFiltro] = useState<Filtro>('pendientes');

  const pendientes = tareas.filter((t) => !t.completada).length;
  const completadas = tareas.length - pendientes;

  const visibles = tareas.filter((t) =>
    filtro === 'todas' ? true : filtro === 'pendientes' ? !t.completada : t.completada
  );

  const mensajeVacio =
    filtro === 'pendientes'
      ? tareas.length === 0
        ? 'No tienes tareas. Agrega una para comenzar.'
        : '¡Sin pendientes! Todas tus tareas están completadas.'
      : filtro === 'completadas'
        ? 'Todavía no has completado ninguna tarea.'
        : 'No tienes tareas registradas.';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tareas</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment
            className="filtro"
            value={filtro}
            onIonChange={(e) => setFiltro((e.detail.value as Filtro) ?? 'pendientes')}
          >
            <IonSegmentButton value="pendientes">
              <IonLabel>Pendientes ({pendientes})</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="completadas">
              <IonLabel>Hechas ({completadas})</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="todas">
              <IonLabel>Todas</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {visibles.length === 0 ? (
          <div className="vacio">
            <p>{mensajeVacio}</p>
            {filtro !== 'completadas' && (
              <IonButton onClick={alAgregar}>
                <IonIcon slot="start" icon={add} />
                Agregar tarea
              </IonButton>
            )}
          </div>
        ) : (
          <>
            <p className="ayuda">Toca el círculo para completar · desliza a la izquierda para eliminar</p>
            <IonList className="lista">
              {visibles.map((t) => (
                <IonItemSliding key={t.id}>
                  <IonItem lines="full" className={t.completada ? 'tarea-hecha' : ''}>
                    <IonButton
                      slot="start"
                      fill="clear"
                      className="boton-check"
                      aria-label={t.completada ? `Marcar "${t.nombre}" como pendiente` : `Marcar "${t.nombre}" como completada`}
                      onClick={() => alAlternar(t.id)}
                    >
                      <IonIcon
                        slot="icon-only"
                        icon={t.completada ? checkmarkCircle : ellipseOutline}
                        color={t.completada ? 'success' : 'medium'}
                      />
                    </IonButton>

                    <div
                      className="tarea-contenido"
                      role="button"
                      tabIndex={0}
                      onClick={() => alVer(t.id)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && alVer(t.id)}
                    >
                      <span className="tarea-nombre">{t.nombre}</span>
                      {t.descripcion !== '' && <span className="tarea-descripcion">{t.descripcion}</span>}
                      <ChipTipo tipo={t.tipo} />
                    </div>

                    <IonIcon slot="end" icon={chevronForward} color="medium" aria-hidden="true" />
                  </IonItem>

                  <IonItemOptions side="end">
                    <IonItemOption color="danger" expandable onClick={() => alEliminar(t.id)}>
                      <IonIcon slot="top" icon={trashOutline} />
                      Eliminar
                    </IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
              ))}
            </IonList>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default ListaTareas;
