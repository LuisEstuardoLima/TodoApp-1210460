import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonLabel,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTextarea,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { checkmark } from 'ionicons/icons';
import { ICONO_TIPO } from '../componentes/ChipTipo';
import { TIPOS, TipoTarea } from '../datos/tareas';

interface Props {
  alGuardar: (nombre: string, descripcion: string, tipo: TipoTarea) => void;
  alCancelar: () => void;
}

/* Formulario para agregar una tarea: nombre, descripcion y tipo */
const AgregarTarea: React.FC<Props> = ({ alGuardar, alCancelar }) => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [tipo, setTipo] = useState<TipoTarea>('trabajo');
  const [intento, setIntento] = useState(false);

  const nombreValido = nombre.trim() !== '';

  const guardar = (e: React.FormEvent) => {
    e.preventDefault();
    setIntento(true);
    if (!nombreValido) return;
    alGuardar(nombre, descripcion, tipo);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Agregar tarea</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <form onSubmit={guardar} noValidate className="formulario">
          <IonInput
            label="Nombre de la tarea *"
            labelPlacement="stacked"
            fill="outline"
            placeholder="Ej. Preparar informe mensual"
            maxlength={60}
            counter
            value={nombre}
            onIonInput={(e) => setNombre(String(e.detail.value ?? ''))}
            className={intento && !nombreValido ? 'ion-invalid ion-touched' : ''}
            errorText="Escribe un nombre para la tarea"
          />

          <IonTextarea
            label="Descripción"
            labelPlacement="stacked"
            fill="outline"
            placeholder="Detalles, pasos o notas de la tarea"
            maxlength={300}
            counter
            autoGrow
            rows={4}
            value={descripcion}
            onIonInput={(e) => setDescripcion(String(e.detail.value ?? ''))}
          />

          <div className="campo-tipo">
            <span className="campo-etiqueta">Tipo de tarea</span>
            <IonSegment value={tipo} onIonChange={(e) => setTipo(e.detail.value as TipoTarea)}>
              {TIPOS.map((t) => (
                <IonSegmentButton key={t.valor} value={t.valor} layout="icon-top">
                  <IonIcon icon={ICONO_TIPO[t.valor]} />
                  <IonLabel>{t.etiqueta}</IonLabel>
                </IonSegmentButton>
              ))}
            </IonSegment>
          </div>

          <IonButton type="submit" expand="block" className="boton-principal">
            <IonIcon slot="start" icon={checkmark} />
            Guardar tarea
          </IonButton>
          <IonButton type="button" expand="block" fill="clear" color="medium" onClick={alCancelar}>
            Cancelar
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default AgregarTarea;
