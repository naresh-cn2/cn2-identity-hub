# CN2.DEV — Global Engineering & Specification Rules

These permanent rules govern all specifications, feature designs, roadmaps, and implementations under `vision/`, `specs/`, and `cn2-identity-hub`.

---

## Rule 1: Open-Source-First Engineering — Research Before Building

**CN2.DEV must not reinvent existing engineering solutions without first investigating whether suitable open-source implementations already exist.**

**Core Rule:** `Research existing solutions → Evaluate → Reuse or adapt → Customize → Test → Verify.`

### Mandatory Pre-Build Workflow

Before implementing any new feature, component, page, interaction, visualization, animation, architecture, or technical capability:

1. **Search Open-Source Repositories:** Search GitHub and established open-source ecosystems for existing implementations of the exact feature.
2. **Search Established Libraries & Components:** Identify battle-tested libraries, frameworks, and reusable components.
3. **Inspect Actual Source Code:** Read the actual implementation files—not just repository descriptions, READMEs, or screenshots.
4. **Evaluate Suitability:** Assess maintenance status, stack compatibility, code quality, security, dependencies, performance, accessibility, and licensing.
5. **Compare Alternatives:** Weigh the strongest candidates rather than blindly copying the first repository found.
6. **Select the Strongest Foundation:** Identify which implementation provides the cleanest, safest base.
7. **Reuse, Integrate, or Adapt:** Use suitable existing code wherever practical instead of inventing boilerplate from scratch.
8. **Customize to CN2.DEV:** Adapt the implementation to match CN2.DEV's architecture, design system, TypeScript types, and evidence standards.
9. **Build Custom Code Only When Justified:** Write custom code only for functionality that existing suitable implementations cannot adequately provide.

### Concrete Examples

If instructed to **build an About page** in the portfolio:
- Do **not** immediately invent and write an entirely new About page from imagination.
- First investigate existing open-source About-page implementations, portfolio templates, reusable page components, design systems, and UI libraries.
- Evaluate the strongest candidates, then reuse and adapt suitable implementations to produce the final CN2.DEV About page.

The same rule applies to:
- Dashboards & telemetry views
- Search systems
- Documentation interfaces
- Analytics visualizations
- Charts and financial instruments
- 3D experiences & animations
- Navigation systems
- Authentication & client portals
- API interfaces
- Mobile / PWA experiences
- Interactive components & developer tools

### Safeguards

- Do not blindly copy code.
- Do not introduce unnecessary dependencies.
- Do not use abandoned or insecure packages without explicit justification.
- Respect repository licenses and attribution requirements (`LICENSE`, `NOTICE.md`).
- Do not copy proprietary code or expose private source code.
- Do not mistake a visual reference for a reusable implementation.
- Do not sacrifice maintainability or performance for reuse.

If no suitable implementation exists, briefly document the search and evaluation, explain why existing options are unsuitable, and then implement the missing functionality cleanly.

### Required Implementation Record

For every substantial new feature, maintain a concise record in the feature's spec or PR notes containing:
- **Feature name**
- **Existing repositories / implementations investigated**
- **Selected implementation or library**
- **Reason for selection**
- **License and attribution considerations**
- **Reused or adapted components**
- **Custom code required**
- **Verification results**

---

## Rule 2: Professional Owner Voice (No AI-Builder or Auditor Meta-Commentary)

**All user-facing copy on CN2.DEV must read as the owner (Bukya Naresh / CN2) speaking directly and professionally to clients, hirers, engineers, and collaborators.**

### Prohibited Copy Patterns
Never render text on the website that sounds like an AI builder, QA auditor, or third-party narrator commenting on the owner or the codebase:
- **No defensive non-claim announcements:** Never write `"no CGPA is claimed"`, `"no graduation year claimed"`, `"NO INVENTED SCORES OR DATES"`, `"none will be invented"`, `"nothing is claimed here"`, or `"the owner didn't provide..."`. If a field is unavailable or not applicable, simply **omit it cleanly** without announcing its absence.
- **No repository/codebase meta-commentary:** Never write `"in this repository"`, `"the repository's own..."`, `"on this site"`, `"verified against the source"`, or `"implemented 3D graphs"` in user-facing copy.
- **No third-person auditor framing:** Never write about `"the owner"` or `"the author"` in UI copy.

### Required Standard
- Write in clear, confident, natural first-person (`"I"`, `"my"`) or direct product/engineering prose appropriate for a professional portfolio.
- Keep provenance labels natural and concise (e.g., `"Simulated backtest"`, `"Currently pursuing"`, `"Independent engineering practice"`).
