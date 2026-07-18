# Fullstack Ready Project

This repository now contains a fullstack implementation with:
- Angular frontend in the root `src/`
- Express backend in `backend/`
- JSON persistence files in `backend/data/`
- REST API endpoints for jobs, students, and applications

## Setup

1. Install frontend dependencies:

```bash
npm install
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

## Run the fullstack app locally

From the frontend root:

```bash
npm run serve:fullstack
```

This starts:
- frontend on `http://localhost:4200`
- backend on `http://localhost:4000`

## Backend API endpoints

- `GET /api/jobs`
- `GET /api/jobs/:id`
- `POST /api/jobs`
- `GET /api/students`
- `POST /api/students`
- `GET /api/applications`
- `POST /api/applications`

## Notes

- The frontend uses localStorage as a fallback but also syncs to the backend when available.
- The backend stores data in `backend/data/*.json`.
- For production deployment, move JSON persistence to a proper database.
