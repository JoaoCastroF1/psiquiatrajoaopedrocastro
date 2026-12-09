import { describe, expect, it } from "vitest";
import { headingAnchors, slugifyHeading } from "@/lib/headingAnchors";
import { servicePageFor } from "@/data/blogConditionLinks";
import { blogIndex } from "@/data/blogIndex";
import { drugFacts } from "@/data/drugFacts";
import { blogReferences } from "@/data/blogReferences";

describe("headingAnchors", () => {
  it("gera ids sem acento e em minúsculas", () => {
    expect(slugifyHeading("Para que serve a lamotrigina no transtorno bipolar?")).toBe(
      "para-que-serve-a-lamotrigina-no-transtorno-bipolar",
    );
    expect(slugifyHeading("Perfil metabólico: sem ganho de peso")).toBe(
      "perfil-metabolico-sem-ganho-de-peso",
    );
  });

  it("considera só ## e diferencia títulos repetidos", () => {
    const anchors = headingAnchors(["Abertura.", "## Doses", "Texto.", "### Detalhe", "## Doses"]);
    expect(anchors).toEqual([
      { index: 1, id: "doses", text: "Doses" },
      { index: 4, id: "doses-2", text: "Doses" },
    ]);
  });
});

describe("servicePageFor", () => {
  it("usa o slug antes da tag", () => {
    expect(servicePageFor({ slug: "lamotrigina-transtorno-bipolar", tag: "Psicofarmacologia" })?.href).toBe(
      "/bipolaridade",
    );
    expect(servicePageFor({ slug: "ansiedade-no-vestibular", tag: "Ansiedade" })?.href).toBe("/vestibulandos");
  });

  it("herda pela tag e respeita exclusões", () => {
    expect(servicePageFor({ slug: "post-qualquer", tag: "Depressão" })?.href).toBe("/depressao");
    expect(servicePageFor({ slug: "toc-transtorno-obsessivo-compulsivo", tag: "Ansiedade" })).toBeNull();
    expect(servicePageFor({ slug: "nota-fiscal-psiquiatra-restituicao-irpf", tag: "Tratamento" })).toBeNull();
  });
});

describe("dados do blog", () => {
  const slugs = new Set(blogIndex.map((p) => p.slug));

  it("fichas e referências apontam para posts que existem", () => {
    for (const slug of [...Object.keys(drugFacts), ...Object.keys(blogReferences)]) {
      expect(slugs.has(slug), slug).toBe(true);
    }
  });

  it("toda referência tem PMID numérico e DOI", () => {
    for (const refs of Object.values(blogReferences)) {
      for (const r of refs) {
        expect(r.pmid).toMatch(/^\d+$/);
        expect(r.doi).toMatch(/^10\./);
      }
    }
  });
});
