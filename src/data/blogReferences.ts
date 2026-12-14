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
  ],
  "remedio-tarja-preta-receita-controlada": [
    {
      "citation": "Brunner E, Chen CA, Klein T, et al. Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits. J Gen Intern Med. 2025;40(12):2814-2859.",
      "pmid": "40526204",
      "doi": "10.1007/s11606-025-09499-2"
    },
    {
      "citation": "Evoy KE, Morrison MD, Saklad SR. Abuse and Misuse of Pregabalin and Gabapentin. Drugs. 2017;77(4):403-426.",
      "pmid": "28144823",
      "doi": "10.1007/s40265-017-0700-x"
    },
    {
      "citation": "Humphreys KL, Eng T, Lee SS. Stimulant medication and substance use outcomes: a meta-analysis. JAMA Psychiatry. 2013;70(7):740-9.",
      "pmid": "23754458",
      "doi": "10.1001/jamapsychiatry.2013.1273"
    },
    {
      "citation": "Henssler J, Schmidt Y, Schmidt U, et al. Incidence of antidepressant discontinuation symptoms: a systematic review and meta-analysis. Lancet Psychiatry. 2024;11(7):526-535.",
      "pmid": "38851198",
      "doi": "10.1016/S2215-0366(24)00133-0"
    }
  ],
  "depressao-no-idoso-sinais": [
    {
      "citation": "Fiske A, Wetherell JL, Gatz M. Depression in older adults. Annu Rev Clin Psychol. 2009;5:363-89.",
      "pmid": "19327033",
      "doi": "10.1146/annurev.clinpsy.032408.153621"
    },
    {
      "citation": "Kok RM, Reynolds CF. Management of depression in older adults: a review. JAMA. 2017;317(20):2114-2122.",
      "pmid": "28535241",
      "doi": "10.1001/jama.2017.5706"
    },
    {
      "citation": "Conwell Y, Van Orden K, Caine ED. Suicide in older adults. Psychiatr Clin North Am. 2011;34(2):451-68, ix.",
      "pmid": "21536168",
      "doi": "10.1016/j.psc.2011.02.002"
    },
    {
      "citation": "Kok RM, Nolen WA, Heeren TJ. Efficacy of treatment in older depressed patients: a systematic review and meta-analysis of double-blind randomized controlled trials with antidepressants. J Affect Disord. 2012;141(2-3):103-15.",
      "pmid": "22480823",
      "doi": "10.1016/j.jad.2012.02.036"
    },
    {
      "citation": "Cuijpers P, Karyotaki E, Eckshtain D, et al. Psychotherapy for depression across different age groups: a systematic review and meta-analysis. JAMA Psychiatry. 2020;77(7):694-702.",
      "pmid": "32186668",
      "doi": "10.1001/jamapsychiatry.2020.0164"
    }
  ],
  "agitacao-agressividade-alzheimer": [
    {
      "citation": "Kales HC, Gitlin LN, Lyketsos CG. Assessment and management of behavioral and psychological symptoms of dementia. BMJ. 2015;350:h369.",
      "pmid": "25731881",
      "doi": "10.1136/bmj.h369"
    },
    {
      "citation": "Husebo BS, Ballard C, Sandvik R, et al. Efficacy of treating pain to reduce behavioural disturbances in residents of nursing homes with dementia: cluster randomised clinical trial. BMJ. 2011;343:d4065.",
      "pmid": "21765198",
      "doi": "10.1136/bmj.d4065"
    },
    {
      "citation": "Inouye SK, Westendorp RG, Saczynski JS. Delirium in elderly people. Lancet. 2014;383(9920):911-22.",
      "pmid": "23992774",
      "doi": "10.1016/S0140-6736(13)60688-1"
    },
    {
      "citation": "Schneider LS, Dagerman KS, Insel P. Risk of death with atypical antipsychotic drug treatment for dementia: meta-analysis of randomized placebo-controlled trials. JAMA. 2005;294(15):1934-43.",
      "pmid": "16234500",
      "doi": "10.1001/jama.294.15.1934"
    },
    {
      "citation": "Maust DT, Kim HM, Seyfried LS, et al. Antipsychotics, other psychotropics, and the risk of death in patients with dementia: number needed to harm. JAMA Psychiatry. 2015;72(5):438-45.",
      "pmid": "25786075",
      "doi": "10.1001/jamapsychiatry.2014.3018"
    },
    {
      "citation": "Watt JA, Goodarzi Z, Veroniki AA, et al. Comparative Efficacy of Interventions for Aggressive and Agitated Behaviors in Dementia: A Systematic Review and Network Meta-analysis. Ann Intern Med. 2019;171(9):633-642.",
      "pmid": "31610547",
      "doi": "10.7326/M19-0993"
    }
  ],
  "donepezila-para-que-serve": [
    {
      "citation": "Birks JS, Harvey RJ. Donepezil for dementia due to Alzheimer's disease. Cochrane Database Syst Rev. 2018;6(6):CD001190.",
      "pmid": "29923184",
      "doi": "10.1002/14651858.CD001190.pub3"
    },
    {
      "citation": "Courtney C, Farrell D, Gray R, et al. Long-term donepezil treatment in 565 patients with Alzheimer's disease (AD2000): randomised double-blind trial. Lancet. 2004;363(9427):2105-15.",
      "pmid": "15220031",
      "doi": "10.1016/S0140-6736(04)16499-4"
    },
    {
      "citation": "Gill SS, Anderson GM, Fischer HD, et al. Syncope and its consequences in patients with dementia receiving cholinesterase inhibitors: a population-based cohort study. Arch Intern Med. 2009;169(9):867-73.",
      "pmid": "19433698",
      "doi": "10.1001/archinternmed.2009.43"
    },
    {
      "citation": "Sheffrin M, Miao Y, Boscardin WJ, et al. Weight Loss Associated with Cholinesterase Inhibitors in Individuals with Dementia in a National Healthcare System. J Am Geriatr Soc. 2015;63(8):1512-8.",
      "pmid": "26234945",
      "doi": "10.1111/jgs.13511"
    },
    {
      "citation": "Parsons C, Lim WY, Loy C, et al. Withdrawal or continuation of cholinesterase inhibitors or memantine or both, in people with dementia. Cochrane Database Syst Rev. 2021;2(2):CD009081.",
      "pmid": "35608903",
      "doi": "10.1002/14651858.CD009081.pub2"
    }
  ],
  "memantina-para-que-serve": [
    {
      "citation": "McShane R, Westby MJ, Roberts E, et al. Memantine for dementia. Cochrane Database Syst Rev. 2019;3(3):CD003154.",
      "pmid": "30891742",
      "doi": "10.1002/14651858.CD003154.pub6"
    },
    {
      "citation": "Reisberg B, Doody R, Stöffler A, et al. Memantine in moderate-to-severe Alzheimer's disease. N Engl J Med. 2003;348(14):1333-41.",
      "pmid": "12672860",
      "doi": "10.1056/NEJMoa013128"
    },
    {
      "citation": "Tariot PN, Farlow MR, Grossberg GT, et al. Memantine treatment in patients with moderate to severe Alzheimer disease already receiving donepezil: a randomized controlled trial. JAMA. 2004;291(3):317-24.",
      "pmid": "14734594",
      "doi": "10.1001/jama.291.3.317"
    },
    {
      "citation": "Howard R, McShane R, Lindesay J, et al. Donepezil and memantine for moderate-to-severe Alzheimer's disease. N Engl J Med. 2012;366(10):893-903.",
      "pmid": "22397651",
      "doi": "10.1056/NEJMoa1106668"
    },
    {
      "citation": "Periclou A, Ventura D, Rao N, et al. Pharmacokinetic study of memantine in healthy and renally impaired subjects. Clin Pharmacol Ther. 2006;79(1):134-43.",
      "pmid": "16413248",
      "doi": "10.1016/j.clpt.2005.10.005"
    }
  ],
  "rivastigmina-adesivo-para-que-serve": [
    {
      "citation": "Birks JS, Chong LY, Grimley Evans J. Rivastigmine for Alzheimer's disease. Cochrane Database Syst Rev. 2015;9(9):CD001191.",
      "pmid": "26393402",
      "doi": "10.1002/14651858.CD001191.pub4"
    },
    {
      "citation": "Winblad B, Grossberg G, Frölich L, et al. IDEAL: a 6-month, double-blind, placebo-controlled study of the first skin patch for Alzheimer disease. Neurology. 2007;69(4 Suppl 1):S14-22.",
      "pmid": "17646619",
      "doi": "10.1212/01.wnl.0000281847.17519.e0"
    },
    {
      "citation": "Kurz A, Farlow M, Lefèvre G. Pharmacokinetics of a novel transdermal rivastigmine patch for the treatment of Alzheimer's disease: a review. Int J Clin Pract. 2009;63(5):799-805.",
      "pmid": "19392927",
      "doi": "10.1111/j.1742-1241.2009.02052.x"
    },
    {
      "citation": "Farlow MR, Grossberg GT, Sadowsky CH, et al. A 24-week, randomized, controlled trial of rivastigmine patch 13.3 mg/24 h versus 4.6 mg/24 h in severe Alzheimer's dementia. CNS Neurosci Ther. 2013;19(10):745-52.",
      "pmid": "23924050",
      "doi": "10.1111/cns.12158"
    },
    {
      "citation": "Emre M, Aarsland D, Albanese A, et al. Rivastigmine for dementia associated with Parkinson's disease. N Engl J Med. 2004;351(24):2509-18.",
      "pmid": "15590953",
      "doi": "10.1056/NEJMoa041470"
    }
  ],
  "o-que-e-psicogeriatria": [
    {
      "citation": "Kok RM, Reynolds CF. Management of Depression in Older Adults: A Review. JAMA. 2017;317(20):2114-2122.",
      "pmid": "28535241",
      "doi": "10.1001/jama.2017.5706"
    },
    {
      "citation": "Schneider LS, Dagerman KS, Insel P. Risk of death with atypical antipsychotic drug treatment for dementia: meta-analysis of randomized placebo-controlled trials. JAMA. 2005;294(15):1934-43.",
      "pmid": "16234500",
      "doi": "10.1001/jama.294.15.1934"
    },
    {
      "citation": "2023 American Geriatrics Society Beers Criteria® Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-2081.",
      "pmid": "37139824",
      "doi": "10.1111/jgs.18372"
    },
    {
      "citation": "Taylor-Rowan M, Edwards S, Noel-Storr AH, et al. Anticholinergic burden (prognostic factor) for prediction of dementia or cognitive decline in older adults with no known cognitive syndrome. Cochrane Database Syst Rev. 2021;5(5):CD013540.",
      "pmid": "34097766",
      "doi": "10.1002/14651858.CD013540.pub2"
    },
    {
      "citation": "Tsoi KK, Chan JY, Hirai HW, et al. Cognitive Tests to Detect Dementia: A Systematic Review and Meta-analysis. JAMA Intern Med. 2015;175(9):1450-8.",
      "pmid": "26052687",
      "doi": "10.1001/jamainternmed.2015.2152"
    }
  ],
  "bipolaridade-ciclagem-rapida": [
    {
      "citation": "Kupka RW, Luckenbaugh DA, Post RM, et al. Rapid and non-rapid cycling bipolar disorder: a meta-analysis of clinical studies. J Clin Psychiatry. 2003;64(12):1483-94.",
      "pmid": "14728111",
      "doi": "10.4088/jcp.v64n1213"
    },
    {
      "citation": "Carvalho AF, Dimellis D, Gonda X, et al. Rapid cycling in bipolar disorder: a systematic review. J Clin Psychiatry. 2014;75(6):e578-86.",
      "pmid": "25004199",
      "doi": "10.4088/JCP.13r08905"
    },
    {
      "citation": "Ghaemi SN, Ostacher MM, El-Mallakh RS, et al. Antidepressant discontinuation in bipolar depression: a Systematic Treatment Enhancement Program for Bipolar Disorder (STEP-BD) randomized clinical trial of long-term effectiveness and safety. J Clin Psychiatry. 2010;71(4):372-80.",
      "pmid": "20409444",
      "doi": "10.4088/JCP.08m04909gre"
    },
    {
      "citation": "Calabrese JR, Suppes T, Bowden CL, et al. A double-blind, placebo-controlled, prophylaxis study of lamotrigine in rapid-cycling bipolar disorder. Lamictal 614 Study Group. J Clin Psychiatry. 2000;61(11):841-50.",
      "pmid": "11105737",
      "doi": "10.4088/jcp.v61n1106"
    },
    {
      "citation": "Vieta E, Calabrese JR, Goikolea JM, et al. Quetiapine monotherapy in the treatment of patients with bipolar I or II depression and a rapid-cycling disease course: a randomized, double-blind, placebo-controlled study. Bipolar Disord. 2007;9(4):413-25.",
      "pmid": "17547587",
      "doi": "10.1111/j.1399-5618.2007.00479.x"
    }
  ]
};
