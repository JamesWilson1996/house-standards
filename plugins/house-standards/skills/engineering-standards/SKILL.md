---
name: engineering-standards
description: House engineering standards for backend services, PostgreSQL, APIs, events, TanStack frontends, DDD, TDD, reuse and code style. Use when designing or changing a service, aggregate, use case, endpoint, event, migration, query, frontend route/form/table, test, or when scaffolding or reviewing code in any house repo.
---

# House engineering standards

The always-on core rules are already in context. This skill holds the detail. Read only the reference file(s) for the task in hand:

| Task | Read |
| --- | --- |
| New service, new module, layer or dependency question | `reference/architecture.md` |
| Endpoint, command, query, event, event schema change, saga, retry, dead-letter queue, error response, BFF | `reference/state-and-actions.md` |
| Table, migration, index, repository, tenancy | `reference/postgres.md` |
| Export, removing a person, deleting a tenant, the bin, retention of tables and logs | `reference/data-lifecycle.md` |
| Route, search params, query/mutation hook, cache, form, table, styling | `reference/frontend.md` (and the `design-system` skill for UI) |
| Frontend test, MSW handler or fixture, Playwright journey | `reference/frontend-testing.md` |
| DDD modelling, tests, test builders, port contract suites, refactoring, reuse, naming, comments | `reference/practice.md` |
| Auth, operation context, time and time zones, logging/tracing, personal data in telemetry, health, config, CI, delivery | `reference/cross-cutting.md` |
| Comments, README, ADR, commit message, PR description, docs, error text | `reference/writing.md` |
| Before opening a PR or reviewing one | `reference/checklist.md` |

How to apply:

1. Before writing code, search the repo and shared packages for something reusable; prefer extending it.
2. For domain and application code, write the failing test first.
3. When a rule conflicts with the task, say so and propose an ADR rather than silently breaking the rule.
4. When finishing, walk `reference/checklist.md` and report anything not met.
