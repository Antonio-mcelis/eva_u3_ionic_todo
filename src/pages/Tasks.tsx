import React, { useMemo, useState } from 'react';
import {
  IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonSegment, IonSegmentButton, IonLabel, IonList, IonFab, IonFabButton, IonIcon,
  IonRefresher, IonRefresherContent
} from '@ionic/react';
import { addOutline, cloudUploadOutline, downloadOutline, logOutOutline } from 'ionicons/icons';
import { useTasks } from '../contexts/TaskContext';
import { useAuth } from '../contexts/AuthContext';
import { TaskItem } from '../components/TaskItem';
import { useHistory } from 'react-router-dom';

type Filter = 'all' | 'pending' | 'done';

export default function Tasks() {
  const { tasks, toggleTask, removeTask, importFromApi, syncPending } = useTasks();
  const { logout } = useAuth();
  const history = useHistory();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    if (filter === 'done') return tasks.filter(t => t.completed);
    if (filter === 'pending') return tasks.filter(t => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const handleImport = async () => {
    try {
      await importFromApi();
      alert('✅ Importación OK');
    } catch (e: any) {
      console.error(e);
      alert('❌ Importar falló: ' + (e?.message ?? e));
    }
  };

  const handleSync = async () => {
    try {
      await syncPending();
      alert('✅ Sincronización OK');
    } catch (e: any) {
      console.error(e);
      alert('❌ Sincronizar falló: ' + (e?.message ?? e));
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mis tareas</IonTitle>
          <IonButton
            slot="end"
            fill="clear"
            onClick={async () => { await logout(); history.replace('/login'); }}
          >
            <IonIcon icon={logOutOutline} />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">

        <IonButton expand="block" onClick={() => history.push('/create')}>
          <IonIcon icon={addOutline} slot="start" />
          Nueva tarea
        </IonButton>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
          <IonButton size="small" onClick={handleImport}>
            <IonIcon icon={downloadOutline} slot="start" /> Importar
          </IonButton>
          <IonButton size="small" onClick={handleSync}>
            <IonIcon icon={cloudUploadOutline} slot="start" /> Sincronizar
          </IonButton>
        </div>

        <div style={{ marginTop: 12 }}>
          <IonSegment value={filter} onIonChange={(e) => setFilter(e.detail.value as Filter)}>
            <IonSegmentButton value="all"><IonLabel>Todas</IonLabel></IonSegmentButton>
            <IonSegmentButton value="pending"><IonLabel>Pendientes</IonLabel></IonSegmentButton>
            <IonSegmentButton value="done"><IonLabel>Completadas</IonLabel></IonSegmentButton>
          </IonSegment>
        </div>

        <IonRefresher
          slot="fixed"
          onIonRefresh={async (ev) => {
            await handleSync();
            ev.detail.complete();
          }}
        >
          <IonRefresherContent />
        </IonRefresher>

        <IonList>
          {filtered.map(t => (
            <TaskItem
              key={t.id}
              task={t}
              onToggle={() => toggleTask(t.id)}
              onRemove={() => removeTask(t.id)}
            />
          ))}
        </IonList>

        <IonFab
          slot="fixed"
          vertical="bottom"
          horizontal="end"
          style={{ marginBottom: 18, marginRight: 12, zIndex: 9999 }}
        >
          <IonFabButton onClick={() => history.push('/create')}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

      </IonContent>
    </IonPage>
  );
}
