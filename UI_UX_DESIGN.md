# UI/UX Design Specification: JobTrack – Smart Job Application Tracker

---

## 1. Design Overview & Proposed Architecture

**JobTrack** uses a clean, modern SaaS dashboard layout inspired by productivity tools like Linear and Notion. The interface prioritizes **clarity, low cognitive load, and fast data entry**:
- **Persistent App Shell** for authenticated pages (`/dashboard`, `/applications`, `/applications/:id`, `/kanban`, `/analytics`, `/profile`):
  - **Left Dark Sidebar (`#0F172A`):** Primary navigation, active route indicator, and user quick-info/logout at the bottom.
  - **Top Navigation Bar:** Current page title, quick global search/action (`+ Add Application`), and mobile hamburger menu trigger.
  - **Main Content Canvas (`#F8FAFC`):** Crisp white cards (`#FFFFFF`) with subtle borders (`#E2E8F0`) and consistent `rounded-xl` (`12px`) corners.
- **Focused Auth Shell** for `/login` and `/register`:
  - Centered card on `#F8FAFC` background with JobTrack branding, clean form inputs, and clear validation feedback.

---

## 2. Design System Documentation

### Color Palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary** | `#2563EB` | Primary CTA buttons, active links, focus rings, primary chart series |
| **Primary Hover** | `#1D4ED8` | Hover state for primary buttons |
| **Dark Sidebar** | `#0F172A` | Sidebar background |
| **Sidebar Active** | `#1E293B` | Active/hover nav item background |
| **Background** | `#F8FAFC` | Main app canvas background |
| **Surface / Card** | `#FFFFFF` | Cards, tables, modals, top bar |
| **Border** | `#E2E8F0` | Card borders, dividers, table rows |
| **Text Primary** | `#0F172A` | Headings, primary values |
| **Text Secondary** | `#475569` | Labels, table headers, subtitles |
| **Text Muted** | `#94A3B8` | Placeholders, timestamps |
| **Success** | `#16A34A` | `Offer` status, completed follow-ups, positive trends |
| **Warning** | `#D97706` | `Interview` status, due-today follow-ups |
| **Danger** | `#DC2626` | `Rejected` status, overdue follow-ups, delete actions |

### Status Badge Colors
- **Wishlist:** Slate (`#F1F5F9` bg, `#475569` text)
- **Applied:** Blue (`#EFF6FF` bg, `#2563EB` text)
- **Interview:** Amber (`#FEF3C7` bg, `#D97706` text)
- **Offer:** Green (`#DCFCE7` bg, `#16A34A` text)
- **Rejected:** Red (`#FEE2E2` bg, `#DC2626` text)
- **Withdrawn:** Gray (`#F3F4F6` bg, `#6B7280` text)

### Typography (`Inter`)
- **Page Title:** `24px` (`text-2xl`), `font-bold` (`700`), `#0F172A`
- **Section Heading:** `18px` (`text-lg`), `font-semibold` (`600`), `#0F172A`
- **Card Title / Subheading:** `14px` (`text-sm`), `font-semibold` (`600`), `#0F172A`
- **Body / Table Text:** `14px` (`text-sm`), `font-normal` (`400`), `#334155`
- **Caption / Metadata:** `12px` (`text-xs`), `font-medium` (`500`), `#64748B`

### Spacing, Radii & Elevation
- **Grid & Padding:** `24px` (`p-6`) page padding on desktop, `16px` (`p-4`) on mobile; `16px`–`24px` (`gap-4` / `gap-6`) between cards.
- **Border Radius:** `12px` (`rounded-xl`) for cards/modals, `8px` (`rounded-lg`) for buttons/inputs, `9999px` (`rounded-full`) for status pills.
- **Elevation:** Flat borders (`1px solid #E2E8F0`) + subtle `shadow-sm` on cards; `shadow-lg` on modals/dropdowns.

---

## 3. Sidebar Navigation Structure

Width: `240px` fixed on desktop (`lg:w-60`), collapsible slide-over drawer on tablet/mobile.

```text
+----------------------------------+
|  [Logo] JobTrack                 |
+----------------------------------+
|  [Icon] Dashboard   (/dashboard) |
|  [Icon] Applications(/applications)|
|  [Icon] Kanban Board(/kanban)    |
|  [Icon] Analytics   (/analytics) |
+----------------------------------+
|                                  |
|  (spacer)                        |
|                                  |
+----------------------------------+
|  [Icon] Profile     (/profile)   |
|  [Icon] Logout      (POST logout)|
+----------------------------------+
```

---

## 4. Page-by-Page Wireframes & Descriptions

### 4.1 Login Page (`/login`)
- **Purpose:** Authenticate existing users via `httpOnly` cookie JWT.
- **Wireframe:**
```text
+-------------------------------------------------------+
|                    [Logo] JobTrack                    |
|                                                       |
|        +-------------------------------------+        |
|        |  Welcome back                       |        |
|        |  Sign in to track your job search   |        |
|        |                                     |        |
|        |  Email                              |        |
|        |  [ you@example.com               ]  |        |
|        |                                     |        |
|        |  Password                           |        |
|        |  [ ••••••••••••             (eye)]  |        |
|        |                                     |        |
|        |  [         Sign In (#2563EB)     ]  |        |
|        |                                     |        |
|        |  Don't have an account? Register    |        |
|        +-------------------------------------+        |
+-------------------------------------------------------+
```

### 4.2 Registration Page (`/register`)
- **Purpose:** Create a new account and redirect to `/dashboard`.
- **Wireframe:**
```text
+-------------------------------------------------------+
|                    [Logo] JobTrack                    |
|                                                       |
|        +-------------------------------------+        |
|        |  Create your account                |        |
|        |  Start organizing your applications |        |
|        |                                     |        |
|        |  Full Name                          |        |
|        |  [ Jane Doe                      ]  |        |
|        |                                     |        |
|        |  Email                              |        |
|        |  [ you@example.com               ]  |        |
|        |                                     |        |
|        |  Password (min 8 chars)             |        |
|        |  [ ••••••••••••             (eye)]  |        |
|        |                                     |        |
|        |  [      Create Account (#2563EB) ]  |        |
|        |                                     |        |
|        |  Already have an account? Sign In   |        |
|        +-------------------------------------+        |
+-------------------------------------------------------+
```

### 4.3 Dashboard (`/dashboard`)
- **Purpose:** Immediate overview of job search health, upcoming interviews, and due/overdue in-app follow-ups.
- **KPI Definitions:**
  - **Total Applications:** Total count of all job applications created by the user across all six statuses (`Wishlist`, `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn`).
  - **Active Interviews:** Count of applications currently in the `Interview` status. *(Note: This measures how many applications are in the interview stage, which is distinct from the total number of scheduled interview events shown in the Upcoming Interviews widget—one application may have multiple scheduled interview rounds.)*
  - **Offers:** Count of applications currently in the `Offer` status.
  - **Pending Follow-ups:** Count of in-app follow-up reminders that are not marked complete (`completed = false`), including both due-today and overdue reminders.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  JobTrack  |  Dashboard                          [ + Add Application ]|
|            +----------------------------------------------------------+
|  Dashboard |  Welcome back, Jane! Here's your job search overview.    |
|  Apps      |                                                          |
|  Kanban    |  +-------------+ +-------------+ +----------+ +--------+ |
|  Analytics |  | Total Apps  | | Active Int. | | Offers   | |Follow- | |
|            |  |     24      | |      4      | |    1     | | ups: 3 | |
|            |  +-------------+ +-------------+ +----------+ +--------+ |
|            |                                                          |
|            |  +----------------------------+ +----------------------+ |
|            |  | Application Statistics     | | Upcoming Interviews  | |
|            |  | [Recharts Bar/Area Chart]  | | • Acme Corp (Tech)   | |
|            |  |                            | |   Tomorrow, 2:00 PM  | |
|            |  |                            | | • Beta Inc (Screen)  | |
|            |  +----------------------------+ +----------------------+ |
|            |                                                          |
|            |  +----------------------------+ +----------------------+ |
|            |  | Recent Applications        | | Follow-up Reminders  | |
|            |  | • Stripe - Frontend [Appl] | | [!] Globex (Overdue) | |
|            |  | • Vercel - UI Eng   [Intv] | | [ ] Initech (Today)  | |
|  Profile   |  +----------------------------+ +----------------------+ |
|  Logout    |                                                          |
+------------+----------------------------------------------------------+
```

### 4.4 Applications List Page (`/applications`)
- **Purpose:** Searchable, filterable, sortable table of all applications with quick actions.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  Sidebar   |  Applications                       [ + Add Application ]|
|            +----------------------------------------------------------+
|            |  [ Search company or role... ] [Status: All v] [Sort v]  |
|            |                                                          |
|            |  +----------------------------------------------------+  |
|            |  | Company    | Role          | Status   | Date | Act |  |
|            |  |------------+---------------+----------+------+-----|  |
|            |  | Stripe     | Frontend Eng  | [Applied]|12/10 | E D |  |
|            |  | Vercel     | UI Engineer   | [Interv] |12/08 | E D |  |
|            |  | Acme Corp  | Full Stack    | [Offer]  |11/28 | E D |  |
|            |  +----------------------------------------------------+  |
|            |  (Clicking a row opens /applications/:id)                |
+------------+----------------------------------------------------------+
```

### 4.5 Application Detail Page (`/applications/:id`)
- **Purpose:** Dedicated page for managing a single application's metadata, notes, interviews, and in-app follow-up reminders.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  Sidebar   |  <- Back to Applications     [ Edit ]  [ Delete ]        |
|            +----------------------------------------------------------+
|            |  Stripe — Frontend Engineer                [ Applied v ] |
|            |  Applied: Dec 10, 2026  |  Remote  |  Link: stripe.com   |
|            |                                                          |
|            |  +--------------------------+ +------------------------+ |
|            |  | Notes                    | | Interviews    [+ Add]  | |
|            |  | [Editable textarea...]   | | • Technical Round      | |
|            |  |                          | |   Dec 18, 2:00 PM      | |
|            |  |                          | |   [Edit] [Delete]      | |
|            |  +--------------------------+ +------------------------+ |
|            |                                                          |
|            |  +----------------------------------------------------+  |
|            |  | Follow-Up Reminders                       [+ Add]  |  |
|            |  | [ ] Dec 17, 2026 - Email recruiter for feedback    |  |
|            |  | [x] Dec 12, 2026 - Send thank-you note (Done)      |  |
|            |  +----------------------------------------------------+  |
+------------+----------------------------------------------------------+
```

### 4.6 Kanban Board (`/kanban`)
- **Purpose:** Visual 6-column pipeline with `@dnd-kit` drag-and-drop and accessible fallback status selector.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  Sidebar   |  Kanban Board                       [ + Add Application ]|
|            +----------------------------------------------------------+
|            |  +----------+ +----------+ +----------+ +----------+     |
|            |  | Wishlist | | Applied  | | Interview| | Offer    | ... |
|            |  |   (3)    | |   (8)    | |   (4)    | |   (1)    |     |
|            |  +----------+ +----------+ +----------+ +----------+     |
|            |  | +------+ | | +------+ | | +------+ | | +------+ |     |
|            |  | |Notion| | | |Stripe| | | |Vercel| | | |Acme  | |     |
|            |  | |FE Eng| | | |FE Eng| | | |UI Eng| | | |FS Eng| |     |
|            |  | |[v]   | | | |[v]   | | | |[v]   | | | |[v]   | |     |
|            |  | +------+ | | +------+ | | +------+ | | +------+ |     |
|            |  +----------+ +----------+ +----------+ +----------+     |
|            |  (Horizontal scroll on smaller screens; 6 cols total)    |
+------------+----------------------------------------------------------+
```

### 4.7 Analytics Page (`/analytics`)
- **Purpose:** Visual insights into application volume, status distribution, and conversion rates using Recharts.
- **Metric Definitions & Assumptions:**
  - **Interview Rate:** `(Applications that reached Interview or Offer) / (Total Submitted Applications) × 100`, where *Total Submitted Applications* excludes `Wishlist` items (i.e., includes `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn`). *Assumption:* Reaching `Offer` implies the application passed through the interview stage.
  - **Offer Rate:** `(Applications in Offer status) / (Total Submitted Applications) × 100`. *Assumption:* Calculated against submitted applications (excluding `Wishlist`).
  - **Average Applications per Week:** `(Total Submitted Applications) / (Number of active weeks since first submitted application)`, rounded to one decimal place. *Assumption:* Minimum denominator is `1` week so newly created accounts do not divide by zero.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  Sidebar   |  Analytics                                               |
|            +----------------------------------------------------------+
|            |  +-------------------+ +---------------+ +-------------+ |
|            |  | Interview Rate    | | Offer Rate    | | Avg/Week    | |
|            |  |       16.7%       | |     4.2%      | |     6.0     | |
|            |  +-------------------+ +---------------+ +-------------+ |
|            |                                                          |
|            |  +-------------------------+ +-------------------------+ |
|            |  | Status Distribution     | | Applications Over Time  | |
|            |  | [Recharts Donut/Bar]    | | [Recharts Line/Area]    | |
|            |  |                         | |                         | |
|            |  +-------------------------+ +-------------------------+ |
+------------+----------------------------------------------------------+
```

### 4.8 User Profile Page (`/profile`)
- **Purpose:** Manage user info, weekly application goal, and password.
- **Wireframe:**
```text
+------------+----------------------------------------------------------+
|  Sidebar   |  Profile & Settings                                      |
|            +----------------------------------------------------------+
|            |  +----------------------------------------------------+  |
|            |  | Personal Information                               |  |
|            |  | Name: [ Jane Doe ]   Email: [ jane@example.com ]   |  |
|            |  | Weekly Application Goal: [ 10 ]  [ Save Changes ]  |  |
|            |  +----------------------------------------------------+  |
|            |                                                          |
|            |  +----------------------------------------------------+  |
|            |  | Change Password                                    |  |
|            |  | Current: [ •••••• ]  New: [ •••••• ]               |  |
|            |  | [ Update Password ]                                |  |
|            |  +----------------------------------------------------+  |
+------------+----------------------------------------------------------+
```

---

## 5. Component Inventory
- **Layout:** `AppLayout`, `Sidebar`, `TopBar`, `AuthLayout`, `ProtectedRoute`
- **UI Primitives:** `Button`, `Input`, `Select`, `Textarea`, `Modal`, `Badge` (status & reminder), `Card`, `Skeleton`, `EmptyState`, `Toast`
- **Feature Components:**
  - `KpiCard` (Dashboard)
  - `ApplicationFormModal` (Add/Edit application)
  - `ApplicationsTable` (Search, Filter, Sort, Row actions)
  - `KanbanBoard`, `KanbanColumn`, `KanbanCard` (`@dnd-kit` + fallback status `<select>`)
  - `InterviewList`, `InterviewFormModal`
  - `FollowUpList`, `FollowUpForm`
  - `StatusChart`, `TimelineChart` (Recharts `ResponsiveContainer`)

---

## 6. Responsive Design Rules
- **Desktop (`>= 1024px`):** Fixed `240px` left sidebar; 4-column KPI grid; 2-column Dashboard/Analytics grids; 6-column Kanban board.
- **Tablet (`768px – 1023px`):** Collapsible sidebar (hamburger toggle); 2-column KPI grid; horizontal scroll for Kanban columns.
- **Mobile (`< 768px`):** Slide-over sidebar drawer; 1-column stacked KPIs and charts; table converts to stacked cards or horizontal-scroll table; Kanban columns scroll horizontally with snap.

---

## 7. Important Interactions
- **Kanban Drag-and-Drop & Accessibility (`@dnd-kit`):**
  - Dragging a card to another column optimistically updates the UI, provides clear visual feedback (subtle card elevation/ring during drag and a brief highlight/toast confirmation on drop), and persists the new status. If the update fails, the card reverts to its previous column and a danger toast appears.
  - Every Kanban card also includes a keyboard-accessible `<select>` status dropdown (with `Wishlist`, `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn`) so users can change status without drag-and-drop.
- **Delete Confirmation Dialog:**
  - Triggering **Delete** on `/applications` or `/applications/:id` opens a confirmation modal before any deletion occurs.
  - The dialog explicitly warns that deleting the application will also permanently delete all of its associated interviews and follow-up reminders.
  - Includes **Cancel** (secondary) and **Confirm Delete** (danger `#DC2626`) actions.
- **In-App Follow-Up Toggles:** Checking off a follow-up reminder on `/dashboard` or `/applications/:id` immediately updates its status and decrements the Dashboard's "Pending Follow-ups" KPI.
- **Session Handling (`httpOnly` Cookies):** All API calls use `credentials: 'include'`. Any `401 Unauthorized` response redirects the user to `/login`.

---

## 8. Empty, Loading, and Error States
- **Empty States:** Friendly icon + message + primary CTA (e.g., *"No applications yet. Add your first job application to get started."*).
- **Loading States:** Skeleton placeholders matching card/table shapes during initial fetch; disabled button spinners during form submissions.
- **Error States:** Inline form validation errors below inputs; dismissible alert banner or toast for API/network failures with a "Retry" option.
