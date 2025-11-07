# Node.js (NestJS) Backend — Mini Task

## Goal

Build a tiny yet production-minded NestJS service that exposes two read endpoints over a single table.  
Show me you can structure a clean project fast, think about API limits, and ship a Dockerized app.

---

## Functional Requirements

### Data model (one table)

**Database:** any SQL DB (PostgreSQL preferred).  
**Table:** `records` with columns:

- `id` (uuid or autoincrement primary key)
- `title` (string, 255)
- `value` (numeric/integer)
- `description` (text)
- `created_at` (timestamp, default now)

### Seeding (CLI)

Provide a console command that creates **N** random rows.

```bash
npm run seed:table N
```

    •	Use faker/seedrandom or similar.
    •	Make it idempotent enough for repeated runs (e.g., truncate first or add a --append flag if you want).
    •	Keep it fast (bulk insert).

API

1. `GET /list`

Returns paginated list of rows.

Query params:
• limit (default 50, max 200)
• offset (default 0)
• Optional: sort in (created_at|value), order in (asc|desc)

Response:

```
{
  "data": [ { /* row */ }, ... ],
  "meta": { "total": 1234, "limit": 50, "offset": 0 }
}
```

Think about indexes for the sort you choose.

2. `GET /aggregated?from=N&to=M`

Count rows by value relative to the range [N, M]:

```
{
  "before": A,   // value < N
  "inside": B,   // N <= value <= M
  "after": C     // value > M
}
```

Validate inputs (numbers, from <= to).

---

## Non-Functional Requirements

- NestJS project with modules/services/controllers split (no “everything in controller”).
- Docker Compose: one service for the app, one for the DB.
- Configuration via .env (DB host, port, user, pass, DB name, NODE_ENV).
- ORM: TypeORM or Prisma (your choice).
- Command for seeding:
  - Implement via a Nest Command pattern (e.g., custom script with ts-node or nestjs-command).
    - Must be runnable with npm run seed:table N.
    - Validation with class-validator / class-transformer.
  - Logging: structured console logs on start & each request.
  - README with clear run steps and API examples.
  - If AI tools used: commit .md notes (e.g., /notes/ai.md) in repo.

---

## Deliverables

- Public Git repo with:
- docker-compose.yml
- NestJS app (e.g., /src with app.module.ts, records module)
- DB migration(s)
- Seed command
- .env.example
- README.md
- /notes/ai.md (if AI tools used)
- Bonus: lightweight unit test for aggregation.

---

## Evaluation Rubric (10 points)

| Area         | Points | Description                                       |
| ------------ | -----: | ------------------------------------------------- |
| Docker Setup |      2 | Runs with one command, env documented             |
| Architecture |      2 | Clean Nest structure, DTOs, config                |
| Data Layer   |      2 | Migrations, indexes, schema                       |
| Seeding      |      2 | `npm run seed:table N` works                      |
| API          |      2 | Pagination, aggregation, validation, examples     |
| Bonus        |     +2 | Tests, rate-limit, CI, admin UI, or security note |

---

## Timebox & Constraints

- 1–2 hours max.
- AI tools allowed.
- If using Cursor/Claude/Copilot → commit .md artifacts.
- Focus on clarity and correctness, not overengineering.

---

## Quick Start

```
cp .env.example .env
docker compose up -d
npm run migration:run
npm run seed:table 500
curl http://localhost:3000/list
curl "http://localhost:3000/aggregated?from=10&to=100"
```
