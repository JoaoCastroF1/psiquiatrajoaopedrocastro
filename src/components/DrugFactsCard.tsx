import type { DrugFacts } from "@/data/drugFacts";

const rows: { key: keyof DrugFacts; label: string }[] = [
  { key: "drugClass", label: "Classe" },
  { key: "uses", label: "Para que serve" },
  { key: "dose", label: "Doses habituais" },
  { key: "onset", label: "Quando faz efeito" },
  { key: "weight", label: "Peso" },
  { key: "dependence", label: "Dependência" },
  { key: "prescription", label: "Receita" },
];

const DrugFactsCard = ({ facts }: { facts: DrugFacts }) => (
  <section aria-label={`Ficha rápida: ${facts.name}`} className="border border-border bg-card px-6 py-6">
    <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
      Ficha rápida
    </p>
    <p className="font-display text-xl text-foreground mb-5">
      {facts.name}
      {facts.brand && <span className="text-muted-foreground"> ({facts.brand})</span>}
    </p>
    <dl className="divide-y divide-border">
      {rows.map(({ key, label }) => (
        <div key={key} className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-4 py-2.5">
          <dt className="font-body text-xs uppercase tracking-[0.12em] text-muted-foreground pt-0.5">
            {label}
          </dt>
          <dd className="font-body text-sm text-foreground/85 leading-relaxed">{facts[key]}</dd>
        </div>
      ))}
    </dl>
    <p className="font-body text-xs text-muted-foreground mt-4 leading-relaxed">
      Resumo geral. Indicação, dose e duração do tratamento dependem de avaliação individual.
    </p>
  </section>
);

export default DrugFactsCard;
