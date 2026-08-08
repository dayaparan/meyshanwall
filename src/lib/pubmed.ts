export interface PubmedArticle {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  published: string;
  url: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function readPubmedIds(payload: unknown): string[] {
  if (!isRecord(payload) || !isRecord(payload.esearchresult)) return [];
  const ids = payload.esearchresult.idlist;
  if (!Array.isArray(ids)) return [];
  return ids.filter((id): id is string => typeof id === "string" && /^\d+$/.test(id)).slice(0, 6);
}

export function readPubmedSummaries(payload: unknown, ids: string[]): PubmedArticle[] {
  if (!isRecord(payload) || !isRecord(payload.result)) return [];
  const result = payload.result;

  return ids.flatMap((id) => {
    const raw = result[id];
    if (!isRecord(raw) || typeof raw.title !== "string") return [];
    const authors = Array.isArray(raw.authors)
      ? raw.authors.flatMap((author) =>
          isRecord(author) && typeof author.name === "string" ? [author.name] : [],
        )
      : [];

    return [
      {
        id,
        title: raw.title.replace(/\s+/g, " ").trim(),
        authors: authors.slice(0, 4),
        journal: typeof raw.fulljournalname === "string" ? raw.fulljournalname : "PubMed",
        published: typeof raw.pubdate === "string" ? raw.pubdate : "Date unavailable",
        url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
      },
    ];
  });
}
