# Cine Pulse Backend

Node.js + Express API backend for the Cine Pulse React dashboard.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the API server:

```bash
npm run dev
```

The server listens on `http://localhost:4000` by default.

## Environment

Copy `.env.example` to `.env` if you need to override defaults:

```bash
PORT=4000
FRONTEND_ORIGIN=http://localhost:3000
```

## API Endpoints

- `GET /api/health`
- `GET /api/discovery`
- `GET /api/movies`
- `GET /api/movies/trending`
- `GET /api/movies/:id`
- `GET /api/collections`
- `GET /api/relationships`
- `GET /api/museum`
- `GET /api/personality`
- `GET /api/search?q=霓虹`

The current data is based on the existing Cine Pulse frontend screens and can be replaced with database-backed services later.
