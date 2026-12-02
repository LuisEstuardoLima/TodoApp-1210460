import { useCallback, useEffect, useRef, useState } from 'react';
import { IonApp, setupIonicReact, useIonToast } from '@ionic/react';
import { App as CapApp } from '@capacitor/app';
import Inicio from './pages/Inicio';
import ListaTareas from './pages/ListaTareas';
import AgregarTarea from './pages/AgregarTarea';
import DetalleTarea from './pages/DetalleTarea';
import BarraNavegacion, { Seccion } from './componentes/BarraNavegacion';
import { Tarea, TipoTarea, cargarTareas, guardarTareas, nuevaTarea } from './datos/tareas';

/* Estilos base de Ionic */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Tema y estilos de la app */
import './theme/variables.css';
import './theme/app.css';

setupIonicReact({ mode: 'md' });

type Pantalla =
  | { nombre: Seccion }
  | { nombre: 'detalle'; id: string; origen: Seccion };

const App: React.FC = () => {
  const [tareas, setTareas] = useState<Tarea[]>(cargarTareas);
  const [pantalla, setPantalla] = useState<Pantalla>({ nombre: 'inicio' });
  const [mostrarToast] = useIonToast();

  // Cada cambio en la lista se guarda en el dispositivo
  useEffect(() => {
    guardarTareas(tareas);
  }, [tareas]);

  const pendientes = tareas.filter((t) => !t.completada).length;

  /* ---------- Acciones sobre las tareas ---------- */

  const agregar = (nombre: string, descripcion: string, tipo: TipoTarea) => {
    setTareas((lista) => [nuevaTarea(nombre, descripcion, tipo), ...lista]);
    mostrarToast({
      message: 'Tarea agregada',
      duration: 1800,
      color: 'success',
      position: 'bottom',
      positionAnchor: 'barra-inferior'
    });
    setPantalla({ nombre: 'lista' });
  };

  const alternarCompletada = (id: string) => {
    setTareas((lista) =>
      lista.map((t) =>
        t.id === id
          ? {
              ...t,
              completada: !t.completada,
              completadaEl: t.completada ? undefined : new Date().toISOString()
            }
          : t
      )
    );
  };

  /* Elimina la tarea y ofrece "Deshacer" por unos segundos */
  const eliminar = (id: string) => {
    const indice = tareas.findIndex((t) => t.id === id);
    if (indice === -1) return;
    const eliminada = tareas[indice];
    setTareas((lista) => lista.filter((t) => t.id !== id));
    mostrarToast({
      message: `Se eliminó "${eliminada.nombre}"`,
      duration: 4000,
      cssClass: 'toast-deshacer',
      position: 'bottom',
      positionAnchor: 'barra-inferior',
      buttons: [
        {
          text: 'Deshacer',
          handler: () =>
            setTareas((lista) => {
              const copia = [...lista];
              copia.splice(Math.min(indice, copia.length), 0, eliminada);
              return copia;
            })
        }
      ]
    });
  };

  /* ---------- Navegacion ---------- */

  const irA = (seccion: Seccion) => setPantalla({ nombre: seccion });

  const verDetalle = (id: string) =>
    setPantalla((actual) => ({
      nombre: 'detalle',
      id,
      origen: actual.nombre === 'detalle' ? actual.origen : actual.nombre
    }));

  // Boton "atras" del telefono: desde el detalle o una seccion vuelve atras;
  // desde Inicio cierra la app.
  const pantallaRef = useRef(pantalla);
  pantallaRef.current = pantalla;

  const atras = useCallback(() => {
    const actual = pantallaRef.current;
    if (actual.nombre === 'detalle') setPantalla({ nombre: actual.origen });
    else if (actual.nombre !== 'inicio') setPantalla({ nombre: 'inicio' });
    else CapApp.exitApp().catch(() => undefined);
  }, []);

  useEffect(() => {
    const manejador = (ev: Event) => {
      (ev as CustomEvent).detail.register(10, atras);
    };
    document.addEventListener('ionBackButton', manejador);
    return () => document.removeEventListener('ionBackButton', manejador);
  }, [atras]);

  /* ---------- Pantallas ---------- */

  let contenido: React.ReactNode;
  if (pantalla.nombre === 'detalle') {
    const tarea = tareas.find((t) => t.id === pantalla.id);
    contenido = (
      <DetalleTarea
        tarea={tarea}
        alRegresar={() => setPantalla({ nombre: pantalla.origen })}
        alAlternar={alternarCompletada}
        alEliminar={(id) => {
          eliminar(id);
          setPantalla({ nombre: 'lista' });
        }}
      />
    );
  } else if (pantalla.nombre === 'lista') {
    contenido = (
      <ListaTareas
        tareas={tareas}
        alAlternar={alternarCompletada}
        alEliminar={eliminar}
        alVer={verDetalle}
        alAgregar={() => irA('agregar')}
      />
    );
  } else if (pantalla.nombre === 'agregar') {
    contenido = <AgregarTarea alGuardar={agregar} alCancelar={() => irA('lista')} />;
  } else {
    contenido = (
      <Inicio
        tareas={tareas}
        alVer={verDetalle}
        alIrALista={() => irA('lista')}
        alAgregar={() => irA('agregar')}
      />
    );
  }

  return (
    <IonApp>
      <div className="contenedor">
        <div className="contenedor-pantalla">{contenido}</div>
        {pantalla.nombre !== 'detalle' && (
          <div id="barra-inferior">
            <BarraNavegacion activa={pantalla.nombre} pendientes={pendientes} alCambiar={irA} />
          </div>
        )}
      </div>
    </IonApp>
  );
};

export default App;
