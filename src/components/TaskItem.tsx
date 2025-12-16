import React from 'react';
import { IonButton, IonIcon, IonItem, IonLabel, IonNote } from '@ionic/react';
import { trashOutline, checkmarkCircleOutline, ellipseOutline, imageOutline, navigateOutline } from 'ionicons/icons';
import type { Task } from '../types';

export function TaskItem({
  task,
  onToggle,
  onRemove
}: {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
}) {
  return (
    <IonItem>
      <IonLabel>
        <h2 style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</h2>
        <IonNote>
          {new Date(task.createdAt).toLocaleString()} {task.dirty ? '• pendiente sync' : ''}
        </IonNote>
        <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
          {task.photoPath ? <IonIcon icon={imageOutline} /> : null}
          {task.location ? <IonIcon icon={navigateOutline} /> : null}
        </div>
      </IonLabel>

      <IonButton fill="clear" onClick={onToggle} aria-label="toggle">
        <IonIcon icon={task.completed ? checkmarkCircleOutline : ellipseOutline} />
      </IonButton>
      <IonButton fill="clear" color="danger" onClick={onRemove} aria-label="remove">
        <IonIcon icon={trashOutline} />
      </IonButton>
    </IonItem>
  );
}
