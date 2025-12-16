import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Load OpenAPI spec
const openapiPath = path.join(__dirname, 'openapi.yaml');
const openapiDoc = YAML.parse(fs.readFileSync(openapiPath, 'utf8'));

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(openapiDoc));

// Simple in-memory storage (mock)
const db = {
  tasks: new Map(),
};

function nowIso() {
  return new Date().toISOString();
}

function makeId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

// Minimal bearer check (mock)
function requireAuth(req, res, next) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing Bearer token' });
  }
  next();
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'email y password son requeridos' });
  // token mock
  return res.json({ token: 'mock-jwt-token', user: { email } });
});

app.get('/tasks', requireAuth, (req, res) => {
  return res.json(Array.from(db.tasks.values()));
});

app.post('/tasks', requireAuth, (req, res) => {
  const { title, done = false, photoDataUrl = null, location = null } = req.body || {};
  if (!title) return res.status(400).json({ message: 'title es requerido' });
  const id = makeId();
  const task = { id, title, done: !!done, photoDataUrl, location, createdAt: nowIso(), updatedAt: nowIso() };
  db.tasks.set(id, task);
  return res.status(201).json(task);
});

app.get('/tasks/:id', requireAuth, (req, res) => {
  const task = db.tasks.get(req.params.id);
  if (!task) return res.status(404).json({ message: 'No encontrada' });
  return res.json(task);
});

app.put('/tasks/:id', requireAuth, (req, res) => {
  const existing = db.tasks.get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'No encontrada' });
  const { title = existing.title, done = existing.done, photoDataUrl = existing.photoDataUrl, location = existing.location } = req.body || {};
  const updated = { ...existing, title, done: !!done, photoDataUrl, location, updatedAt: nowIso() };
  db.tasks.set(existing.id, updated);
  return res.json(updated);
});

app.delete('/tasks/:id', requireAuth, (req, res) => {
  const existed = db.tasks.delete(req.params.id);
  if (!existed) return res.status(404).json({ message: 'No encontrada' });
  return res.status(204).send();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Mock API running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/swagger`);
});
