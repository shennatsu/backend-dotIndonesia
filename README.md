# Task Manager API — DOT Indonesia Technical Test

A RESTful API for managing tasks, built with **NestJS**, **TypeORM**, and **PostgreSQL**. This project includes secure JWT authentication and a task management system where every task is relationally bound to its owner.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | NestJS (Node.js) |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | TypeORM |
| Authentication | Passport.js + JWT |
| Password Hashing | bcrypt |
| Validation | class-validator |
| Testing | Jest + Supertest (E2E) |

---

## Project Architecture — Modular Pattern

This project uses NestJS's **Modular Architecture** pattern, where each feature domain (Auth, Users, Tasks) lives in its own self-contained module with its own controller, service, and entity.

```
src/
├── auth/           → JWT & Passport strategies, login, register
│   ├── dto/        → RegisterDto, LoginDto
│   ├── guards/     → JwtAuthGuard, LocalAuthGuard
│   └── strategies/ → jwt.strategy.ts, local.strategy.ts
├── users/          → User profile management
├── tasks/          → Task CRUD (protected by JWT)
│   └── dto/        → CreateTaskDto, UpdateTaskDto
├── common/
│   └── decorators/ → @GetUser() custom decorator
├── app.module.ts   → Root module, TypeORM config
└── main.ts         → App bootstrap, ValidationPipe
```

### Why Modular Architecture?

1. **Separation of concerns** — Auth logic doesn't bleed into Task logic. Each module is responsible for exactly one domain.
2. **Scalability** — Adding a new feature (e.g. Categories) means creating a new module without touching existing code.
3. **Testability** — Each module can be tested in isolation by mocking its dependencies.
4. **NestJS convention** — This is the pattern NestJS is designed around, making the codebase predictable and easy for other developers to navigate.

---

## Database Schema

### users
| Column | Type | Constraint |
|---|---|---|
| id | integer | PRIMARY KEY, AUTO INCREMENT |
| name | varchar | NOT NULL |
| email | varchar | NOT NULL, UNIQUE |
| password | varchar | NOT NULL (bcrypt hashed) |
| createdAt | timestamp | AUTO |
| updatedAt | timestamp | AUTO |

### tasks
| Column | Type | Constraint |
|---|---|---|
| id | integer | PRIMARY KEY, AUTO INCREMENT |
| title | varchar | NOT NULL |
| description | varchar | NOT NULL |
| status | varchar | NOT NULL (OPEN / IN_PROGRESS / DONE) |
| userId | integer | FOREIGN KEY → users.id |
| createdAt | timestamp | AUTO |
| updatedAt | timestamp | AUTO |

**Relation:** One User → Many Tasks (OneToMany / ManyToOne)

---

## How to Run

### Prerequisites
- Node.js v18+
- PostgreSQL running locally
- Database named `task_manager_db` created

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd task-manager-api
npm install
```

### 2. Setup Database
Make sure PostgreSQL is running, then create the database:
```sql
CREATE DATABASE task_manager_db;
```

The app uses these default credentials (see `src/app.module.ts`):
```
host: localhost
port: 5432
username: postgres
password: postgres
database: task_manager_db
```

### 3. Run the App
```bash
# Development (with hot reload)
npm run start:dev

# Production
npm run start:prod
```

App will be running at: `http://localhost:3000`

---

## API Endpoints

All endpoints prefixed with `http://localhost:3000`

### Auth (Public)
| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register new user |
| POST | /auth/login | Login → returns JWT token |

### Users (Protected 🔒)
| Method | Endpoint | Description |
|---|---|---|
| GET | /users/me | Get own profile |

### Tasks (Protected 🔒)
| Method | Endpoint | Description |
|---|---|---|
| POST | /tasks | Create a new task |
| GET | /tasks | Get all tasks (current user only) |
| PATCH | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

> 🔒 Protected routes require `Authorization: Bearer <token>` header.

---

## API Documentation

Import `Task-Manager-API.postman_collection.json` into Postman.

Flow:
1. **Register** → create your account
2. **Login** → JWT token auto-saved to `{{accessToken}}`
3. **Create Task** → task ID auto-saved to `{{taskId}}`
4. All other requests use those variables automatically — no manual copy-paste needed

---

## Running E2E Tests

E2E tests cover the full JWT authentication flow and all Task CRUD operations.

```bash
npm run test:e2e
```

Expected output:
```
PASS  test/auth.e2e-spec.ts
PASS  test/task-e2e-spec.ts
Tests: 9 passed, 9 total
```

### Test Scenarios Covered

**Auth (auth.e2e-spec.ts)**
- ✅ Register new user → 201
- ✅ Login → returns JWT token
- ✅ Access protected route without token → 401
- ✅ Access protected route with fake/invalid token → 401
- ✅ Access protected route with valid token → 200

**Tasks (task-e2e-spec.ts)**
- ✅ Create task (authenticated) → 201
- ✅ Get all tasks → 200, returns array
- ✅ Update task status → 200
- ✅ Delete task → 200

---

## Key Implementation Notes

- Passwords are hashed using **bcrypt** (10 salt rounds) before being stored
- JWT tokens expire after **1 hour**
- The `password` column uses `select: false` so it's never returned in API responses
- Task queries always filter by `userId` from the JWT payload — users can never access other users' tasks
- `ValidationPipe` is applied globally so all DTOs are automatically validated