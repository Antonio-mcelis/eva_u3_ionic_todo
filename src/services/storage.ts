import { Preferences } from '@capacitor/preferences';
import type { Task } from '../types';
import { decryptJson, encryptJson } from './crypto';

const KEY_PREFIX = 'tasks_';

function keyFor(uid: string) {
  return `${KEY_PREFIX}${uid}`;
}

export async function loadTasks(uid: string, secret: string): Promise<Task[]> {
  const { value } = await Preferences.get({ key: keyFor(uid) });
  if (!value) return [];
  try {
    return decryptJson<Task[]>(value, secret);
  } catch {
    // fallback: por si estaban en texto plano en versiones anteriores
    return JSON.parse(value) as Task[];
  }
}

export async function saveTasks(uid: string, tasks: Task[], secret: string): Promise<void> {
  const encrypted = encryptJson(tasks, secret);
  await Preferences.set({ key: keyFor(uid), value: encrypted });
}
