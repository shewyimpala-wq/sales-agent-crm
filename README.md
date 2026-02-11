# SalesAgentCRM

Production-style CRM for sales teams with a Telegram bot interface, Node.js backend API, PostgreSQL database, and React admin dashboard.

## Architecture

- `database/` SQL schema + seed data
- `backend/` Express REST API (clean modular structure)
- `bot/` Telegraf Telegram bot for sales agents
- `frontend/` React + Tailwind admin dashboard

## Features

### Authentication & Roles
- Telegram-based login (`/api/auth/telegram`)
- `admin` and `agent` roles
- Admin can update agent role

### Shops
- Create, edit, list, view shops
- Assign/unassign shop to an agent

### Returns
- Agent creates returns from Telegram bot
- Admin/agent return history with filters

### Agent Bot Commands
- `/start`
- `/my_shops`
- `/add_return`
- `/my_returns`
- `/today_tasks`
- `/help`

### Admin Dashboard Pages
- Login
- Shops
- Agents
- Returns
- Analytics

## 1) Database Setup

Create database:

```bash
createdb sales_agent_crm
psql -d sales_agent_crm -f database/schema.sql
psql -d sales_agent_crm -f database/seed.sql
```

## 2) Backend Setup (`/backend`)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Environment:

- `PORT` (default `4000`)
- `DATABASE_URL` (postgres connection string)
- `JWT_SECRET`

## 3) Telegram Bot Setup (`/bot`)

```bash
cd bot
cp .env.example .env
npm install
npm start
```

Set in `.env`:

- `BOT_TOKEN` from BotFather
- `API_BASE_URL=http://localhost:4000/api`
- `DEFAULT_ROLE=agent`

## 4) Admin Dashboard Setup (`/frontend`)

```bash
cd frontend
npm install
npm run dev
```

Optional env (`frontend/.env`):

```bash
VITE_API_URL=http://localhost:4000/api
```

Open `http://localhost:5173`.

Use seeded admin login:

- Telegram ID: `111111111`
- Name: `Admin User`

## REST API Highlights

- `POST /api/auth/telegram`
- `GET /api/agents` (admin)
- `PATCH /api/agents/:id/role` (admin)
- `POST /api/shops` (admin)
- `GET /api/shops`
- `GET /api/shops/:id`
- `PUT /api/shops/:id` (admin)
- `PATCH /api/shops/:id/assign` (admin)
- `POST /api/returns`
- `GET /api/returns?agent_id=&shop_id=&from=&to=`
- `GET /api/analytics/overview` (admin)

## Local Run Order

1. Start PostgreSQL and apply SQL scripts
2. Run backend on `:4000`
3. Run frontend on `:5173`
4. Run Telegram bot

## Notes for Production Hardening

- Validate Telegram login signatures from Telegram WebApp
- Add refresh token strategy
- Add structured logging + rate limiting
- Add migrations (e.g., Prisma/Knex/Drizzle)
- Add tests and CI/CD
- Use HTTPS + secure secret management
