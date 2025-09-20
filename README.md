# Users Management REST API — Prodigy Internship (Tasks 1–4)

This is a Node.js Express backend API for managing users, developed progressively over **Tasks 1–4** of the Prodigy InfoTech internship.

- **Task 1:** Basic CRUD operations using in-memory storage
- **Task 2:** PostgreSQL integration for persistent storage
- **Task 3:** Caching with Redis to optimize frequently accessed endpoints
- **Task 4:** JWT-based authentication and role-based authorization

**Technology Stack:** Node.js, Express.js, PostgreSQL, Redis, JWT

---

## Features

- Task 1: CRUD operations on users (`id`, `name`, `email`, `age`) in memory
- Task 2: Persistent storage with PostgreSQL
- Task 3: Redis caching with expiration and cache invalidation
- Task 4: User registration, login, JWT authentication, role-based access control
- Input validation and proper error handling

---

## Setup Instructions

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/tsionmekasha/HotelBooking.git
   cd HotelBooking
   npm install
   ```
2. Create a `.env` file with your PostgreSQL and JWT credentials:

   ```env
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=121921
   DB_NAME=prodigydb
   DB_DIALECT=postgres
   PORT=5000
   JWT_SECRET=MyUltraSafeRandomJWTKey123!@#
   JWT_EXPIRES_IN=24h
   REDIS_HOST=127.0.0.1
   REDIS_PORT=6379
   REDIS_TTL=3600

   ```

3. Run database migrations(if applicable) or manually create users table in PostgreSQL
4. Start the server:
   ```bash
   npm run dev
   # or
   node index.js
   ```
5. API will run at http://localhost:5000

## Tasks

### Task 1 - In-Memory CRUD API

**Goal:** Implement CRUD operations for users in memory.

### Task 2 - Database Integration

**Goal:** Replace in-memory storage with PostgreSQL.

### Task 3 - Caching with Redis

**Goal:** Optimize performance by caching frequently accessed endpoints.

### Task 4 - Authentication & Authorization

**Goal:** Secure the API using JWT and roles.

## Notes

- All authenticated endpoints require the header: `Authorization: Bearer <your_jwt_token>`
- Error responses use standard HTTP status codes and JSON messages.
  -All tasks are included in this single repository, and GitHub link can be used for Tasks 1–4 submission.
