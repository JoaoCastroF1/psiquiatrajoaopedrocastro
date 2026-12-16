export interface FaqItem {
  question: string;
  answer: string;
}

// Fonte única da FAQ da home: o acordeão (FAQSection) e o JSON-LD FAQPage
// (Index) leem daqui, para o texto visível e o schema não divergirem.
export const homeFaqs: FaqItem[] = [
  {
    question: "Como funciona a primeira consulta psiquiátrica?",
    answer:
      "A primeira consulta dura em torno de 1 hora. São colhidas informações sobre sua vida, saúde pessoal e familiar, e a queixa atual. Quando indicado, são solicitados exames laboratoriais para diagnósticos diferenciais. O objetivo é entender o que está acontecendo antes de qualquer prescrição.",
  },
  {
    question: "O atendimento aceita plano de saúde?",
    answer:
      "O atendimento é particular. Após cada consulta, é emitida nota fiscal que pode ser utilizada para solicitar reembolso ao plano de saúde, conforme as regras da operadora.",
  },
  {
    question: "Qual a diferença entre psiquiatra e psicólogo?",
    answer:
      "O psiquiatra é médico, com formação em Medicina e residência em Psiquiatria. Pode prescrever medicamentos, solicitar exames e investigar causas orgânicas dos sintomas. O psicólogo conduz psicoterapia. Em muitos casos, o tratamento mais eficaz combina os dois profissionais trabalhando de forma articulada.",
  },
  {
    question: "A consulta pode ser feita por telemedicina?",
    answer:
      "Sim. Consultas por telemedicina estão disponíveis para pacientes em acompanhamento ou para primeiras avaliações, quando adequado ao caso clínico. A modalidade segue as normas do CFM.",
  },
  {
    question: "São realizadas consultas domiciliares?",
    answer:
      "Sim. Consultas domiciliares são disponibilizadas especialmente para pacientes idosos com dificuldade de deslocamento, quadros demenciais avançados ou outras condições que impeçam o comparecimento ao consultório.",
  },
  {
    question: "Quando procurar um psicogeriatra?",
    answer:
      "Quando há queixas de memória progressivas, mudança de comportamento no idoso, agitação, apatia, confusão mental ou suspeita de demência. Também quando um idoso apresenta depressão, ansiedade ou psicose com início tardio. A psicogeriatria leva em conta as particularidades do envelhecimento cerebral e do metabolismo de medicamentos nessa faixa etária.",
  },
  {
    question: "Como agendar uma consulta?",
    answer:
      "O agendamento pode ser feito pelo WhatsApp (31) 99131-5958 ou pelo formulário de contato no site. O retorno é feito em horário comercial.",
  },
  {
    question: "Ansiedade pode atrapalhar a rotina de estudos?",
    answer:
      "Sim. Em alguns casos, ansiedade pode comprometer concentração, sono, resistência ao estresse e capacidade de manter constância sob pressão.",
  },
  {
    question: "TDAH pode ser confundido com procrastinação ou desorganização?",
    answer:
      "Sim. Em muitos adultos jovens, o transtorno aparece como dificuldade persistente de foco, planejamento, gestão do tempo e conclusão de tarefas, o que costuma ser interpretado de forma simplista como falta de disciplina.",
  },
  {
    question: "Dormir mal pode piorar concentração e funcionamento?",
    answer:
      "Sim. Sono ruim costuma prejudicar atenção, clareza mental, memória e regulação emocional, especialmente em fases de estudo intenso.",
  },
  {
    question: "O tratamento psiquiátrico serve para melhorar nota?",
    answer:
      "O objetivo do tratamento não é aumentar nota artificialmente, e sim avaliar e tratar condições clínicas que podem estar atrapalhando funcionamento, estabilidade emocional e rotina de estudos.",
  },
];
