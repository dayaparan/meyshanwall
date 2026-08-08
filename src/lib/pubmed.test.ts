import { describe, expect, it } from "vitest";
import { readPubmedIds, readPubmedSummaries } from "./pubmed";

describe("PubMed response parsing", () => {
  it("accepts only numeric identifiers", () => {
    expect(readPubmedIds({ esearchresult: { idlist: ["123", "bad", 456, "789"] } })).toEqual([
      "123",
      "789",
    ]);
  });

  it("returns a small safe article shape", () => {
    const articles = readPubmedSummaries(
      {
        result: {
          "123": {
            title: "  Cardiac   physiology. ",
            authors: [{ name: "A Author" }, { unexpected: true }],
            fulljournalname: "Journal of Testing",
            pubdate: "2026 Aug",
          },
        },
      },
      ["123"],
    );

    expect(articles).toEqual([
      {
        id: "123",
        title: "Cardiac physiology.",
        authors: ["A Author"],
        journal: "Journal of Testing",
        published: "2026 Aug",
        url: "https://pubmed.ncbi.nlm.nih.gov/123/",
      },
    ]);
  });

  it("fails closed for malformed upstream responses", () => {
    expect(readPubmedIds({ error: true })).toEqual([]);
    expect(readPubmedSummaries(null, ["123"])).toEqual([]);
  });
});
