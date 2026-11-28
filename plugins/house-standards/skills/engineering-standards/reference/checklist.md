# Adoption and review checklist

A new service or app, or a PR to one, is ready when every applicable item holds. Report any that don't.

- [ ] Folder layout matches the house service or app layout
- [ ] Dependency-boundary check passing (domain imports nothing external)
- [ ] OpenAPI and event schemas committed; client hooks generated, not hand-written
- [ ] Own database and role; tables follow naming and column conventions; `outbox`, `inbox`, `idempotency_keys` present where needed
- [ ] Commands are intent endpoints with idempotency keys and version checks; responses include `allowedActions`
- [ ] Errors are problem+json with field-level `errors[]`; `detail` never repeats an upstream message; `401`/`403` details are fixed
- [ ] Event schemas change only by adding optional, defaulted fields; breaking changes get a new `type` version
- [ ] Outbound calls have timeouts; only transient failures retry; every queue has a dead-letter queue with a depth alert
- [ ] Each port has a contract suite run by its fake and its adapter; state-changing consumers have duplicate-delivery tests; test data comes from builders
- [ ] Operation context is set at the boundary and carried into logs, spans and events; no personal data or whole payloads in logs without an ADR
- [ ] Bounded context, glossary and aggregates documented; tests written first for domain and use cases
- [ ] No magic strings or numbers; comments give the reason in one or two lines
- [ ] Comments, docs, commit messages and UI copy follow `writing.md` (plain facts, no "X, not Y" framing or filler)
- [ ] Existing shared modules reused; duplicated logic extracted, with any efficiency refactor in its own commit
- [ ] Frontend uses Query for all server data, URL search params for view state, and Lilac & Sage tokens only
- [ ] One-tap commands with Undo update the screen at once and roll back with `ls-flash--failed` on failure; commands write their returned resource into the cache instead of refetching it
- [ ] API reads are compressed, carry a body-hash `ETag` with `Cache-Control: private, no-cache`, and answer `304` to a matching `If-None-Match`
- [ ] Session cookie is persistent and `__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax`; unsafe methods check `Origin`; invites expire; a rate-limited sign-in gets a page; Settings lists devices with Sign out
- [ ] Backups: a copy off the machine and encrypted, failures alert a person, a backup before every migration, daily/weekly/monthly retention, a restore check that compares row counts, and a restore script that keeps the database it replaces
- [ ] Search params are `.optional().catch(undefined)` with defaults applied on read; mutations invalidate through `meta.invalidates`
- [ ] Frontend integration tests run against generated MSW defaults and fixtures, reach state through the UI, and query by role and name
- [ ] Each service exports a tenant's data, handles a removed member and forgets a deleted tenant, with a catalogue test that no table keeps the forgotten tenant's rows (`data-lifecycle.md`)
- [ ] Every table and log has a stated retention in `docs/retention.md`, applied by one sweep with a named constant and a test per limit; deploy files cap log size and age (`data-lifecycle.md`, Retention)
- [ ] Frontend code imports Zod from `zod/mini` (`frontend.md`, Zod in the browser)
- [ ] UI changes walk the design system's release checklist
- [ ] OpenTelemetry, health endpoints and structured logs wired
- [ ] Playwright journeys and axe check passing in both light and dark themes
- [ ] Each page with a form has the layout check from `frontend.md` in both themes
- [ ] Each page that opens a dialog or popover has the overlay check from `frontend.md` in both themes and at 375px wide
- [ ] Motion uses only the `--motion-*` and `--ease-*` tokens; drags lift and follow the pointer with `ls-lifted` and `ls-drop-slot`

## Open decisions (record outcomes here when made)

- Backend language: TypeScript on Node (shared types with the frontend) or another runtime per team
- Message broker: RabbitMQ, NATS JetStream, or Postgres-only queues (such as pgmq) for smaller apps
- Database topology: database per service on separate clusters, or schemas on a shared cluster for small apps
- TanStack Start (SSR) versus Router SPA as the default for internal tools
- Identity provider
- Package registry for `@jameswilson1996/ui-tokens` and generated API clients
