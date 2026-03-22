# Quick Social AI Post Previewer

This project is a Next.js frontend application combined with an Express/MongoDB backend that provides authentication, draft management, and simple AI text transformation logic.

## Overview

- **Frontend:** Located at the workspace root, built with Next.js 13 using the `app/` directory.
- **Backend:** A separate Express server located in the `backend/` folder. It connects to MongoDB and exposes `/api` endpoints that the frontend consumes. A rewrite in `next.config.mjs` proxies frontend `/api` requests to the backend.

## Getting Started

### Prerequisites

- Node.js 18+ / npm or pnpm installed
- A running MongoDB instance; this project expects a connection string in the environment.

### Configuration

1. In the backend folder, copy `.env.example` to `.env` and fill in values:
   ```
   MONGODB_URI=mongodb+srv://sujan20082005:sujanvyshali@cluster0.yzkdzwa.mongodb.net/?appName=Cluster0
   JWT_SECRET=some-long-secret
   PORT=5000
   ```

2. (Optional) In the frontend root, create a `.env.local` file with:
   ```
   BACKEND_URL=http://localhost:5000
   ```
   The rewrite rule in `next.config.mjs` will forward `/api/*` to this backend URL.

### Install dependencies

```bash
# root (frontend)
npm install

# backend
cd backend
npm install
```

### Running the app

You can start the frontend and backend in separate terminals:

**Terminal 1:**
```bash
npm run dev          # starts Next.js frontend on port 3000
```

**Terminal 2:**
```bash
npm run dev:backend  # starts Express backend on port 5000 (uses nodemon)
```

Alternatively, run the backend with `npm run start:backend` for production mode.

### API Endpoints

The backend exposes the following routes under `/api`:

| Path                   | Method | Description                                   |
|------------------------|--------|-----------------------------------------------|
| `/api/auth/register`   | POST   | Create a new user                             |
| `/api/auth/login`      | POST   | Authenticate and receive JWT                  |
| `/api/ai/transform`    | POST   | Transform text by tone (requires auth)        |
| `/api/drafts`          | GET    | Fetch user drafts (requires auth)             |
| `/api/drafts`          | POST   | Save a new draft (requires auth)              |
| `/api/drafts/:id`      | DELETE | Delete a draft (requires auth)                |

Authentication is handled via Bearer JWT. The frontend stores the token in `localStorage` and includes it in requests automatically.

## Notes

- The backend uses Mongoose for MongoDB and includes simple `User` and `Draft` models.
- Passwords are hashed with bcrypt; JWT tokens expire in 7 days.
- The AI transformation logic is ported from the frontend's previous mock implementation.

Your existing frontend code does not need to change; `/api` requests are rewritten to the Express server.

Enjoy building with Quick Social!