# Instrucciones de Instalación y Configuración

## Paso 1: Prerrequisitos

Asegúrate de tener instalado:
- **Node.js 18+**: https://nodejs.org/
- **pnpm 8+**: `npm install -g pnpm`
- **Docker Desktop**: https://www.docker.com/products/docker-desktop/

## Paso 2: Clonar e Instalar

```bash
# Clonar el repositorio
git clone <tu-repositorio>
cd LevelIN

# Instalar todas las dependencias
pnpm install
```

## Paso 3: Configurar Variables de Entorno

### Backend (apps/api/.env)

Crea el archivo `apps/api/.env`:

```env
DATABASE_URL="postgresql://levelin:levelin123@localhost:5432/levelin_db"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="cambia-esto-por-algo-super-secreto-en-produccion"
JWT_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"
NODE_ENV="development"
PORT=4000
```

### Frontend (apps/web/.env.local)

Crea el archivo `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=otra-clave-secreta-diferente
```

## Paso 4: Iniciar Bases de Datos

```bash
# Iniciar PostgreSQL y Redis con Docker
docker-compose up -d

# Verificar que estén corriendo
docker ps
```

Deberías ver dos contenedores: `levelin-postgres` y `levelin-redis`

## Paso 5: Configurar Base de Datos

```bash
# Ir al directorio del backend
cd apps/api

# Ejecutar migraciones
pnpm prisma migrate dev

# Generar el cliente de Prisma
pnpm prisma generate

# (Opcional) Poblar base de datos con datos de prueba
pnpm prisma db seed

# Volver a la raíz
cd ../..
```

## Paso 6: Iniciar la Aplicación

### Opción 1: Iniciar todo junto

```bash
pnpm dev
```

Esto iniciará:
- Backend en http://localhost:4000
- Frontend en http://localhost:3000

### Opción 2: Iniciar servicios por separado

En terminales separadas:

```bash
# Terminal 1 - Backend
pnpm dev:api

# Terminal 2 - Frontend
pnpm dev:web
```

## Paso 7: Verificar Instalación

1. **Frontend**: Abre http://localhost:3000
   - Deberías ver la landing page

2. **Backend API**: Abre http://localhost:4000/api
   - Deberías ver un mensaje "Welcome to LevelIN API"

3. **Swagger Docs**: Abre http://localhost:4000/api/docs
   - Documentación interactiva de la API

## Paso 8: Probar la Aplicación

1. Crea una cuenta en http://localhost:3000/register
2. Inicia sesión en http://localhost:3000/login
3. Explora el dashboard

## Problemas Comunes

### Error de conexión a PostgreSQL

```bash
# Verificar que el contenedor esté corriendo
docker ps

# Ver logs del contenedor
docker logs levelin-postgres

# Reiniciar el contenedor
docker-compose restart postgres
```

### Error "Port 4000 already in use"

```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:4000 | xargs kill -9
```

### Error de Prisma Client

```bash
cd apps/api
pnpm prisma generate
```

### Limpiar todo y empezar de nuevo

```bash
# Parar Docker
docker-compose down -v

# Limpiar node_modules
pnpm clean

# Reinstalar
pnpm install

# Volver a Paso 4
```

## Comandos Útiles

```bash
# Ver logs de Docker
docker-compose logs -f

# Acceder a PostgreSQL
docker exec -it levelin-postgres psql -U levelin -d levelin_db

# Acceder a Redis CLI
docker exec -it levelin-redis redis-cli

# Reiniciar base de datos
docker-compose down -v
docker-compose up -d
cd apps/api && pnpm prisma migrate dev

# Ver todas las tablas en la DB
cd apps/api && pnpm prisma studio
```

## Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Todo
pnpm dev:api          # Solo backend
pnpm dev:web          # Solo frontend

# Build
pnpm build            # Compilar todo
pnpm build:api        # Solo backend
pnpm build:web        # Solo frontend

# Base de datos
pnpm db:migrate       # Ejecutar migraciones
pnpm db:seed          # Poblar datos
pnpm db:studio        # Abrir Prisma Studio
pnpm db:reset         # Resetear DB

# Calidad de código
pnpm lint             # Linter
pnpm format           # Formatear código
pnpm type-check       # Verificar tipos

# Limpieza
pnpm clean            # Limpiar builds y node_modules
```

## Siguiente Paso

Una vez que todo funcione correctamente, continúa con la implementación de las siguientes fases del roadmap:

1. Sistema de Tareas
2. Sistema de Gamificación
3. Sistema Social
4. Features Premium

Consulta los archivos `02-Sistema-de-Usuarios-y-Perfiles.md`, `03-Sistema-de-Tareas-y-Gestion.md`, etc. para más detalles.
