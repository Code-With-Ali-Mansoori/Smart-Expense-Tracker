# AI Smart Notes App (Backend API)

Welcome! This repository houses the backend API for the **AI Smart Notes App**. 

## Why I Built This Project
This project was built as a practical, hands-on execution of my learning journey in backend development. The goal was to build a production-ready, highly optimized, and modern API by combining relational databases, caching systems, robust authentication mechanisms, and artificial intelligence.

Key concepts implemented in this codebase include:
- **Relational Data Modeling:** Custom database structures using PostgreSQL.
- **Cache-Aside Pattern:** High-performance data retrieval and storage using Redis.
- **AI-Powered Workflows:** Intelligent document content parsing with Google Gemini.
- **Security & Session Management:** Dual-token JWT (Access + Refresh) authentication flow with secure cookies.

---

## Tech Stack
* **Runtime & Framework:** Node.js, Express, TypeScript
* **Database & ORM:** PostgreSQL, Prisma ORM
* **Caching & Performance:** Redis (ioredis)
* **AI Integration:** Google Gemini API (`@google/genai`)
* **Security:** JWT (JSON Web Tokens), bcrypt, cookie-parser

---

## API Documentation & How It Works

### 🔐 Authentication (`/auth`)

* **`POST /auth/register`**
  Registers a new user by hashing their password with bcrypt and creating their profile in PostgreSQL.
* **`POST /auth/login`**
  Validates credentials. If successful, issues JWT Access and Refresh tokens, storing them securely in HTTP-only cookies.
* **`GET /auth/refresh-token`**
  Verifies the refresh token stored in the cookie and generates a brand-new access token to keep the session alive.
* **`GET /auth/logout`**
  Clears the authentication cookies, successfully logging the user out.

### 📝 Notes & AI Operations (`/notes`)

* **`POST /notes/create-notes`** *(Authenticated)*
  Creates a new note. Before saving, it calls **Google Gemini AI** to automatically generate a structured summary and relevant tags based on the note's content, storing both the note and the AI-generated metadata.
* **`GET /notes/read-notes/:id`** *(Authenticated)*
  Retrieves a specific note using a **Cache-Aside Pattern**:
  1. Checks **Redis** cache for the note.
  2. On cache hit: Returns cached note details immediately.
  3. On cache miss: Queries **PostgreSQL**, caches the result in **Redis** (with an expiration time), and returns it.
* **`PUT /notes/update-notes/:id`** *(Authenticated)*
  Updates the note in PostgreSQL. If the title or content has changed, it calls **Gemini** to regenerate the AI summary and tags, and then updates/synces the cache in **Redis**.
* **`DELETE /notes/delete-notes/:id`** *(Authenticated)*
  Removes the note and its AI content from PostgreSQL and invalidates (deletes) the corresponding cached entry in **Redis**.

---

## Getting Started

### Prerequisites
Make sure you have Node.js, PostgreSQL, and Redis installed and running on your machine.

### Installation
1. Clone the repository and navigate into the `Server` directory:
   ```bash
   cd Server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file in the `Server` directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/db"
   REDIS_URL="redis://localhost:6379"
   GEMINI_API_KEY="your-gemini-api-key"
   JWT_ACCESS_SECRET="your-access-secret"
   JWT_REFRESH_SECRET="your-refresh-secret"
   PORT=5000
   ```
4. Run Prisma migrations to set up the database:
   ```bash
   npx prisma migrate dev
   ```
5. Start the development server (which compiles TypeScript and starts the nodemon process):
   ```bash
   npm run dev
   ```
