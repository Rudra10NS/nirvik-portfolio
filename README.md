# nirvik-portfolio

A personal portfolio website (Next.js frontend + Express/MongoDB backend).

## Table of contents

- About
- Features
- Tech stack
- Repository structure
- Prerequisites
- Backend (setup, run, seed)
- Frontend (setup, run, build)
- API endpoints
- Environment variables
- Deployment notes
- Contributing & next steps

## About

This repository contains a modern portfolio website. The frontend is built with Next.js and Tailwind CSS. The backend is a small Express.js API that connects to MongoDB and provides endpoints for blogs, projects, messages, chatbot, and a dark/light mode setting.

Use this README to get the project running locally, seed example blog posts, and understand the available API endpoints.

## Features

- Dynamic portfolio pages (projects, research, experience, education, clubs)
- Blog system with sample posts (seed data provided)
- Contact/messages API
- Simple chatbot API endpoints (stubbed)
- Dark / Light mode toggle persisted server-side
- Responsive design and image optimization via Next.js

## Tech stack

- Frontend: Next.js 13, React 18, Tailwind CSS
- Backend: Node.js, Express, Mongoose (MongoDB)
- Data: MongoDB (local or Atlas)

## Repository structure (high level)

- `frontend/` — Next.js app, UI components, pages, public assets, and styles
- `backend/` — Express API, Mongoose models, routes, and seeding script

Key backend files:
- `backend/server.js` — starts the Express app and mounts routes
- `backend/seed-blogs.js` — script to seed example blog posts into MongoDB
- `backend/src/models/` — Mongoose models (Blog, Message, Mode, Project)
- `backend/src/routes/` — API route handlers

## Prerequisites

- Node.js (recommended >= 18). Next.js v13 and modern tooling work best on Node 18+.
- npm (comes with Node) or yarn
- MongoDB instance (local or cloud Atlas)

If you don't have MongoDB running locally, create a free MongoDB Atlas cluster and copy the connection string.

## Backend — Setup and run

1. Open a terminal and go to the backend folder:

    ```
    cd backend
    ```

2. Install dependencies:

    ```
    npm install
    ```

3. Create a `.env` file in `backend/` with the following variables:

    ```
    MONGODB_URI=your-mongodb-connection-string
    PORT=5000  # optional, defaults to 5000 if not set
    ```

4. Start the server (development or production):

    ```
    # development
    npm run dev

    # production
    npm start
    ```

The backend prints a message when it successfully connects to MongoDB and starts listening on the configured port.

### Seeding example blog posts

The repository includes `seed-blogs.js` which inserts three example blog posts into the `blogs` collection.

Make sure `MONGODB_URI` is available in the environment (either in `.env` or exported in your shell), then run from the `backend` folder:

```powershell
# If .env is configured, just run:
node seed-blogs.js

# Or set the env var inline for this PowerShell session and run:
$env:MONGODB_URI = "your-mongodb-connection-string"; node seed-blogs.js
```

Seeding will connect, clear existing blog documents, insert the sample posts, and then disconnect.

## Frontend — Setup and run

1. Open a terminal and go to the frontend folder:

    ```
    cd frontend
    ```

2. Install dependencies:

    ```
    npm install
    ```

3. Start the Next.js development server (default port 3000):

    ```
    npm run dev
    ```

Build for production and start the production server:

    ```
    npm run build
    npm run start
    ```

Notes about connecting the frontend to the backend

The frontend expects to fetch data from the backend's REST API endpoints. By default the backend listens on `http://localhost:5000` (or the port you set via `PORT`). If the frontend needs a configurable base API URL, consider adding an environment variable such as `NEXT_PUBLIC_API_URL` to the `frontend/.env.local` file and update fetch calls accordingly.

## API endpoints (backend)

The backend mounts these route groups in `server.js`:

- GET `/` — root health check (returns: "Server is running & DB connected!")
- `/api/messages` — message/contact related endpoints (see `backend/src/routes/messages.js`)
- `/api/mode` — dark/light mode endpoints (see `backend/src/routes/mode.js`)
- `/api/projects` — projects data (see `backend/src/routes/projects.js`)
- `/api/blog` — blog listing, single post, create, etc. (see `backend/src/routes/blog.js`)
- `/api/chatbot` — chatbot related endpoints (see `backend/src/routes/chatbot.js`)

Inspect the files under `backend/src/routes` for details on individual route methods and request/response shapes.

## Environment variables summary

- `backend/.env`:
  - `MONGODB_URI` (required) — MongoDB connection string
  - `PORT` (optional) — port for Express server (default 5000)

- `frontend`:
  - (optional) `NEXT_PUBLIC_API_URL` — set if you want to point the frontend to a specific backend URL other than `http://localhost:5000`.

## Deployment notes

- Frontend: deploy the `frontend` folder to Vercel for best compatibility with Next.js or to any static host after building.
- Backend: deploy the `backend` folder to a Node-capable host (Render, Heroku, Railway, DigitalOcean App Platform, etc.). Configure environment variables in the host dashboard (particularly `MONGODB_URI`).
- MongoDB: use MongoDB Atlas for a managed DB in production. Update `MONGODB_URI` accordingly.

CORS

The backend uses the `cors` package. In production you may want to restrict origins by configuring the CORS options in `backend/server.js` instead of using the permissive default.

## Troubleshooting

- "MONGODB_URI is not set in .env" — make sure `.env` exists in `backend/` and contains a valid `MONGODB_URI`.
- Connection issues — verify network access to your MongoDB instance (Atlas IP whitelist, SRV string correctness).
- Port in use — change `PORT` in `.env` or ensure no other service is binding the same port.

## Contributing & next steps

- Add a `CONTRIBUTING.md` with branch and PR guidelines.
- Add a license file (e.g., MIT) if you want the project to be open-source.
- Add automated tests for backend routes and a simple end-to-end smoke test for the frontend.

## Acknowledgements / Contact

If you want me to help expand this README (add API examples, curl requests, or automated deployment steps), tell me which parts to focus on and I will update it.

---
Generated: October 2025 — updated to include setup, run, seed and deployment notes.
