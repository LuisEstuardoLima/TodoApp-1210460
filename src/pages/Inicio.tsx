import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { add, checkmarkCircle, chevronForward, timeOutline } from 'ionicons/icons';
import ChipTipo, { ICONO_TIPO } from '../componentes/ChipTipo';
import { TIPOS, Tarea } from '../datos/tareas';

interface Props {
  tareas: Tarea[];
  alVer: (id: string) => void;
  alIrALista: () => void;
  alAgregar: () => void;
}

/* Pantalla de inicio: resumen de tareas pendientes y completadas */
const Inicio: React.FC<Props> = ({ tareas, alVer, alIrALista, alAgregar }) => {
  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.length - pendientes.length;
  const avance = tareas.length === 0 ? 0 : Math.round((completadas / tareas.length) * 100);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mis Tareas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <section className="resumen" aria-label="Resumen de tareas">
          <button type="button" className="resumen-tarjeta pendiente" onClick={alIrALista}>
            <IonIcon icon={timeOutline} aria-hidden="true" />
            <span className="resumen-numero">{pendientes.length}</span>
            <span className="resumen-texto">Pendientes</span>
          </button>
          <button type="button" className="resumen-tarjeta completada" onClick={alIrALista}>
            <IonIcon icon={checkmarkCircle} aria-hidden="true" />
            <span className="resumen-numero">{completadas}</span>
            <span className="resumen-texto">Completadas</span>
          </button>
        </section>

        <section className="tarjeta">
          <div className="avance-encabezado">
            <span>Avance general</span>
            <strong>{avance}%</strong>
          </div>
          <div
            className="avance-barra"
            role="progressbar"
            aria-valuenow={avance}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="avance-relleno" style={{ width: `${avance}%` }} />
          </div>
          <p className="avance-detalle">
            {tareas.length === 0
              ? 'Aún no tienes tareas registradas.'
              : `${completadas} de ${tareas.length} tareas completadas`}
          </p>
        </section>

        <section className="tarjeta">
          <h2 className="tarjeta-titulo">Pendientes por tipo</h2>
          <ul className="por-tipo">
            {TIPOS.map((t) => (
              <li key={t.valor} className={`por-tipo-fila tipo-${t.valor}`}>
                <IonIcon icon={ICONO_TIPO[t.valor]} aria-hidden="true" />
                <span>{t.etiqueta}</span>
                <strong>{pendientes.filter((p) => p.tipo === t.valor).length}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="tarjeta">
          <h2 className="tarjeta-titulo">Próximas pendientes</h2>
          {pendientes.length === 0 ? (
            <p className="vacio-texto">
              {tareas.length === 0 ? 'Agrega tu primera tarea para empezar.' : '¡Todo al día! No tienes pendientes.'}
            </p>
          ) : (
            <ul className="proximas">
              {pendientes.slice(0, 3).map((t) => (
                <li key={t.id}>
                  <button type="button" className="proxima" onClick={() => alVer(t.id)}>
                    <span className="proxima-texto">
                      <span className="proxima-nombre">{t.nombre}</span>
                      <ChipTipo tipo={t.tipo} />
                    </span>
                    <IonIcon icon={chevronForward} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pendientes.length > 3 && (
            <IonButton fill="clear" size="small" onClick={alIrALista}>
              Ver todas ({pendientes.length})
            </IonButton>
          )}
        </section>

        <IonButton expand="block" className="boton-principal" onClick={alAgregar}>
          <IonIcon slot="start" icon={add} />
          Agregar tarea
        </IonButton>

        <p className="firma">Luis Estuardo Lima · 1210460</p>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;
