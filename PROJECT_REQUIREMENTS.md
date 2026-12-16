# Project Requirements Document (PRD): JobTrack – Smart Job Application Tracker

---

## 1. Project Overview & Problem Statement

### Project Overview
**JobTrack** is a full-stack web application designed to help job seekers organize, track, and analyze their job search in one centralized workspace. Built with React + Vite, Tailwind CSS, React Router, Recharts, `@dnd-kit`, Node.js + Express, and MongoDB + Mongoose, it replaces scattered spreadsheets with an interactive dashboard, Kanban pipeline, dedicated application detail pages, interview scheduler, in-app follow-up reminders, and visual analytics.

### Problem Statement
Job seekers—especially fresh graduates and active applicants—often apply to dozens of roles across multiple platforms (LinkedIn, Indeed, company portals). Without a dedicated system:
- Applications get lost in browser tabs, emails, or messy spreadsheets.
- Candidates miss follow-up windows or forget interview dates and times.
- It is difficult to see which stage of the hiring funnel is causing drop-offs (e.g., low interview conversion rate).

---

## 2. Target Users & Project Goals

### Target Users
- **Fresh Graduates & University Students:** Applying to internships and entry-level roles in high volume; need structure and reminders.
- **Active Job Seekers:** Switching roles or industries; need to compare offers, track interviews, and stay organized.
- **Experienced Professionals:** Managing selective, multi-round interview pipelines.

### Project Goals
- **Portfolio Value:** Demonstrate clean full-stack architecture, RESTful API design, secure `httpOnly` cookie authentication, state management, and data visualization.
- **Usability:** Enable a user to add a new job application in under 30 seconds.
- **Clarity:** Surface actionable insights (upcoming interviews, overdue follow-ups, application-to-interview conversion rate) immediately on login.

---

## 3. Functional Requirements

### Authentication & User Management
- **FR-1:** Users can register with name, email, and password (hashed with `bcrypt`).
- **FR-2:** Users can log in and receive a signed `JWT` stored in an `httpOnly` cookie (never exposed to frontend JavaScript), and log out via a server-side endpoint that clears the cookie.
- **FR-3:** Users can view and update their profile (name, target role, weekly application goal) and change their password.

### Job Application Management (CRUD)
- **FR-4:** Users can create, view, edit, and delete job applications (with a confirmation dialog before deletion, warning that associated interviews and follow-up reminders will also be deleted).
- **FR-5:** Each application supports: Company Name, Job Title, Status (`Wishlist`, `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn`), Application Date, Job URL, Location/Remote type, Salary Range (optional), Contact Person/Email, and Notes.
- **FR-6:** Users can search applications by company name or job title.
- **FR-7:** Users can filter applications by status and sort by date or company name.
- **FR-8:** Each application has a dedicated detail page (`/applications/:id`) displaying full application information, notes, scheduled interviews, and follow-up reminders.

### Pipeline & Kanban Board
- **FR-9:** Users can view applications grouped by the six status columns (`Wishlist`, `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn`).
- **FR-10:** Users can move applications between status columns using `@dnd-kit` drag-and-drop or a keyboard-accessible fallback status selector on each card, immediately persisting the change to MongoDB via the backend API.

### Interviews & Follow-Up Reminders
- **FR-11:** Users can attach one or more scheduled interviews to an application (date/time, round/type such as Phone Screen/Technical/Final, meeting link/location, notes).
- **FR-12:** Users can set in-app follow-up reminders on an application (due date, note, completed/pending toggle).
- **FR-13:** The dashboard highlights upcoming interviews and pending/overdue in-app follow-up reminders.

### Dashboard & Analytics
- **FR-14:** Dashboard displays summary KPIs: Total Applications, Active Interviews, Offers, and Pending Follow-ups.
- **FR-15:** Analytics page renders Recharts visualizations:
  - Applications by Status (Bar or Donut chart).
  - Applications Over Time (Line or Area chart).
  - Conversion statistics (Interview Rate, Offer Rate, Average Applications per Week).

---

## 4. Non-Functional Requirements

### Security
- **Password Hashing:** Passwords hashed with `bcrypt` (salt rounds ≥ 10).
- **Cookie-Based JWT:** JWTs are issued and stored exclusively in `httpOnly` cookies (`httpOnly: true`, `secure: true` in production, `sameSite: 'none'` for cross-origin Vercel ↔ Render deployment, with an explicit expiration). Never store or expose JWTs in `localStorage` or frontend JavaScript.
- **CORS Configuration:** Express CORS middleware configured with `credentials: true` and an explicit `origin` allowlist matching the deployed Vercel frontend URL (and `http://localhost:5173` for local development).
- **CSRF Protection:** State-changing routes (`POST`, `PUT`, `PATCH`, `DELETE`) must include CSRF mitigation (e.g., double-submit CSRF token or custom request header verification + strict `Origin` validation).
- **Authorization:** Protected routes verified via JWT cookie middleware; users can only access/modify their own data (ownership checks on every endpoint).

### Performance, Responsiveness & Maintainability
- **Performance:** API responses under 300ms for standard CRUD; Vite production build optimized.
- **Responsiveness:** Mobile-first / responsive layout using Tailwind CSS (desktop, tablet, mobile).
- **Reliability & Validation:** Input validation on both frontend and backend (Express middleware / Mongoose schemas) with clear HTTP status codes and error messages.
- **Maintainability:** Modular folder structure (`controllers`, `routes`, `models`, `middleware` on backend; `pages`, `components`, `hooks`, `services` on frontend).

---

## 5. MVP and Future Features

| Category | MVP (Version 1) | Future Features (Post-MVP) |
| :--- | :--- | :--- |
| **Auth** | Register, Login, Logout, `httpOnly` cookie JWT, CORS credentials, Profile edit | Password reset via email, OAuth (Google/GitHub) |
| **Applications** | Full CRUD, Search, Filter, Sort, List view, Dedicated `/applications/:id` detail page | Bulk actions, CSV export/import, Resume/Cover letter file attachment |
| **Kanban** | 6 status columns with `@dnd-kit` drag-and-drop + accessible fallback status selector | Custom columns, WIP limits |
| **Interviews** | Add/edit/delete interview entries on `/applications/:id` | Calendar view (monthly/weekly), `.ics` export |
| **Follow-ups** | In-app reminders only (due/overdue badges on Dashboard + management on `/applications/:id`) | Automated email or SMS notifications |
| **Analytics** | Status distribution, Applications over time, Conversion statistics | Weekly goal progress ring, salary comparison chart |

---

## 6. User Stories & Acceptance Criteria

- **US-1 (Registration & Secure Session):** *As a job seeker, I want to create an account so my applications are saved privately.*
  - **AC:** Submitting valid name, email, and password creates a user, sets an `httpOnly` JWT cookie, and redirects to `/dashboard`. Duplicate email returns `409 Conflict` with a clear message. The JWT is never accessible via `document.cookie` or `localStorage`.
- **US-2 (Create & View Application Detail):** *As a job seeker, I want to log a new job application and view its full details.*
  - **AC:** Company Name, Job Title, and Status are required. On submit, the application appears in both `/applications` and `/kanban`. Clicking an application navigates to `/applications/:id`, displaying its info, notes, interviews, and follow-up reminders.
- **US-3 (Kanban Status Update):** *As a user, I want to move an application from `Applied` to `Interview` so my board reflects my progress.*
  - **AC:** Dragging the card with `@dnd-kit` or using the accessible fallback status selector updates the UI immediately and persists to MongoDB via `PATCH /api/applications/:id`. Refreshing the page preserves the new status.
- **US-4 (In-App Follow-Up Reminder):** *As a user, I want to set a follow-up date so I remember to email the recruiter.*
  - **AC:** If the follow-up date is today or in the past and not marked complete, it appears in the Dashboard's "Follow-ups Due" section. No email or SMS is sent.

---

## 7. User Journeys & Application Pages

### Main User Journeys
1. **Onboarding & First Application:** Land on `/login` or `/register` → Create account (receives `httpOnly` cookie) → Redirected to `/dashboard` → Add first application → See KPIs update.
2. **Daily Check-in & Detail Management:** Open `/dashboard` → Check Upcoming Interviews & Follow-ups Due → Open `/applications/:id` → Mark a follow-up complete or add an interview → Open `/kanban` → Move card via `@dnd-kit` or fallback selector.
3. **Weekly Review:** Open `/analytics` → Review status distribution, timeline, and conversion rates → Adjust weekly goal in `/profile`.

### Required Application Pages
1. **`/login`** – User sign-in page.
2. **`/register`** – User registration page.
3. **`/dashboard`** – KPIs, upcoming interviews, due/overdue in-app follow-ups, recent applications, statistics chart.
4. **`/applications`** – Searchable, filterable, sortable table/list view with Add/Edit/Delete.
5. **`/applications/:id`** – Dedicated application detail page (info, notes, interviews, follow-up reminders).
6. **`/kanban`** – 6-column status board powered by `@dnd-kit` with an accessible fallback status selector.
7. **`/analytics`** – Recharts visualizations and conversion statistics.
8. **`/profile`** – User information, weekly application goal, and password management.

---

## 8. Edge Cases
- **Expired or Invalid JWT Cookie:** Frontend intercepts `401 Unauthorized` responses, clears client auth state, and redirects to `/login` with a "Session expired" message.
- **Empty States:** New users have 0 applications—Dashboard, Kanban, Applications, and Analytics must show helpful empty-state messages and CTAs instead of broken charts or blank screens.
- **Unauthorized Access:** User A attempting to `GET`/`PATCH`/`DELETE` User B's application ID (`/applications/:id`) must receive `403 Forbidden` or `404 Not Found`.
- **Long Text / Overflow:** Very long company names or job titles must truncate cleanly on Kanban cards and table cells without breaking layouts.
- **Invalid Dates:** Prevent scheduling a follow-up or interview without a valid date; store UTC in MongoDB and display local time in React.

---

## 9. Confirmed Technical Decisions

| Area | Confirmed Decision |
| :--- | :--- |
| **Frontend Stack** | React + Vite, Tailwind CSS, React Router, Recharts, `@dnd-kit`. |
| **Backend & Database** | Node.js + Express, MongoDB + Mongoose. |
| **Kanban Board** | `@dnd-kit` for drag-and-drop between status columns, persisted to MongoDB via backend API, plus a keyboard-accessible fallback status selector on each card. |
| **Authentication** | JWT stored in `httpOnly` cookies (never exposed to frontend JS), `bcrypt` password hashing, secure cookie flags, CORS `credentials: true`, and CSRF mitigation for cross-origin state-changing requests. |
| **Follow-Up Reminders** | In-app reminders only for v1 (upcoming & overdue displayed on `/dashboard` and managed on `/applications/:id`). No email or SMS. |
| **Application Details** | Dedicated detail page at `/applications/:id` containing application info, notes, interviews, and follow-up reminders. |
| **Deployment** | **Frontend:** Vercel · **Backend:** Render · **Database:** MongoDB Atlas. |
