export interface DrugFacts {
  name: string;
  brand?: string;
  drugClass: string;
  uses: string;
  dose: string;
  onset: string;
  weight: string;
  dependence: string;
  prescription: string;
}

// Ficha rápida dos posts de remédio. Cada campo resume o que o próprio post
// já afirma; o tipo de receita segue a Portaria SVS/MS 344/98.
export const drugFacts: Record<string, DrugFacts> = {
  "lamotrigina-transtorno-bipolar": {
    "name": "Lamotrigina",
    "brand": "Lamictal",
    "drugClass": "Estabilizador do humor (anticonvulsivante)",
    "uses": "Prevenção de episódios depressivos no transtorno bipolar; também usada na epilepsia. Tem pouco efeito sobre a mania.",
    "dose": "Titulação lenta obrigatória, por causa do risco de rash: 25 mg nas semanas 1 e 2, 50 mg nas semanas 3 e 4, 100 mg nas semanas 5 e 6, com alvo usual de 200 mg por dia. Com valproato, a dose cai à metade.",
    "onset": "Cerca de seis semanas para chegar à dose de manutenção; o efeito preventivo se avalia ao longo dos meses seguintes.",
    "weight": "Neutra: não engorda e não altera glicemia nem colesterol.",
    "dependence": "Não causa. Se interrompida por mais de alguns dias, a retomada exige recomeçar a titulação do início.",
    "prescription": "Receita de controle especial em duas vias (lista C1 da Portaria 344/98, RDC Anvisa 999/2025)."
  },
  "mirtazapina-para-que-serve": {
    "name": "Mirtazapina",
    "brand": "Remeron",
    "drugClass": "Antidepressivo (NaSSA)",
    "uses": "Depressão maior, sobretudo quando vem com insônia, perda de apetite e perda de peso; muito útil no idoso deprimido.",
    "dose": "15 a 45 mg em dose única à noite. Doses baixas (7,5 a 15 mg) dão mais sono que doses altas (30 a 45 mg).",
    "onset": "O sono costuma melhorar nas primeiras noites; o efeito antidepressivo aparece em duas a quatro semanas.",
    "weight": "Costuma engordar: em média 1 a 3 kg nos primeiros meses, com grande variação individual.",
    "dependence": "Não causa dependência. A retirada é gradual, para evitar insônia rebote, náusea e ansiedade.",
    "prescription": "Receita de controle especial em duas vias (lista C1 da Portaria 344/98, RDC Anvisa 999/2025)."
  },
  "quetiapina-guia-completo": {
    "name": "Quetiapina",
    "brand": "Seroquel",
    "drugClass": "Antipsicótico atípico (segunda geração)",
    "uses": "Esquizofrenia, mania e depressão no transtorno bipolar, e potencialização na depressão refratária. O uso em dose baixa para dormir é off-label.",
    "dose": "25 a 100 mg: efeito sobretudo sedativo. 150 a 300 mg: depressão bipolar e potencialização. 400 a 800 mg: mania e esquizofrenia.",
    "onset": "Sedação desde a primeira dose; a resposta nas indicações psiquiátricas depende do quadro e da dose.",
    "weight": "Engorda: em torno de 3 a 4 kg no primeiro ano de uso contínuo, mesmo em dose baixa, com aumento do risco de diabetes e de colesterol alto.",
    "dependence": "Não no sentido clássico, mas parar de uma vez causa insônia de rebote, ansiedade e náusea. A retirada é gradual.",
    "prescription": "Receita de controle especial em duas vias (lista C1 da Portaria 344/98, RDC Anvisa 999/2025)."
  },
  "vortioxetina-brintellix-para-que-serve": {
    "name": "Vortioxetina",
    "brand": "Brintellix",
    "drugClass": "Antidepressivo multimodal",
    "uses": "Episódio depressivo maior em adultos, com a melhor evidência da classe sobre os sintomas cognitivos da depressão (atenção, memória, velocidade de raciocínio).",
    "dose": "5 a 20 mg por dia em dose única; 10 mg é a dose inicial padrão em adultos.",
    "onset": "Primeiras melhoras em duas a quatro semanas; a resposta se avalia entre a sexta e a oitava semana.",
    "weight": "Neutra em média: o peso tende a ficar estável, mesmo em uso prolongado.",
    "dependence": "Não causa. A meia-vida longa, em torno de 66 horas, torna a descontinuação mais suave que a de outros antidepressivos.",
    "prescription": "Receita de controle especial em duas vias (lista C1 da Portaria 344/98, RDC Anvisa 999/2025)."
  },
  "pregabalina-ansiedade-para-que-serve": {
    "name": "Pregabalina",
    "brand": "Lyrica",
    "drugClass": "Gabapentinoide (ligante alfa-2-delta dos canais de cálcio)",
    "uses": "Dor neuropática, fibromialgia e epilepsia; no transtorno de ansiedade generalizada, uso off-label no Brasil com respaldo de diretrizes internacionais.",
    "dose": "Início em geral com 75 mg uma a duas vezes ao dia; faixa usual de 150 a 600 mg por dia, em duas ou três tomadas. A dose é ajustada na insuficiência renal.",
    "onset": "Na ansiedade, o efeito costuma aparecer na primeira semana de dose adequada.",
    "weight": "Pode engordar, junto com aumento de apetite e inchaço nas pernas; o efeito depende da dose.",
    "dependence": "Há potencial de uso indevido, maior em quem tem histórico de dependência de álcool, opioides ou outras substâncias. A interrupção abrupta causa sintomas de retirada.",
    "prescription": "Receita de controle especial em duas vias (lista C1 da Portaria 344/98, RDC Anvisa 999/2025)."
  }
};
