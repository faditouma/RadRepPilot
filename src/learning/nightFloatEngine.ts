import type { Answers, QuizCase } from './quizEngine';
import type { InterfaceLanguage } from '../i18n/I18nContext';

export interface NightFloatWorklistItem {
  caseId: string;
  slotNumber: number;
  priority: 'STAT' | 'URGENT' | 'ROUTINE';
  category: 'emergency' | 'normal_control';
  hasSatisfactionOfSearch?: boolean;
  blindedTitleEn: string;
  blindedTitleFr: string;
  orderHintEn: string;
  orderHintFr: string;
  diagnosisFr: string;
  /** Neutral blinded Step 1 question prompts used while the case is unsubmitted in Night-Float mode. */
  blindedQuestionLabels?: Record<string, { en: string; fr: string }>;
  /** Checks whether the learner caught the primary emergency (for emergency cases). */
  isPrimaryCaught?: (answers: Answers) => boolean;
  /** Checks whether the learner correctly called a true normal study normal without overcall. */
  isNormalPreserved?: (answers: Answers) => boolean;
  /** Checks whether the learner caught the secondary satisfaction-of-search finding. */
  isSecondaryCaught?: (answers: Answers) => boolean;
}

export interface NightFloatShiftAttempt {
  caseId: string;
  answers: Answers;
  editedReport: string;
  submittedAt: string;
}

export interface NightFloatScorecard {
  completedCount: number;
  totalCases: number;
  allSigned: boolean;
  sensitivity: {
    caught: number;
    answered: number;
    total: number;
    percent: number | null;
    items: Array<{
      caseId: string;
      slotNumber: number;
      labelEn: string;
      labelFr: string;
      status: 'caught' | 'missed' | 'pending';
    }>;
  };
  specificity: {
    correctNormals: number;
    answered: number;
    total: number;
    percent: number | null;
    items: Array<{
      caseId: string;
      slotNumber: number;
      labelEn: string;
      labelFr: string;
      status: 'normal_called' | 'overcalled' | 'pending';
    }>;
  };
  satisfactionOfSearch: {
    caseId: string;
    primaryCaught: boolean;
    secondaryCaught: boolean;
    status: 'caught' | 'missed' | 'pending';
    summaryEn: string;
    summaryFr: string;
  };
  debriefEn: string;
  debriefFr: string;
}

export const NIGHT_FLOAT_STORAGE_KEY = 'radreppilot:night-float-v1';

export const NIGHT_FLOAT_WORKLIST: NightFloatWorklistItem[] = [
  {
    caseId: 'ct-001',
    slotNumber: 1,
    priority: 'STAT',
    category: 'emergency',
    blindedTitleEn: 'ON-CALL #1 · CTPA Chest',
    blindedTitleFr: 'GARDE n° 1 · Angio-TDM thoracique',
    orderHintEn: 'Acute dyspnea, pleuritic chest pain & tachycardia',
    orderHintFr: 'Dyspnée aiguë, douleur pleurale et tachycardie',
    diagnosisFr: 'Embolie pulmonaire en selle',
    isPrimaryCaught: (a) => a.pe_status === 'saddle_pe',
  },
  {
    caseId: 'ct-002',
    slotNumber: 2,
    priority: 'URGENT',
    category: 'emergency',
    hasSatisfactionOfSearch: true,
    blindedTitleEn: 'ON-CALL #2 · CT Abdomen / Pelvis (+C)',
    blindedTitleFr: 'GARDE n° 2 · TDM abdomen / pelvis (+C)',
    orderHintEn: 'Acute RLQ pain, low-grade fever & leukocytosis',
    orderHintFr: 'Douleur aiguë en FID, fébricule et leucocytose',
    diagnosisFr: 'Appendicite aiguë avec rein en fer à cheval fortuit',
    blindedQuestionLabels: {
      rlq: {
        en: 'Evaluate the right lower quadrant:',
        fr: 'Évaluez la fosse iliaque droite :',
      },
      incidental_renal: {
        en: 'Full-volume survey: Evaluate the kidneys and retroperitoneum:',
        fr: 'Revue complète du volume : évaluez les reins et le rétropéritoine :',
      },
      impression: {
        en: 'Select your final Impression:',
        fr: 'Choisissez votre conclusion finale :',
      },
    },
    isPrimaryCaught: (a) => a.rlq === 'appendicitis',
    isSecondaryCaught: (a) => a.incidental_renal === 'horseshoe_kidney' && a.impression === 'both',
  },
  {
    caseId: 'ct-011',
    slotNumber: 3,
    priority: 'STAT',
    category: 'normal_control',
    blindedTitleEn: 'ON-CALL #3 · CT Abdomen / Pelvis (+C)',
    blindedTitleFr: 'GARDE n° 3 · TDM abdomen / pelvis (+C)',
    orderHintEn: 'ED STAT request: diffuse abdominal pain, rule out acute surgical pathology',
    orderHintFr: 'Demande STAT urgence : douleur abdominale diffuse, éliminer une urgence chirurgicale',
    diagnosisFr: 'TDM abdomino-pelvienne normale (témoin normal)',
    blindedQuestionLabels: {
      impression: {
        en: 'Select your final Impression:',
        fr: 'Choisissez votre conclusion finale :',
      },
    },
    isNormalPreserved: (a) => a.overall_call === 'normal_abdomen' && a.impression === 'normal_imp',
  },
  {
    caseId: 'xr-003',
    slotNumber: 4,
    priority: 'URGENT',
    category: 'normal_control',
    blindedTitleEn: 'ON-CALL #4 · Chest Radiograph (PA & Lat)',
    blindedTitleFr: 'GARDE n° 4 · Radiographie thoracique (PA et profil)',
    orderHintEn: 'Post-incident chest pain evaluation in ED',
    orderHintFr: 'Évaluation de douleur thoracique post-incident à l’urgence',
    diagnosisFr: 'Radiographie thoracique normale (témoin normal)',
    isNormalPreserved: (a) => a.finding === 'no_injury' && a.impression === 'no_injury',
  },
  {
    caseId: 'ct-005',
    slotNumber: 5,
    priority: 'STAT',
    category: 'emergency',
    blindedTitleEn: 'ON-CALL #5 · CT Abdomen / Pelvis',
    blindedTitleFr: 'GARDE n° 5 · TDM abdomen / pelvis',
    orderHintEn: 'Marked abdominal distension & obstipation',
    orderHintFr: 'Distension abdominale majeure et arrêt des matières',
    diagnosisFr: 'Volvulus du sigmoïde',
    blindedQuestionLabels: {
      primary_dx: {
        en: 'What primary bowel abnormality is demonstrated on this coronal stack?',
        fr: 'Quelle anomalie digestive principale observez-vous sur cette série coronale ?',
      },
      vascular_sign: {
        en: 'Which secondary sign dictates surgical / ischemia urgency?',
        fr: 'Quel signe secondaire dicte l’urgence chirurgicale ou ischémique ?',
      },
    },
    isPrimaryCaught: (a) => a.primary_dx === 'sigmoid_volvulus',
  },
];

export function getNightFloatItem(caseId: string): NightFloatWorklistItem | undefined {
  return NIGHT_FLOAT_WORKLIST.find((item) => item.caseId === caseId);
}

export function getBlindedWorklistTitle(item: NightFloatWorklistItem, language: InterfaceLanguage): string {
  return language === 'fr' ? item.blindedTitleFr : item.blindedTitleEn;
}

export function getBlindedWorklistHint(item: NightFloatWorklistItem, language: InterfaceLanguage): string {
  return language === 'fr' ? item.orderHintFr : item.orderHintEn;
}

export function getBlindedQuestionLabel(
  item: NightFloatWorklistItem | undefined,
  questionId: string,
  fallbackLabel: string,
  language: InterfaceLanguage,
): string {
  const override = item?.blindedQuestionLabels?.[questionId];
  if (!override) return fallbackLabel;
  return language === 'fr' ? override.fr : override.en;
}

export function evaluateNightFloatShift(
  attempts: Record<string, NightFloatShiftAttempt>,
  allCases?: QuizCase[],
): NightFloatScorecard {
  const caseTitleMap = new Map((allCases ?? []).map((c) => [c.id, c.sourceDiagnosis]));
  const emergencyItems = NIGHT_FLOAT_WORKLIST.filter((i) => i.category === 'emergency');
  const normalItems = NIGHT_FLOAT_WORKLIST.filter((i) => i.category === 'normal_control');
  const sosItem = NIGHT_FLOAT_WORKLIST.find((i) => i.hasSatisfactionOfSearch)!;

  let completedCount = 0;
  for (const item of NIGHT_FLOAT_WORKLIST) {
    if (attempts[item.caseId]) completedCount += 1;
  }

  const sensitivityItems = emergencyItems.map((item) => {
    const attempt = attempts[item.caseId];
    const diag = caseTitleMap.get(item.caseId) ?? item.caseId;
    if (!attempt) {
      return {
        caseId: item.caseId,
        slotNumber: item.slotNumber,
        labelEn: `${item.blindedTitleEn}`,
        labelFr: `${item.blindedTitleFr}`,
        status: 'pending' as const,
      };
    }
    const caught = Boolean(item.isPrimaryCaught?.(attempt.answers));
    return {
      caseId: item.caseId,
      slotNumber: item.slotNumber,
      labelEn: `${item.blindedTitleEn} — ${diag}`,
      labelFr: `${item.blindedTitleFr} — ${item.diagnosisFr}`,
      status: caught ? ('caught' as const) : ('missed' as const),
    };
  });

  const sensAnswered = sensitivityItems.filter((i) => i.status !== 'pending').length;
  const sensCaught = sensitivityItems.filter((i) => i.status === 'caught').length;

  const specificityItems = normalItems.map((item) => {
    const attempt = attempts[item.caseId];
    if (!attempt) {
      return {
        caseId: item.caseId,
        slotNumber: item.slotNumber,
        labelEn: item.blindedTitleEn,
        labelFr: item.blindedTitleFr,
        status: 'pending' as const,
      };
    }
    const preserved = Boolean(item.isNormalPreserved?.(attempt.answers));
    return {
      caseId: item.caseId,
      slotNumber: item.slotNumber,
      labelEn: `${item.blindedTitleEn} — True normal`,
      labelFr: `${item.blindedTitleFr} — Témoin normal`,
      status: preserved ? ('normal_called' as const) : ('overcalled' as const),
    };
  });

  const specAnswered = specificityItems.filter((i) => i.status !== 'pending').length;
  const specCorrect = specificityItems.filter((i) => i.status === 'normal_called').length;

  const sosAttempt = attempts[sosItem.caseId];
  const sosPrimary = Boolean(sosAttempt && sosItem.isPrimaryCaught?.(sosAttempt.answers));
  const sosSecondary = Boolean(sosAttempt && sosItem.isSecondaryCaught?.(sosAttempt.answers));
  const sosStatus: 'caught' | 'missed' | 'pending' = !sosAttempt
    ? 'pending'
    : sosPrimary && sosSecondary
      ? 'caught'
      : 'missed';

  const sosSummaryEn =
    sosStatus === 'pending'
      ? 'Sign ON-CALL #2 to test full-volume search discipline beyond the first obvious finding.'
      : sosStatus === 'caught'
        ? 'Caught both acute appendicitis AND the incidental horseshoe kidney before signing.'
        : sosPrimary
          ? 'Identified acute appendicitis, but missed the incidental horseshoe kidney (classic satisfaction of search).'
          : 'Review ON-CALL #2 carefully — both primary RLQ pathology and renal anatomy were missed.';

  const sosSummaryFr =
    sosStatus === 'pending'
      ? 'Signez le cas GARDE n° 2 pour évaluer la discipline d’analyse complète au-delà de la première anomalie.'
      : sosStatus === 'caught'
        ? 'Appendicite aiguë ET rein en fer à cheval fortuit tous deux repérés avant validation.'
        : sosPrimary
          ? 'Appendicite aiguë reconnue, mais rein en fer à cheval fortuit manqué (piège classique de satisfaction de recherche).'
          : 'Révisez attentivement GARDE n° 2 — l’anomalie principale en FID et l’anatomie rénale ont été manquées.';

  const allSigned = completedCount === NIGHT_FLOAT_WORKLIST.length;

  let debriefEn: string;
  let debriefFr: string;

  if (!allSigned) {
    debriefEn = `Shift in progress (${completedCount}/${NIGHT_FLOAT_WORKLIST.length} signed). Sign all 5 blinded cases to generate your complete Night-Float diagnostic profile.`;
    debriefFr = `Garde en cours (${completedCount}/${NIGHT_FLOAT_WORKLIST.length} signés). Validez les 5 cas à l’aveugle pour obtenir votre bilan complet de garde de nuit.`;
  } else if (sensCaught === emergencyItems.length && specCorrect === normalItems.length && sosStatus === 'caught') {
    debriefEn =
      'Outstanding night-float shift: 100% can’t-miss emergency sensitivity, zero false-positive overcalls on normal controls, and disciplined satisfaction-of-search completion.';
    debriefFr =
      'Excellente garde de nuit : sensibilité de 100 % pour les urgences critiques, zéro sur-appel sur les examens normaux et excellente prévention de la satisfaction de recherche.';
  } else if (sensCaught < emergencyItems.length) {
    debriefEn =
      'Priority debrief: one or more life-threatening emergencies were missed. Review the key slice and attending callout on each missed STAT case before next call.';
    debriefFr =
      'Débriefing prioritaire : au moins une urgence vitale a été manquée. Révisez la coupe clé et les commentaires du patron sur chaque cas STAT manqué.';
  } else if (specCorrect < normalItems.length) {
    debriefEn =
      'Strong emergency sensitivity, with overcall on true-normal controls. Practice decisive normal reporting without defensive hedging when systematic review is clean.';
    debriefFr =
      'Excellente sensibilité pour les urgences, avec sur-appel sur les témoins normaux. Exercez-vous à conclure franchement à un examen normal lorsque la revue systématique est négative.';
  } else {
    debriefEn =
      'All emergencies caught and normal controls respected — tighten full-volume search habits to catch secondary surgical variants like horseshoe kidney.';
    debriefFr =
      'Toutes les urgences ont été repérées et les témoins normaux respectés — consolidez la revue systématique complète pour ne manquer aucune variante secondaire comme le rein en fer à cheval.';
  }

  return {
    completedCount,
    totalCases: NIGHT_FLOAT_WORKLIST.length,
    allSigned,
    sensitivity: {
      caught: sensCaught,
      answered: sensAnswered,
      total: emergencyItems.length,
      percent: sensAnswered > 0 ? Math.round((sensCaught / sensAnswered) * 100) : null,
      items: sensitivityItems,
    },
    specificity: {
      correctNormals: specCorrect,
      answered: specAnswered,
      total: normalItems.length,
      percent: specAnswered > 0 ? Math.round((specCorrect / specAnswered) * 100) : null,
      items: specificityItems,
    },
    satisfactionOfSearch: {
      caseId: sosItem.caseId,
      primaryCaught: sosPrimary,
      secondaryCaught: sosSecondary,
      status: sosStatus,
      summaryEn: sosSummaryEn,
      summaryFr: sosSummaryFr,
    },
    debriefEn,
    debriefFr,
  };
}

export function loadNightFloatProgress(): Record<string, NightFloatShiftAttempt> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(NIGHT_FLOAT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, NightFloatShiftAttempt>) : {};
  } catch {
    return {};
  }
}

export function saveNightFloatAttempt(
  attempt: NightFloatShiftAttempt,
): Record<string, NightFloatShiftAttempt> {
  const existing = loadNightFloatProgress();
  const next = { ...existing, [attempt.caseId]: attempt };
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(NIGHT_FLOAT_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function resetNightFloatProgress(): Record<string, NightFloatShiftAttempt> {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(NIGHT_FLOAT_STORAGE_KEY);
  }
  return {};
}
