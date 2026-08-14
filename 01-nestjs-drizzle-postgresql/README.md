# 01. NestJS + Drizzle + PostgreSQL

NestJS에서 API 계층을 구성하고, Drizzle ORM으로 PostgreSQL에 접근하는 흐름을 확인한 프로젝트입니다.

## 확인한 것

- NestJS `module/controller/service` 분리
- `ConfigModule` 기반 환경변수 주입
- Drizzle `pgTable`, migration, typed query
- custom provider로 Drizzle DB instance 주입
- Zod 기반 request body/query validation
- `GET/POST/PATCH/DELETE` API 흐름
- pagination/search에서 `items` query와 `count` query 분리

## Stack

- Node.js `>=24 <25`
- NestJS
- Drizzle ORM
- PostgreSQL
- Zod
- pnpm
- Docker Compose

## Run

```bash
cp .env.example .env
pnpm install
docker compose up -d
pnpm run db:migrate
pnpm run dev
```

기본 주소는 `http://localhost:3000`입니다.

## Scripts

```bash
pnpm run dev
pnpm run build
pnpm run start
pnpm run db:generate
pnpm run db:migrate
pnpm run db:studio
```

## API

```http
GET    /health
GET    /notes?page=1&limit=20&q=keyword
POST   /notes
GET    /notes/:id
PATCH  /notes/:id
DELETE /notes/:id
```
