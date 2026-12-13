import { describe, expect, it } from "vitest";
import { isArticleTable, parseArticleTable } from "@/lib/articleTable";

describe("parseArticleTable", () => {
  it("lê cabeçalho e linhas e descarta a linha separadora", () => {
    const table = parseArticleTable(
      "| Remédio | Efeito no peso |\n| --- | --- |\n| Bupropiona | Tende a reduzir |\n| Mirtazapina | Aumenta |",
    );
    expect(table.header).toEqual(["Remédio", "Efeito no peso"]);
    expect(table.rows).toEqual([
      ["Bupropiona", "Tende a reduzir"],
      ["Mirtazapina", "Aumenta"],
    ]);
  });

  it("preserva links dentro das células", () => {
    const table = parseArticleTable(
      "| Remédio | Guia |\n|---|---|\n| Lamotrigina | [guia](/blog/lamotrigina-transtorno-bipolar) |",
    );
    expect(table.rows[0][1]).toBe("[guia](/blog/lamotrigina-transtorno-bipolar)");
  });
});

describe("isArticleTable", () => {
  it("reconhece só blocos que começam com barra e espaço", () => {
    expect(isArticleTable("| A | B |")).toBe(true);
    expect(isArticleTable("Texto comum com | barra no meio")).toBe(false);
    expect(isArticleTable("## Título")).toBe(false);
  });
});
