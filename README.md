# Library API

A RESTful library management API built with Node.js, TypeScript, Express and PostgreSQL.

Features book CRUD operations, borrowing and returning books, request validation, database transactions, row-level locking, migrations and integration tests.

## Tech Stack

- Node.js
- TypeScript
- Express
- PostgreSQL
- Zod
- Jest & Supertest
- node-pg-migrate

## API Endpoints

| Method | Endpoint            | Description   |
| ------ | ------------------- | ------------- |
| GET    | `/books`            | Get all books |
| GET    | `/books/:id`        | Get a book    |
| POST   | `/books`            | Create a book |
| PATCH  | `/books/:id`        | Update a book |
| DELETE | `/books/:id`        | Delete a book |
| POST   | `/books/:id/borrow` | Borrow a book |
| POST   | `/books/:id/return` | Return a book |

## Setup

### Requirements

- Node.js
- PostgreSQL

### Installation

```bash
git clone https://github.com/lilitbaghunts/library-api.git
cd library-api
npm install
```

### Environment Variables

Create `.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=library_api
DATABASE_URL=postgres://your_user:your_password@localhost:5432/library_api
```

Create `.env.test` for the test database:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=library_api_test
DATABASE_URL=postgres://your_user:your_password@localhost:5432/library_api_test
```

### Database

Create the databases:

```sql
CREATE DATABASE library_api;
CREATE DATABASE library_api_test;
```

Run migrations:

```bash
npm run migrate
npm run migrate:test
```

### Run

```bash
npm run dev
```

## Testing

Tests use a separate PostgreSQL database.

```bash
npm test
```
