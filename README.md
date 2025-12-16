# EVU3 - TODO (Ionic React + Capacitor)

Este proyecto es una **nueva versión** basada conceptualmente en tu EVU2 (React Native/Expo) pero adaptada a la **Evaluación Unidad 3** que exige:
- Interacción con periféricos (Cámara + GPS) vía **Capacitor**.
- Integración con API externa (sincronizar + importar tareas).
- Almacenamiento local avanzado (offline).
- Autenticación robusta (Firebase Auth).
- Protección de datos (cifrado de almacenamiento local).
- Pruebas automatizadas (Jest) + base para Appium.

> Requisitos: Node.js LTS, Ionic CLI, Android Studio (emulador) / Xcode (simulador).

## 1) Instalación
```bash
npm install
```

## 2) Configuración Firebase
1. Crea un proyecto en Firebase.
2. Activa Authentication -> Email/Password.
3. Crea una Web App y copia tus credenciales en `src/services/firebase.ts`.

## 3) Ejecutar en navegador
```bash
npm run start
```

## 4) Ejecutar en Android (Emulador)
```bash
npm run cap:android
```

## 5) Variables de entorno (API externa)
Edita `src/services/api.ts`:
- `API_BASE_URL`: URL del backend (puede ser un mock local o un servicio real).

## 6) Pruebas
```bash
npm test
```

## 7) Appium (base)
En `e2e/appium/` hay una estructura inicial para levantar pruebas E2E (requiere instalación de Appium local).


## Swagger (API Mock para evidencias)

Este proyecto incluye un servidor mock con **Swagger UI** para que puedas dejar evidencia de pruebas con Swagger.

### Levantar Swagger UI

```bash
npm run swagger:install
npm run swagger:dev
```

Luego abre:
- http://localhost:4000/swagger

Endpoints disponibles (mock):
- POST /auth/login
- GET/POST /tasks
- PUT/DELETE /tasks/{id}

> Nota: el mock valida que envíes `Authorization: Bearer <token>` en /tasks.
