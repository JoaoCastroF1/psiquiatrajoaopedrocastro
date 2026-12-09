// Âncoras estáveis para os subtítulos (##) dos posts, usadas pelo índice.

export function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface HeadingAnchor {
  index: number;
  id: string;
  text: string;
}

// Gera um id único por subtítulo; repetições ganham sufixo numérico.
export function headingAnchors(content: string[]): HeadingAnchor[] {
  const seen = new Map<string, number>();
  const anchors: HeadingAnchor[] = [];
  content.forEach((paragraph, index) => {
    if (!paragraph.startsWith("## ")) return;
    const text = paragraph.slice(3).trim();
    const base = slugifyHeading(text) || "secao";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    anchors.push({ index, id: count === 0 ? base : `${base}-${count + 1}`, text });
  });
  return anchors;
}
