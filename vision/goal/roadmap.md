# Roadmap — CN2.DEV

**Status:** Active Development  
**Owner:** Bukya Naresh  
**Repository:** `cn2-identity-hub` (Current Release Tag: `v1.2.1`)  
**Last Updated:** December 2026  

---

## Vision

Build CN2.DEV into a verifiable engineering portfolio across **Quantitative Systems, AI Engineering, and Backend Infrastructure** — every claim backed by reproducible artifacts, every module adapted from audited open-source foundations rather than built from imagination, and every capability demonstrated with working code.

---

## Engineering Rule: Open-Source-First Execution (Mandatory)

Before writing code for any page, component, or subsystem in this roadmap, follow [`vision/RULES.md`](../RULES.md):
1. **Research & Inspect Upstream OSS First:** Search and inspect established open-source repositories, templates, or libraries solving the exact problem.
2. **Evaluate & Adapt, Don't Hallucinate:** Check maintenance, security, compatibility, and licensing, then reuse proven architectures rather than inventing custom boilerplate from scratch.
3. **Document Provenance:** Record inspected repositories, chosen foundations, licensing/attribution, and verification output.

---

## Status & Maturity Definitions

- **Execution Status:** `Planned` · `Research` · `Design` · `In Progress` · `Testing` · `Verified` · `Deployed` · `Blocked` · `Deferred`
- **Product Maturity:** `Production` · `Functional` · `Prototype` · `Research` · `Archived`

---

## Completed Releases (Implemented, Tested, Verified & Deployed)

### v1.0 — Identity Foundation (`Deployed`)
- `/identity` — Personal portrait and professional introduction
- `/about` — Engineering philosophy, systems thinking, and principles
- `/cv` — Engineering dossier across structured chapters
- `/resume` — Universal engineering résumé (replaced 3-direction selector; legacy `/resume/*` URLs redirect `308`)

### v1.1 — Products & Projects Catalogue (`Deployed`)
- `/builds/products`, `/works/products` — Catalogue across commercial and platform systems (maturity labeled per item: `Production`, `Active Development`, `Prototype`, `Private`)
- `/works/projects` — Verified standalone engineering projects
- `/works/personal-builds` — Independent personal systems

### v1.2 / v1.2.1 — Evidence Layer (`Deployed` · `Verified`)
- `/credentials` — Formal education (`B.Com Computers — BRAOU, specialized in AI, Automation, Multitasking & Finance / Quant`), 10 verified certificates (issuer links & certificate documents), and 6 self-directed study tracks
- `/works/context-engineering-labs` — Six agent-stack implementations (`72/72` `pytest` tests reproduced)
- `/works/cs50-ai` — Harvard CS50AI canonical case study (`12/12` verified projects)
- `/case-studies/*` — Technical proof and architecture breakdowns for flagship builds
- `/research` — Documented quantitative research entries with methods, findings, and explicit limitations

---

## Active & Upcoming — Q1 2027

| Item | Description & Scope | Reference OSS / Upstream Base | Status |
|------|---------------------|-------------------------------|--------|
| **Interactive Lab Hardening** | Verify and document runnable instruments (`/lab`, `/lab/risk`, `/lab/market-replay`, `/lab/strategy`) with explicit synthetic/backtest disclosures | `recharts` / `lightweight-charts` + Web Workers | `In Progress` |
| **Static Full-Text Search** | Client-side search across `data/*.ts`, case studies, and research without a backend (mobile-friendly, `< 100ms` query) | `CloudCannon/pagefind` or `krisk/Fuse` | `Planned` |
| **API & Schema Documentation** | Document actual public endpoints (`/api/health`, `/api/enquiries`, `/api/testimonials`) with request/response schemas, rate limits, and error codes | `scalar/scalar` or `fumadocs` | `In Progress` |
| **Accessibility Audit** | Automated + manual **WCAG 2.1 AA** compliance audit (minimum release requirement; pursue AAA where practical) | `dequelabs/axe-core` + `@axe-core/playwright` | `In Progress` |
| **Performance Budget CI** | Measure and enforce **LCP `< 2.0s`**, **CLS `< 0.1`**, and **INP `< 200ms`** in GitHub Actions | `GoogleChrome/lighthouse-ci` | `In Progress` |
| **Privacy-First Analytics** | Aggregate route/conversion telemetry with defined data ownership and no personal tracking | `umami-software/umami` or Vercel Analytics | `Research` |

---

## Roadmap — Q2 2027

| Item | Description & Scope | Reference OSS / Upstream Base | Status |
|------|---------------------|-------------------------------|--------|
| **CI/CD Status Aggregator** | Aggregate build and `pytest` status across public `naresh-cn2` repos with explicit refresh cadence and missing-data handling | GitHub REST/GraphQL API + `shields.io` patterns | `Planned` |
| **PWA & Offline Reading** | Installable Progressive Web App for mobile portfolio and dossier browsing (replaces separate native mobile app) | `@serwist/next` / `shadowwalker/next-pwa` | `Planned` |
| **Internationalization (i18n)** | Localized routing for key overview and universal résumé pages | `amannn/next-intl` | `Deferred` |
| **Client & Deliverable Portal** | Authenticated read-only milestone/artifact tracker for freelance engagements | NextAuth / Google OAuth + Supabase RLS | `Planned` |

---

## Roadmap — Q3 2027+

| Item | Description & Scope | Reference OSS / Upstream Base | Status |
|------|---------------------|-------------------------------|--------|
| **Portfolio RAG Assistant** | Grounded Q&A over `data/*.ts` and case studies with source citations | Vercel AI SDK + local/static embeddings | `Research` |
| **Open-Source Portfolio Core** | Extract `cn2-identity-hub` data-driven engine into a reusable OSS template (owned code only) | MIT/Apache-2.0 starter architecture | `Planned` |

---

## Success Metrics (Auditable & Separated by Unit)

### Portfolio
| Metric | Verified Current | Target | Verification Source |
|--------|------------------|--------|---------------------|
| Verified internal destinations | `97` (`HTTP 200`) | Maintain 0 broken links | `scripts/qa/link-check.ps1` |
| Flagship deep-dive case studies | `5` (`BusTub`, `APEX`, `Trading OS`, `Data Replay`, `QRSIP`) | `8+` | `/case-studies/*` |

### Engineering
| Metric | Verified Current | Target | Verification Source |
|--------|------------------|--------|---------------------|
| Passing unit/integration test cases | `850+` (`352` QRSIP + `300` Crypto + `72` CE Labs + `70` Replay + `56` BusTub suites) | `1,200+` | `pytest` / `GoogleTest` logs |
| Automated site QA assertions | `305 / 305` | `100%` pass on `main` | `scripts/qa/*.ps1` |

### Research & Credentials
| Metric | Verified Current | Target | Verification Source |
|--------|------------------|--------|---------------------|
| Documented research entries | `8` | `10+` | `/research` |
| Verified certificates / credentials | `10` (issuer links & certificate docs) | `12+` | `/credentials` |

### Performance & Accessibility
| Metric | Verified Current | Target | Verification Source |
|--------|------------------|--------|---------------------|
| Core Web Vitals (LCP / CLS / INP) | Audit in progress | `LCP < 2.0s` · `CLS < 0.1` · `INP < 200ms` | Lighthouse CI artifact |
| Accessibility (WCAG 2.1 AA) | Audit in progress | `0` critical/serious violations | `axe-core` CI artifact |

---

## Principles

1. **Open-source-first engineering** — Research, inspect, and adapt proven open-source implementations before writing custom code (`vision/RULES.md`).
2. **Evidence first** — Never mark a release or metric complete without a deployed URL, test log, or CI artifact.
3. **No synthetic metrics** — All numbers come from real test suites, benchmarks, and verification runs.
4. **Transparent limitations** — Every project and research entry states its constraints and failure modes explicitly.
5. **Open when owned & permitted** — Public release is default only for code owned by CN2 where licensing permits; private academic repos (`bustub-engine`), secrets, and third-party IP remain protected.
6. **Accessible & performant** — WCAG 2.1 AA minimum release requirement; Core Web Vitals (`LCP < 2.0s`, `CLS < 0.1`, `INP < 200ms`).
7. **Maintainable single source of truth** — Portfolio content is driven strictly from typed data modules (`data/works.ts`, `data/archive.ts`, `data/credentials.ts`, `data/research.ts`, `data/about.ts`, `data/career.ts`, `data/capabilities.ts`, `app/resume/resume-data.ts`).

---

## Contact

**Bukya Naresh** — CN2 (Quantitative Developer · Systems & AI Engineering)  
Email: bukyanaresh2003@gmail.com  
GitHub: https://github.com/naresh-cn2  
LinkedIn: https://www.linkedin.com/in/bukya-naresh-cn2  
ORCID: https://orcid.org/0009-0007-7269-1583  
Portfolio: https://cn2.is-a.dev  
CV: https://cn2.is-a.dev/cv  
Résumé: https://cn2.is-a.dev/resume
