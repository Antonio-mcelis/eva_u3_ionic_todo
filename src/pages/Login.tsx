import React, { useState } from 'react';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonList, IonPage, IonTitle, IonToolbar, IonText } from '@ionic/react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useHistory } from 'react-router-dom';

export default function Login() {
  const { login, loginWithGithub } = useAuth();
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit() {
    setError(null);
    try {
      await login(email.trim(), pass);
      history.replace('/tasks');
    } catch (e: any) {
      setError(e?.message ?? 'Error al iniciar sesión');
    }
  }

  async function onGithubLogin() {
    setError(null);
    try {
      await loginWithGithub();
      history.replace('/tasks');
    } catch (e: any) {
      setError(e?.message ?? 'Error al iniciar sesión con GitHub');
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ingresar</IonTitle>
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

        <IonButton expand="block" onClick={onSubmit}>Entrar</IonButton>

        <IonButton expand="block" fill="outline" onClick={onGithubLogin} style={{ marginTop: 16 }}>
          Iniciar sesión con GitHub
        </IonButton>

        <p style={{ marginTop: 16 }}>
          ¿No tienes cuenta? <Link to="/register">Registrarse</Link>
        </p>
      </IonContent>
    </IonPage>
  );
}
