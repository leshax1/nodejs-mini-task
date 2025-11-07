# NestJS Records API

A production-ready NestJS backend service that exposes two read endpoints over a single `records` table with pagination, sorting, and aggregation capabilities.

## Features

- ✅ RESTful API with pagination and sorting
- ✅ Value range aggregation endpoint
- ✅ PostgreSQL database with TypeORM
- ✅ Docker Compose setup
- ✅ Database migrations
- ✅ Seeding command with bulk insert
- ✅ Input validation with class-validator
- ✅ Structured logging
- ✅ Unit tests

## Prerequisites

- Node.js 20+
- Docker and Docker Compose
- npm or yarn

## Quick Start

1. **Clone the repository and install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

```bash
cp .env.example .env
```

The `.env` file will be created with default values. You can modify them if needed.

3. **Start the application with Docker Compose:**

```bash
docker-compose up -d
```

This will start both the PostgreSQL database and the NestJS application.

4. **Run database migrations:**

```bash
npm run migration:run
```

5. **Seed the database:**

```bash
npm run seed:table 500
```

This will create 500 random records in the database.

6. **Test the API:**

```bash
# Get paginated list
curl http://localhost:3000/list

# Get paginated list with parameters
curl "http://localhost:3000/list?limit=10&offset=0&sort=value&order=asc"

# Get aggregated data
curl "http://localhost:3000/aggregated?from=10&to=100"
```

## API Endpoints

### GET /list

Returns a paginated list of records.

**Query Parameters:**

- `limit` (optional, default: 50, max: 200) - Number of records per page
- `offset` (optional, default: 0) - Number of records to skip
- `sort` (optional, default: 'created_at') - Sort field: 'created_at' or 'value'
- `order` (optional, default: 'desc') - Sort order: 'asc' or 'desc'

**Example Request:**

```bash
curl "http://localhost:3000/list?limit=10&offset=0&sort=value&order=asc"
```

**Example Response:**

```json
{
  "data": [
    {
      "id": "uuid-here",
      "title": "Sample Title",
      "value": 42,
      "description": "Sample description",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "total": 500,
    "limit": 10,
    "offset": 0
  }
}
```

### GET /aggregated

Returns count of records by value relative to the specified range [from, to].

**Query Parameters:**

- `from` (required) - Lower bound of the range
- `to` (required) - Upper bound of the range (must be >= from)

**Example Request:**

```bash
curl "http://localhost:3000/aggregated?from=10&to=100"
```

**Example Response:**

```json
{
  "before": 25,
  "inside": 150,
  "after": 325
}
```

Where:

- `before`: count of records with value < from
- `inside`: count of records with from <= value <= to
- `after`: count of records with value > to

## Project Structure

```
src/
├── config/              # Configuration files
│   ├── typeorm-config.service.ts
│   └── typeorm.config.ts
├── records/             # Records module
│   ├── dto/            # Data Transfer Objects
│   ├── entities/       # TypeORM entities
│   ├── records.controller.ts
│   ├── records.service.ts
│   └── records.module.ts
├── commands/           # CLI commands
│   └── seed-table.command.ts
├── migrations/         # Database migrations
│   └── 1700000000000-CreateRecordsTable.ts
├── app.module.ts       # Root module
└── main.ts            # Application entry point
```

## Available Scripts

- `npm run build` - Build the application
- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:prod` - Start in production mode
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert the last migration
- `npm run seed:table N` - Seed the database with N records
- `npm test` - Run unit tests
- `npm run test:cov` - Run tests with coverage

## Database Schema

The `records` table has the following structure:

- `id` (uuid, primary key)
- `title` (varchar 255)
- `value` (numeric)
- `description` (text, nullable)
- `created_at` (timestamp, default: now)

**Indexes:**

- Index on `created_at` for sorting
- Index on `value` for sorting and aggregation queries

## Development

### Running without Docker

If you prefer to run the application without Docker:

1. Start PostgreSQL locally
2. Update `.env` with your local database credentials
3. Run migrations: `npm run migration:run`
4. Start the app: `npm run start:dev`

### Adding New Migrations

```bash
npm run migration:generate -- src/migrations/MigrationName
```

## Testing

Run unit tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:cov
```

## Environment Variables

See `.env.example` for all available environment variables:

- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `DB_DATABASE` - Database name
- `NODE_ENV` - Environment (development/production)
- `PORT` - Application port

## License

MIT
