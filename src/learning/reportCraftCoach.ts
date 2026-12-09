import type { QuizCase } from './quizEngine';
import type { InterfaceLanguage } from '../i18n/I18nContext';

export type CoachCheckStatus = 'pass' | 'improve' | 'na';

export interface ReportCraftCheck {
  id: 'actionable-impression' | 'pertinent-negatives' | 'no-defensive-hedging' | 'closed-loop-stat';
  title: string;
  status: CoachCheckStatus;
  detail: string;
}

export interface ReportCraftAssessment {
  score: number;
  passedCount: number;
  applicableCount: number;
  isUrgentCase: boolean;
  checks: ReportCraftCheck[];
}

const NON_URGENT_CASE_IDS = new Set([
  'ct-008', // Benign adrenal myelolipoma
  'ct-009', // Fahr disease (chronic)
  'ct-010', // Arteria lusoria variant
  'ct-011', // True normal abdomen CT
  'mri-005', // Chronic claudication cystic adventitial disease
  'us-005', // Outpatient thyroid nodule
  'xr-003', // True normal chest X-ray
]);

function normalizeForAudit(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘]/g, "'");
}

const HEDGING_PATTERNS: Array<{ regex: RegExp; label: string }> = [
  { regex: /\bcannot\s+(?:entirely\s+)?(?:exclude|rule\s+out)\b/i, label: 'cannot exclude / rule out' },
  { regex: /\bcannot\s+be\s+(?:excluded|ruled\s+out)\b/i, label: 'cannot be excluded' },
  { regex: /\bclinical\s+correlation\s+(?:is\s+)?(?:advised|recommended|suggested|needed)\b/i, label: 'clinical correlation advised' },
  { regex: /\bcorrelate\s+clinically\b/i, label: 'correlate clinically' },
  { regex: /\b(?:possibly|maybe|perhaps)\s+(?:represents|indicates|suggests)\b/i, label: 'possibly/maybe represents' },
  { regex: /\brepeat\s+ct\s+(?:recommended|suggested|to\s+exclude)\b/i, label: 'unnecessary repeat CT hedge' },
  { regex: /\bne\s+peut\s+(?:pas\s+)?etre\s+exclu/i, label: 'ne peut être exclu' },
  { regex: /\bimpossible\s+d'exclure\b/i, label: 'impossible d’exclure' },
  { regex: /\bcorrelation\s+clinique\s+(?:recommandee|conseillee|suggeree)\b/i, label: 'corrélation clinique recommandée' },
  { regex: /\ba\s+correler\s+cliniquement\b/i, label: 'à corréler cliniquement' },
  { regex: /\bpossiblement\b/i, label: 'possiblement' },
];

const PERTINENT_NEGATIVE_REGEX =
  /(?:\b(?:no\s+(?:acute|free|pneumothorax|pneumoperitoneum|perforation|abscess|hemorrhage|intracranial|midline|herniation|hydronephrosis|evidence|signs|significant|displaced|mass|fracture|pleural|effusion|strain|obstruction|ischemia|thrombus|filling\s+defect|calculi|appendicitis|gallstone)|normal\s+(?:caliber|appendix|lungs|heart|cardiac|mediastin|size|parenchyma|enhancement|kidneys|bowel|liver|spleen|pancreas|chest|abdomen|vessels|cisterns)|unremarkable|clear\s+lungs|without\s+(?:evidence|free|perforation|abscess|mass\s+effect|herniation|hemorrhage|ischemia|strain|acute)|absence\s+de\b|absence\s+d'|aucun[e]?\s+(?:signe|indice|pneumoperitoine|pneumothorax|perforation|abces|hemorragie|fracture|epanchement|anomalie|occlusion|ischemie|thrombus|surcharge|effet\s+de\s+masse)|sans\s+(?:signe|perforation|abces|pneumoperitoine|pneumothorax|hemorragie|epanchement|anomalie|effet\s+de\s+masse|ischemie)|pas\s+de\b|pas\s+d'|parenchymes?\s+clairs?|d'aspect\s+normal|calibre\s+normal|intact|preserved))/i;

const CLOSED_LOOP_STAT_REGEX =
  /\b(?:stat|urgent(?:ly)?|emergent(?:ly)?|immediate(?:ly)?|critical\s+(?:result|finding|communication)|direct(?:ly)?\s+(?:communicated|notified|called|discussed|escalat)|communicated\s+to|notified\s+(?:the\s+)?(?:ed|emergency|surgery|surgical|neurosurgery|icu|team|clinician|attending)|paged|called\s+(?:the\s+)?(?:ed|team|surgeon|clinician)|pert\s+activation|resultat\s+critique|appel\s+(?:stat|direct|urgent|immediat)|communique\s+directement|communication\s+(?:directe|urgente|immediate)|avise|urgence\s+(?:chirurgicale|neurochirurgicale|vasculaire|vitale)|immediatement|sans\s+delai|en\s+urgence)\b/i;

const NEGATED_URGENCY_REGEX =
  /\b(?:no|without|neither|aucun[e]?|sans|pas\s+d[e'])\s+(?:acute\s+|significant\s+)?(?:(?:stat|urgent(?:ly)?|emergent(?:ly)?|immediate|critical|anomalie\s+urgente|urgence)(?:\s*(?:,|\/|or|nor|and|ou|ni|et)\s*(?:stat|urgent(?:ly)?|emergent(?:ly)?|immediate|critical|anomalie\s+urgente|urgence))*)\b/gi;

const NON_ACTIONABLE_IMPRESSION_REGEX =
  /^(?:\[.*\]|(?:please\s+)?see\s+(?:the\s+)?(?:findings(?:\s+above)?|above|body|report)\.?|voir\s+(?:ci-dessus|les\s+constatations(?:\s+ci-dessus)?|constatations|rapport)\.?|pending\.?|none\.?|n\/a\.?)$/i;

export function isUrgentCase(study: QuizCase): boolean {
  if (NON_URGENT_CASE_IDS.has(study.id)) return false;
  if (study.criticalErrors && study.criticalErrors.length > 0) return true;
  return /emergency|acute|dissection|embolism|volvulus|hemorrhage|pneumothorax|pneumoperitoneum|cholecystitis|dvt|fast|obstruction|fracture|hydrocephalus|sarcoma|pancreatitis|diverticulitis/i.test(
    study.sourceDiagnosis,
  );
}

function extractImpressionBlock(draft: string): string {
  const match = draft.match(/(?:^|\n)\s*(?:IMPRESSION|CONCLUSION)\s*:?\s*\n?([\s\S]*)$/i);
  if (!match) return '';
  // Stop if another top-level heading appears later (e.g. RECOMMENDATIONS / LIMITATIONS)
  const rest = match[1].trim();
  const nextHeading = rest.search(/\n\s*(?:RECOMMENDATIONS|RECOMMANDATIONS|LIMITATIONS|LIMITES|TECHNIQUE|FINDINGS|CONSTATATIONS)\s*:?/i);
  return (nextHeading >= 0 ? rest.slice(0, nextHeading) : rest).trim();
}

export function evaluateReportCraft(
  study: QuizCase,
  draft: string,
  language: InterfaceLanguage = 'en',
): ReportCraftAssessment {
  const isFr = language === 'fr';
  const trimmed = draft.trim();
  const normalized = normalizeForAudit(trimmed);
  const urgent = isUrgentCase(study);
  const impressionText = extractImpressionBlock(trimmed);
  const impressionWords = impressionText ? impressionText.split(/\s+/).filter(Boolean).length : 0;

  // 1. Actionable Impression First / Clear Primary Takeaway
  const hasActionableImpression =
    impressionText.length >= 10 &&
    impressionWords >= 2 &&
    impressionWords <= 110 &&
    !NON_ACTIONABLE_IMPRESSION_REGEX.test(impressionText);

  const impressionCheck: ReportCraftCheck = {
    id: 'actionable-impression',
    title: isFr ? 'Conclusion claire et exploitable' : 'Actionable Impression First',
    status: hasActionableImpression ? 'pass' : 'improve',
    detail: hasActionableImpression
      ? isFr
        ? 'La section CONCLUSION est présente, concise et répond directement à la question clinique.'
        : 'IMPRESSION section is present, focused, and leads with a clear clinical answer.'
      : impressionText.length === 0
        ? isFr
          ? 'Ajoutez une section « CONCLUSION : » explicite résumant d’abord le diagnostic principal et la priorité.'
          : 'Add an explicit "IMPRESSION:" section that leads directly with your primary conclusion.'
        : impressionWords > 110
          ? isFr
            ? 'Votre conclusion est longue (> 110 mots) — synthétisez-la en 1 à 3 points numérotés orientés vers l’action.'
            : 'Your impression is verbose (>110 words) — tighten it into 1–3 concise, action-oriented points.'
          : isFr
            ? 'Précisez davantage la conclusion afin que le clinicien puisse agir immédiatement.'
            : 'Make the impression more specific so the referring clinician can act immediately.',
  };

  // 2. Critical Pertinent Negatives Included
  const hasPertinentNegatives = PERTINENT_NEGATIVE_REGEX.test(normalized);
  const negativesCheck: ReportCraftCheck = {
    id: 'pertinent-negatives',
    title: isFr ? 'Négatifs pertinents essentiels inclus' : 'Critical Pertinent Negatives Included',
    status: hasPertinentNegatives ? 'pass' : 'improve',
    detail: hasPertinentNegatives
      ? isFr
        ? 'Votre brouillon documente explicitement des exclusions clés (p. ex. absence de complication, d’air libre ou d’anomalie aiguë).'
        : 'Your draft explicitly documents key pertinent negatives (e.g., absence of complications, free air, or acute injury).'
      : isFr
        ? 'Ajoutez les négatifs pertinents attendus (ex. : absence de pneumopéritoine, de déviation médiane, de surcharge du VD ou d’anomalie aiguë).'
        : 'Explicitly document key pertinent negatives (e.g., no perforation/free air, no midline shift, no RV strain, or no acute osseous injury).',
  };

  // 3. Absence of Vague Defensive Hedging
  const foundHedges = HEDGING_PATTERNS.filter((p) => p.regex.test(normalized)).map((p) => p.label);
  const noHedging = foundHedges.length === 0 && trimmed.length > 0;
  const hedgingCheck: ReportCraftCheck = {
    id: 'no-defensive-hedging',
    title: isFr ? 'Langage clair sans réserves défensives' : 'Absence of Vague Defensive Hedging',
    status: noHedging ? 'pass' : 'improve',
    detail: noHedging
      ? isFr
        ? 'Formulation franche et professionnelle, sans formules défensives vagues (« ne peut être exclu », « corrélation clinique »).'
        : 'Crisp, decisive wording without vague defensive hedging ("cannot exclude", "correlate clinically").'
      : foundHedges.length > 0
        ? isFr
          ? `Formule(s) défensive(s) détectée(s) : ${foundHedges.join(', ')}. Privilégiez un engagement diagnostique clair ou une recommandation précise.`
          : `Defensive hedging detected: ${foundHedges.join(', ')}. Replace vague caveats with clear diagnostic commitment or a specific next step.`
        : isFr
          ? 'Rédigez un brouillon structuré avant d’évaluer la clarté rédactionnelle.'
          : 'Enter a structured report draft to evaluate communication clarity.',
  };

  // 4. Closed-Loop STAT Communication Wording (on Urgent Cases)
  let statCheck: ReportCraftCheck;
  if (!urgent) {
    statCheck = {
      id: 'closed-loop-stat',
      title: isFr ? 'Communication STAT en boucle fermée' : 'Closed-Loop STAT Communication Wording',
      status: 'na',
      detail: isFr
        ? 'Non requis pour cet examen normal ou non urgent — réserver les alertes STAT aux vraies urgences évite la fatigue d’alarme.'
        : 'Not required on a routine/normal study — reserving STAT alerts for true critical findings prevents alarm fatigue.',
    };
  } else {
    const statAuditText = normalized.replace(NEGATED_URGENCY_REGEX, ' ');
    const hasStatWording = CLOSED_LOOP_STAT_REGEX.test(statAuditText);
    statCheck = {
      id: 'closed-loop-stat',
      title: isFr ? 'Communication STAT en boucle fermée' : 'Closed-Loop STAT Communication Wording',
      status: hasStatWording ? 'pass' : 'improve',
      detail: hasStatWording
        ? isFr
          ? 'Urgence et communication clinique directe bien formulées (conforme aux normes CAR de résultats critiques).'
          : 'Urgency and direct closed-loop clinical communication are explicitly addressed (aligned with CAR/ACR critical results standards).'
        : isFr
          ? 'Cas urgent : précisez la communication directe (p. ex. « Résultat critique communiqué directement à l’équipe d’urgence / chirurgie à [heure] »).'
          : 'Urgent case: add closed-loop communication wording (e.g., "Critical finding communicated directly to the ED / surgical team at [time]").',
    };
  }

  const checks: ReportCraftCheck[] = [impressionCheck, negativesCheck, hedgingCheck, statCheck];
  const applicable = checks.filter((c) => c.status !== 'na');
  const passedCount = applicable.filter((c) => c.status === 'pass').length;
  const score = applicable.length > 0 ? Math.round((passedCount / applicable.length) * 100) : 100;

  return {
    score,
    passedCount,
    applicableCount: applicable.length,
    isUrgentCase: urgent,
    checks,
  };
}
