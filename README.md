# LevelIN - Personal Gamification Platform

Transform your daily tasks into an engaging RPG experience. Earn points, level up, unlock achievements, and compete with others!

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand + React Query
- **Auth**: NextAuth.js v5

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Cache**: Redis
- **API Docs**: Swagger/OpenAPI

### DevOps
- **Monorepo**: Turborepo + pnpm
- **Containers**: Docker + Docker Compose
- **CI/CD**: GitHub Actions

## 📦 Project Structure

```
level-in/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # NestJS backend
├── packages/
│   ├── ui/           # Shared UI components
│   ├── types/        # Shared TypeScript types
│   └── utils/        # Shared utilities
└── docker/           # Docker configurations
```

## 🛠️ Prerequisites

- Node.js 18+
- pnpm 8+
- Docker & Docker Compose

## 🚀 Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start Docker services

```bash
pnpm docker:up
```

This will start PostgreSQL and Redis containers.

### 3. Configure environment variables

Copy `.env.example` files in both apps:

```bash
# Frontend
cp apps/web/.env.example apps/web/.env.local

# Backend
cp apps/api/.env.example apps/api/.env
```

Edit the files with your configuration.

### 4. Run database migrations

```bash
pnpm db:migrate
```

### 5. (Optional) Seed the database

```bash
pnpm db:seed
```

### 6. Start development servers

```bash
pnpm dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- API Docs: http://localhost:4000/api/docs

## 📝 Available Scripts

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps for production
- `pnpm lint` - Lint all apps
- `pnpm test` - Run tests
- `pnpm format` - Format code with Prettier
- `pnpm db:migrate` - Run database migrations
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:seed` - Seed the database
- `pnpm docker:up` - Start Docker containers
- `pnpm docker:down` - Stop Docker containers

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests for specific app
pnpm test --filter=web
pnpm test --filter=api
```

## 📚 Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [API Documentation](http://localhost:4000/api/docs) (when running)
- [Contributing](./docs/CONTRIBUTING.md)

## 🔒 Security

- Passwords hashed with bcrypt (12 rounds)
- JWT tokens with RS256 algorithm
- Rate limiting on authentication endpoints
- CSRF protection
- XSS prevention with Helmet.js
- SQL injection prevention with Prisma

## 📄 License

MIT

## 👥 Team

LevelIN Development Team

---

**Built with ❤️ using Next.js, NestJS, and Prisma**
