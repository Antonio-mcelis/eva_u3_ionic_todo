import { initializeApp } from 'firebase/app';
import { getAuth, GithubAuthProvider } from 'firebase/auth';

/**
 * REEMPLAZA ESTOS VALORES por los de tu Firebase Web App.
 * (Firebase Console -> Project Settings -> Your apps -> Web app)
 */
const firebaseConfig = {
  apiKey: 'REEMPLAZAR',
  authDomain: 'REEMPLAZAR',
  projectId: 'REEMPLAZAR',
  appId: 'REEMPLAZAR'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');
