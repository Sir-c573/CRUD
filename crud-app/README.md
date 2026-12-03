# Tasks CRUD App: Node.js + React + PostgreSQL

A simple full-stack CRUD application with one data model (**Task**), built without Docker.

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** PostgreSQL

## Architecture

```
Browser (React :5173) --/api--> Vite proxy --> Express (:5000) --SQL--> PostgreSQL (:5432)
```

This is a classic **3-tier architecture**: presentation (React), application (Express), and data (PostgreSQL).

## Requirements

- **Node.js 20.19+ or 22.12+** (Vite does not run on Node 18). Recommended: install with [nvm](https://github.com/nvm-sh/nvm) using `nvm install --lts`
- **PostgreSQL** (with the `psql` command-line client)

Check your versions:
```bash
node -v
psql --version
```

## Project structure

```
crud-app/
├── backend/
│   ├── db/
│   │   ├── setup.sql        # creates the app user and database (run once)
│   │   └── schema.sql       # creates the tasks table
│   ├── src/
│   │   ├── routes/
│   │   │   └── tasks.js     # CRUD endpoints (validation + SQL)
│   │   ├── db.js            # PostgreSQL connection pool
│   │   └── index.js         # Express entry point
│   ├── .env.example         # example config (copy to .env)
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api.js           # fetch calls to the backend
│   │   ├── App.jsx          # UI: form + task list
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # styles
│   ├── index.html
│   ├── vite.config.js       # dev server + /api proxy
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Getting started

Run all commands in a regular terminal, **not** inside `psql`.

### 1. Set up the database (once)

From the `backend` folder:

```bash
cd backend

# Create the app user and database
# Linux:
sudo -u postgres psql -f db/setup.sql
# Windows / macOS:
psql -U postgres -f db/setup.sql

# Create the table (password: StrongPass123)
psql -U crud_user -d crud_db -h localhost -f db/schema.sql
```

> To use a different password, change it in both `db/setup.sql` and `.env`.

### 2. Start the backend (terminal 1)

```bash
cd backend
cp .env.example .env        # Windows CMD: copy .env.example .env
npm install
npm run dev
```

The API runs at http://localhost:5000.
Health check: http://localhost:5000/api/health should return `{"status":"ok","db":"up"}`.

### 3. Start the frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## API

| Method | Endpoint         | Description                                   | Success code |
|--------|------------------|-----------------------------------------------|--------------|
| GET    | `/api/health`    | Server and database status                    | 200          |
| GET    | `/api/tasks`     | List all tasks                                | 200          |
| GET    | `/api/tasks/:id` | Get one task                                  | 200          |
| POST   | `/api/tasks`     | Create a task `{ title, description }`        | 201          |
| PUT    | `/api/tasks/:id` | Update a task `{ title, description, completed }` | 200      |
| DELETE | `/api/tasks/:id` | Delete a task                                 | 204          |

Example:
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn SQL","description":"step 1"}'
```

## Verifying that it works

1. **UI:** add a task, then refresh the page. It should still be there.
2. **Browser DevTools:** press F12, open **Network**, and check the `POST /api/tasks` request (`201 Created`).
3. **Backend logs:** the terminal shows each request, for example `POST /api/tasks`.
4. **Database:**
   ```bash
   psql -U crud_user -d crud_db -h localhost -c "SELECT * FROM tasks;"
   ```

## Security notes

- **SQL injection protection:** every query uses parameterized placeholders (`$1, $2`) and never builds SQL by joining strings.
- **Least privilege:** the app connects as `crud_user`, which owns only `crud_db`, never as the `postgres` superuser.
- **Secrets:** credentials live in `.env`, which is excluded from git. Only `.env.example` is committed.
- **Input validation:** invalid IDs return `400`, and missing titles are rejected before they reach the database.
- **Error handling:** a central error handler returns a generic `500` without exposing stack traces.
- **Graceful shutdown:** on `SIGINT`/`SIGTERM`, the server closes HTTP connections and the database pool cleanly.


Press `Ctrl + C` in each terminal. Next time, you only need `npm run dev` in `backend/` and `frontend/`.
