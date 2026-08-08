import { readPubmedIds, readPubmedSummaries } from "@/lib/pubmed";

const EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";
const TOOL_NAME = "meyshan_med";

function safeQuery(value: string | null) {
  return (value ?? "cardiac cycle physiology review")
    .replace(/[^\p{L}\p{N}\s()\-\[\]"]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
}

function apiParams(extra: Record<string, string>) {
  const params = new URLSearchParams({ ...extra, tool: TOOL_NAME });
  const contact = process.env.NCBI_CONTACT_EMAIL;
  const apiKey = process.env.NCBI_API_KEY;
  if (contact) params.set("email", contact);
  if (apiKey) params.set("api_key", apiKey);
  return params;
}

async function fetchNcbi(path: string, params: URLSearchParams): Promise<unknown> {
  const response = await fetch(`${EUTILS}/${path}?${params.toString()}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 21_600 },
    signal: AbortSignal.timeout(6_000),
  });

  if (!response.ok) throw new Error(`NCBI returned ${response.status}`);
  return response.json() as Promise<unknown>;
}

export async function GET(request: Request): Promise<Response> {
  const query = safeQuery(new URL(request.url).searchParams.get("q"));
  if (!query) {
    return Response.json({ error: "Enter a medical topic to search." }, { status: 400 });
  }

  try {
    const search = await fetchNcbi(
      "esearch.fcgi",
      apiParams({ db: "pubmed", retmode: "json", retmax: "4", sort: "relevance", term: query }),
    );
    const ids = readPubmedIds(search);
    if (!ids.length) {
      return Response.json({ query, articles: [], source: "PubMed / NCBI" });
    }

    const summaries = await fetchNcbi(
      "esummary.fcgi",
      apiParams({ db: "pubmed", retmode: "json", id: ids.join(",") }),
    );
    const articles = readPubmedSummaries(summaries, ids);

    return Response.json(
      {
        query,
        articles,
        source: "PubMed / NCBI",
        note: "Discovery metadata only. Read and appraise the original paper before relying on a claim.",
      },
      { headers: { "Cache-Control": "public, max-age=300, s-maxage=21600, stale-while-revalidate=86400" } },
    );
  } catch {
    return Response.json(
      { error: "PubMed is temporarily unavailable. Try again shortly." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
