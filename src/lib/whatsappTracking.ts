// Conta cliques nos links do WhatsApp como o evento "whatsapp_click" do GA4.
// Envia só a posição do botão (a página já vai em todo evento do GA). Nunca
// envia o link: ele carrega a mensagem pré-preenchida, que no /avaliacao
// contém as respostas de sintomas do paciente.

function ctaLocation(link: HTMLAnchorElement): string {
  if (link.dataset.cta) return link.dataset.cta;
  if (link.closest("nav")) return "navbar";
  if (link.closest("footer")) return "rodape";
  return "pagina";
}

export function initWhatsAppTracking() {
  if (typeof window === "undefined") return;

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href*="wa.me/"]');
      if (!link || typeof window.gtag !== "function") return;
      window.gtag("event", "whatsapp_click", {
        cta_location: ctaLocation(link),
        transport_type: "beacon",
      });
    },
    { capture: true },
  );
}
