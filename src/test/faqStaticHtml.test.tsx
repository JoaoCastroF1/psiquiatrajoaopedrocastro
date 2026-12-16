import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import FAQSection from "@/components/FAQSection";
import { homeFaqs } from "@/data/homeFaqs";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

describe("FAQ no HTML estático", () => {
  it("a FAQ da home renderiza todas as respostas no servidor, com os itens fechados", () => {
    const html = renderToString(<FAQSection />);
    for (const f of homeFaqs) {
      expect(html).toContain(escapeHtml(f.answer));
    }
    expect(html).not.toContain('data-state="open"');
  });
});
