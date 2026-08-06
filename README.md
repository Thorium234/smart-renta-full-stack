# SmartRentals

Full-stack rental management platform: **Go (Gin) backend**, **Next.js frontend**, and **PostgreSQL**, fully containerized with **Podman**. You only need Podman on your machine — no Go, Node, or Postgres installation required.

## Features

- Automated M-Pesa (Daraja) payment integration: Paybill & Till configuration, C2B callbacks, SMS confirmation parsing
- Property, unit, and tenant management with rent and balance tracking
- JWT auth via HttpOnly cookies, landlord-scoped data access

## Prerequisites

- [Podman](https://podman.io/get-started) (v4+)
- **One** Compose runner — either:

  - `podman-compose` — recommended:
    ```bash
    # Fedora/RHEL
    sudo dnf install podman-compose
    # Debian/Ubuntu
    sudo apt install podman-compose
    ```
  - or the `docker-compose` binary, which enables the `podman compose` subcommand

Verify your setup:

```bash
podman --version
podman-compose --version   # or: podman compose version
```

## Getting started

### 1. Clone the repository

```bash
git clone git@github.com:Thorium234/smart-renta-full-stack.git
cd smart-renta-full-stack
```

### 2. Start the whole stack

Using `podman-compose`:

```bash
podman-compose up --build
```

Or, if you have `docker-compose` installed, the built-in Podman wrapper:

```bash
podman compose up --build
```

This builds three services and starts them:

| Service  | Image                    | URL / port              |
| -------- | ------------------------ | ----------------------- |
| `frontend` | `localhost/frontend`   | http://localhost:3000   |
| `backend`  | `localhost/backend`    | http://localhost:8080   |
| `db`       | `docker.io/postgres:16-alpine` | localhost:5432  |

- The **frontend** is at http://localhost:3000 — sign in, manage properties/units/tenants, configure M-Pesa.
- The **backend API** is at http://localhost:8080.
- **PostgreSQL** runs on localhost:5432 (user/password/database all `smartrentals`).
- On the **first boot** the database schema is created automatically from `db/init.sql`.

### 3. Stop / restart / remove

```bash
podman-compose stop        # stop all containers (data preserved)
podman-compose start       # start them again
podman-compose down        # stop and remove containers (volume preserved)
podman-compose down -v     # stop and remove containers AND the database volume
```

### 4. Useful commands

```bash
podman-compose ps          # container status
podman-compose logs -f     # follow logs from all services
podman-compose logs backend
podman-compose up -d --build frontend   # rebuild + run one service in background
```

### 5. Rebuilding after changes

Any change to source code requires a rebuild:

```bash
podman-compose build
podman-compose up -d
```

## Configuration

All defaults live in [`compose.yaml`](compose.yaml). The important ones:

| Variable | Default | Purpose |
| -------- | ------- | ------- |
| `DATABASE_URL` | `postgres://smartrentals:smartrentals@db:5432/smartrentals?sslmode=disable` | Backend DB connection |
| `JWT_SECRET` | `change-me-in-production` | Signs login tokens — **change it** |
| `FRONTEND_URL` | `http://localhost:3000` | Allowed CORS origin |
| `BACKEND_URL` | `http://localhost:8080` | Frontend build arg — where `/api/v1/*` is proxied |
| `POSTGRES_*` | `smartrentals` | Postgres user/password/database |

> The credentials above are **dev placeholders**. Set strong values in `compose.yaml` (or via a `.env` file) before any real deployment.

To make the frontend talk to a different backend, pass a different build arg:

```bash
podman-compose build --build-arg BACKEND_URL=https://api.example.com frontend
```

## Project structure

```
├── compose.yaml        # Podman Compose orchestration (db + backend + frontend)
├── db/init.sql         # Postgres schema bootstrap (runs on first boot)
├── backend-gin/        # Go/Gin API (Containerfile)
├── fronted/            # Next.js app (Containerfile)
├── LICENSE             # MIT
└── README.md
```

## Local development (without containers)

- **Backend** — `cd backend-gin && go run ./cmd/server`. Needs PostgreSQL; configure via env: `DATABASE_URL`, `JWT_SECRET`, `PORT`.
- **Frontend** — `cd fronted && npm install && npm run dev`. It proxies `/api/v1/*` to the backend (see `next.config.ts`, `BACKEND_URL`).

## Troubleshooting

- **Port already in use** — change the `ports:` mapping in `compose.yaml`, e.g. `"3001:3000"`.
- **Backend crash-loops at startup** — it connects to Postgres immediately; the `restart: unless-stopped` policy retries until the DB is healthy. Check `podman-compose logs db` if it persists.
- **SELinux volume errors** (Fedora) — the `db/init.sql` bind mount may need `:Z`, e.g. `./db/init.sql:/docker-entrypoint-initdb.d/01-init.sql:ro,Z`.
- **Login doesn't persist the session** — the backend sets an HttpOnly `Secure` cookie; make sure you access the frontend over `http://localhost:3000` (localhost is treated as a secure context).

## License

[MIT](LICENSE)
