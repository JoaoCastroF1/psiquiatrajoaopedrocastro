import type { BlogPostMeta, BlogTag } from "./blogIndex";

// Liga cada post à página de serviço correspondente, para passar relevância
// dos posts com tráfego às páginas de atendimento e levar o leitor até elas.

export interface ServicePage {
  href: string;
  label: string;
}

const pages = {
  depressao: { href: "/depressao", label: "Depressão" },
  ansiedade: { href: "/ansiedade", label: "Ansiedade" },
  tdah: { href: "/tdah", label: "TDAH" },
  bipolaridade: { href: "/bipolaridade", label: "Transtorno bipolar" },
  insonia: { href: "/insonia", label: "Insônia" },
  tept: { href: "/estresse-pos-traumatico", label: "Estresse pós-traumático" },
  psicogeriatria: { href: "/psicogeriatria", label: "Psicogeriatria" },
  vestibulandos: { href: "/vestibulandos", label: "Vestibulandos e estudantes" },
} satisfies Record<string, ServicePage>;

type PageKey = keyof typeof pages;

const byTag: Partial<Record<BlogTag, PageKey>> = {
  Depressão: "depressao",
  Ansiedade: "ansiedade",
  TDAH: "tdah",
  "Transtorno Bipolar": "bipolaridade",
  Psicogeriatria: "psicogeriatria",
  Sono: "insonia",
  Trauma: "tept",
};

// Exceções por post. `null` remove o link herdado da tag.
const bySlug: Record<string, PageKey | null> = {
  // Psicofarmacologia: cada remédio aponta para o quadro em que é mais usado
  "alprazolam-xanax-panico": "ansiedade",
  "antidepressivo-engorda-ganho-de-peso": "depressao",
  "bupropiona-dopamina-depressao": "depressao",
  "clonazepam-rivotril-para-que-serve": "ansiedade",
  "como-parar-antidepressivo-com-seguranca": "depressao",
  "desvenlafaxina-pristiq-para-que-serve": "depressao",
  "duloxetina-para-que-serve": "depressao",
  "escitalopram-cipralex-ansiedade": "ansiedade",
  "fluoxetina-prozac-depressao": "depressao",
  "lamotrigina-transtorno-bipolar": "bipolaridade",
  "lisdexanfetamina-venvanse-tdah": "tdah",
  "litio-sal-bipolar-gold-standard": "bipolaridade",
  "melatonina-sono-sincronizacao": "insonia",
  "metilfenidato-ritalina-concerta-tdah": "tdah",
  "mirtazapina-para-que-serve": "depressao",
  "paroxetina-ansiedade-panico": "ansiedade",
  "pregabalina-ansiedade-para-que-serve": "ansiedade",
  "quanto-tempo-demora-antidepressivo-fazer-efeito": "depressao",
  "quetiapina-guia-completo": "bipolaridade",
  "remedio-bipolar-que-nao-engorda": "bipolaridade",
  "remedios-para-ansiedade-o-que-a-psiquiatria-usa": "ansiedade",
  "sertralina-antidepressivo-isrs": "depressao",
  "trazodona-guia-completo": "insonia",
  "venlafaxina-efexor-ansiedade-severa": "ansiedade",
  "vortioxetina-brintellix-para-que-serve": "depressao",
  "zolpidem-para-que-serve-riscos": "insonia",
  // Outros temas
  "qual-diferenca-tristeza-depressao-ansiedade": "depressao",
  "cetamina-escetamina-depressao-resistente": "depressao",
  "canabidiol-cbd-ansiedade-evidencia": "ansiedade",
  "exercicio-fisico-depressao-ansiedade-evidencia": "depressao",
  "florais-de-bach-ansiedade-evidencia-cientifica": "ansiedade",
  "tratamentos-naturais-ansiedade-evidencias": "ansiedade",
  "depressao-pos-parto-sintomas-tratamento": "depressao",
  "ansiedade-no-vestibular": "vestibulandos",
  "sono-e-memoria-estudantes": "vestibulandos",
  // TOC tem a tag Ansiedade, mas não é transtorno de ansiedade no DSM-5
  "toc-transtorno-obsessivo-compulsivo": null,
  // Transtorno comportamental do sono REM: associado a sinucleinopatias
  // (Parkinson, demência por corpos de Lewy), mais perto da psicogeriatria
  "transtorno-sono-paradoxal": "psicogeriatria",
};

export function servicePageFor(post: Pick<BlogPostMeta, "slug" | "tag">): ServicePage | null {
  const key = post.slug in bySlug ? bySlug[post.slug] : byTag[post.tag];
  return key ? pages[key] : null;
}
