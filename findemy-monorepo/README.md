# Findemy monorepo

Findemy (the Udemy-clone from the Next.js 16 training) inside a Turborepo with pnpm workspaces.

```
apps/
  web/        Findemy - Next.js 16 (port 3000)
  api/        json-server course API (port 3030)
packages/     shared @repo/* packages (added in the observability module)
```

## Run

```bash
pnpm install
pnpm dev        # starts web and api together through Turborepo
```

Open http://localhost:3000/courses

`pnpm build` needs the API running, because the course pages are pre-rendered from it.
