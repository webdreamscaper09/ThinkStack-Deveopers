# Database Schema (`public`)

Defined in [`supabase/migrations/20261111000001_initial_schema.sql`](supabase/migrations/20261111000001_initial_schema.sql).

---

## Tables

### 1. `admin_users`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `name` | `text` | NOT NULL, 1..120 chars |
| `email` | `text` | NOT NULL, UNIQUE, lowercase, <= 254 chars |
| `password_hash` | `text` | NOT NULL (bcrypt hash) |
| `role` | `text` | NOT NULL, default `'admin'`, `'owner' \| 'admin'` |
| `is_active` | `boolean` | NOT NULL, default `true` |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |
| `updated_at` | `timestamptz` | NOT NULL, trigger-updated |
| `last_login_at` | `timestamptz` | Nullable |

### 2. `admin_sessions`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `admin_id` | `uuid` | FK → `admin_users(id) ON DELETE CASCADE` |
| `token_hash` | `text` | NOT NULL, UNIQUE (SHA-256 hex digest) |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |
| `expires_at` | `timestamptz` | NOT NULL |
| `last_seen_at` | `timestamptz` | NOT NULL, default `now()` |
| `revoked_at` | `timestamptz` | Nullable |
| `ip_address` | `text` | Nullable |
| `user_agent` | `text` | Nullable |

Indexes: `(admin_id)`, `(expires_at)`.

### 3. `contacts`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `full_name` | `text` | NOT NULL, 1..120 chars |
| `email` | `text` | NOT NULL, <= 254 chars |
| `phone` | `text` | Nullable, <= 40 chars |
| `subject` | `text` | NOT NULL, 1..200 chars |
| `message` | `text` | NOT NULL, 1..5000 chars |
| `status` | `text` | NOT NULL, default `'new'`, `'new' \| 'read' \| 'replied' \| 'archived'` |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |
| `updated_at` | `timestamptz` | NOT NULL, trigger-updated |

Indexes: `(lower(email))`, `(status)`, `(created_at desc)`.

### 4. `project_inquiries`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `reference_number` | `text` | NOT NULL, UNIQUE (`TSD-YYYYMMDD-XXXXXX`) |
| `full_name` | `text` | NOT NULL, 1..120 chars |
| `email` | `text` | NOT NULL, <= 254 chars |
| `phone` | `text` | Nullable, <= 40 chars |
| `company_name` | `text` | Nullable, <= 160 chars |
| `service` | `text` | NOT NULL, 1..120 chars |
| `budget` | `text` | NOT NULL, 1..80 chars |
| `timeline` | `text` | NOT NULL, 1..80 chars |
| `project_title` | `text` | Nullable, <= 200 chars |
| `project_details` | `text` | NOT NULL, 1..5000 chars |
| `selected_features` | `jsonb` | NOT NULL, default `'[]'`, array type check |
| `status` | `text` | NOT NULL, default `'new'`, `'new' \| 'reviewing' \| 'contacted' \| 'in_progress' \| 'completed' \| 'rejected'` |
| `admin_notes` | `text` | Nullable, <= 10000 chars |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |
| `updated_at` | `timestamptz` | NOT NULL, trigger-updated |

Indexes: `(lower(email))`, `(status)`, `(service)`, `(created_at desc)`.

### 5. `inquiry_activity`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `inquiry_id` | `uuid` | FK → `project_inquiries(id) ON DELETE CASCADE` |
| `activity_type` | `text` | NOT NULL, 1..60 chars |
| `description` | `text` | NOT NULL, 1..1000 chars |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |

Index: `(inquiry_id, created_at desc)`.

### 6. `follow_ups`
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` |
| `inquiry_id` | `uuid` | FK → `project_inquiries(id) ON DELETE CASCADE` |
| `follow_up_date` | `timestamptz` | NOT NULL |
| `notes` | `text` | Nullable, <= 2000 chars |
| `status` | `text` | NOT NULL, default `'pending'`, `'pending' \| 'completed' \| 'cancelled'` |
| `created_at` | `timestamptz` | NOT NULL, default `now()` |
| `updated_at` | `timestamptz` | NOT NULL, trigger-updated |

Indexes: `(inquiry_id)`, `(status)`, `(follow_up_date)`, `(created_at desc)`.

### 7. `rate_limit_hits` & `schema_migrations`
- `rate_limit_hits(id, bucket, created_at)`: Used by Postgres RPCs `rate_limit_hit`, `rate_limit_count`, `rate_limit_record`, `rate_limit_reset` with advisory locks so rate limits apply atomically across instances.
- `schema_migrations(name, applied_at)`: Tracks applied SQL migration filenames.
