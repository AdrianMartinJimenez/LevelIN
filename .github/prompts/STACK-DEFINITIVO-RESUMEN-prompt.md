# Stack Tecnológico Definitivo - LevelIN
## Enfoque: Escalabilidad y Mantenibilidad a Largo Plazo

---

## 📦 Stack Completo

### **Frontend**
```
Framework:     Next.js 14+ (App Router)
Lenguaje:      TypeScript (strict mode)
Styling:       Tailwind CSS + shadcn/ui
State:         Zustand + React Query (TanStack Query)
Forms:         React Hook Form + Zod
Animaciones:   Framer Motion + Lottie
Tables:        TanStack Table v8
Drag & Drop:   @dnd-kit
Charts:        Recharts + D3.js
```

### **Backend**
```
Framework:     NestJS con TypeScript
Arquitectura:  Modular + DDD (Domain-Driven Design)
ORM:           Prisma
Validación:    class-validator + class-transformer
API Docs:      Swagger/OpenAPI automático
Queue:         BullMQ
Events:        EventEmitter2
```

### **Base de Datos**
```
Principal:     PostgreSQL 15+
Extensions:    - TimescaleDB (time-series data)
               - pg_trgm (full-text search)
Cache:         Redis 7+
Queue Store:   Redis (BullMQ)
```

### **Autenticación & Seguridad**
```
Auth:          NextAuth.js v5
Strategies:    - Credentials (bcrypt)
               - OAuth (Google, Facebook)
Tokens:        JWT + Refresh Tokens
Sessions:      Redis
Security:      - Helmet.js
               - Rate limiting (Redis)
               - CORS configurado
               - CSRF protection
```

### **Storage & CDN**
```
Files:         Cloudflare R2 (S3-compatible)
Processing:    Sharp (image optimization)
CDN:           Cloudflare CDN
```

### **Real-time**
```
WebSockets:    Socket.io
Use cases:     - Chat
               - Notifications
               - PVP real-time
               - Live leaderboards
```

### **Pagos**
```
Processor:     Stripe
Features:      - Subscriptions
               - One-time payments
               - Customer Portal
               - Webhooks
```

### **Notificaciones**
```
Push:          OneSignal (web + mobile)
Email:         Resend (transaccional)
In-app:        Socket.io + React Hot Toast
```

### **Integraciones Externas**
```
Calendar:      Google Calendar API
Tasks:         Todoist API, Trello API
Productivity:  Microsoft To-Do, Notion API
Social:        Twitter API, Facebook Share API
```

### **Hosting & Infrastructure**

#### Desarrollo:
```
Frontend:      Vercel (preview + production)
Backend:       Railway
Database:      Neon (PostgreSQL serverless)
Redis:         Upstash (serverless Redis)
```

#### Producción (escalado):
```
Frontend:      Vercel
Backend:       AWS ECS (Fargate)
Database:      AWS RDS (PostgreSQL Multi-AZ)
Redis:         AWS ElastiCache
Load Balancer: AWS ALB
CDN:           CloudFront + Cloudflare
```

### **DevOps & Tooling**
```
Monorepo:      Turborepo + pnpm workspaces
Containers:    Docker + Docker Compose
CI/CD:         GitHub Actions
Linting:       ESLint + Prettier
Git Hooks:     Husky + lint-staged
Versioning:    Changesets
```

### **Monitoring & Observability**
```
Errors:        Sentry
Analytics:     PostHog
Logs:          Better Stack (Logtail)
APM:           Sentry Performance
Uptime:        Better Uptime
```

### **Testing**
```
Unit:          Jest + Testing Library
E2E:           Playwright
API:           Supertest (NestJS)
Load:          k6
Visual:        Chromatic (Storybook)
```

---

## 🗂️ Estructura del Proyecto

```
level-in/
├── apps/
│   ├── web/                    # Next.js Frontend
│   │   ├── src/
│   │   │   ├── app/           # App Router pages
│   │   │   ├── components/    # React components
│   │   │   ├── lib/           # Utilities & helpers
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── store/         # Zustand stores
│   │   │   └── styles/        # Tailwind & global CSS
│   │   ├── public/
│   │   ├── next.config.js
│   │   └── package.json
│   │
│   └── api/                    # NestJS Backend
│       ├── src/
│       │   ├── auth/          # Authentication module
│       │   ├── users/         # Users module
│       │   ├── tasks/         # Tasks module
│       │   ├── points/        # Points & levels module
│       │   ├── achievements/  # Achievements module
│       │   ├── shop/          # Shop & economy module
│       │   ├── pvp/           # PVP system module
│       │   ├── social/        # Social features module
│       │   ├── common/        # Shared utilities
│       │   ├── config/        # Configuration
│       │   └── main.ts        # Entry point
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── migrations/
│       │   └── seed.ts
│       ├── test/
│       └── package.json
│
├── packages/
│   ├── ui/                     # Shared UI components (shadcn/ui)
│   ├── types/                  # Shared TypeScript types
│   ├── utils/                  # Shared utilities
│   ├── eslint-config/          # Shared ESLint config
│   ├── typescript-config/      # Shared tsconfig
│   └── tailwind-config/        # Shared Tailwind config
│
├── docker/
│   ├── Dockerfile.web
│   ├── Dockerfile.api
│   └── docker-compose.yml
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── deploy-web.yml
│       └── deploy-api.yml
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── DEPLOYMENT.md
│
├── turbo.json
├── package.json
├── pnpm-workspace.yaml
├── .env.example
└── README.md
```

---

## 🔧 Variables de Entorno

### Frontend (.env.local)
```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# Analytics
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=

# Sentry
NEXT_PUBLIC_SENTRY_DSN=
```

### Backend (.env)
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/levelin
DIRECT_URL=postgresql://user:password@localhost:5432/levelin

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# Email
RESEND_API_KEY=
EMAIL_FROM=noreply@levelin.app

# Storage
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=levelin-assets
R2_PUBLIC_URL=https://assets.levelin.app

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PREMIUM_PRICE_ID=
STRIPE_ELITE_PRICE_ID=

# OneSignal
ONESIGNAL_APP_ID=
ONESIGNAL_API_KEY=

# Integrations
GOOGLE_CALENDAR_CLIENT_ID=
GOOGLE_CALENDAR_CLIENT_SECRET=
TODOIST_API_KEY=

# Monitoring
SENTRY_DSN=
LOGTAIL_SOURCE_TOKEN=

# API Keys
API_SECRET=your-internal-api-secret
```

---

## 📝 Scripts Principales

### Development
```bash
# Install dependencies
pnpm install

# Run all apps in dev mode
pnpm dev

# Run specific app
pnpm dev --filter=web
pnpm dev --filter=api

# Database
pnpm db:migrate        # Run migrations
pnpm db:studio        # Open Prisma Studio
pnpm db:seed          # Seed database

# Type checking
pnpm typecheck

# Linting
pnpm lint
pnpm lint:fix
```

### Build & Deploy
```bash
# Build all apps
pnpm build

# Build specific app
pnpm build --filter=web
pnpm build --filter=api

# Run production build locally
pnpm start
```

### Testing
```bash
# Run all tests
pnpm test

# Run tests for specific app
pnpm test --filter=web
pnpm test --filter=api

# E2E tests
pnpm test:e2e

# Load tests
pnpm test:load
```

---

## 🚀 Ventajas del Stack Elegido

### Escalabilidad:
✅ **Horizontal scaling**: NestJS stateless + Redis sessions
✅ **Database sharding ready**: PostgreSQL con Prisma
✅ **CDN global**: Vercel Edge + Cloudflare
✅ **Queue system**: BullMQ para operaciones async
✅ **Caching strategy**: Redis multi-layer
✅ **Load balancing**: AWS ALB cuando sea necesario

### Mantenibilidad:
✅ **Type-safe**: TypeScript end-to-end
✅ **Modular**: NestJS modules + Monorepo structure
✅ **Auto-documented**: Swagger/OpenAPI generado
✅ **Testing**: Cobertura completa (unit, integration, e2e)
✅ **Migrations**: Prisma migraciones versionadas
✅ **Observability**: Logs, errors, metrics centralizados

### Developer Experience:
✅ **Fast HMR**: Turbopack (Next.js) + pnpm
✅ **Type-safety**: Prisma genera types automáticamente
✅ **Shared code**: Packages compartidos en monorepo
✅ **Modern tooling**: ESLint, Prettier, Husky
✅ **Local development**: Docker Compose completo

### Costo-efectivo:
✅ **Staging gratis**: Vercel + Railway + Neon + Upstash free tiers
✅ **Pay as you grow**: Escala con uso real
✅ **No vendor lock-in**: Todo self-hosteable
✅ **Open source**: Stack mayormente open-source

---

## 📊 Estimación de Costos

### Fase MVP (0-1000 usuarios):
- Vercel: **$0** (hobby)
- Railway: **$5** (included credit)
- Neon: **$0** (free tier)
- Upstash: **$0** (free tier)
- OneSignal: **$0** (< 30k subscribers)
- Cloudflare R2: **$0** (10GB free)
- **Total: ~$5/mes**

### Fase Growth (1k-10k usuarios):
- Vercel: **$20** (Pro)
- Railway: **$50**
- Neon: **$19** (Scale)
- Upstash: **$10**
- OneSignal: **$9** (Growth)
- Cloudflare R2: **$5**
- Sentry: **$26** (Team)
- PostHog: **$0** (< 1M events)
- **Total: ~$139/mes + Stripe fees**

### Fase Scale (10k-100k usuarios):
- Vercel: **$20**
- AWS ECS: **$200-500**
- AWS RDS: **$150-300**
- AWS ElastiCache: **$50-100**
- Cloudflare R2: **$20-50**
- OneSignal: **$50-100**
- Sentry: **$80** (Business)
- PostHog: **$200** (Scale)
- **Total: ~$800-1400/mes + Stripe fees**

---

## ✅ Checklist Pre-Desarrollo

Antes de empezar:
- [ ] Cuentas creadas (GitHub, Vercel, Railway, etc.)
- [ ] Dominios registrados
- [ ] Claves API obtenidas (Stripe test mode, etc.)
- [ ] Repositorio Git inicializado
- [ ] Team definido y roles asignados
- [ ] Board de proyecto configurado (Jira/Linear)
- [ ] Slack/Discord para comunicación
- [ ] Figma con diseños básicos

---

**Última actualización**: 3 de febrero de 2026
**Mantenedor**: Equipo LevelIN
