# Student Mini Project Management Portal

A modern, responsive, and feature-rich Project Task Management Portal built with **React (Vite) + Tailwind CSS + Node.js + Express + MongoDB**.

This project features a fully automated database fallback. If a local or remote MongoDB database is not available, the application automatically switches to a fully functional In-Memory data repository. This ensures the portal runs out-of-the-box for evaluation and testing.

## Key Features
- **Authentication**: JWT Login & Register flow with token storage in localStorage and automatic routing guards.
- **Task Management**: Full CRUD operations for project tasks.
- **Task Statuses**: Tasks can be transitioned between `Pending`, `In Progress`, and `Completed`.
- **Dashboard**: A clean interface displaying statistics (Total, Pending, In Progress, Completed tasks) with matching visual indicators.
- **Search & Filtering**: Search tasks by title and description, filter by status.
- **Sorting**: Sort tasks dynamically by newest or oldest date.
- **Dark Mode**: High-contrast, custom dark mode persisting across sessions via Local Storage.
- **Robust UI**: Clean animations, loading spinners, empty states, confirmation modal for deletions, and interactive toast notifications.
- **Validation**: Full client-side validation on forms and server-side validation using JSON schema/error middleware.
- **Centralized Error Handling**: Standardized JSON API responses for all success and failure routes.

---

## Architecture & Folder Structure

```
kently/
├── backend/
│   ├── config/db.js          # Handles MongoDB connection & fallback mode flag
│   ├── controllers/          # Route handlers for authentication and tasks
│   ├── middleware/           # Auth validation and global error handling middleware
│   ├── models/               # Mongoose schemas for MongoDB
│   ├── routes/               # Express API endpoints
│   ├── services/             # Unified service interfaces (switchable MongoDB/InMemory)
│   ├── package.json          # Node API dependencies
│   └── server.js             # API server entrypoint
├── frontend/
│   ├── src/
│   │   ├── components/       # Common, Layout, Dashboard, and Task components
│   │   ├── context/          # Authentication and Theme states
│   │   ├── pages/            # Login, Register, Dashboard, and Tasks pages
│   │   ├── services/         # Axios API configuration & Interceptors
│   │   ├── App.jsx           # Routing & application entry
│   │   ├── index.css         # Styling (Tailwind directives)
│   │   └── main.jsx
│   ├── package.json          # Vite React + Tailwind config
│   └── vite.config.js        # Vite config with dev server options
├── package.json              # Monorepo root runner
└── README.md
```

---

## API Documentation

### Authentication Routes
- **POST** `/api/auth/register`
  - Body: `{ "name": "John Doe", "email": "john@school.edu", "password": "password123" }`
  - Response: `{ "success": true, "token": "JWT_TOKEN", "user": { "id", "name", "email" } }`
- **POST** `/api/auth/login`
  - Body: `{ "email": "john@school.edu", "password": "password123" }`
  - Response: `{ "success": true, "token": "JWT_TOKEN", "user": { "id", "name", "email" } }`
- **GET** `/api/auth/me`
  - Headers: `Authorization: Bearer <JWT_TOKEN>`
  - Response: `{ "success": true, "user": { "id", "name", "email" } }`

### Task Routes
*All task routes require the `Authorization` header with a valid JWT bearer token.*
- **GET** `/api/tasks`
  - Query Params: `search` (string), `status` (Pending/In Progress/Completed), `sort` (newest/oldest)
  - Response: `{ "success": true, "tasks": [...] }`
- **POST** `/api/tasks`
  - Body: `{ "title": "Task Name", "description": "Details", "status": "Pending" }`
  - Response: `{ "success": true, "task": {...} }`
- **PUT** `/api/tasks/:id`
  - Body: `{ "title", "description", "status" }`
  - Response: `{ "success": true, "task": {...} }`
- **DELETE** `/api/tasks/:id`
  - Response: `{ "success": true, "message": "Task deleted successfully" }`
- **GET** `/api/tasks/stats`
  - Response: `{ "success": true, "stats": { "total", "pending", "inProgress", "completed" } }`

---

## Installation & Running the Application

### Prerequisites
- [Node.js](https://nodejs.org) (v16 or higher recommended)
- *(Optional)* [MongoDB Server](https://www.mongodb.com/try/download/community) running locally or in the cloud. If MongoDB is not running, the application will transparently switch to its in-memory data store.

### Getting Started

1. **Clone or copy the directory** into your workspace.
2. **Install all dependencies** (root, frontend, and backend packages):
   ```bash
   npm run install-all
   ```
3. **Start the development servers**:
   ```bash
   npm run dev
   ```
   This script runs both the Express backend API (typically on `http://localhost:5000`) and the Vite React frontend (typically on `http://localhost:5173`) concurrently.

### Configuration (Optional)
You can configure a `.env` file inside the `backend` folder to customize behavior:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_projects
JWT_SECRET=your_jwt_secret_key_here
```
*Note: If `MONGO_URI` is omitted or database connection fails, the portal will print a notice and launch with the In-Memory database fallback automatically.*
