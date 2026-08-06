# SmartRentals

Full-stack rental management platform: **Go (Gin) backend**, **Next.js frontend**, and **PostgreSQL**, containerized with Podman so no Go/Node/Postgres installation is required.

## Quick start (containerized)

Prerequisites: [Podman](https://podman.io) and `podman-compose`.

```bash
podman-compose up --build
```

> Note: if you have the `docker-compose` binary installed, `podman compose up --build` works too.

| Service  | URL                              |
| -------- | -------------------------------- |
| Frontend | http://localhost:3000            |
| Backend  | http://localhost:8080            |
| Postgres | localhost:5432 (smartrentals/smartrentals) |

The database schema is created automatically on first boot from `db/init.sql`.

## Project structure

```
├── compose.yaml        # Podman Compose orchestration (db + backend + frontend)
├── db/init.sql         # Postgres schema bootstrap
├── backend-gin/        # Go/Gin API (Containerfile)
└── fronted/            # Next.js app (Containerfile)
```

## Local development (no containers)

- **Backend** — `cd backend-gin && go run ./cmd/server`. Needs PostgreSQL; configure via env: `DATABASE_URL`, `JWT_SECRET`, `PORT`.
- **Frontend** — `cd fronted && npm install && npm run dev`. Proxies `/api/v1/*` to the backend (see `next.config.ts`, `BACKEND_URL`).

## Notes

- Compose uses **dev-only placeholder credentials** (`JWT_SECRET`, DB user/password). Change them before any real deployment.
- The backend calls the Safaricom Daraja API over HTTPS; the runtime image includes CA certificates.
