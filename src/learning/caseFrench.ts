import type { InterfaceLanguage } from '../i18n/I18nContext';

export const caseTitlesFr: Record<string, string> = {
  'ct-001': 'Angio-TDM thoracique · Dyspnée aiguë et tachycardie',
  'ct-002': 'TDM abdomen/pelvis · Douleur FID (recherche secondaire)',
  'ct-003': 'TDM cérébrale (+C) · Céphalées progressives et diplopie',
  'ct-004': 'TDM abdominale · Vomissements incoercibles et aérobilie',
  'ct-005': 'TDM abdomen/pelvis · Distension abdominale majeure et arrêt des matières',
  'ct-006': 'TDM abdominale · Douleur FID mimant une appendicite',
  'ct-007': 'TDM abdominale · Aérobilie, calcul ectopique et ischémie digestive',
  'ct-008': 'TDM abdominale · Masse surrénalienne fortuite bien limitée',
  'ct-009': 'TDM cérébrale (non injectée) · Syndrome extrapyramidal chronique',
  'ct-010': 'Angio-TDM thoracique · Dysphagie / variante vasculaire médiastinale',
  'ct-011': 'TDM abdomen/pelvis · Témoin normal (douleur abdominale aspécifique)',
  'ct-012': 'TDM cérébrale (non injectée) · Chute chez un patient anticoagulé',
  'ct-013': 'TDM cérébrale (non injectée) · Dégradation neurologique post-chute',
  'ct-014': 'TDM cérébrale (non injectée) · Céphalée « en coup de tonnerre »',
  'ct-015': 'Angio-TDM thoracique · Douleur thoracique déchirante dorsale',
  'ct-016': 'TDM abdomen/pelvis · Douleur FIG, fièvre et défense péritonéale',
  'ct-017': 'TDM abdominale · Douleur épigastrique sévère transfixiante',
  'mri-001': 'IRM cérébrale (sagittal T1+C) · Ataxie et vomissements matinaux',
  'mri-002': 'IRM du genou (sagittal DP FS) · Blocage aigu du genou en torsion',
  'mri-003': 'IRM cérébrale (FLAIR + T1+C) · Tumeur du quatrième ventricule',
  'mri-004': 'IRM cuisse (coronal STIR) · Masse profonde croissante des tissus mous',
  'mri-005': 'IRM creux poplité (axial T2) · Claudication chez un sujet jeune',
  'us-001': 'Échographie HCD · Douleur postprandiale et fièvre',
  'us-002': 'Échographie rénale · Colique néphrétique aiguë',
  'us-003': 'Échographie HCD / FAST · Traumatisme abdominal fermé',
  'us-004': 'Échographie veineuse · Œdème unilatéral aigu du membre inférieur',
  'us-005': 'Échographie thyroïdienne · Nodule cervical palpable et kyste',
  'xr-001': 'Radiographie épaule 01 · Traumatisme aigu et impotence',
  'xr-002': 'Radiographie thorax 02 · Douleur thoracique pleurale aiguë',
  'xr-003': 'Radiographie thorax 03 · Dépistage normal de référence',
  'xr-004': 'Radiographie thorax 04 · Toux fébrile et consolidation focale',
  'xr-005': 'Radiographie abdomen/thorax 05 · Douleur abdominale subite en coup de poignard',
  'xr-006': 'Radiographie abdomen 06 · Distension et vomissements bilieux',
  'xr-007': 'Radiographie bassin/hanche 07 · Chute chez la personne âgée',
  'xr-008': 'Radiographie thorax 08 · Dyspnée aiguë et orthopnée',
};

export function getLocalizedCaseTitle(caseId: string, fallbackTitle: string, language: InterfaceLanguage): string {
  if (language !== 'fr') return fallbackTitle;
  return caseTitlesFr[caseId] ?? fallbackTitle;
}

export function translateReportBlock(
  report: string,
  language: InterfaceLanguage,
  translateClinical: (s: string) => string,
): string {
  if (language !== 'fr' || !report.trim()) return report;
  const headingMap: Record<string, string> = {
    'INDICATION:': 'INDICATION :',
    'TECHNIQUE:': 'TECHNIQUE :',
    'FINDINGS:': 'CONSTATATIONS :',
    'IMPRESSION:': 'CONCLUSION :',
    'RECOMMENDATIONS:': 'RECOMMANDATIONS :',
    'LIMITATIONS:': 'LIMITES :',
  };

  return report
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (headingMap[trimmed]) return headingMap[trimmed];
      return translateClinical(trimmed);
    })
    .join('\n');
}
