# Meyshan Med

Meyshan Med is a private-first learning companion for an MBBS student and a
small study circle. It joins day-to-day college study, active recall, clinical
reasoning and USMLE preparation around one concept graph.

This first foundation is an original clean-room implementation. The public
Anatomy project that inspired the general idea has no declared licence, so no
source code, assets, wording or page composition from it are included here.

## Current foundation

- an adaptive 25-minute Today plan with a deterministic, tested priority model;
- a multi-lens Clinical Atlas for structure, mechanism, clinical links and recall;
- an interactive recall card and single-best-answer question flow;
- a mastery view that can eventually combine college and USMLE coverage;
- responsive navigation, keyboard focus states and reduced-motion support;
- Cloudflare Workers packaging through OpenNext.

All medical content and curriculum numbers in this version are demonstration
data. The interface marks clinical explanations and formal mappings as pending
academic review. This software is for education and must not be used for patient
care.

## Product direction

The MVP should first prove one excellent cardiovascular learning loop:

1. choose a realistic daily time budget;
2. study a mechanism in the Atlas;
3. retrieve it without cues;
4. apply it in a clinical question;
5. schedule the next review from evidence, not confidence alone.

Later phases can add verified curriculum ingestion, authentication, durable
progress, cohort sharing, author/reviewer workflows, source citations and a
personal profile for Meyshan. AI-generated questions should remain draft-only
until a medically qualified reviewer approves them.

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run check
npm run cf-typegen
```

Cloudflare runtime preview:

```bash
npm run preview
```

Deployment is intentionally separate from development. Do not run the deploy
command until the owner approves the target account, access policy and domain.

## Architecture

- Next.js App Router and React
- TypeScript domain model in `src/lib/learning-model.ts`
- deterministic planning logic in `src/lib/planner.ts`
- Vitest tests in `src/lib/planner.test.ts`
- OpenNext Cloudflare adapter and Wrangler configuration

The current build has no database, login, analytics, email integration or
third-party AI calls. Those should be introduced only with clear privacy,
editorial and operational controls.

See [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md) for the complete product,
safety, editorial, architecture and delivery specification.
