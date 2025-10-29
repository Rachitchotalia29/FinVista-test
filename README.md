# TaskFlow — MERN MVP

TaskFlow is a minimal-yet-polished task manager that showcases the MERN stack with a modern, clean user interface. It provides a Kanban-inspired board where tasks move between *Pending*, *In Progress*, and *Completed* columns. The backend exposes a REST API powered by Express and MongoDB, while the frontend delivers an interactive experience built with React and Vite.

## Project structure

```
.
├── backend/          # Express + MongoDB REST API
│   └── src/
│       ├── config/   # Database connection logic
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       └── routes/
├── frontend/         # React + Vite single-page app
│   └── src/
│       ├── api/      # Axios client
│       ├── components/
│       ├── hooks/
│       ├── styles/
│       └── utils/
└── README.md
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (>= 18)
- [MongoDB](https://www.mongodb.com/) running locally or in the cloud

### Backend setup

```bash
cd backend
cp .env.example .env  # update MONGO_URI if needed
npm install
npm run dev           # starts server on http://localhost:5000
```

The backend exposes the following endpoints:

- `GET    /api/tasks` – list all tasks
- `POST   /api/tasks` – create a task
- `PUT    /api/tasks/:id` – update a task (title, description, status, due date)
- `DELETE /api/tasks/:id` – remove a task
- `GET    /api/health` – health check

### Frontend setup

```bash
cd frontend
cp .env.example .env  # optional, defaults to /api proxy
npm install
npm run dev           # starts Vite dev server on http://localhost:5173
```

During development the Vite server proxies `/api/*` requests to `http://localhost:5000` so both applications can run side by side without CORS issues.

### Production build (optional)

To build the frontend for production:

```bash
cd frontend
npm run build
```

## Design highlights

- **Clean, modern UI** built with custom styling over an atmospheric gradient background for a calm dashboard feel.
- **Column-based board** that keeps focus on task progress without needing drag-and-drop.
- **Responsive layout** that adapts gracefully from desktops down to mobile.

## Future enhancements

- Authentication and collaborative workspaces
- Drag-and-drop between columns
- Real-time updates via WebSockets
- Rich filtering and search

---

Enjoy building on top of TaskFlow! If you run into issues, ensure your MongoDB instance is reachable and that the environment variables are configured correctly.
