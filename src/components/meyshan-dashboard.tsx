"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Flame,
  HeartPulse,
  LayoutDashboard,
  Library,
  LockKeyhole,
  MessageCircleQuestion,
  MoonStar,
  Orbit,
  Play,
  Search,
  Settings,
  Sparkles,
  Stethoscope,
  Target,
  TimerReset,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { atlasLenses, activityCandidates, cardiovascularConcepts } from "@/lib/seed-data";
import { buildDailyPlan } from "@/lib/planner";
import type { LearningLens } from "@/lib/learning-model";

type ViewName = "today" | "atlas" | "recall" | "questions" | "mastery";

interface NavigationItem {
  id: ViewName;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

const navigation: NavigationItem[] = [
  { id: "today", label: "Today", icon: LayoutDashboard },
  { id: "atlas", label: "Clinical Atlas", icon: Orbit },
  { id: "recall", label: "Recall", icon: BrainCircuit, badge: "12" },
  { id: "questions", label: "Question Lab", icon: MessageCircleQuestion },
  { id: "mastery", label: "Mastery Map", icon: TrendingUp },
];

const viewMeta: Record<ViewName, { eyebrow: string; title: string }> = {
  today: { eyebrow: "SATURDAY · 8 AUGUST", title: "Today's learning pulse" },
  atlas: { eyebrow: "CARDIOVASCULAR SYSTEM", title: "Clinical Atlas" },
  recall: { eyebrow: "12 REVIEWS DUE", title: "Recall queue" },
  questions: { eyebrow: "ADAPTIVE PRACTICE", title: "Question Lab" },
  mastery: { eyebrow: "DUAL-CURRICULUM VIEW", title: "Mastery Map" },
};

const masteryRows = [
  { label: "Cardiac physiology", value: 78, trend: "+6%", tone: "teal" },
  { label: "ECG foundations", value: 84, trend: "+3%", tone: "blue" },
  { label: "Valvular disease", value: 54, trend: "Due", tone: "coral" },
  { label: "Coronary circulation", value: 72, trend: "+8%", tone: "gold" },
];

const questionOptions = [
  "Reduced left atrial pressure",
  "Increased left atrial pressure",
  "Increased left ventricular compliance",
  "Reduced pulmonary venous pressure",
];

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 38 38" role="img">
        <path d="M7 25.5C9.5 16 13 10 19 7c6 3 9.5 9 12 18.5" />
        <path d="M10 25.5c3-7 5.5-10.5 9-12.5 3.5 2 6 5.5 9 12.5" />
        <path d="M13 25.5c2-4 4-6.2 6-7.5 2 1.3 4 3.5 6 7.5" />
        <circle cx="19" cy="28" r="2" />
      </svg>
    </div>
  );
}

function HeartSignal() {
  return (
    <svg className="heart-signal" viewBox="0 0 560 160" aria-hidden="true">
      <defs>
        <linearGradient id="signalGradient" x1="0" x2="1">
          <stop offset="0%" stopColor="#65e6dc" stopOpacity="0" />
          <stop offset="30%" stopColor="#65e6dc" />
          <stop offset="75%" stopColor="#6fb8ff" />
          <stop offset="100%" stopColor="#6fb8ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 91h92l17-15 17 15h42l16-29 22 65 24-111 30 136 24-61h38l18-16 17 16h203"
        fill="none"
        stroke="url(#signalGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AppNavigation({
  activeView,
  onNavigate,
}: {
  activeView: ViewName;
  onNavigate: (view: ViewName) => void;
}) {
  return (
    <nav className="primary-nav" aria-label="Learning modules">
      <p className="nav-kicker">LEARNING SPACE</p>
      {navigation.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;

        return (
          <button
            className={`nav-item ${active ? "is-active" : ""}`}
            key={item.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{item.label}</span>
            {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
          </button>
        );
      })}
    </nav>
  );
}

function TodayView({ onNavigate }: { onNavigate: (view: ViewName) => void }) {
  const plan = useMemo(() => buildDailyPlan(activityCandidates, 25), []);
  const [completed, setCompleted] = useState<string[]>(["due-cards"]);
  const completion = Math.round((completed.length / plan.length) * 100);

  const toggleActivity = (id: string) => {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((activityId) => activityId !== id)
        : [...current, id],
    );
  };

  return (
    <div className="view-stack">
      <section className="welcome-grid" aria-labelledby="welcome-heading">
        <div className="welcome-copy">
          <span className="section-eyebrow">GOOD EVENING, MEYSHAN</span>
          <h1 id="welcome-heading">
            One focused session.
            <span>Three curricula moving forward.</span>
          </h1>
          <p>
            Tonight connects tomorrow&apos;s cardiac-cycle teaching with the
            valvular concepts your mastery map says need attention.
          </p>
          <div className="context-chips" aria-label="Today's learning context">
            <span><CalendarDays size={15} /> Internal exam in 18 days</span>
            <span><Target size={15} /> Cardiovascular focus</span>
            <span><Clock3 size={15} /> 25 minutes available</span>
          </div>
        </div>

        <div className="signal-orb" aria-label="Cardiovascular focus signal">
          <div className="orb-glow" />
          <HeartPulse size={38} strokeWidth={1.35} />
          <span>CARDIOVASCULAR</span>
          <small>FOCUS SYSTEM</small>
        </div>
      </section>

      <section className="metric-strip" aria-label="Learning overview">
        <article>
          <div className="metric-icon is-fire"><Flame size={18} /></div>
          <div><span>Study rhythm</span><strong>11-day streak</strong></div>
          <small>Personal best: 18</small>
        </article>
        <article>
          <div className="metric-icon is-teal"><BrainCircuit size={18} /></div>
          <div><span>True retention</span><strong>88%</strong></div>
          <small className="positive">+4% this month</small>
        </article>
        <article>
          <div className="metric-icon is-blue"><TimerReset size={18} /></div>
          <div><span>Focus this week</span><strong>3h 42m</strong></div>
          <small>Across 9 sessions</small>
        </article>
        <article>
          <div className="metric-icon is-gold"><Target size={18} /></div>
          <div><span>Active objective</span><strong>Cardiac cycle</strong></div>
          <small>2 weak links remain</small>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel pulse-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">DAILY PULSE · 25 MIN</span>
              <h2>Pressure creates the sequence</h2>
            </div>
            <div
              className="progress-ring"
              style={{ "--progress": `${completion * 3.6}deg` } as CSSProperties}
              aria-label={`${completion}% complete`}
            >
              <span>{completion}%</span>
            </div>
          </div>
          <p className="panel-intro">
            Your plan combines current syllabus urgency, due recall and one
            deliberately interleaved concept.
          </p>

          <div className="pulse-list">
            {plan.map((activity, index) => {
              const done = completed.includes(activity.id);

              return (
                <button
                  key={activity.id}
                  type="button"
                  className={`pulse-step ${done ? "is-complete" : ""}`}
                  onClick={() => toggleActivity(activity.id)}
                >
                  <span className="step-state">
                    {done ? <Check size={15} /> : String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="step-copy">
                    <strong>{activity.title}</strong>
                    <small>{activity.kind.toUpperCase()} · {activity.durationMinutes} MIN</small>
                  </span>
                  <ChevronRight size={18} className="step-arrow" />
                </button>
              );
            })}
          </div>

          <button className="primary-action" type="button" onClick={() => onNavigate("atlas")}>
            <Play size={17} fill="currentColor" />
            Resume Daily Pulse
            <span>18 min left</span>
          </button>
        </article>

        <aside className="right-stack">
          <article className="panel due-panel">
            <div className="panel-heading compact">
              <div>
                <span className="section-eyebrow">RECALL FORECAST</span>
                <h2>12 cards due</h2>
              </div>
              <button className="icon-button" type="button" aria-label="Open recall queue" onClick={() => onNavigate("recall")}>
                <ArrowUpRight size={18} />
              </button>
            </div>
            <div className="retention-curve" aria-label="Expected retention curve">
              <span className="curve-label">95%</span>
              <svg viewBox="0 0 320 92" role="img" aria-label="Retention falls before today's review point">
                <path className="curve-area" d="M0 10C72 10 90 19 124 35c42 20 76 22 112 31 34 8 54 12 84 16V92H0Z" />
                <path className="curve-line" d="M0 10C72 10 90 19 124 35c42 20 76 22 112 31 34 8 54 12 84 16" />
                <line x1="238" y1="8" x2="238" y2="84" />
                <circle cx="238" cy="66" r="5" />
              </svg>
              <span className="review-marker">REVIEW WINDOW</span>
            </div>
            <div className="due-footer">
              <span><strong>5 min</strong> estimated</span>
              <button type="button" onClick={() => onNavigate("recall")}>Start recall <ChevronRight size={15} /></button>
            </div>
          </article>

          <article className="panel mentor-panel">
            <div className="mentor-icon"><Sparkles size={20} /></div>
            <span className="section-eyebrow">GROUNDING NOTE</span>
            <h2>Know why the valves close.</h2>
            <p>
              Your last answer named the sequence correctly but did not connect
              it to changing pressure gradients. Tonight&apos;s lesson repairs that link.
            </p>
            <div className="evidence-chip"><LockKeyhole size={13} /> Source-grounded insight</div>
          </article>
        </aside>
      </section>

      <section className="panel continue-panel">
        <div className="panel-heading compact">
          <div>
            <span className="section-eyebrow">CONTINUE THE THREAD</span>
            <h2>Cardiovascular concept path</h2>
          </div>
          <button className="text-button" type="button" onClick={() => onNavigate("mastery")}>Open Mastery Map <ArrowUpRight size={16} /></button>
        </div>
        <div className="concept-row">
          {cardiovascularConcepts.map((concept) => (
            <button className="concept-card" key={concept.id} type="button" onClick={() => onNavigate("atlas")}>
              <span className={`concept-status is-${concept.status}`} />
              <small>{concept.eyebrow}</small>
              <strong>{concept.label}</strong>
              <div className="mini-progress"><span style={{ width: `${concept.mastery}%` }} /></div>
              <span>{concept.mastery}% stable</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function AtlasView() {
  const [activeLens, setActiveLens] = useState<LearningLens>("Mechanism");
  const lens = atlasLenses.find((item) => item.lens === activeLens) ?? atlasLenses[0];

  return (
    <div className="view-stack">
      <section className="atlas-hero panel">
        <div className="atlas-copy">
          <span className="section-eyebrow">{lens.eyebrow}</span>
          <h1>{lens.title}</h1>
          <p>{lens.description}</p>
          <div className="lens-switcher" aria-label="Learning lens">
            {atlasLenses.map((item) => (
              <button
                key={item.lens}
                type="button"
                className={item.lens === activeLens ? "is-active" : ""}
                aria-pressed={item.lens === activeLens}
                onClick={() => setActiveLens(item.lens)}
              >
                {item.lens}
              </button>
            ))}
          </div>
          <div className="atlas-insight"><Sparkles size={16} /> {lens.insight}</div>
        </div>

        <div className="atlas-observatory" aria-label="Interactive cardiovascular concept observatory">
          <div className="orbit-ring orbit-one" />
          <div className="orbit-ring orbit-two" />
          <HeartSignal />
          <div className="observatory-core">
            <HeartPulse size={42} strokeWidth={1.2} />
            <strong>CARDIAC<br />CYCLE</strong>
            <span>68% STABLE</span>
          </div>
          <button className="observatory-node node-a" type="button"><span>01</span>Filling</button>
          <button className="observatory-node node-b" type="button"><span>02</span>Contraction</button>
          <button className="observatory-node node-c" type="button"><span>03</span>Ejection</button>
          <button className="observatory-node node-d" type="button"><span>04</span>Relaxation</button>
        </div>
      </section>

      <section className="atlas-lower-grid">
        <article className="panel concept-detail-panel">
          <div className="panel-heading compact">
            <div>
              <span className="section-eyebrow">CURRENT CONCEPT</span>
              <h2>Isovolumetric contraction</h2>
            </div>
            <span className="review-status">REVIEWER PENDING</span>
          </div>
          <div className="mechanism-sequence" aria-label="Mechanism sequence">
            <div><span>01</span><strong>Ventricular pressure rises</strong><small>Electrical activation precedes mechanical tension.</small></div>
            <ChevronRight size={18} />
            <div><span>02</span><strong>AV valves close</strong><small>Ventricular pressure exceeds atrial pressure.</small></div>
            <ChevronRight size={18} />
            <div><span>03</span><strong>Volume remains constant</strong><small>Both inlet and outlet valves are closed.</small></div>
          </div>
          <div className="mapping-row">
            <span>NMC CBME · MAPPING REVIEW</span>
            <span>USMLE · INTERNAL TAXONOMY</span>
            <button type="button"><Library size={15} /> View source map</button>
          </div>
        </article>

        <article className="panel connection-panel">
          <span className="section-eyebrow">CLINICAL CONNECTION</span>
          <h2>Why S1 changes in mitral stenosis</h2>
          <p>
            Follow leaflet mobility, valve position at systole and pressure change
            to reason from mechanism to auscultation.
          </p>
          <button className="secondary-action" type="button">Open connection <ArrowUpRight size={16} /></button>
        </article>
      </section>

      <section className="panel system-map-panel">
        <div className="panel-heading compact">
          <div><span className="section-eyebrow">CONCEPT CONSTELLATION</span><h2>Cardiovascular system</h2></div>
          <span className="quiet-label">4 ACTIVE · 18 UPCOMING</span>
        </div>
        <div className="concept-table">
          {cardiovascularConcepts.map((concept) => (
            <button type="button" key={concept.id}>
              <span className={`system-dot is-${concept.status}`} />
              <span><small>{concept.eyebrow}</small><strong>{concept.label}</strong></span>
              <span className="curriculum-codes">{concept.mappings.map((mapping) => mapping.code).join(" · ")}</span>
              <span className="table-progress"><i style={{ width: `${concept.mastery}%` }} /></span>
              <strong>{concept.mastery}%</strong>
              <ChevronRight size={17} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function RecallView() {
  const [revealed, setRevealed] = useState(false);
  const [rating, setRating] = useState<string | null>(null);

  const rateCard = (value: string) => {
    setRating(value);
    setRevealed(true);
  };

  return (
    <div className="study-stage">
      <div className="study-progress-row">
        <span>Card 1 of 12</span>
        <div><i style={{ width: "8%" }} /></div>
        <span>~5 min</span>
      </div>
      <article className={`recall-card ${revealed ? "is-revealed" : ""}`}>
        <div className="card-meta">
          <span>CARDIAC PHYSIOLOGY</span>
          <span>CURRICULUM MAPPING · REVIEW PENDING</span>
        </div>
        <div className="card-face">
          <span className="card-number">01</span>
          <p>Which phase begins immediately after closure of the mitral and tricuspid valves?</p>
          {revealed ? (
            <div className="answer-reveal">
              <span>ANSWER</span>
              <strong>Isovolumetric contraction</strong>
              <p>
                Ventricular pressure has exceeded atrial pressure, closing the AV
                valves, while semilunar valves remain closed until ventricular
                pressure exceeds aortic and pulmonary arterial pressure.
              </p>
            </div>
          ) : (
            <button className="reveal-button" type="button" onClick={() => setRevealed(true)}>
              Reveal answer <ChevronRight size={17} />
            </button>
          )}
        </div>
        <div className="card-evidence">
          <LockKeyhole size={14} /> Demonstration content · medical review pending
        </div>
      </article>

      <div className="rating-grid" aria-label="Rate recall difficulty">
        {[
          ["Again", "1 min"],
          ["Hard", "2 days"],
          ["Good", "6 days"],
          ["Easy", "12 days"],
        ].map(([label, interval]) => (
          <button
            key={label}
            type="button"
            className={rating === label ? "is-selected" : ""}
            onClick={() => rateCard(label)}
          >
            <span>{label}</span><small>{interval}</small>
          </button>
        ))}
      </div>
      <p className="keyboard-hint">Keyboard: 1 Again · 2 Hard · 3 Good · 4 Easy</p>
    </div>
  );
}

function QuestionsView() {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = selected === 1;

  return (
    <div className="question-layout">
      <article className="panel question-panel">
        <div className="question-header">
          <div><span>QUESTION 01</span><strong>Cardiovascular · Valvular disease</strong></div>
          <div><Clock3 size={16} /> Untimed learning mode</div>
        </div>
        <p className="question-stem">
          A 28-year-old woman has progressive exertional dyspnoea. Examination
          reveals a loud first heart sound and an opening snap followed by a
          mid-diastolic murmur at the apex. Which haemodynamic change most directly
          explains her pulmonary symptoms?
        </p>
        <div className="option-list">
          {questionOptions.map((option, index) => {
            const state = submitted
              ? index === 1
                ? "is-correct"
                : index === selected
                  ? "is-incorrect"
                  : ""
              : selected === index
                ? "is-selected"
                : "";

            return (
              <button
                type="button"
                key={option}
                className={state}
                disabled={submitted}
                onClick={() => setSelected(index)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                <strong>{option}</strong>
                {submitted && index === 1 ? <Check size={17} /> : null}
              </button>
            );
          })}
        </div>

        {submitted ? (
          <div className={`question-feedback ${correct ? "is-correct" : "is-incorrect"}`}>
            <span>{correct ? "MECHANISM CONNECTED" : "REVISIT THE PRESSURE PATH"}</span>
            <h2>{correct ? "Correct — increased left atrial pressure" : "The best answer is increased left atrial pressure"}</h2>
            <p>
              Mitral obstruction elevates left atrial pressure. That pressure is
              transmitted backward to the pulmonary veins and capillaries,
              producing pulmonary congestion and exertional dyspnoea.
            </p>
            <div><LockKeyhole size={14} /> Demonstration rationale · medical review pending</div>
          </div>
        ) : (
          <div className="question-footer">
            <span>Select the single best answer.</span>
            <button
              type="button"
              disabled={selected === null}
              onClick={() => setSubmitted(true)}
            >
              Submit answer
            </button>
          </div>
        )}
      </article>

      <aside className="question-aside">
        <article className="panel confidence-panel">
          <span className="section-eyebrow">CONFIDENCE CHECK</span>
          <h2>How certain were you?</h2>
          <div><button type="button">Guess</button><button type="button">Unsure</button><button type="button">Certain</button></div>
          <p>Confidence helps detect correct answers reached by guessing.</p>
        </article>
        <article className="panel session-panel">
          <span className="section-eyebrow">SESSION SIGNAL</span>
          <div className="session-stat"><strong>5</strong><span>questions in this set</span></div>
          <div className="session-stat"><strong>54%</strong><span>valvular mastery</span></div>
          <div className="session-stat"><strong>3</strong><span>linked concepts</span></div>
        </article>
      </aside>
    </div>
  );
}

function MasteryView() {
  return (
    <div className="view-stack">
      <section className="mastery-hero">
        <div>
          <span className="section-eyebrow">MASTERY IS EVIDENCE, NOT A MOOD</span>
          <h1>See what is stable, fragile and still untested.</h1>
          <p>
            Confidence combines accuracy, difficulty, spacing and successful
            retrieval over time. Small samples remain visibly uncertain.
          </p>
        </div>
        <div className="mastery-score">
          <span>CARDIOVASCULAR</span>
          <strong>72</strong>
          <small>DEVELOPING STABILITY</small>
        </div>
      </section>

      <section className="mastery-grid">
        <article className="panel mastery-table-panel">
          <div className="panel-heading compact">
            <div><span className="section-eyebrow">ACTIVE DOMAINS</span><h2>Cardiovascular mastery</h2></div>
            <button className="text-button" type="button">Last 30 days <ChevronRight size={15} /></button>
          </div>
          <div className="mastery-rows">
            {masteryRows.map((row) => (
              <div key={row.label}>
                <span>{row.label}</span>
                <div className={`mastery-bar is-${row.tone}`}><i style={{ width: `${row.value}%` }} /></div>
                <strong>{row.value}%</strong>
                <small>{row.trend}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="panel curriculum-panel">
          <span className="section-eyebrow">DUAL MAPPING</span>
          <h2>One concept, multiple obligations.</h2>
          <div className="curriculum-stack">
            <div><span>NMC CBME</span><strong>Illustrative mapping · review pending</strong><i><b style={{ width: "75%" }} /></i></div>
            <div><span>USMLE STEP 1</span><strong>Demo coverage · internal taxonomy</strong><i><b style={{ width: "62%" }} /></i></div>
            <div><span>USMLE STEP 2 CK</span><strong>Demo coverage · internal taxonomy</strong><i><b style={{ width: "38%" }} /></i></div>
          </div>
        </article>
      </section>

      <section className="insight-grid">
        <article className="panel insight-card"><Activity size={22} /><span>STRONGEST SIGNAL</span><strong>ECG foundations</strong><p>Three successful retrievals across 19 days.</p></article>
        <article className="panel insight-card is-warning"><Target size={22} /><span>NEXT REPAIR</span><strong>Valvular haemodynamics</strong><p>Correct labels, fragile mechanism explanation.</p></article>
        <article className="panel insight-card"><CalendarDays size={22} /><span>FORECAST</span><strong>17 reviews this week</strong><p>Workload remains within the selected study budget.</p></article>
      </section>
    </div>
  );
}

export function MeyshanDashboard() {
  const [activeView, setActiveView] = useState<ViewName>("today");
  const meta = viewMeta[activeView];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="sidebar">
        <button className="brand" type="button" onClick={() => setActiveView("today")} aria-label="Meyshan Med home">
          <BrandMark />
          <span><strong>MEYSHAN</strong><small>MED</small></span>
        </button>

        <AppNavigation activeView={activeView} onNavigate={setActiveView} />

        <div className="sidebar-spacer" />
        <div className="cohort-card">
          <div><UsersRound size={18} /><span>PSG PILOT</span></div>
          <strong>Cardio Study Circle</strong>
          <p>4 of 6 completed today&apos;s pulse.</p>
          <div className="avatar-stack" aria-label="Four learners active">
            <span>MD</span><span>AK</span><span>RS</span><span>+1</span>
          </div>
        </div>
        <button className="profile-card" type="button">
          <span className="profile-avatar">MD</span>
          <span><strong>Meyshan D.</strong><small>MBBS · Year 3</small></span>
          <Settings size={16} />
        </button>
      </aside>

      <main className="main-canvas" id="main-content">
        <header className="topbar">
          <div>
            <span>{meta.eyebrow}</span>
            <strong>{meta.title}</strong>
          </div>
          <div className="topbar-actions">
            <label className="search-field">
              <Search size={16} />
              <span className="sr-only">Search concepts</span>
              <input type="search" placeholder="Search concepts, signs, mechanisms…" />
              <kbd>⌘ K</kbd>
            </label>
            <div className="private-chip"><LockKeyhole size={14} /> PRIVATE BETA</div>
            <button className="icon-button" type="button" aria-label="Switch appearance"><MoonStar size={18} /></button>
            <button className="avatar-button" type="button" aria-label="Open learner profile"><CircleUserRound size={22} /></button>
          </div>
        </header>

        <div className="content-canvas">
          {activeView === "today" ? <TodayView onNavigate={setActiveView} /> : null}
          {activeView === "atlas" ? <AtlasView /> : null}
          {activeView === "recall" ? <RecallView /> : null}
          {activeView === "questions" ? <QuestionsView /> : null}
          {activeView === "mastery" ? <MasteryView /> : null}
        </div>

        <footer className="app-footer">
          <span><Stethoscope size={14} /> Educational prototype · not for patient care</span>
          <span>Content status is visible on every learning item.</span>
        </footer>
      </main>

      <nav className="mobile-nav" aria-label="Mobile learning modules">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={activeView === item.id ? "is-active" : ""}
              onClick={() => setActiveView(item.id)}
            >
              <Icon size={19} /><span>{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
