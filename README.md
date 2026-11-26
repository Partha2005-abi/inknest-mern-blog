# My Blog — Assignment 4 Submission

This submission package contains My Blog, a React + Express + MongoDB blog project with Docker, Docker Compose, automated checks, deployment workflow templates, and submission documentation.

## Features

- Create a blog post with title, author, and contents.
- List, filter by author, and sort posts.
- REST API: `GET`, `POST`, `PATCH`, and `DELETE` endpoints.
- MongoDB persistence through Mongoose.
- React Query handles loading, mutation, and cache refresh.
- Backend automated API tests.

## Run with Docker

1. Start Docker Desktop and wait until its engine is running.
2. Open a terminal in this folder.
3. Run:

   ```powershell
   docker compose up --build
   ```

4. Open `http://localhost:8080`.

The API is available at `http://localhost:3001/api/v1/posts`. Stop the app with `Ctrl+C`; add `-d` to run it in the background.

## Run without Docker

Use two terminals.

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

For local development, MongoDB must be running and `DATABASE_URL` in `backend/.env` must point to it.

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

## Test and build

```powershell
cd backend
npm test

cd ../frontend
npm run lint
npm run build
```

## Cloud deployment preparation

The ready-to-configure workflows are in `.github/workflows/`. Before enabling deployment, create these GitHub repository secrets:

- `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`
- `GCP_PROJECT_ID`, `GCP_REGION`, `GCP_SA_KEY`
- `MONGODB_ATLAS_URI`
- `BACKEND_URL` (the deployed backend base URL, without `/api/v1`)

Create a MongoDB Atlas cluster and database user, then put its connection string in `MONGODB_ATLAS_URI`. Do not commit real `.env` files or secrets.
