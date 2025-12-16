import React, { useState } from 'react';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonList, IonPage, IonTitle, IonToolbar, IonText } from '@ionic/react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useHistory } from 'react-router-dom';

export default function Register() {
  const { register } = useAuth();
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit() {
    setError(null);
    try {
      await register(email.trim(), pass);
      history.replace('/tasks');
    } catch (e: any) {
      setError(e?.message ?? 'Error al registrarse');
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Registro</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonInput label="Email" labelPlacement="stacked" value={email} onIonChange={(e) => setEmail(e.detail.value ?? '')} />
          </IonItem>
          <IonItem>
            <IonInput label="Contraseña" labelPlacement="stacked" type="password" value={pass} onIonChange={(e) => setPass(e.detail.value ?? '')} />
          </IonItem>
        </IonList>

        {error ? <IonText color="danger"><p>{error}</p></IonText> : null}

        <IonButton expand="block" onClick={onSubmit}>Crear cuenta</IonButton>

        <p style={{ marginTop: 16 }}>
          ¿Ya tienes cuenta? <Link to="/login">Ingresar</Link>
        </p>
      </IonContent>
    </IonPage>
  );
}
