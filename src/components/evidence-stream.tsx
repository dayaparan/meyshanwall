"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, BookOpenCheck, LoaderCircle, Search, ShieldCheck } from "lucide-react";
import type { PubmedArticle } from "@/lib/pubmed";

interface EvidenceResponse {
  articles?: PubmedArticle[];
  error?: string;
  note?: string;
}

export function EvidenceStream() {
  const [query, setQuery] = useState("cardiac cycle physiology review");
  const [articles, setArticles] = useState<PubmedArticle[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [message, setMessage] = useState("Search PubMed without leaving your learning thread.");

  const searchEvidence = async (event: FormEvent) => {
    event.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery) return;
    setStatus("loading");
    setMessage("Asking PubMed for relevant source records…");

    try {
      const response = await fetch(`/api/evidence?q=${encodeURIComponent(cleanQuery)}`);
      const payload = (await response.json()) as EvidenceResponse;
      if (!response.ok) throw new Error(payload.error);
      setArticles(payload.articles ?? []);
      setMessage(payload.note ?? "Open the original paper to appraise it.");
      setStatus("ready");
    } catch {
      setArticles([]);
      setMessage("Evidence search is unavailable right now. Your learning workspace still works offline.");
      setStatus("error");
    }
  };

  return (
    <section className="panel evidence-panel" aria-labelledby="evidence-title">
      <div className="evidence-header">
        <div>
          <span className="section-eyebrow">LIVE EVIDENCE BRIDGE · NCBI</span>
          <h2 id="evidence-title">Move from memory aid to original literature.</h2>
          <p>Find source records, then read and appraise the paper. Search results never silently rewrite reviewed learning content.</p>
        </div>
        <div className="evidence-source"><ShieldCheck size={17} /><span><strong>PubMed metadata</strong><small>Official NCBI E-utilities</small></span></div>
      </div>
      <form className="evidence-search" onSubmit={searchEvidence}>
        <Search size={17} />
        <label><span className="sr-only">Search PubMed</span><input value={query} onChange={(event) => setQuery(event.target.value)} maxLength={120} placeholder="Search a mechanism, condition or intervention…" /></label>
        <button type="submit" disabled={status === "loading"}>{status === "loading" ? <LoaderCircle size={16} className="is-spinning" /> : null} Search evidence</button>
      </form>
      <p className={`evidence-message is-${status}`}>{message}</p>
      {articles.length ? (
        <div className="evidence-results">
          {articles.map((article, index) => (
            <a key={article.id} href={article.url} target="_blank" rel="noreferrer">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{article.title}</strong><small>{article.authors.join(", ") || "Authors unavailable"} · {article.journal} · {article.published}</small></div>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      ) : status === "idle" ? (
        <div className="evidence-idle"><BookOpenCheck size={25} /><span>Enter a focused question to retrieve up to four relevant PubMed records.</span></div>
      ) : null}
    </section>
  );
}
