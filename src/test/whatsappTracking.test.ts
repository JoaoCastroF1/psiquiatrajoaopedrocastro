import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { initWhatsAppTracking } from "@/lib/whatsappTracking";

type GtagMock = ReturnType<typeof vi.fn>;

beforeAll(() => {
  window.gtag = vi.fn();
  initWhatsAppTracking();
});

beforeEach(() => {
  (window.gtag as GtagMock).mockClear();
  document.body.innerHTML = "";
});

function clickLink(html: string, selector = "a") {
  document.body.innerHTML = html;
  const el = document.querySelector<HTMLElement>(selector)!;
  // Evita a navegação do jsdom: só o evento de clique interessa aqui.
  el.addEventListener("click", (e) => e.preventDefault());
  el.click();
}

describe("whatsappTracking", () => {
  it("envia whatsapp_click com a posição do data-cta", () => {
    clickLink('<a href="https://wa.me/5531991315958?text=Ol%C3%A1" data-cta="hero">Agendar</a>');
    expect(window.gtag).toHaveBeenCalledWith("event", "whatsapp_click", {
      cta_location: "hero",
      transport_type: "beacon",
    });
  });

  it("conta clique em elemento dentro do link", () => {
    clickLink(
      '<a href="https://wa.me/5531991315958" data-cta="botao_flutuante"><span id="icone">x</span></a>',
      "#icone",
    );
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "whatsapp_click",
      expect.objectContaining({ cta_location: "botao_flutuante" }),
    );
  });

  it("deduz a posição pela navbar ou rodapé quando não há data-cta", () => {
    clickLink('<nav><a href="https://wa.me/5531991315958">Agendar</a></nav>');
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "whatsapp_click",
      expect.objectContaining({ cta_location: "navbar" }),
    );
    (window.gtag as GtagMock).mockClear();
    clickLink('<footer><a href="https://wa.me/5531991315958">Contato</a></footer>');
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "whatsapp_click",
      expect.objectContaining({ cta_location: "rodape" }),
    );
  });

  it("nunca envia o link nem a mensagem pré-preenchida", () => {
    clickLink(
      '<a href="https://wa.me/5531991315958?text=Minhas%20respostas%3A%20ins%C3%B4nia" data-cta="avaliacao_resultado">Enviar</a>',
    );
    const enviado = JSON.stringify((window.gtag as GtagMock).mock.calls);
    expect(enviado).not.toContain("wa.me");
    expect(enviado).not.toContain("respostas");
  });

  it("ignora links que não são do WhatsApp", () => {
    clickLink('<a href="https://www.instagram.com/x" data-cta="hero">Instagram</a>');
    expect(window.gtag).not.toHaveBeenCalled();
  });
});
