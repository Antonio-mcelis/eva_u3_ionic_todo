import { Capacitor } from "@capacitor/core";

function getBaseUrl() {
  if (!Capacitor.isNativePlatform()) return "http://localhost:4000";

  const platform = Capacitor.getPlatform();
  if (platform === "android") return "http://10.0.2.2:4000";
  if (platform === "ios") return "http://localhost:4000";

  // dispositivo físico (ajusta si lo usas)
  return "http://192.168.100.39:4000";
}

const BASE_URL = getBaseUrl();

export async function apiGetTasks(token: string) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`GET /tasks failed (${res.status}) ${txt}`);
  }

  return res.json();
}

export async function apiCreateTask(token: string, payload: any) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`POST /tasks failed (${res.status}) ${txt}`);
  }

  return res.json();
}

// Alias usados por el contexto
export const importTasks = apiGetTasks;

// Sincroniza una tarea (tu OpenAPI NO soporta batch)
export async function syncTask(token: string, payload: any) {
  return apiCreateTask(token, payload);
}
