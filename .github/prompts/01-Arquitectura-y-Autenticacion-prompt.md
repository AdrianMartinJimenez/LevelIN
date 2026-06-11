# 01 - Arquitectura y Autenticación

## Prioridad: CRÍTICA
Este es el fundamento de toda la aplicación. Sin esto, nada más puede funcionar.

## Stack Tecnológico Definitivo

### Frontend:
- **Framework**: Next.js 14+ con TypeScript (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + React Query
- **Forms**: React Hook Form + Zod

### Backend:
- **Framework**: NestJS con TypeScript
- **Arquitectura**: Modular con DDD
- **ORM**: Prisma
- **API Docs**: Swagger/OpenAPI

### Base de Datos:
- **Principal**: PostgreSQL (Neon dev → AWS RDS prod)
- **Cache**: Redis (Upstash dev → AWS ElastiCache prod)

### Autenticación:
- **Librería**: NextAuth.js v5
- **Estrategias**: JWT + OAuth (Google, Facebook)
- **Sessions**: Redis

### DevOps:
- **Monorepo**: Turborepo + pnpm
- **Containers**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (frontend) + Railway → AWS ECS (backend)

## Prompt de Implementación

Crea la arquitectura base de una aplicación web de gamificación personal llamada "LevelIN" usando el stack tecnológico definido arriba.

### Requisitos Técnicos:
- Monorepo con Turborepo para frontend (Next.js) y backend (NestJS)
- TypeScript strict mode en todo el proyecto
- Diseño responsivo que funcione perfectamente en móviles y escritorio
- Arquitectura modular y escalable con separación frontend/backend
- API RESTful con documentación Swagger/OpenAPI automática

### Sistema de Autenticación:
- Implementa un sistema de autenticación seguro con las siguientes características:
  - Registro de usuarios con email y contraseña
  - Login con validación robusta
  - Recuperación de contraseña
  - Tokens JWT para sesiones
  - Protección contra ataques comunes (SQL injection, XSS, CSRF)
  - Hash seguro de contraseñas (bcrypt o similar)
  - Autenticación de dos factores (opcional pero recomendada)
  - OAuth para login social (Google, Facebook, Twitter - opcional)

### Sincronización Multi-dispositivo:
- Sistema de sincronización en tiempo real entre dispositivos
- Almacenamiento en la nube del progreso del usuario
- Resolución de conflictos cuando se actualiza desde múltiples dispositivos
- Caché local para funcionamiento offline con sincronización posterior

### Base de Datos:
- Esquema inicial de base de datos con tablas/colecciones para:
  - Usuarios (información básica, email, contraseña hash)
  - Sesiones
  - Configuración de usuario
- Migraciones de base de datos configuradas
- Índices optimizados para consultas frecuentes

### Configuración del Proyecto:
- Variables de entorno para configuración sensible
- Scripts de desarrollo, build y deployment
- Documentación básica de setup
- Estructura de carpetas organizada y escalable

### Entregables:
1. Proyecto inicializado con estructura de carpetas
2. Sistema de autenticación completo y funcional
3. Middleware de autenticación para rutas protegidas
4. Endpoints básicos de API (register, login, logout, refresh token)
5. Configuración de base de datos y modelos iniciales
6. README con instrucciones de instalación y ejecución
