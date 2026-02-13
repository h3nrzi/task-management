# Task Management API

NestJS TypeScript starter with:

- `@nestjs/config` + Joi environment validation
- Health endpoint at `GET /health`
- Docker Compose services for PostgreSQL and Redis
- ESLint + Prettier setup

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Start infrastructure (Postgres + Redis):

```bash
docker compose up -d
```

4. Run app in development mode:

```bash
npm run start:dev
```

Or with alias:

```bash
npm run dev
```

5. Test health endpoint:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{ "status": "ok" }
```

## Useful Scripts

```bash
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run test
npm run test:e2e
```
