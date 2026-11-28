# Data lifecycle

What happens to a tenant's data from the day it is written to the day it goes: export, removing a person, deleting the tenant, the bin, and how long each table and log keeps rows (decided 28 November 2026, #139 and #140).

## Export

- Each service exports a tenant's data through an `ExportTenantData` port, read under row-level security as that tenant, so an export can never hold another tenant's rows.
- Formats a person can open: CSV for each table of flat records (one file per table, a header row, UTF-8 with a BOM so spreadsheets read accents), JSON for nested records (a card with its steps and notes). Money is written as a decimal string with its currency column; instants as ISO 8601 with `Z`; calendar days as `YYYY-MM-DD`.
- The BFF asks every service and returns one zip named after the tenant and the day (`hearth-export-2026-11-28.zip`). Large exports run as long-running work (`202` and a status URL) and the file expires after 24 hours.
- Starting an export is a command with an `Idempotency-Key`, offered through `allowedActions` to the roles that may export, and logged as an event without its contents.

## Removing a person

- Removing a member ends every one of their sessions at once (the BFF deletes them; services reject their tokens from the removal's instant), and they can no longer sign in to that tenant.
- Their past changes stay attributed to them, since the history is the tenant's: rows keep the `actor_id`, and the person row keeps its id with its personal fields cleared (name becomes "Former member", email and avatar emptied) and `removed_at` set.
- Data that belonged only to them (their device settings, push subscriptions, drafts) is deleted.
- Each service handles the `MemberRemoved` event idempotently through its `inbox`.

## Deleting a tenant

- Deleting a tenant runs a `ForgetTenant` port in each service, triggered by a `TenantDeleted` event and confirmed back to the owning service, which records when each service finished. The tenant's row goes last.
- A test in each service fills every table for two tenants, forgets one, then lists the service's tables from the catalogue (`information_schema.tables` in its schema, minus `outbox`, `inbox` and the migration table) and checks that none keeps a row for the forgotten tenant and every table keeps the other's. A new table is covered without anyone remembering to add it.
- Backups hold the tenant until they age out under the backup retention (`postgres.md`, Operations). The deletion notice says when that is.

## The bin

- A record a person deletes by hand goes to a bin for 30 days when it carries history other records depend on, such as a bill with payments or a card with notes: `deleted_at` is set, reads leave it out, and Restore brings it back with its history. The bin is a list in the area's Settings tab.
- "Hard delete by default" (`postgres.md`, Deletes) then covers rows nobody types in and rows with no history: a shopping item, a step, a session.
- The bin's 30 days is a named constant (`BIN_RETENTION_DAYS`), and the sweep below removes binned rows past it.

## Retention

- Every table and log has a stated retention, with the reason, in the service's `docs/retention.md`: a row per table ("`activity`: 400 days, so a year's comparison has its months"; "`sessions`: 30 days after expiry"). "Kept while the tenant exists" is a retention; nothing is "forever" by default.
- One scheduled sweep per service applies them. Each limit is a named constant beside the sweep, with a test that a row one day inside the limit stays and one a day past it goes. The sweep deletes in batches and logs how many rows each table lost.
- `outbox` and `inbox` rows go 7 days after they are sent or handled; `idempotency_keys` 24 hours after their command.
- Container and application logs have a size and an age limit in the deploy files: for Docker, the `json-file` driver with `max-size: 10m` and `max-file: 5` per container; for the log store, 30 days. See `cross-cutting.md`.
