export interface BlogReference {
  citation: string;
  pmid: string;
  doi: string;
}

export const pubmedUrl = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

// Referências científicas por slug do post, conferidas no PubMed (título,
// autores, ano, PMID e DOI). Renderizadas no fim do artigo e enviadas no
// JSON-LD como `citation`.
export const blogReferences: Record<string, BlogReference[]> = {
  "lamotrigina-transtorno-bipolar": [
    {
      "citation": "Calabrese JR, Bowden CL, Sachs GS, et al. A double-blind placebo-controlled study of lamotrigine monotherapy in outpatients with bipolar I depression. J Clin Psychiatry. 1999;60(2):79-88.",
      "pmid": "10084633",
      "doi": "10.4088/jcp.v60n0203"
    },
    {
      "citation": "Goodwin GM, Bowden CL, Calabrese JR, et al. A pooled analysis of 2 placebo-controlled 18-month trials of lamotrigine and lithium maintenance in bipolar I disorder. J Clin Psychiatry. 2004;65(3):432-41.",
      "pmid": "15096085",
      "doi": "10.4088/jcp.v65n0321"
    },
    {
      "citation": "Calabrese JR, Sullivan JR, Bowden CL, et al. Rash in multicenter trials of lamotrigine in mood disorders: clinical relevance and management. J Clin Psychiatry. 2002;63(11):1012-9.",
      "pmid": "12444815",
      "doi": "10.4088/jcp.v63n1110"
    },
    {
      "citation": "Bowden CL, Calabrese JR, Ketter TA, et al. Impact of lamotrigine and lithium on weight in obese and nonobese patients with bipolar I disorder. Am J Psychiatry. 2006;163(7):1199-201.",
      "pmid": "16816224",
      "doi": "10.1176/ajp.2006.163.7.1199"
    },
    {
      "citation": "Yatham LN, Kennedy SH, Parikh SV, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170.",
      "pmid": "29536616",
      "doi": "10.1111/bdi.12609"
    }
  ],
  "mirtazapina-para-que-serve": [
    {
      "citation": "Watanabe N, Omori IM, Nakagawa A, et al. Mirtazapine versus other antidepressive agents for depression. Cochrane Database Syst Rev. 2011;(12):CD006528.",
      "pmid": "22161405",
      "doi": "10.1002/14651858.CD006528.pub2"
    },
    {
      "citation": "Cipriani A, Furukawa TA, Salanti G, et al. Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: a systematic review and network meta-analysis. Lancet. 2018;391(10128):1357-1366.",
      "pmid": "29477251",
      "doi": "10.1016/S0140-6736(17)32802-7"
    },
    {
      "citation": "Serretti A, Mandelli L. Antidepressants and body weight: a comprehensive review and meta-analysis. J Clin Psychiatry. 2010;71(10):1259-72.",
      "pmid": "21062615",
      "doi": "10.4088/JCP.09r05346blu"
    }
  ],
  "quetiapina-guia-completo": [
    {
      "citation": "Calabrese JR, Keck PE, Macfadden W, et al. A randomized, double-blind, placebo-controlled trial of quetiapine in the treatment of bipolar I or II depression. Am J Psychiatry. 2005;162(7):1351-60.",
      "pmid": "15994719",
      "doi": "10.1176/appi.ajp.162.7.1351"
    },
    {
      "citation": "Yatham LN, Kennedy SH, Parikh SV, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170.",
      "pmid": "29536616",
      "doi": "10.1111/bdi.12609"
    },
    {
      "citation": "Pillinger T, McCutcheon RA, Vano L, et al. Comparative effects of 18 antipsychotics on metabolic function in patients with schizophrenia, predictors of metabolic dysregulation, and association with psychopathology: a systematic review and network meta-analysis. Lancet Psychiatry. 2020;7(1):64-77.",
      "pmid": "31860457",
      "doi": "10.1016/S2215-0366(19)30416-X"
    },
    {
      "citation": "Schneider LS, Dagerman KS, Insel P. Risk of death with atypical antipsychotic drug treatment for dementia: meta-analysis of randomized placebo-controlled trials. JAMA. 2005;294(15):1934-43.",
      "pmid": "16234500",
      "doi": "10.1001/jama.294.15.1934"
    },
    {
      "citation": "Anderson SL, Vande Griend JP. Quetiapine for insomnia: a review of the literature. Am J Health Syst Pharm. 2014;71(5):394-402.",
      "pmid": "24534594",
      "doi": "10.2146/ajhp130221"
    }
  ],
  "vortioxetina-brintellix-para-que-serve": [
    {
      "citation": "Cipriani A, Furukawa TA, Salanti G, et al. Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: a systematic review and network meta-analysis. Lancet. 2018;391(10128):1357-1366.",
      "pmid": "29477251",
      "doi": "10.1016/S0140-6736(17)32802-7"
    },
    {
      "citation": "McIntyre RS, Lophaven S, Olsen CK. A randomized, double-blind, placebo-controlled study of vortioxetine on cognitive function in depressed adults. Int J Neuropsychopharmacol. 2014;17(10):1557-67.",
      "pmid": "24787143",
      "doi": "10.1017/S1461145714000546"
    },
    {
      "citation": "Baldwin DS, Chrones L, Florea I, et al. The safety and tolerability of vortioxetine: analysis of data from randomized placebo-controlled trials and open-label extension studies. J Psychopharmacol. 2016;30(3):242-52.",
      "pmid": "26864543",
      "doi": "10.1177/0269881116628440"
    },
    {
      "citation": "Jacobsen PL, Mahableshwarkar AR, Chen Y, et al. Effect of vortioxetine vs. escitalopram on sexual functioning in adults with well-treated major depressive disorder experiencing SSRI-induced sexual dysfunction. J Sex Med. 2015;12(10):2036-48.",
      "pmid": "26331383",
      "doi": "10.1111/jsm.12980"
    }
  ],
  "pregabalina-ansiedade-para-que-serve": [
    {
      "citation": "Generoso MB, Trevizol AP, Kasper S, et al. Pregabalin for generalized anxiety disorder: an updated systematic review and meta-analysis. Int Clin Psychopharmacol. 2017;32(1):49-55.",
      "pmid": "27643884",
      "doi": "10.1097/YIC.0000000000000147"
    },
    {
      "citation": "Slee A, Nazareth I, Bondaronek P, et al. Pharmacological treatments for generalised anxiety disorder: a systematic review and network meta-analysis. Lancet. 2019;393(10173):768-777.",
      "pmid": "30712879",
      "doi": "10.1016/S0140-6736(18)31793-8"
    },
    {
      "citation": "Evoy KE, Morrison MD, Saklad SR. Abuse and misuse of pregabalin and gabapentin. Drugs. 2017;77(4):403-426.",
      "pmid": "28144823",
      "doi": "10.1007/s40265-017-0700-x"
    }
  ]
};
