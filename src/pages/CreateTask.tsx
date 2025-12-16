import React, { useState } from 'react';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonList, IonPage, IonTitle, IonToolbar, IonText } from '@ionic/react';
import { takePhoto, getCurrentLocation } from '../services/device';
import { useTasks } from '../contexts/TaskContext';
import { useHistory } from 'react-router-dom';

export default function CreateTask() {
  const { addTask } = useTasks();
  const history = useHistory();
  const [title, setTitle] = useState('');
  const [photo, setPhoto] = useState<string | undefined>();
  const [loc, setLoc] = useState<{ lat: number; lng: number } | undefined>();
  const [error, setError] = useState<string | null>(null);

  async function onPhoto() {
    try {
      const p = await takePhoto();
      setPhoto(p);
    } catch (e: any) {
      setError(e?.message ?? 'No se pudo capturar imagen');
    }
  }

  async function onLocation() {
    try {
      const l = await getCurrentLocation();
      setLoc(l);
    } catch (e: any) {
      setError(e?.message ?? 'No se pudo obtener ubicación');
    }
  }

  async function onSave() {
    setError(null);
    if (!title.trim()) {
      setError('El título es obligatorio');
      return;
    }
    await addTask(title.trim(), photo, loc);
    history.replace('/tasks');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Nueva tarea</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonInput label="Título" labelPlacement="stacked" value={title} onIonChange={(e) => setTitle(e.detail.value ?? '')} />
          </IonItem>
        </IonList>

        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <IonButton onClick={onPhoto}>Capturar foto</IonButton>
          <IonButton onClick={onLocation}>Obtener GPS</IonButton>
        </div>

        {photo ? <IonText><p>📷 Foto OK</p></IonText> : null}
        {loc ? <IonText><p>📍 {loc.lat.toFixed(5)}, {loc.lng.toFixed(5)}</p></IonText> : null}

        {error ? <IonText color="danger"><p>{error}</p></IonText> : null}

        <IonButton expand="block" style={{ marginTop: 16 }} onClick={onSave}>Guardar</IonButton>
      </IonContent>
    </IonPage>
  );
}
