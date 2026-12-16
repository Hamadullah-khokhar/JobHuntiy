# System Architecture: JobTrack – Smart Job Application Tracker

---

## 1. System Overview & Architecture Diagram

**JobTrack** follows a classic **3-tier client-server architecture** optimized for a modern MERN stack deployment:
- **Client Tier (Vercel):** React + Vite single-page application (SPA) styled with Tailwind CSS, using React Router for navigation, `@dnd-kit` for Kanban drag-and-drop, and Recharts for analytics.
- **Application Tier (Render):** Node.js + Express REST API handling business logic, input validation, `bcrypt` password hashing, and `httpOnly` cookie JWT authentication.
- **Data Tier (MongoDB Atlas):** Managed MongoDB cluster accessed via Mongoose ODM with four normalized collections (`Users`, `Applications`, `Interviews`, `FollowUps`).

```text
+-----------------------------------+
|  Client Tier (Vercel)             |
|  React + Vite + Tailwind CSS      |
|  React Router, @dnd-kit, Recharts |
+-----------------+-----------------+
                  |  HTTPS (JSON + httpOnly Cookie)
                  |  CORS (credentials: true)
                  v
+-----------------+-----------------+
|  Application Tier (Render)        |
|  Node.js + Express.js REST API    |
|  Auth Middleware (JWT + CSRF)     |
|  Validation & Controllers         |
+-----------------+-----------------+
                  |  TLS (MongoDB Wire Protocol)
                  v
+-----------------+-----------------+
|  Data Tier (MongoDB Atlas)        |
|  Mongoose ODM                     |
|  [Users] [Applications]           |
|  [Interviews] [FollowUps]         |
+-----------------------------------+
```

---

## 2. Frontend-to-Backend-to-Database Request Flow

1. **User Action:** User interacts with the React UI (e.g., drags a Kanban card from `Applied` to `Interview`).
2. **API Request:** Frontend service layer (`fetch` or `axios`) sends an HTTPS request (e.g., `PATCH /api/applications/:id`) with `credentials: 'include'` so the browser automatically attaches the `httpOnly` JWT cookie.
3. **Middleware Pipeline:**
   - `cors` validates the `Origin` header against the allowed Vercel/localhost origin.
   - `cookie-parser` parses the `httpOnly` cookie.
   - `authMiddleware` verifies the JWT signature and attaches `req.userId`.
   - `csrfMiddleware` (if enabled) validates the CSRF protection header/token on state-changing requests.
4. **Controller & Ownership Check:** Controller queries MongoDB via Mongoose, filtering by both resource `_id` and `userId: req.userId` to enforce data isolation.
5. **Database Response:** MongoDB Atlas returns the updated document; Express sends a standardized JSON response back to React.

---

## 3. Recommended Backend Folder Structure

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # MongoDB Atlas connection via Mongoose
│   │   └── cors.js               # CORS options (origin allowlist, credentials: true)
│   ├── middleware/
│   │   ├── auth.middleware.js    # Verify httpOnly JWT cookie, attach req.userId
│   │   ├── error.middleware.js   # Centralized Express error handler
│   │   └── validate.middleware.js# Request body/params validation
│   ├── models/
│   │   ├── User.model.js
│   │   ├── Application.model.js
│   │   ├── Interview.model.js
│   │   └── FollowUp.model.js
│   ├── controllers/
│   │   ├── auth.controller.js    # register, login, logout, getMe
│   │   ├── user.controller.js    # updateProfile, updatePassword
│   │   ├── application.controller.js # CRUD, search/filter, cascade delete
│   │   ├── interview.controller.js   # CRUD for interviews
│   │   ├── followUp.controller.js    # CRUD + toggle complete
│   │   └── analytics.controller.js   # Dashboard KPIs + Recharts aggregations
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── application.routes.js
│   │   ├── interview.routes.js
│   │   ├── followUp.routes.js
│   │   └── analytics.routes.js
│   ├── utils/
│   │   ├── jwt.js                # Sign/verify JWT & cookie options helper
│   │   └── ApiError.js           # Custom error class with HTTP status codes
│   ├── app.js                    # Express app setup (middleware + routes)
│   └── server.js                 # Entry point (connect DB + listen on PORT)
├── .env.example
└── package.json
```

---

## 4. MongoDB Database Design (Four Collections)

1. **`Users`**: Stores account credentials, profile info, and weekly application goal.
2. **`Applications`**: Stores job applications, each linked to an owner (`userId`).
3. **`Interviews`**: Stores scheduled interview rounds, each linked to both `applicationId` and `userId`.
4. **`FollowUps`**: Stores in-app follow-up reminders, each linked to both `applicationId` and `userId`.

> **Why store `userId` on `Interviews` and `FollowUps` as well?**
> Storing `userId` directly on `Interviews` and `FollowUps` allows the Dashboard to query "Upcoming Interviews" and "Pending Follow-ups" for a user in a single fast query without joining through `Applications`, and makes ownership verification immediate.

---

## 5. Example MongoDB Documents & Mongoose Schema Fields

### 5.1 `Users`
**Schema Fields:**
- `name`: `String`, required, trimmed
- `email`: `String`, required, unique, lowercase, trimmed
- `password`: `String`, required (hashed with `bcrypt`, `select: false` by default)
- `targetRole`: `String`, optional
- `weeklyApplicationGoal`: `Number`, default `5`, min `1`
- `createdAt`, `updatedAt`: `Date` (via `timestamps: true`)

**Example Document:**
```json
{
  "_id": "65f1a2b3c4d5e6f7a8b9c001",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "$2b$10$hashedPasswordStringHere...",
  "targetRole": "Frontend Engineer",
  "weeklyApplicationGoal": 10,
  "createdAt": "2026-12-01T10:00:00.000Z",
  "updatedAt": "2026-12-10T14:30:00.000Z"
}
```

### 5.2 `Applications`
**Schema Fields:**
- `userId`: `ObjectId` (ref: `'User'`), required
- `companyName`: `String`, required, trimmed
- `jobTitle`: `String`, required, trimmed
- `status`: `String`, enum `['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn']`, default `'Wishlist'`
- `applicationDate`: `Date`, default `Date.now`
- `jobUrl`: `String`, optional
- `location`: `String`, optional (e.g., `"Remote"`, `"New York, NY"`)
- `salaryRange`: `String`, optional
- `contactPerson`: `String`, optional
- `contactEmail`: `String`, optional
- `notes`: `String`, optional
- `createdAt`, `updatedAt`: `Date`

**Example Document:**
```json
{
  "_id": "65f1a2b3c4d5e6f7a8b9c010",
  "userId": "65f1a2b3c4d5e6f7a8b9c001",
  "companyName": "Stripe",
  "jobTitle": "Frontend Engineer",
  "status": "Interview",
  "applicationDate": "2026-12-10T00:00:00.000Z",
  "jobUrl": "https://stripe.com/jobs/123",
  "location": "Remote",
  "salaryRange": "$130k - $160k",
  "contactPerson": "Alex Rivera",
  "contactEmail": "alex@stripe.com",
  "notes": "Completed take-home assessment.",
  "createdAt": "2026-12-10T12:00:00.000Z",
  "updatedAt": "2026-12-14T09:15:00.000Z"
}
```

### 5.3 `Interviews`
**Schema Fields:**
- `userId`: `ObjectId` (ref: `'User'`), required
- `applicationId`: `ObjectId` (ref: `'Application'`), required
- `round`: `String`, required (e.g., `"Phone Screen"`, `"Technical"`, `"Final"`)
- `scheduledAt`: `Date`, required
- `meetingLink`: `String`, optional
- `location`: `String`, optional
- `notes`: `String`, optional
- `createdAt`, `updatedAt`: `Date`

**Example Document:**
```json
{
  "_id": "65f1a2b3c4d5e6f7a8b9c020",
  "userId": "65f1a2b3c4d5e6f7a8b9c001",
  "applicationId": "65f1a2b3c4d5e6f7a8b9c010",
  "round": "Technical Round",
  "scheduledAt": "2026-12-18T14:00:00.000Z",
  "meetingLink": "https://meet.google.com/abc-defg-hij",
  "notes": "Review React performance & system design.",
  "createdAt": "2026-12-14T09:20:00.000Z",
  "updatedAt": "2026-12-14T09:20:00.000Z"
}
```

### 5.4 `FollowUps`
**Schema Fields:**
- `userId`: `ObjectId` (ref: `'User'`), required
- `applicationId`: `ObjectId` (ref: `'Application'`), required
- `dueDate`: `Date`, required
- `note`: `String`, required, trimmed
- `isCompleted`: `Boolean`, default `false`
- `createdAt`, `updatedAt`: `Date`

**Example Document:**
```json
{
  "_id": "65f1a2b3c4d5e6f7a8b9c030",
  "userId": "65f1a2b3c4d5e6f7a8b9c001",
  "applicationId": "65f1a2b3c4d5e6f7a8b9c010",
  "dueDate": "2026-12-17T00:00:00.000Z",
  "note": "Email Alex for feedback on technical round.",
  "isCompleted": false,
  "createdAt": "2026-12-14T09:25:00.000Z",
  "updatedAt": "2026-12-14T09:25:00.000Z"
}
```

---

## 6. Relationships Using ObjectId References

```text
Users (1) ──────< (N) Applications
  │                      │
  │                      ├──────< (N) Interviews
  │                      │
  └──────────────────────┴──────< (N) FollowUps
```
- **User → Applications:** One-to-Many (`Applications.userId` → `Users._id`).
- **Application → Interviews:** One-to-Many (`Interviews.applicationId` → `Applications._id`).
- **Application → FollowUps:** One-to-Many (`FollowUps.applicationId` → `Applications._id`).
- **User → Interviews / FollowUps:** Direct `userId` reference on both for fast dashboard queries and strict ownership checks.

---

## 7. Recommended Indexes & Validation Rules

### Indexes
- `Users`: `{ email: 1 }` (`unique: true`).
- `Applications`: `{ userId: 1, status: 1 }` (fast Kanban & status filtering); `{ userId: 1, applicationDate: -1 }` (fast sorting).
- `Interviews`: `{ userId: 1, scheduledAt: 1 }` (fast upcoming interviews query); `{ applicationId: 1 }`.
- `FollowUps`: `{ userId: 1, isCompleted: 1, dueDate: 1 }` (fast pending/overdue reminders query); `{ applicationId: 1 }`.

### Validation Rules
- **Users:** Valid email format; password minimum 8 characters before hashing; `weeklyApplicationGoal >= 1`.
- **Applications:** `companyName` and `jobTitle` required; `status` strictly validated against the 6-value enum; `jobUrl` validated as a URL if provided.
- **Interviews:** `round` and valid `scheduledAt` date required.
- **FollowUps:** `note` and valid `dueDate` required.

---

## 8. REST API Endpoint Plan

### Auth (`/api/auth`)
- `POST /api/auth/register` – Register user, hash password, set `httpOnly` JWT cookie.
- `POST /api/auth/login` – Verify credentials, set `httpOnly` JWT cookie.
- `POST /api/auth/logout` – Clear `httpOnly` JWT cookie.
- `GET /api/auth/me` – Return currently authenticated user profile.

### User Profile (`/api/users`)
- `PATCH /api/users/profile` – Update `name`, `targetRole`, `weeklyApplicationGoal`.
- `PATCH /api/users/password` – Verify current password and update to new hashed password.

### Applications (`/api/applications`)
- `GET /api/applications` – List user's applications (supports `?search=`, `?status=`, `?sort=`).
- `POST /api/applications` – Create a new application.
- `GET /api/applications/:id` – Get single application with its interviews and follow-ups.
- `PATCH /api/applications/:id` – Update application fields or status (used by Kanban & Edit).
- `DELETE /api/applications/:id` – Delete application and cascade-delete associated interviews and follow-ups.

### Interviews (`/api/interviews`)
- `GET /api/interviews/upcoming` – List upcoming interviews for the logged-in user (Dashboard).
- `POST /api/interviews` – Add an interview to an application.
- `PATCH /api/interviews/:id` – Update an interview.
- `DELETE /api/interviews/:id` – Delete an interview.

### Follow-Ups (`/api/followups`)
- `GET /api/followups/pending` – List pending/overdue follow-ups for the logged-in user (Dashboard).
- `POST /api/followups` – Add a follow-up reminder to an application.
- `PATCH /api/followups/:id` – Update reminder or toggle `isCompleted`.
- `DELETE /api/followups/:id` – Delete a follow-up reminder.

### Dashboard & Analytics
- `GET /api/dashboard/summary` – Return Dashboard KPIs (Total Applications, Active Interviews, Offers, Pending Follow-ups), upcoming interviews, pending/overdue follow-ups, and recent applications.
- `GET /api/analytics` – Return Recharts analytics data (status distribution, applications over time, and conversion rates).

---

## 9. Authentication Flow (`httpOnly` Cookie JWT)

1. **Login / Register:** Server validates credentials, signs a JWT (`{ userId }`, e.g., `expiresIn: '7d'`), and sets it via `res.cookie('token', jwt, cookieOptions)`.
2. **Cookie Options:**
   - `httpOnly: true` (inaccessible to `document.cookie` / XSS).
   - `secure: process.env.NODE_ENV === 'production'` (HTTPS only in production).
   - `sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'` (`none` required for cross-origin Vercel ↔ Render cookies).
   - `maxAge: 7 * 24 * 60 * 60 * 1000`.
3. **Subsequent Requests:** Frontend sends `credentials: 'include'`. `auth.middleware.js` reads `req.cookies.token`, verifies it with `JWT_SECRET`, and sets `req.userId`.
4. **Logout:** `POST /api/auth/logout` calls `res.clearCookie('token', cookieOptions)`.

---

## 10. CORS, CSRF, Authorization & Data Isolation

- **CORS:** Configured with `origin: process.env.CLIENT_URL` (Vercel URL in prod, `http://localhost:5173` in dev), `credentials: true`, and `allowedHeaders: ['Content-Type', 'X-Requested-With']`. Wildcard `*` is **never** used with `credentials: true`.
- **Selected MVP CSRF Approach:** Because `sameSite: 'none'` sends cookies on cross-origin requests, all state-changing routes (`POST`, `PUT`, `PATCH`, `DELETE`) enforce:
  1. **Strict `Origin` validation** against `process.env.CLIENT_URL`.
  2. **Custom `X-Requested-With` header** requirement (e.g., `X-Requested-With: XMLHttpRequest`), which browsers block cross-origin without explicit CORS preflight approval.
- **Deployment Note (Cross-Site Cookies):** Vercel (`*.vercel.app`) and Render (`*.onrender.com`) default domains are **cross-site**. Modern browsers' third-party cookie restrictions (e.g., Safari ITP, Chrome Privacy Sandbox) may block `sameSite: 'none'` cookies on cross-site requests. Test authentication across target browsers early, and consider hosting frontend and backend under **custom domains sharing the same parent domain** (e.g., `app.yourdomain.com` and `api.yourdomain.com`) or using a **same-origin reverse proxy** (e.g., Vercel rewrites).
- **Authorization & Data Isolation:**
  - Every database query on `Applications` includes `userId: req.userId`.
  - Creating, reading, updating, and deleting `Interviews` and `FollowUps` must verify ownership of **both** the authenticated user (`userId: req.userId`) and the associated `Application` (`Application.findOne({ _id: applicationId, userId: req.userId })`). If not found, return `404 Not Found` (preventing ID enumeration).

---

## 11. Application Deletion & Cleanup Strategy

When a user confirms deletion of an application (`DELETE /api/applications/:id`), the backend uses a **Mongoose transaction** (`session.withTransaction()`) so all operations succeed or fail together:
1. Start a Mongoose `ClientSession` and begin a transaction.
2. Verify ownership: find the application where `_id = id` and `userId = req.userId`.
3. Delete all associated `Interviews` (`Interview.deleteMany({ applicationId: id, userId: req.userId }, { session })`).
4. Delete all associated `FollowUps` (`FollowUp.deleteMany({ applicationId: id, userId: req.userId }, { session })`).
5. Delete the `Application` document (`Application.deleteOne({ _id: id, userId: req.userId }, { session })`).
6. Commit the transaction. **Rollback behavior:** If any step fails, the transaction aborts and rolls back all changes, leaving the application, interviews, and follow-ups intact and returning a `500` error.

---

## 12. Error Handling & API Response Conventions

- **Success Responses:**
  - `200 OK` / `201 Created`: `{ "success": true, "data": { ... } }`
- **Error Responses:**
  - Centralized `error.middleware.js` catches thrown `ApiError`s, Mongoose `ValidationError` (`400`), duplicate key `11000` (`409`), and invalid `ObjectId` `CastError` (`400`).
  - Format: `{ "success": false, "message": "Human-readable error message" }`.
- **Standard Status Codes:** `200`, `201`, `400` (Bad Request), `401` (Unauthorized / Expired Cookie), `403` (Forbidden), `404` (Not Found), `409` (Conflict), `500` (Internal Server Error).

---

## 13. Required Environment Variables

### Backend (Render / `.env`)
- `PORT` (e.g., `5000`)
- `NODE_ENV` (`development` or `production`)
- `MONGODB_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (long, random cryptographic secret)
- `JWT_EXPIRES_IN` (e.g., `7d`)
- `CLIENT_URL` (e.g., `https://jobtrack.vercel.app` or `http://localhost:5173`)

### Frontend (Vercel / `.env`)
- `VITE_API_URL` (e.g., `https://jobtrack-api.onrender.com/api` or `http://localhost:5000/api`)
