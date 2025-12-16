import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { UserProfile } from '../types';

// Firebase (se mantiene, pero lo usaremos solo si está habilitado)
import { auth, githubProvider } from '../services/firebase';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from 'firebase/auth';

// ✅ Modo demo: ponlo en true para EVU3 si no tienes cuenta/Firebase listo
const DEMO_AUTH = true;

type AuthState = {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGithub: () => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (DEMO_AUTH) {
    setLoading(false);
    return;
  }

  const unsub = onAuthStateChanged(auth, (u) => {
    if (u?.uid && u.email) setUser({ uid: u.uid, email: u.email });
    else setUser(null);
    setLoading(false);
  });
  return () => unsub();
}, []);


  const value = useMemo<AuthState>(() => ({
    user,
    loading,

   login: async (email, password) => {
  if (DEMO_AUTH) {
    setUser({ uid: 'demo-uid', email });
    return;
  }
  await signInWithEmailAndPassword(auth, email, password);
},

   loginWithGithub: async () => {
  if (DEMO_AUTH) {
    setUser({ uid: 'demo-github-uid', email: 'github@example.com' });
    return;
  }
  const result = await signInWithPopup(auth, githubProvider);
  // User is signed in, result.user contains the user info
},

    register: async (email, password) => {
  if (DEMO_AUTH) {
    setUser({ uid: 'demo-uid', email });
    return;
  }
  await createUserWithEmailAndPassword(auth, email, password);
},


   logout: async () => {
  if (DEMO_AUTH) {
    setUser(null);
    return;
  }
  await signOut(auth);
},
  }), [user, loading]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return v;
}
