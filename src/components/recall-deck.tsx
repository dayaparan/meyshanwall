"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrainCircuit, Check, Flame, Lightbulb, LockKeyhole, RotateCcw, Sparkles } from "lucide-react";

const cards = [
  {
    id: "isovolumetric-contraction",
    eyebrow: "CARDIAC PHYSIOLOGY",
    prompt: "Which phase begins immediately after the mitral and tricuspid valves close?",
    answer: "Isovolumetric contraction",
    mechanism:
      "Ventricular pressure has exceeded atrial pressure, closing the AV valves. The semilunar valves remain closed until ventricular pressure exceeds aortic and pulmonary arterial pressure.",
    cue: "All valves closed; pressure rises; volume holds.",
  },
  {
    id: "s1",
    eyebrow: "HEART SOUNDS",
    prompt: "What mechanical event produces the first heart sound?",
    answer: "Closure and tensing of the atrioventricular valve apparatus",
    mechanism:
      "The onset of ventricular systole reverses the atrioventricular pressure gradient. Valve closure and vibration of the valve–blood–ventricular complex contribute to S1.",
    cue: "S1 starts systole; think AV closure, not semilunar opening.",
  },
  {
    id: "coronary-flow",
    eyebrow: "CORONARY CIRCULATION",
    prompt: "Why is left coronary blood flow greatest during diastole?",
    answer: "Systolic myocardial compression limits left coronary flow",
    mechanism:
      "During systole, contracting left ventricular muscle compresses intramyocardial vessels. Relaxation in diastole reduces that resistance while aortic pressure still drives flow.",
    cue: "Relax the wall, open the vessels, preserve the pressure gradient.",
  },
  {
    id: "preload",
    eyebrow: "HAEMODYNAMICS",
    prompt: "In a pressure–volume loop, which quantity most closely reflects ventricular preload?",
    answer: "End-diastolic volume",
    mechanism:
      "Preload describes myocardial fibre stretch before contraction. In an intact ventricle, end-diastolic volume is a commonly used approximation, while recognising the relationship is influenced by compliance.",
    cue: "Pre-load happens before the beat: look at end-diastole.",
  },
] as const;

const ratings = [
  { key: "1", label: "Again", interval: "1 min", tone: "again" },
  { key: "2", label: "Hard", interval: "2 days", tone: "hard" },
  { key: "3", label: "Good", interval: "6 days", tone: "good" },
  { key: "4", label: "Easy", interval: "12 days", tone: "easy" },
] as const;

export function RecallDeck() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [lastRating, setLastRating] = useState<string | null>(null);
  const card = cards[index];

  const progress = useMemo(() => Math.round(((index + 1) / cards.length) * 100), [index]);

  const rate = (label: string) => {
    if (!revealed) {
      setRevealed(true);
      return;
    }
    setLastRating(label);
    if (label === "Good" || label === "Easy") setStreak((current) => current + 1);
    setIndex((current) => (current + 1) % cards.length);
    setRevealed(false);
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      const match = ratings.find((rating) => rating.key === event.key);
      if (match) rate(match.label);
      if (event.code === "Space") {
        event.preventDefault();
        setRevealed((current) => !current);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <div className="recall-experience">
      <div className="recall-topline">
        <div><span>{index + 1} of {cards.length}</span><div><i style={{ width: `${progress}%` }} /></div><strong>{progress}%</strong></div>
        <div className="recall-streak"><Flame size={16} /><span><strong>{streak}</strong> stable recalls</span></div>
      </div>

      <div className="deck-stage">
        <div className="deck-ghost ghost-one" aria-hidden="true" />
        <div className="deck-ghost ghost-two" aria-hidden="true" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={card.id}
            className={`memory-card ${revealed ? "is-revealed" : ""}`}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 70, rotate: 2.5, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -70, rotate: -2.5, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <div className="memory-card-meta"><span>{card.eyebrow}</span><span><LockKeyhole size={12} /> DEMO · REVIEW PENDING</span></div>
            <div className="memory-card-body">
              <div className="memory-index">{String(index + 1).padStart(2, "0")}</div>
              <motion.div layout className="memory-prompt"><BrainCircuit size={25} /><p>{card.prompt}</p></motion.div>
              <AnimatePresence initial={false}>
                {revealed ? (
                  <motion.div className="memory-answer" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <span><Sparkles size={13} /> ANSWER</span>
                    <strong>{card.answer}</strong>
                    <p>{card.mechanism}</p>
                    <div><Lightbulb size={15} /><span><small>MEMORY CUE</small>{card.cue}</span></div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <button className="memory-reveal" type="button" onClick={() => setRevealed((current) => !current)}>
              {revealed ? <RotateCcw size={16} /> : <Sparkles size={16} />}
              {revealed ? "Hide and retrieve again" : "Reveal mechanism"}
              <kbd>SPACE</kbd>
            </button>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="memory-ratings" aria-label="Rate recall difficulty">
        {ratings.map((rating) => (
          <button key={rating.label} className={`is-${rating.tone}`} type="button" onClick={() => rate(rating.label)}>
            <kbd>{rating.key}</kbd><span><strong>{rating.label}</strong><small>{revealed ? rating.interval : "Reveal first"}</small></span>{lastRating === rating.label ? <Check size={15} /> : null}
          </button>
        ))}
      </div>
      <p className="recall-guidance">Retrieve before revealing. Rate the quality of recall, not familiarity.</p>
    </div>
  );
}
