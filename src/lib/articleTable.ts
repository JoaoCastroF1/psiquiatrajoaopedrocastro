// Tabela no corpo do artigo: um item de blogContent que começa com "| ",
// escrito como tabela Markdown (cabeçalho, linha separadora e linhas).
export interface ArticleTable {
  header: string[];
  rows: string[][];
}

const splitRow = (line: string): string[] =>
  line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

const isSeparator = (line: string) => line.replace(/[|:\-\s]/g, "") === "";

export const isArticleTable = (block: string) => block.startsWith("| ");

export const parseArticleTable = (block: string): ArticleTable => {
  const lines = block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !isSeparator(line));
  const [header = "", ...rows] = lines;
  return { header: splitRow(header), rows: rows.map(splitRow) };
};
