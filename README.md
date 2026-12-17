# Frontend engineering

A technical knowledge base organized by role and increasing engineering complexity. Independent labs demonstrate design decisions, implementations and trade-offs; they are not production systems or claims of professional seniority.

[Portfolio](https://raulbarreiroz.github.io/portfolio-design-lab/) · [Engineering standard](docs/ENGINEERING_STANDARD.md)

## Explore the labs

| Level | Project | Setup |
| --- | --- | --- |
| [junior](https://github.com/raulbarreiroz/frontend-roles/tree/junior) | Todo Board — React/Vite, categories and local storage | [Run instructions](https://github.com/raulbarreiroz/frontend-roles/blob/junior/SETUP.md) |
| [semi-senior](https://github.com/raulbarreiroz/frontend-roles/tree/semi-senior) | Analytics Desk — Zustand, charts and mocked metrics | [Run instructions](https://github.com/raulbarreiroz/frontend-roles/blob/semi-senior/SETUP.md) |
| [senior](https://github.com/raulbarreiroz/frontend-roles/tree/senior) | Atlas design system — tokens, simulated remotes and PWA shell | [Run instructions](https://github.com/raulbarreiroz/frontend-roles/blob/senior/SETUP.md) |

## Portable reference implementation

Latest-request state controller for race-safe async UI updates.

Run from the repository root:

```sh
node --test lab/*.test.mjs
```

- [Implementation](lab/latest-request.mjs)
- [Tests](lab/latest-request.test.mjs)

Framework-neutral state controller, not a React hook; it suppresses stale results but does not cancel requests. Integrate AbortController and unmount cleanup in a real component.

## Engineering considerations

- **junior:** External quote API and browser storage; no automated test suite found.
- **semi-senior:** Session is demo state; backend integration and accessibility checks unverified.
- **senior:** Module federation is a sketch and remotes are simulated; service worker must be checked in preview/HTTPS.

[Engineering review and next improvements](docs/ENGINEERING_REVIEW.md).
