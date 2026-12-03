# Tasks CRUD: Node.js + React + PostgreSQL (առանց Docker-ի)

## Ինչ պետք է տեղադրված լինի
- Node.js (LTS)
- PostgreSQL (psql-ով)

## 1. Բազա (մեկ անգամ)
Տերմինալում (ՈՉ psql-ի ներսում), `backend` թղթապանակում.

```bash
# Windows / macOS
psql -U postgres -f db/setup.sql
# Linux
sudo -u postgres psql -f db/setup.sql

# Աղյուսակը
psql -U crud_user -d crud_db -h localhost -f db/schema.sql
```
(գաղտնաբառը՝ `StrongPass123`, կարող եք փոխել `db/setup.sql`-ում և `.env`-ում)

## 2. Backend
```bash
cd backend
cp .env.example .env        # Windows CMD: copy .env.example .env
npm install
npm run dev                 # http://localhost:5000
```
Ստուգում. http://localhost:5000/api/health → `{"status":"ok","db":"up"}`

## 3. Frontend (նոր տերմինալում)
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

## API
| Method | URL | Գործողություն |
|---|---|---|
| GET | /api/health | Սերվերի և բազայի վիճակը |
| GET | /api/tasks | Բոլոր task-երը |
| GET | /api/tasks/:id | Մեկ task |
| POST | /api/tasks | Ստեղծել `{title, description}` |
| PUT | /api/tasks/:id | Թարմացնել `{title, description, completed}` |
| DELETE | /api/tasks/:id | Ջնջել |

## Ճարտարապետություն
```
Browser (React :5173) --/api--> Vite proxy --> Express (:5000) --SQL--> PostgreSQL (:5432)
```
