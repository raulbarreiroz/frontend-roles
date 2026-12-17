# Engineering review — baseline

Static inventory of the default branch and the three level branches on 2026-12-17. The baseline default branch contained only README.md; the existing labs remain intact. This is a preliminary engineering assessment, not a security certification or execution result.

| Branch | Tracked files | Implementation evidence | Gap |
| --- | ---: | --- | --- |
| junior | 14 | Todo Board — React/Vite, categories and local storage | External quote API and browser storage; no automated test suite found. |
| semi-senior | 15 | Analytics Desk — Zustand, charts and mocked metrics | Session is demo state; backend integration and accessibility checks unverified. |
| senior | 18 | Atlas design system — tokens, simulated remotes and PWA shell | Module federation is a sketch and remotes are simulated; service worker must be checked in preview/HTTPS. |

## Baseline rubric (provisional, not a candidate score)

| Criterion | Earned | Maximum |
| --- | ---: | ---: |
| Technical accuracy | 16 | 25 |
| Depth and complexity | 12 | 20 |
| Runnable implementations (static evidence only) | 12 | 20 |
| Code quality | 6 | 10 |
| Documentation | 7 | 10 |
| Automated checks present | 0 | 10 |
| Presentation | 2 | 5 |
| Total | 55 | 100 |

Credit is limited to repository artifacts; no integration, external service, scale or deployment execution was verified. Zero automated-check credit means no meaningful executable test suite found in the baseline branch inventory. Scores are a subjective prioritization aid, not measured proficiency.

## Proposed iteration

Add accessibility, async race handling, component tests and an actual Next.js App Router integration lab.

Acceptance: documented fixtures, deterministic positive and negative assertions, failure semantics, explicit environmental limitations, and independently inspectable test results. The new portable lab is an initial bounded improvement; earlier branches still require individual integration and security validation.
