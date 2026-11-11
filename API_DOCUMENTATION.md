# API Documentation

All API routes are implemented with Next.js App Router Route Handlers (`src/app/api/**`) and validated using **Zod** (`src/lib/validation.ts`). All responses include `Cache-Control: no-store`.

---

## Public Endpoints

### `POST /api/contact`
Stores a general contact submission in `contacts`.
- **Rate Limit:** 5 requests / hour per IP.
- **Spam Protection:** Same-origin check + hidden `website` honeypot field.
- **Request Body:**
  ```json
  {
    "fullName": "Alex Mercer",
    "email": "alex@example.com",
    "phone": "+1 555 0100",
    "subject": "Technical Consultation",
    "message": "Looking to discuss a custom portal architecture."
  }
  ```
- **Response (`201 Created`):**
  ```json
  { "success": true, "message": "Thanks! Your message has been received." }
  ```

### `POST /api/inquiries`
Stores a multi-step Project Inquiry Wizard submission in `project_inquiries`, generates a unique reference number (`TSD-YYYYMMDD-XXXXXX`), and logs a `created` record in `inquiry_activity`.
- **Rate Limit:** 5 requests / hour per IP.
- **Spam Protection:** Same-origin check + hidden `website` honeypot field.
- **Request Body:**
  ```json
  {
    "service": "AI Automation",
    "budget": "$1,000–$3,000",
    "timeline": "2–4 Weeks",
    "projectTitle": "Automated Quote Portal",
    "description": "Custom quotation workflow with admin CRM portal.",
    "selectedFeatures": ["User Authentication & Roles", "Admin Dashboard & Analytics"],
    "fullName": "Alex Mercer",
    "email": "alex@example.com",
    "company": "Acme Corp",
    "phone": "+1 555 0100"
  }
  ```
- **Response (`201 Created`):**
  ```json
  { "success": true, "referenceNumber": "TSD-20261111-AB3C9K" }
  ```

---

## Admin Authentication Endpoints

### `POST /api/admin/auth/login`
Authenticates an active admin user, sets the `HttpOnly` `ts_admin_session` cookie, and updates `last_login_at`.
- **Rate Limit:** 20 attempts / 15 min per IP; 5 failures / 15 min per email.
- **Request Body:** `{ "email": "...", "password": "..." }`
- **Response (`200 OK`):** `{ "success": true, "admin": { "id", "name", "email", "role" } }`

### `POST /api/admin/auth/logout`
Revokes the current session in `admin_sessions` and clears the `ts_admin_session` cookie.

### `GET /api/admin/auth/session` *(Protected)*
Validates the current session cookie and returns `{ "success": true, "admin": { "id", "name", "email", "role" } }`.

### `POST /api/admin/auth/password` *(Protected)*
Changes the signed-in admin's password after verifying `currentPassword` and revokes all other active sessions.
- **Request Body:** `{ "currentPassword": "...", "newPassword": "..." }`

---

## Protected Admin Resource Endpoints

All endpoints below require a valid `ts_admin_session` cookie and pass same-origin CSRF checks on `POST`/`PATCH`/`DELETE`. Unauthenticated requests return `401 Unauthorized`.

### `GET /api/admin/stats`
Returns aggregated counts (`totalInquiries`, `newInquiries`, `inProgress`, `completed`, `byStatus`, `totalContacts`, `newContacts`, `pendingFollowUps`, `dueFollowUps`) and the 6 most recent `project_inquiries`.

### `GET /api/admin/contacts`
Paginated list of contacts. Query parameters:
- `q` (search across `full_name`, `email`, `subject`, `message`)
- `status` (`new` | `read` | `replied` | `archived`)
- `sort` (`created_at` | `full_name` | `status` | `subject`)
- `dir` (`asc` | `desc`)
- `page`, `pageSize`

### `GET / PATCH / DELETE /api/admin/contacts/[id]`
- `GET`: Fetch single contact by UUID.
- `PATCH`: Update `{ "status": "new" | "read" | "replied" | "archived" }`.
- `DELETE`: Delete contact permanently.

### `GET /api/admin/inquiries`
Paginated list of project inquiries. Query parameters:
- `q` (search across `full_name`, `email`, `reference_number`, `company_name`)
- `status` (`new` | `reviewing` | `contacted` | `in_progress` | `completed` | `rejected`)
- `service` (exact service category)
- `sort` (`created_at` | `updated_at` | `full_name` | `status` | `service` | `reference_number`)
- `dir` (`asc` | `desc`)
- `page`, `pageSize`

### `GET / PATCH / DELETE /api/admin/inquiries/[id]`
- `GET`: Fetch inquiry details by UUID.
- `PATCH`: Update `status` and/or `adminNotes`; records audit entries in `inquiry_activity`.
- `DELETE`: Delete inquiry (cascades to `inquiry_activity` and `follow_ups`).

### `GET /api/admin/inquiries/[id]/activity`
Lists audit activity events for an inquiry (`created_at` descending).

### `GET / POST /api/admin/inquiries/[id]/follow-ups`
- `GET`: List follow-ups for an inquiry.
- `POST`: Schedule a follow-up `{ "followUpDate": "<ISO8601 datetime>", "notes": "..." }` and log `follow_up_scheduled` activity.

### `GET /api/admin/follow-ups`
Paginated list of follow-ups across all inquiries with joined inquiry summary (`reference_number`, `full_name`, `email`, `service`). Query parameters: `status`, `due=1` (pending & due now), `sort`, `dir`, `page`, `pageSize`.

### `PATCH / DELETE /api/admin/follow-ups/[id]`
- `PATCH`: Update `status` (`pending` | `completed` | `cancelled`), `followUpDate`, or `notes`; logs status change to `inquiry_activity`.
- `DELETE`: Delete follow-up and log `follow_up_deleted` to `inquiry_activity`.
