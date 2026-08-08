"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Check,
  Circle,
  Download,
  FilePlus2,
  FileText,
  LockKeyhole,
  MessageCircle,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  UsersRound,
} from "lucide-react";

type TaskContext = "Focus" | "Waiting" | "Quick win";
type PaperStatus = "Idea" | "Draft" | "Submitted" | "Published";

interface WorkspaceTask {
  id: string;
  title: string;
  context: TaskContext;
  done: boolean;
}

interface PaperRecord {
  id: string;
  title: string;
  status: PaperStatus;
  link: string;
}

interface WorkspaceState {
  tasks: WorkspaceTask[];
  papers: PaperRecord[];
}

const STORAGE_KEY = "meyshan-med:life-os:v1";

const starterState: WorkspaceState = {
  tasks: [
    { id: "demo-recall", title: "Review valvular recall queue", context: "Focus", done: false },
    { id: "demo-plan", title: "Choose next week’s cardiovascular objective", context: "Quick win", done: false },
  ],
  papers: [],
};

function loadWorkspace(): WorkspaceState {
  if (typeof window === "undefined") return starterState;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as WorkspaceState) : starterState;
  } catch {
    return starterState;
  }
}

function saveWorkspace(state: WorkspaceState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function LifeOS() {
  const [workspace, setWorkspace] = useState(loadWorkspace);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskContext, setTaskContext] = useState<TaskContext>("Focus");
  const [paperTitle, setPaperTitle] = useState("");
  const [paperLink, setPaperLink] = useState("");
  const [paperStatus, setPaperStatus] = useState<PaperStatus>("Draft");

  const completion = useMemo(() => {
    if (!workspace.tasks.length) return 0;
    return Math.round((workspace.tasks.filter((task) => task.done).length / workspace.tasks.length) * 100);
  }, [workspace.tasks]);

  const commit = (next: WorkspaceState) => {
    setWorkspace(next);
    saveWorkspace(next);
  };

  const addTask = (event: FormEvent) => {
    event.preventDefault();
    const title = taskTitle.trim().slice(0, 140);
    if (!title) return;
    commit({
      ...workspace,
      tasks: [...workspace.tasks, { id: crypto.randomUUID(), title, context: taskContext, done: false }],
    });
    setTaskTitle("");
  };

  const toggleTask = (id: string) => {
    commit({
      ...workspace,
      tasks: workspace.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    });
  };

  const removeTask = (id: string) => {
    commit({ ...workspace, tasks: workspace.tasks.filter((task) => task.id !== id) });
  };

  const addPaper = (event: FormEvent) => {
    event.preventDefault();
    const title = paperTitle.trim().slice(0, 180);
    if (!title) return;
    commit({
      ...workspace,
      papers: [
        ...workspace.papers,
        { id: crypto.randomUUID(), title, status: paperStatus, link: paperLink.trim().slice(0, 500) },
      ],
    });
    setPaperTitle("");
    setPaperLink("");
  };

  const exportWorkspace = () => {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `meyshan-med-workspace-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const circleMessage = encodeURIComponent(
    "Cardio Study Circle: join me for today’s Meyshan Med Daily Pulse. We’ll study independently, then compare one difficult concept.",
  );

  return (
    <div className="view-stack life-os">
      <section className="life-hero">
        <div>
          <span className="section-eyebrow">PRIVATE-FIRST WORKSPACE</span>
          <h1>Close loops. Keep evidence. Protect attention.</h1>
          <p>
            A quiet operating layer for study actions, academic work and trusted peers.
            This checkpoint stays on this device until an authenticated sync service is approved.
          </p>
        </div>
        <div className="local-first-seal"><ShieldCheck size={27} /><span>DEVICE LOCAL</span><small>No account sync yet</small></div>
      </section>

      <section className="life-grid">
        <article className="panel gtd-panel">
          <div className="panel-heading compact">
            <div><span className="section-eyebrow">GTD · NEXT ACTIONS</span><h2>Clinical workbench</h2></div>
            <div className="gtd-completion"><strong>{completion}%</strong><span>closed</span></div>
          </div>
          <form className="capture-row" onSubmit={addTask}>
            <label><span className="sr-only">Capture a next action</span><input value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="Capture the next visible action…" maxLength={140} /></label>
            <select value={taskContext} onChange={(event) => setTaskContext(event.target.value as TaskContext)} aria-label="Action context"><option>Focus</option><option>Waiting</option><option>Quick win</option></select>
            <button type="submit" aria-label="Add action"><Plus size={17} /></button>
          </form>
          <div className="action-list">
            {workspace.tasks.map((task) => (
              <div key={task.id} className={task.done ? "is-done" : ""}>
                <button type="button" className="task-toggle" onClick={() => toggleTask(task.id)} aria-label={`${task.done ? "Reopen" : "Complete"} ${task.title}`}>{task.done ? <Check size={15} /> : <Circle size={15} />}</button>
                <span><strong>{task.title}</strong><small>{task.context}</small></span>
                <button type="button" className="task-remove" onClick={() => removeTask(task.id)} aria-label={`Remove ${task.title}`}><Trash2 size={14} /></button>
              </div>
            ))}
            {!workspace.tasks.length ? <p className="empty-state">No open loops. Capture the next action when it appears.</p> : null}
          </div>
        </article>

        <article className="panel circle-panel">
          <div className="circle-orbit" aria-hidden="true"><span>MD</span><span>AK</span><span>RS</span></div>
          <span className="section-eyebrow">STUDY CIRCLE</span>
          <h2>Connect after the work.</h2>
          <p>
            Share the same pulse, study without distraction, then discuss the one mechanism that stayed unclear.
          </p>
          <a href={`https://wa.me/?text=${circleMessage}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Open WhatsApp invite <Send size={14} /></a>
          <div className="circle-boundary"><LockKeyhole size={14} /><span><strong>Privacy boundary</strong><small>Messaging stays in WhatsApp. An in-site circle needs sign-in, consent and encrypted data controls before launch.</small></span></div>
        </article>
      </section>

      <section className="panel papers-panel">
        <div className="panel-heading compact">
          <div><span className="section-eyebrow">ACADEMIC VAULT</span><h2>Papers, posters and submissions</h2></div>
          <button className="text-button" type="button" onClick={exportWorkspace}><Download size={15} /> Export local backup</button>
        </div>
        <form className="paper-capture" onSubmit={addPaper}>
          <label><span>Title</span><input value={paperTitle} onChange={(event) => setPaperTitle(event.target.value)} placeholder="Add a paper, poster or abstract…" maxLength={180} /></label>
          <label><span>Link (optional)</span><input value={paperLink} onChange={(event) => setPaperLink(event.target.value)} placeholder="DOI, Drive or journal link" maxLength={500} /></label>
          <label><span>Status</span><select value={paperStatus} onChange={(event) => setPaperStatus(event.target.value as PaperStatus)}><option>Idea</option><option>Draft</option><option>Submitted</option><option>Published</option></select></label>
          <button type="submit"><FilePlus2 size={16} /> Add record</button>
        </form>
        <div className="paper-list">
          {workspace.papers.map((paper) => (
            <article key={paper.id}>
              <FileText size={19} />
              <span><strong>{paper.title}</strong><small>{paper.link || "No link added"}</small></span>
              <i>{paper.status}</i>
            </article>
          ))}
          {!workspace.papers.length ? <div className="paper-empty"><FileText size={24} /><strong>No academic records added</strong><span>This starts empty so the site never invents Meyshan&apos;s work.</span></div> : null}
        </div>
      </section>

      <p className="local-data-note"><UsersRound size={14} /> Demo tasks are clearly editable. Personal entries stay in this browser and may be lost if site data is cleared; export a backup.</p>
    </div>
  );
}
