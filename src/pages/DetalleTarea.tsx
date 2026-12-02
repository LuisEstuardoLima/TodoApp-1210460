import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonAlert
} from '@ionic/react';
import { arrowBack, checkmarkCircle, refresh, trashOutline } from 'ionicons/icons';
import ChipTipo from '../componentes/ChipTipo';
import { Tarea, formatearFecha } from '../datos/tareas';

interface Props {
  tarea?: Tarea;
  alRegresar: () => void;
  alAlternar: (id: string) => void;
  alEliminar: (id: string) => void;
}

/* Detalle de una tarea: titulo, descripcion, tipo y estado de completado */
const DetalleTarea: React.FC<Props> = ({ tarea, alRegresar, alAlternar, alEliminar }) => {
  const [confirmar] = useIonAlert();

  const pedirEliminar = (t: Tarea) =>
    confirmar({
      header: '¿Eliminar tarea?',
      message: `"${t.nombre}" se eliminará de tu lista.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => alEliminar(t.id) }
      ]
    });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonButton onClick={alRegresar} aria-label="Regresar">
              <IonIcon slot="icon-only" icon={arrowBack} />
            </IonButton>
          </IonButtons>
          <IonTitle>Detalle de tarea</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {!tarea ? (
          <div className="vacio">
            <p>La tarea ya no existe.</p>
            <IonButton onClick={alRegresar}>Regresar</IonButton>
          </div>
        ) : (
          <>
            <section className="tarjeta detalle">
              <div className="detalle-cabecera">
                <ChipTipo tipo={tarea.tipo} />
                <span className={`estado ${tarea.completada ? 'estado-hecha' : 'estado-pendiente'}`}>
                  {tarea.completada ? 'Completada' : 'Pendiente'}
                </span>
              </div>

              <h1 className="detalle-titulo">{tarea.nombre}</h1>

              <h2 className="detalle-subtitulo">Descripción</h2>
              <p className={`detalle-descripcion ${tarea.descripcion === '' ? 'sin-dato' : ''}`}>
                {tarea.descripcion !== '' ? tarea.descripcion : 'Sin descripción'}
              </p>

              <dl className="detalle-fechas">
                <dt>Creada</dt>
                <dd>{formatearFecha(tarea.creada)}</dd>
                {tarea.completada && tarea.completadaEl && (
                  <>
                    <dt>Completada</dt>
                    <dd>{formatearFecha(tarea.completadaEl)}</dd>
                  </>
                )}
              </dl>
            </section>

            <IonButton
              expand="block"
              className="boton-principal"
              color={tarea.completada ? 'medium' : 'success'}
              onClick={() => alAlternar(tarea.id)}
            >
              <IonIcon slot="start" icon={tarea.completada ? refresh : checkmarkCircle} />
              {tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
            </IonButton>

            <IonButton expand="block" fill="outline" color="danger" onClick={() => pedirEliminar(tarea)}>
              <IonIcon slot="start" icon={trashOutline} />
              Eliminar tarea
            </IonButton>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default DetalleTarea;
