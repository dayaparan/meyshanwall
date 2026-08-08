# Meyshan Med — Product and Build Specification

Version 1.1 · 8 August 2026

## 1. Product definition

Meyshan Med is a mobile-first medical learning system for Meyshan, a third-year
MBBS student, and a small invited study circle. It turns current college topics,
weak areas, available time and future USMLE objectives into one daily plan.

The product is not intended to be another generic question bank or AI chatbot.
It connects the full learning loop:

1. understand a concept visually;
2. retrieve it without cues;
3. apply it in clinical questions;
4. explain it in a viva or discussion;
5. review it again when memory is becoming fragile.

The initial promise is: **study tomorrow's lesson while preparing for the
future.** Over time, `meyshan.com` can also become Meyshan's professional
website, with Meyshan Med retained as a flagship education project.

## 2. Position and identity

- Master identity: **MEYSHAN**
- Learning product: **MEYSHAN MED**
- Tagline: **Learn deeply. Recall intelligently. Think clinically.**
- Daily plan: **Daily Pulse**
- Visual learning: **Clinical Atlas**
- Questions: **Question Lab**
- Oral practice: **Viva Room**
- Progress: **Mastery Map**

The visual direction is a calm clinical observatory: dark diagnostic surfaces,
ivory reading areas, restrained teal and blue signals, generous spacing and
clear evidence labels. It should feel serious and personal, not like a game or
a hospital information system.

## 3. Clean-room rule

The general idea was prompted by the public Anatomy project at
`thebuggeddev/anatomy`. That repository has no declared licence. Therefore:

- do not copy or adapt its code, assets, writing, layout or component hierarchy;
- do not trace its screenshots or reproduce a confusingly similar interface;
- do not reuse questions, diagrams, models, textures or illustrations;
- use only original, commissioned, generated-and-reviewed or explicitly
  licensed learning media;
- record every third-party dependency and content licence.

This repository is an original implementation and uses the reference only as
evidence that interactive visual medical learning can be engaging.

## 4. Goals

The first useful release should:

- give Meyshan one realistic plan for the time available today;
- connect current MBBS work to future USMLE preparation;
- favour active recall and reasoning over passive rereading;
- expose fragile concepts before an examination;
- attach explanations to approved sources and review status;
- work well on a phone and under constrained bandwidth;
- preserve the existing `meyshan.com` email service;
- establish medical review and audit history before public expansion.

The first release will not:

- replace a medical school curriculum or a licensed commercial question bank;
- provide patient-specific diagnosis or treatment advice;
- publish unreviewed AI-generated medical material;
- claim endorsement by NMC, USMLE, NBME, FSMB or any college;
- build an entire 3D human body before the learning loop is proven;
- monetise before accuracy and learning outcomes are demonstrated.

## 5. Users and permissions

### Learner

Completes lessons, recalls, questions and cases; records confidence; sees only
their own detailed learning data unless they deliberately share it.

### Cohort learner

An invited classmate who can join a private study circle and see aggregate
commitment signals, not another learner's private answers or notes.

### Content editor

Creates objectives, assembles approved sources and drafts learning material.
Editorial access does not equal medical approval.

### Medical reviewer

A qualified clinician or faculty reviewer who checks medical accuracy,
currency, ambiguity, references and answer rationales.

### Administrator

Manages accounts, cohorts, settings, access and audit history. Administrative
access does not automatically grant reviewer authority.

## 6. Core learner experience

### Onboarding

Collect only information needed to make the plan useful:

- MBBS year, subjects and current postings;
- internal examination dates and active syllabus;
- target USMLE step and approximate timeframe;
- weekday and weekend study budgets;
- confidence by organ system;
- preferred study and reminder times.

Unknown data may be skipped. The planner should begin with reasonable defaults
and update from actual performance.

### Today

Within five seconds the screen must answer:

1. What should I do now?
2. Why is it the priority?
3. How long will it take?

The page includes the Daily Pulse, due recall count, current examination
context, weakest active concept, resume control and an optional cohort signal.

### Daily Pulse

A normal session is 15–25 minutes:

1. Orient: objectives and prerequisites.
2. Understand: one concise, visual mechanism.
3. Recall: due cards before limited new material.
4. Apply: a small adaptive question set.
5. Clinic: one short clinical connection or case.
6. Teach back: explain the mechanism in the learner's words.
7. Close: show evidence, misconception and next review.

### Weekly examination block

A later phase may add an original 20-question, 30-minute block. Feedback is
withheld until completion. Analysis groups results by system, process,
difficulty, confidence and reasoning error. The experience must not copy
protected exam questions, branding or screen design.

## 7. MVP modules

| Module | Outcome | Priority |
|---|---|---:|
| Today / Daily Pulse | One adaptive plan | Must |
| Clinical Atlas | Visual, system-based understanding | Must |
| Recall Queue | Scheduled retrieval | Must |
| Question Lab | Original clinical application | Must |
| Mastery Map | Honest strength and coverage evidence | Must |
| Content Studio | Source and reviewer workflow | Must |
| Timed Blocks | Examination rhythm | Should |
| Viva Room | Oral explanation practice | Should |
| Cohorts | Private study circles | Should |
| Timetable import | Reduce manual planning | Later |
| Licensed 3D anatomy | Spatial orientation and guided structure learning | Must |
| Life OS | Local next actions and academic record | Should |
| Evidence bridge | Source discovery through PubMed | Should |
| Phone bridge | Calendar, reminders and native sharing | Should |
| Public content marketplace | Community publishing | Not planned |

## 8. Learning and planning model

Each activity receives normalised signals from 0 to 1:

- due urgency;
- current syllabus urgency;
- measured weakness;
- curriculum importance;
- interleaving value.

The deterministic first planner uses:

`priority = 0.40 due + 0.35 syllabus + 0.15 weakness + 0.05 curriculum + 0.05 interleaving`

It ranks activities, applies deterministic tie-breaking and fills the learner's
time budget without exceeding it. The algorithm must stay explainable. A more
advanced recommendation model should be introduced only when real outcome data
shows that it improves retention.

Mastery must never be presented as certainty. It should combine accuracy,
difficulty, spacing, successful retrievals and sample size. Small samples must
remain visibly uncertain.

## 9. Content and AI governance

Every learning item requires:

- a learning objective;
- one or more approved references;
- author identity and version;
- review state and reviewer identity;
- last-reviewed date and next review date;
- curriculum mappings with provenance;
- learner flag history.

Recommended states:

`draft → editorial review → medical review → approved → published → retired`

AI may suggest objectives, distractors, explanations or tags from approved
source packs. AI output remains draft. It must not publish directly, invent a
citation or silently overwrite reviewed content. Public medical content needs
human medical approval.

Question review checks one best answer, plausible distractors, clinical
relevance, absence of unnecessary demographic detail, current practice and a
clear rationale for every option.

## 10. Safety, privacy and accessibility

- Prominent educational-use-only notice; never imply patient-care suitability.
- Private beta by default; least-privilege roles and audited privileged actions.
- No sale or advertising use of learner performance data.
- Export and deletion controls before accepting external learners.
- Encrypt network traffic and protected data at rest.
- Do not expose individual cohort performance without deliberate consent.
- Keyboard access, visible focus, semantic headings and sufficient contrast.
- Reduced-motion support and an accessible 2D alternative to any future 3D view.
- Target WCAG 2.2 AA for public release.

## 11. Technical direction

### Current foundation

- Next.js App Router, React and TypeScript.
- OpenNext adapter for Cloudflare Workers.
- React Three Fiber anatomy viewer with a licensed-asset register and 2D fallback.
- Installable PWA metadata, mobile calendar handoff and service worker.
- Narrow PubMed/NCBI source-discovery API with safe parsing and caching.
- Device-local GTD and academic vault with user-controlled export.
- Pure TypeScript learning domain and deterministic planner.
- Vitest unit tests.
- No database, authentication, analytics or external AI calls yet.

### Proposed production services

- Cloudflare Workers for the web application.
- D1 for user, curriculum, learning and review records.
- R2 for approved documents and learning media.
- Queues for non-blocking ingestion and generation jobs.
- Turnstile and rate limiting on public authentication surfaces.
- Workers AI or a selected external provider behind a provider-neutral service.

Email delivery and authentication must be added without changing or deleting
the domain's existing MX and SPF records. Domain cutover must occur only after a
checkpoint deployment is reviewed and rollback is documented.

## 12. Initial data model

Core entities:

- User, Role, Cohort and CohortMembership;
- Curriculum, CurriculumVersion, Competency and Concept;
- ConceptPrerequisite and CurriculumMapping;
- Source, SourceVersion and ContentItem;
- ReviewDecision and LearnerFlag;
- Activity, Attempt, RecallCard and ReviewSchedule;
- Question, QuestionOption and QuestionAttempt;
- MasteryEvidence and DailyPlan.

Curriculum mappings are versioned records, not hard-coded UI strings. The demo
uses `REVIEW` and `INTERNAL` labels until mappings are checked against official
sources.

## 13. Delivery stages

### Stage 1 — Foundation

- Original responsive shell and brand direction.
- Today, Clinical Atlas, Recall, Question Lab and Mastery views.
- Life OS, phone bridge and evidence discovery.
- Original interactive heart viewer using an explicitly licensed model.
- Typed learning model, sample cardiovascular content and planner tests.
- Cloudflare-compatible production build.

### Stage 2 — Private personal system

- Sign-in, profile, study budget and timetable.
- D1 persistence for progress, attempts and review schedules.
- One medically reviewed cardiovascular concept path.
- Content Studio with source and approval states.

### Stage 3 — PSG study-circle pilot

- Invitations, cohort membership and aggregate progress.
- Learner flags and reviewer response workflow.
- Privacy controls, export and deletion.
- Measure completion, retention and flagged-content rate.

### Stage 4 — Broader learning platform

- More systems and verified curriculum versions.
- Timed blocks and Viva Room.
- Formal editorial board and review service levels.
- Public landing pages only after safety and outcome gates are met.

### Stage 5 — Professional site transition

- Profile, publications, talks, projects and teaching portfolio.
- Keep Meyshan Med as an independent product area under the same identity.

## 14. Acceptance criteria for the first checkpoint

The first foundation is acceptable when:

- the six primary views work at desktop and phone widths;
- a learner can complete Daily Pulse steps and see progress update;
- Clinical Atlas lens controls change the explanatory context;
- the heart model loads with rotate, zoom, reset and a visible fallback;
- recall cards can be revealed, rated and advanced with pointer or keyboard;
- Question Lab requires selection and explicit submission before feedback;
- calendar exports include a reminder and valid portable event data;
- local workspace data can be added and exported without claiming cloud privacy;
- PubMed payloads fail safely when upstream data is malformed;
- curriculum claims and medical explanations show their review status;
- the planner is deterministic, time-bounded and covered by unit tests;
- lint, TypeScript, unit tests, Next.js build and OpenNext build pass;
- no domain, email, production database or live deployment is changed.

## 15. Decisions required before the next stage

1. Confirm Meyshan's preferred public name and whether his surname appears.
2. Choose authentication method and invite policy for friends.
3. Supply or approve the exact current college syllabus and examination dates.
4. Nominate a medically qualified reviewer for the cardiovascular pilot.
5. Select approved source editions and confirm content-use rights.
6. Decide whether the pilot remains owner-only or is shared with a named cohort.
7. Approve a Cloudflare checkpoint before any `meyshan.com` DNS change.
