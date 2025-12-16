import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Task } from "../types";
import { loadTasks, saveTasks } from "../services/storage";
import { importTasks, syncTask } from "../services/api";
import { useAuth } from "./AuthContext";

// Secret derivado del uid (demo)
function secretFor(uid: string) {
  return `EVU3_${uid}_SECRET`;
}

type TaskState = {
  tasks: Task[];
  loading: boolean;
  addTask: (title: string, photoPath?: string, location?: { lat: number; lng: number }) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
  importFromApi: () => Promise<void>;
  syncPending: () => Promise<void>;
};

const Ctx = createContext<TaskState | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Token mock consistente para Swagger Mock API
  const MOCK_TOKEN = "mock-jwt-token";

  // cargar por usuario
  useEffect(() => {
    let mounted = true;

    async function load() {
      if (!user) {
        setTasks([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      const stored = await loadTasks(user.uid, secretFor(user.uid));
      if (mounted) setTasks(stored);
      setLoading(false);
    }

    load();
    return () => {
      mounted = false;
    };
  }, [user?.uid]);

  // persistir al cambiar
  useEffect(() => {
    if (!user) return;
    void saveTasks(user.uid, tasks, secretFor(user.uid));
  }, [tasks, user?.uid]);

  const value = useMemo<TaskState>(
    () => ({
      tasks,
      loading,

      addTask: async (title, photoPath, location) => {
        if (!user) throw new Error("No autenticado");
        const t: Task = {
          id: crypto.randomUUID(),
          title,
          completed: false,
          createdAt: new Date().toISOString(),
          photoPath,
          location,
          dirty: true,
        };
        setTasks((prev) => [t, ...prev]);
      },

      toggleTask: async (id) => {
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, completed: !t.completed, dirty: true } : t))
        );
      },

      removeTask: async (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      },

      // ✅ IMPORTAR: trae tareas del servidor y reemplaza la lista local
      importFromApi: async () => {
        if (!user) throw new Error("No autenticado");

        const imported = await importTasks(MOCK_TOKEN);

        const mapped: Task[] = (imported ?? []).map((it: any) => ({
          id: it.id?.toString() ?? crypto.randomUUID(),
          title: it.title,
          completed: !!it.done,
          createdAt: new Date().toISOString(),
          dirty: false,
          remoteId: it.id?.toString(),
          location:
            it.latitude != null && it.longitude != null
              ? { lat: it.latitude, lng: it.longitude }
              : undefined,
          photoPath: undefined,
        }));

        setTasks(mapped);
      },

      // ✅ SINCRONIZAR: sube SOLO tareas dirty como POST /tasks (una por una) y luego refresca
      syncPending: async () => {
        if (!user) throw new Error("No autenticado");

        let syncedCount = 0;

        // subimos solo dirty
        for (const t of tasks) {
          if (!t.dirty) continue;

          const payload = {
            title: t.title,
            done: !!t.completed,
            photoDataUrl: null,
            latitude: t.location?.lat ?? null,
            longitude: t.location?.lng ?? null,
          };

          const saved = await syncTask(MOCK_TOKEN, payload);
          syncedCount++;

          // marcamos como sincronizada localmente (sin esperar refresh)
          setTasks((prev) =>
            prev.map((x) =>
              x.id === t.id
                ? { ...x, remoteId: saved?.id?.toString() ?? x.remoteId, dirty: false }
                : x
            )
          );
        }

        // refresco final para que se vea lo del servidor en pantalla
        if (syncedCount > 0) {
          const imported = await importTasks(MOCK_TOKEN);
          const mapped: Task[] = (imported ?? []).map((it: any) => ({
            id: it.id?.toString() ?? crypto.randomUUID(),
            title: it.title,
            completed: !!it.done,
            createdAt: new Date().toISOString(),
            dirty: false,
            remoteId: it.id?.toString(),
            location:
              it.latitude != null && it.longitude != null
                ? { lat: it.latitude, lng: it.longitude }
                : undefined,
            photoPath: undefined,
          }));
          setTasks(mapped);
        }
      },
    }),
    [tasks, loading, user?.uid]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTasks() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTasks debe usarse dentro de TaskProvider");
  return v;
}
