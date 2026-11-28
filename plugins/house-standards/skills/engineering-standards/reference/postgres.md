# PostgreSQL conventions

Each service gets its own database (or its own schema and role on a shared cluster for small apps), and only that service's role can connect to it.

| Area | Standard |
| --- | --- |
| Version | PostgreSQL 17 or newer; same major version in every environment |
| Names | `snake_case`, plural tables (`orders`), singular columns, foreign keys `<entity>_id`, indexes `ix_<table>_<cols>`, uniques `uq_<table>_<cols>` |
| Primary keys | `id uuid` generated as UUIDv7 (time-ordered) by the application, so ids exist before insert and sort by creation |
| Required columns | `id`, `created_at timestamptz not null default now()`, `updated_at timestamptz not null`, `version integer not null default 1` |
| Time | Instants are `timestamptz`, stored UTC; never `timestamp` without zone. Calendar days (due dates, birthdays) are `date`, never midnight UTC. A repeating time of day is `time` plus a `text` IANA zone column |
| Money | `bigint` minor units plus a `currency char(3)` column; never `float` or `money` |
| Enums | `text` with a `CHECK` constraint (or a lookup table), not native `enum` types |
| Flexible data | `jsonb` only for genuinely schemaless payloads; anything queried or constrained gets real columns |
| Deletes | Hard delete by default for rows nobody types in and rows with no history; a record a person deletes that carries history (a bill with payments) goes to the bin for 30 days (`deleted_at`, with partial indexes `WHERE deleted_at IS NULL`). See `data-lifecycle.md` |
| Retention | Every table has a stated retention with its reason in the service's `docs/retention.md`, applied by one scheduled sweep per service; each limit is a named constant with a test. See `data-lifecycle.md`, Retention |
| Tenant data rights | Export, removing a person and deleting a tenant go through the `ExportTenantData` and `ForgetTenant` ports. See `data-lifecycle.md` |
| Multi-tenancy | `tenant_id uuid not null` on every tenant-owned table, leading every index, enforced with row-level security policies |
| Standard tables | `outbox`, `inbox` and `idempotency_keys` in every service that publishes, consumes or accepts commands |
| Access | Repositories in the Postgres adapter only, using a query builder or SQL with typed results (such as Kysely, jOOQ, sqlc). No ORM entities leak into the domain |

## Migrations

- Plain, forward-only SQL files in `migrations/`, numbered and run by one tool across all services (such as dbmate or Flyway) before the service starts.
- Zero-downtime by default: expand, migrate data, then contract in a later release. Create indexes `CONCURRENTLY`; add columns nullable or with a default.
- Review the query plan impact of every migration touching tables over 1 million rows.

## Operations

Connection pooling through PgBouncer in transaction mode, `pg_stat_statements` enabled, daily backups with point-in-time recovery, and a restore tested every quarter.

Backups (decided 25 November 2026, #138):

- At least one copy of every backup is kept off the machine, encrypted, with the key stored apart from the backups.
- A failed backup, or a newest backup older than its schedule allows, alerts a person (a push, a mail or a chat message), not only a log line.
- A deploy that runs migrations takes a backup first and stops if that backup fails.
- Retention names daily, weekly and monthly copies (for example 14 daily, 8 weekly, 12 monthly).
- The restore check compares row counts per table as well as the schema, against the database the backup came from.
- A restore is a script that renames the database it replaces rather than dropping it, so a wrong restore can be undone.
- Without point-in-time recovery, an ADR states the most data a failure can lose (a day, for nightly dumps) and why that is acceptable.
