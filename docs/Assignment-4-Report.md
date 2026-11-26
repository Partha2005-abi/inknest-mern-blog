# Assignment 4 Report — Containerization, CI/CD, and Deployment

**Project:** My Blog Application  
**Student:** ____________________  
**Roll Number:** ____________________  
**Repository URL:** ____________________  
**Live Frontend URL:** ____________________  
**Live Backend URL:** ____________________

## 1. Project overview

My Blog is a full-stack web application. The frontend is built with React and React Query. The backend uses Express and Mongoose. MongoDB stores blog posts containing title, author, contents, tags, and timestamps.

The application supports creating posts, viewing all posts, filtering by author, sorting, retrieving a post by ID, updating a post, and deleting a post.

## 2. Dockerization

Two Dockerfiles are included:

- `backend/Dockerfile` builds and runs the Express API on port 3001.
- `frontend/Dockerfile` builds the Vite React app and serves its production files with Nginx on port 8080.

Both folders include `.dockerignore` files so that local packages, build output, and secrets are not copied into images.

## 3. Docker Compose

`compose.yaml` defines three services:

| Service | Responsibility | Port |
|---|---|---|
| frontend | Production React interface served by Nginx | 8080 |
| backend | Express REST API | 3001 |
| mongo | MongoDB database with persistent named volume | internal |

The backend connects to MongoDB through the Docker service name `mongo`. The frontend reaches the locally published backend API at `http://localhost:3001/api/v1`.

## 4. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/posts` | List posts; supports author, tag, sortBy, sortOrder |
| GET | `/api/v1/posts/:id` | Read one post |
| POST | `/api/v1/posts` | Create a post |
| PATCH | `/api/v1/posts/:id` | Update supplied post fields |
| DELETE | `/api/v1/posts/:id` | Delete a post |

## 5. Automated checks

- `backend-ci.yml` installs dependencies and runs backend tests.
- `frontend-ci.yml` installs dependencies, runs ESLint, and creates a production build.
- `deploy.yml` is a deployment template that builds Docker Hub images and deploys services to Google Cloud Run using GitHub Secrets.

## 6. MongoDB Atlas and cloud setup

For final deployment, create a MongoDB Atlas cluster and database user. Store the Atlas URI only in the `MONGODB_ATLAS_URI` GitHub secret. Configure Docker Hub and Google Cloud service-account credentials as GitHub Secrets. After the Cloud Run backend deployment, set `BACKEND_URL` to its URL so the frontend build receives the correct API base URL.

## 7. Evidence to attach

Add your own screenshots after running and deploying the project. The exact required shots are listed in `docs/Screenshot-Checklist.md`.
