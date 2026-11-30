
## 1. Prepara el equipo

- **Node.js 20.19.4 o superior.** Comprueba la versión con `node --version`.
- **PostgreSQL 17.** Inicia el servicio de PostgreSQL antes de arrancar el backend.

## 2. Revisa la conexión a PostgreSQL

.env.example

Crea un archivo `.env` en `backend` y añade `DB_PASSWORD=` seguido de la contraseña de tu instalación de PostgreSQL.

backend/package.json
backend/src/main.ts
backend/src/app.module.ts

## 3. Instala las dependencias

npm ci --prefer-offline --no-audit

## 4. Arranca el backend

npm run start:dev


Deja abierta la terminal del backend. 
Abre una **terminal nueva de Git Bash** y ejecuta este comando.

curl -f http://localhost:3000/salud

## 5. Implementa el caso de uso

npx --offline nest g module incidenciaMedida
npx --offline nest g service incidenciaMedida --no-spec
npx --offline nest g controller incidenciaMedida --no-spec

1. **Entities.** 
2. **Repositories.** 
3. **Services.** 
4. **Controllers.** 
5. **Pruebas con curl.** 
   curl -i http://localhost:3000/nombre-del-caso
   
