# CN2.DEV — Technical Specification

**Version:** 1.0  
**Status:** Draft  
**Owner:** Bukya Naresh  
**Last Updated:** November 2026

---

## 1. Overview

CN2.DEV is a multi-route professional portfolio platform covering quantitative development, systematic trading research, engineering services, and published technical writing. Every claim on the site is backed by real artifacts — working systems, test suites, research entries, certificates with verification links — and nothing is invented: no fabricated credentials, clients, metrics, or quotations.

All specifications and new features follow the **Open-Source-First Engineering** rule in [`vision/RULES.md`](../RULES.md).

---

## 2. Architecture Overview

### 2.1 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 16 (App Router, Turbopack) | React framework with server components |
| Styling | Tailwind CSS v4 | Utility-first CSS framework |
| Typography | Archivo (display), IBM Plex Mono (mono) | Design system typography |
| State Management | React 19 (hooks, context) | Client-side state |
| Data Layer | TypeScript data modules | Structured work/credential/research data |
| Build | Next.js Turbopack | Production build optimization |
| Deployment | Vercel | Edge network hosting |
| CI/CD | GitHub Actions | Automated testing and deployment |

### 2.2 Route Architecture

```
Route Hierarchy:
/
├── /about — Professional identity experience
├── /cv — Comprehensive engineering dossier (14 chapters)
├── /resume — Universal engineering résumé
├── /works → Products, Projects, Personal Builds catalogue
├── /works/[project] — Individual work project pages
├── /case-studies/[project] — Deep technical case studies
├── /research/[entry] — Research entries with method/findings
├── /lab — Runnable quantitative instruments
├── /services — Service offerings
├── /credentials — Verified certificates
├── /opportunities — Career/freelance/collaboration
├── /identity — Personal portrait and identity
├── /contact — Contact form
├── /testimonials — Consented reviews
├── /privacy, /terms — Legal pages
```

### 2.3 Data Architecture

All work data is centralized in `data/` directory TypeScript modules:

| File | Contents |
|------|----------|
| `data/works.ts` | 35 work items (products, projects, personal builds) with full engineering details |
| `data/credentials.ts` | 10 verified credentials + 6 self-directed study tracks |
| `data/research.ts` | 7 research entries with methods, findings, limitations |
| `data/career.ts` | Career experience (5 projects), what I build/study/contribute |
| `data/about.ts` | About page content (mindset, capabilities, stages, principles, vision) |
| `data/site.ts` | Site configuration, navigation, contact info |
| `data/case-studies.ts` | 5 flagship case studies |
| `data/capabilities.ts` | 8 capability domains with technologies and evidence |
| `data/project-worlds.ts` | Project world connections |
| `data/proof.ts` | Verification proof records |

---

## 3. Design System

### 3.1 Color Tokens

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--background` | `#eef2f9` | `#030712` | Page background |
| `--surface` | `#fbfcfe` | `#0b1728` | Card/surface background |
| `--surface-2` | `#e4eaf5` | `#101d30` | Secondary surface |
| `--foreground` | `#151922` | `#f5f8ff` | Primary text |
| `--muted` | `#525d74` | `#a7b4c8` | Secondary text |
| `--faint` | `#5f697e` | `#8b99af` | Tertiary text |
| `--line` | `#d5ddec` | `rgba(120,170,230,0.18)` | Divider lines |
| `--line-strong` | `#b6c2d9` | `rgba(120,170,230,0.34)` | Stronger dividers |
| `--signal` | `#c82418` | `#ff3030` | Primary accent (red) |
| `--signal-soft` | `rgba(200,36,24,0.08)` | `rgba(255,48,48,0.1)` | Signal background |
| `--research` | `#1b4dc9` | `#7aa7ff` | Secondary accent (blue) |
| `--research-soft` | `rgba(27,77,201,0.09)` | `rgba(122,167,255,0.12)` | Research background |
| `--electric` | `#0b57d0` | `#1677ff` | Tertiary accent |
| `--holo` | `#0891b2` | `#67e8f9` | Holographic accent |
| `--ice` | `#4c8ddb` | `#b8e7ff` | Light accent |

### 3.2 Typography

| Token | Font | Usage |
|-------|------|-------|
| `--font-sans` | Archivo | Display headings, UI text |
| `--font-mono` | IBM Plex Mono | Code, labels, technical details |
| `.display` | Archivo, 800 weight | Page headings, section titles |
| `.label-mono` | IBM Plex Mono, 10px | Small labels, metadata |
| `.num-mono` | IBM Plex Mono, tabular nums | Numbers, metrics |

### 3.3 Component Patterns

| Component | Purpose | Key Props |
|-----------|---------|-----------|
| `Reveal` | Scroll-reveal animation | `delay`, `clip`, `focus` |
| `ProjectCard` | Project showcase card | `name`, `tagline`, `description`, `tech`, `status`, `repoUrl`, `caseStudyUrl` |
| `PersonalBuildCard` | Personal build card | `name`, `tagline`, `description`, `tech`, `status`, `repoUrl`, `caseStudyUrl`, `liveUrl` |
| `ProductEntry` | Product entry card | `name`, `tagline`, `description`, `tech`, `status`, `evidenceLabel`, `repoUrl`, `caseStudyUrl`, `liveUrl` |

---

## 4. Route Inventory

### 4.1 Static Routes (46+)

| Route | Purpose |
|-------|---------|
| `/` | Entrance — code-generated mathematical identity |
| `/hub` | Headquarters — master index with 8 animated destination scenes |
| `/works` | Catalogue — Products & Platforms, Projects, Personal Builds |
| `/works/[project]` | Individual work project pages |
| `/works/products` | Commercial products catalogue |
| `/works/projects` | Standalone projects catalogue |
| `/works/personal-builds` | Independent personal systems |
| `/case-studies` | Deep technical proof per project |
| `/case-studies/[project]` | Individual case study page |
| `/research/[research]` | Research entries with methods, findings |
| `/lab` | Runnable quantitative instruments |
| `/lab/experiments` | Experiment runner |
| `/lab/risk` — Risk simulator |
| `/lab/market-replay` — Point-in-time replay |
| `/lab/strategy` — Strategy viewer |
| `/services` — Service offerings |
| `/credentials` — Verified certificates |
| `/opportunities` — Career, freelance, collaboration |
| `/opportunities/career` — Career opportunities |
| `/opportunities/freelance` — Freelance engagements |
| `/opportunities/collaborate` — Collaboration pathways |
| `/opportunities/partnerships` — Partnership pathways |
| `/identity` — Personal portrait and identity |
| `/contact` — Contact form |
| `/privacy`, `/terms` — Legal pages |
| `/about` — Professional identity experience |
| `/cv` — Comprehensive engineering dossier (14 chapters) |
| `/resume` — Targeted career presentations |
| `/testimonials` — Consented reviews |
| `/proof` — Verification proof |
| `/links` — Centralized links |
| `/work-with-me` — Engagement pathway |

### 4.2 Dynamic Routes

| Route | Data Source | Description |
|-------|-------------|-------------|
| `/works/[project]` | `data/works.ts` | Individual project page |
| `/case-studies/[project]` | `data/case-studies.ts` | Deep technical case study |
| `/research/[research]` | `data/research.ts` | Research entry page |
| `/works/[project]` | `data/archive.ts` | Individual project work page |

---

## 5. Content Standards

### 5.1 Evidence Standards

Every claim on the site must be backed by:

1. **Working systems** — Live repositories, deployed applications
2. **Test suites** — Automated tests with pass rates
3. **Research entries** — Methods, findings, limitations
4. **Certificates** — Verification links, certificate documents
5. **Case studies** — Full architecture, results, limitations

### 5.2 Provenance Labels

Every metric carries a provenance label:

| Label | Meaning |
|-------|---------|
| TEST-SUITE | Automated test execution — independently reproducible |
| SELF-BENCHMARK | Self-measured on project's own harness |
| SIMULATION | Model-based result — forward validity not implied |
| BACKTEST | Simulated result from historical data |

### 5.3 Status Labels

| Label | Meaning |
|-------|---------|
| VERIFIED | Independently verified |
| PRODUCTION | In production use |
| RELEASED | Officially released |
| ACTIVE DEVELOPMENT | Currently under development |
| ACTIVE VALIDATION | Research validation in progress |
| PROTOTYPE | Prototype, source not published |
| PRIVATE REPOSITORY | Source not publicly available |

---

## 6. Accessibility

The site targets WCAG 2.1 AA compliance:

- Color contrast ≥ 4.5:1 for normal text
- Color contrast ≥ 3:1 for large text
- Keyboard navigable
- Focus visible states
- Reduced motion support
- ARIA labels on interactive elements
- Semantic HTML structure

---

## 7. Performance Standards

| Metric | Target |
|--------|--------|
| Largest Contentful Paint (LCP) | < 2.0s |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time to Interactive (TTI) | < 3.0s |

---

## 8. Version History

| Version | Date | Changes |
|---------|------|---------|
| v1.0 | Nov 2026 | Initial portfolio specification |
| v1.1 | Dec 2026 | Added CV page, about page redesign |

---

## Contact

**Bukya Naresh** — Quantitative Developer  
Email: bukyanaresh2003@gmail.com  
GitHub: https://github.com/naresh-cn2  
LinkedIn: https://www.linkedin.com/in/bukya-naresh-cn2  
ORCID: https://orcid.org/0009-0007-7269-1583  
Portfolio: https://cn2.is-a.dev  
CV: https://cn2.is-a.dev/cv

---

**CN2.DEV — Quantitative Developer. Every claim backed by real artifacts.**
