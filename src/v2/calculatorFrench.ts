import type { InterfaceLanguage } from '../i18n/I18nContext';
import type { CalculatorDefinition, CalculatorResult, CalculatorValueMap } from '../radrep/types';

const CALC_EXACT_FR: Record<string, string> = {
  // Names
  'RV/LV ratio calculator': 'Calculateur du rapport VD/VG',
  'ASPECTS calculator': 'Calculateur ASPECTS',
  'Simplified Fleischner pulmonary nodule assistant': 'Assistant simplifié de Fleischner (nodule pulmonaire)',
  'Adrenal washout calculator': 'Calculateur de lavage surrénalien (washout)',
  'Simplified Bosniak renal cyst helper': 'Assistant simplifié Bosniak (kyste rénal)',
  'Simplified TI-RADS thyroid nodule helper': 'Assistant simplifié ACR TI-RADS (nodule thyroïdien)',
  'RECIST 1.1 measurement tracker': 'Suivi des mesures RECIST 1.1',

  // Descriptions
  'Calculate RV/LV ratio from user-entered RV and LV diameters.':
    'Calcule le rapport VD/VG à partir des diamètres ventriculaires droit et gauche mesurés.',
  'Select involved ASPECTS regions and generate report-ready stroke language.':
    'Sélectionnez les territoires ASPECTS atteints pour générer une formulation prête pour le compte rendu d’AVC.',
  'Generate simplified prototype pulmonary nodule follow-up language with applicability warnings.':
    'Génère une formulation simplifiée de suivi de nodule pulmonaire (Fleischner) avec rappels d’applicabilité.',
  'Compute absolute and relative adrenal washout from HU measurements.':
    'Calcule le lavage surrénalien absolu et relatif à partir des densités en unités Hounsfield (UH).',
  'Structure renal cystic lesion features and generate a simplified Bosniak suggestion.':
    'Structure les caractéristiques d’une lésion kystique rénale et suggère une catégorie Bosniak simplifiée.',
  'ACR TI-RADS-style point interface with report-ready category language.':
    'Grille de points de type ACR TI-RADS avec formulation de catégorie prête pour le compte rendu.',
  'Track up to five target lesion measurements and generate a simplified response category.':
    'Suit jusqu’à cinq lésions cibles et génère une catégorie de réponse simplifiée selon RECIST 1.1.',

  // Applicability warnings
  'Fleischner guidance may not apply to patients <35, known cancer, or immunocompromised patients.':
    'Les critères de Fleischner peuvent ne pas s’appliquer aux patients < 35 ans, atteints d’un cancer connu ou immunodéprimés.',

  // Field labels & placeholders
  'RV diameter (mm)': 'Diamètre du VD (mm)',
  'LV diameter (mm)': 'Diamètre du VG (mm)',
  Side: 'Côté',
  'Involved regions': 'Territoires atteints',
  'Patient age': 'Âge du patient',
  'Known cancer?': 'Cancer connu ?',
  'Immunocompromised?': 'Immunodéprimé ?',
  'Nodule type': 'Type de nodule',
  'Number of nodules': 'Nombre de nodules',
  'Size (mm)': 'Taille (mm)',
  Location: 'Localisation',
  'e.g. right upper lobe': 'ex. : lobe supérieur droit',
  Morphology: 'Morphologie',
  Risk: 'Risque clinique',
  'Noncontrast HU': 'Densité sans contraste (UH)',
  'Portal venous/enhanced HU': 'Densité portale / injectée (UH)',
  'Delayed HU': 'Densité tardive à 15 min (UH)',
  'Simple cyst features?': 'Critères de kyste simple ?',
  Septa: 'Septa',
  'Wall/septal thickening': 'Épaississement pariétal / septal',
  Calcification: 'Calcification',
  Enhancement: 'Rehaussement',
  'Nodular enhancing component?': 'Composante nodulaire rehaussée ?',
  Composition: 'Composition',
  Echogenicity: 'Échogénicité',
  Shape: 'Forme',
  Margin: 'Contours',
  'Echogenic foci': 'Foyers échogènes',
  'Size (cm)': 'Taille (cm)',
  'Target lesions': 'Lésions cibles',

  // Options
  Right: 'Droit',
  Left: 'Gauche',
  Caudate: 'Noyau caudé',
  Lentiform: 'Noyau lenticulaire',
  'Internal capsule': 'Capsule interne',
  Insula: 'Insula',
  No: 'Non',
  Yes: 'Oui',
  Solid: 'Solide',
  'Subsolid ground-glass': 'Sous-solide en verre dépoli',
  'Part-solid': 'Mixte (partiellement solide)',
  Solitary: 'Solitaire',
  Multiple: 'Multiples',
  Smooth: 'Réguliers / lisses',
  Irregular: 'Irréguliers',
  Spiculated: 'Spiculés',
  'Calcified benign pattern': 'Calcification d’allure bénigne',
  'Low risk': 'Risque faible',
  'High risk': 'Risque élevé',
  None: 'Aucun',
  Few: 'Peu nombreux',
  Thin: 'Fin',
  'Minimally thickened': 'Minimalement épaissi',
  'Thick irregular': 'Épais et irrégulier',
  'Thick/nodular': 'Épaisse / nodulaire',
  Perceived: 'Perçu',
  Measurable: 'Mesurable',
  'Cystic/almost completely cystic': 'Kystique ou presque entièrement kystique',
  Spongiform: 'Spongiforme',
  'Mixed cystic and solid': 'Mixte kystique et solide',
  'Solid/almost completely solid': 'Solide ou presque entièrement solide',
  Anechoic: 'Anéchogène',
  'Iso/hyperechoic': 'Isoéchogène ou hyperéchogène',
  Hypoechoic: 'Hypoéchogène',
  'Very hypoechoic': 'Très hypoéchogène',
  'Wider-than-tall': 'Plus large que haut',
  'Taller-than-wide': 'Plus haut que large',
  'Ill-defined': 'Mal délimités',
  'Lobulated/irregular': 'Lobulés ou irréguliers',
  'Extrathyroidal extension': 'Extension extrathyroïdienne',
  'Comet-tail artifact': 'Artéfact en queue de comète',
  Macrocalcifications: 'Macrocalcifications',
  'Peripheral calcifications': 'Calcifications périphériques',
  'Punctate echogenic foci': 'Foyers échogènes punctiformes',

  // Modalities & Body systems
  CT: 'TDM',
  MRI: 'IRM',
  Ultrasound: 'Échographie',
  Multimodality: 'Multimodalité',
  Chest: 'Thorax',
  Neuro: 'Neurologie',
  'Abdomen/Pelvis': 'Abdomen / Pelvis',
  GU: 'Génito-urinaire',
  Oncology: 'Oncologie',
};

const ASPECTS_REGION_FR: Record<string, string> = {
  Caudate: 'noyau caudé',
  Lentiform: 'noyau lenticulaire',
  'Internal capsule': 'capsule interne',
  Insula: 'insula',
  M1: 'M1',
  M2: 'M2',
  M3: 'M3',
  M4: 'M4',
  M5: 'M5',
  M6: 'M6',
};

const FLEISCHNER_TYPE_FR: Record<string, string> = {
  solid: 'solide',
  'subsolid ground-glass': 'en verre dépoli',
  'part-solid': 'mixte (partiellement solide)',
};

const FLEISCHNER_MORPH_FR: Record<string, string> = {
  smooth: 'régulière',
  irregular: 'irrégulière',
  spiculated: 'spiculée',
  'calcified benign pattern': 'calcifiée d’allure bénigne',
};

function numVal(values: CalculatorValueMap, key: string): number | null {
  const raw = values[key];
  const n = typeof raw === 'string' ? Number.parseFloat(raw) : Number.NaN;
  return Number.isFinite(n) ? n : null;
}

function strVal(values: CalculatorValueMap, key: string): string {
  const raw = values[key];
  return typeof raw === 'string' ? raw : '';
}

function fmt(value: number, digits = 1): string {
  return value.toFixed(digits).replace(/\.0$/, '');
}

export function translateCalculatorText(
  text: string,
  language: InterfaceLanguage,
  fallback: (value: string) => string,
): string {
  if (language !== 'fr') return text;
  return CALC_EXACT_FR[text] ?? fallback(text);
}

export function localizeCalculatorResult(
  calc: CalculatorDefinition,
  values: CalculatorValueMap,
  result: CalculatorResult | null,
  language: InterfaceLanguage,
  fallback: (value: string) => string,
): CalculatorResult | null {
  if (!result) return null;
  if (language !== 'fr') return result;

  switch (calc.id) {
    case 'rv-lv-ratio': {
      const rv = numVal(values, 'rvDiameterMm');
      const lv = numVal(values, 'lvDiameterMm');
      if (rv === null || lv === null || rv <= 0 || lv <= 0) {
        return {
          summary: 'Saisissez les diamètres du VD et du VG pour calculer le rapport.',
          sentence: 'Le rapport VD/VG ne peut être calculé à partir des mesures saisies.',
        };
      }
      const ratio = rv / lv;
      const strain = ratio > 1 ? 'avec' : 'sans';
      return {
        summary: `Rapport VD/VG : ${ratio.toFixed(2)}`,
        sentence: `Le rapport VD/VG est de ${ratio.toFixed(2)}, ${strain} signe tomodensitométrique de surcharge ventriculaire droite dans le contexte clinique approprié.`,
      };
    }

    case 'aspects': {
      const regions = Array.isArray(values.regions) ? (values.regions as string[]) : [];
      const score = Math.max(0, 10 - regions.length);
      const side = strVal(values, 'side') === 'left' ? 'gauche' : 'droit';
      if (regions.length === 0) {
        return {
          summary: 'Score ASPECTS : 10',
          sentence: 'Score ASPECTS de 10/10, si cliniquement applicable.',
        };
      }
      const frRegions = regions.map((r) => ASPECTS_REGION_FR[r] ?? r).join(', ');
      return {
        summary: `Score ASPECTS : ${score}`,
        sentence: `Score ASPECTS estimé à ${score}/10 avec signes ischémiques précoces dans le territoire sylvien ${side} (${frRegions}).`,
      };
    }

    case 'fleischner': {
      const count = strVal(values, 'numberOfNodules') === 'multiple' ? 'Nodules pulmonaires multiples' : 'Nodule pulmonaire solitaire';
      const nType = FLEISCHNER_TYPE_FR[strVal(values, 'noduleType') || 'solid'] ?? 'solide';
      const size = numVal(values, 'sizeMm');
      const sizeStr = size !== null ? `${fmt(size)} mm` : 'de taille non précisée';
      const loc = strVal(values, 'location').trim() || 'la localisation précisée';
      const morph = FLEISCHNER_MORPH_FR[strVal(values, 'morphology') || 'smooth'] ?? 'régulière';
      const risk = strVal(values, 'patientRisk') === 'high risk' ? 'risque élevé' : 'risque faible';
      const age = numVal(values, 'patientAge');
      const excluded =
        (age !== null && age < 35) ||
        strVal(values, 'knownMalignancy') === 'yes' ||
        strVal(values, 'immunocompromised') === 'yes';

      let guidance: string;
      if (excluded) {
        guidance =
          'Les critères de Fleischner peuvent ne pas s’appliquer (âge < 35 ans, néoplasie connue ou immunosuppression); adapter le suivi au contexte clinique.';
      } else if (size === null) {
        guidance = 'Saisissez la taille du nodule (en mm) pour générer une suggestion simplifiée de suivi.';
      } else if (size < 6) {
        guidance =
          risk === 'risque élevé'
            ? 'Pour un nodule < 6 mm chez un patient à risque élevé, une TDM de contrôle optionnelle à 12 mois peut être discutée selon la morphologie.'
            : 'Pour un nodule solide < 6 mm chez un patient à risque faible, aucun suivi systématique n’est habituellement requis selon Fleischner.';
      } else if (size <= 8) {
        guidance =
          'Pour un nodule de 6 à 8 mm, un contrôle TDM à 6–12 mois (puis à 18–24 mois selon le risque et le nombre de nodules) est habituellement envisagé.';
      } else {
        guidance =
          'Pour un nodule > 8 mm, envisager un contrôle TDM à 3 mois, une TEP-TDM ou un prélèvement tissulaire selon le profil de risque.';
      }

      return {
        summary: 'Formulation Fleischner simplifiée prête',
        sentence: `${count} (${nType}) mesurant ${sizeStr} dans ${loc}, de morphologie ${morph} (${risk}). ${guidance} Vérifier l’applicabilité des critères officiels de Fleischner.`,
        warning:
          'Les critères de Fleischner peuvent ne pas s’appliquer aux patients < 35 ans, atteints d’un cancer connu ou immunodéprimés.',
      };
    }

    case 'adrenal-washout': {
      const nc = numVal(values, 'noncontrastHu');
      const enh = numVal(values, 'enhancedHu');
      const del = numVal(values, 'delayedHu');
      if (nc === null || enh === null || del === null || enh === nc || enh === 0) {
        return {
          summary: 'Saisissez des valeurs UH valides sans contraste, injectée et tardive.',
          sentence: 'Le lavage surrénalien ne peut être calculé à partir des densités UH saisies.',
          warning: 'Le calcul de lavage exige une chronologie de phases adéquate et une vérification par le radiologiste.',
        };
      }
      const abs = ((enh - del) / (enh - nc)) * 100;
      const rel = ((enh - del) / enh) * 100;
      const compatible = abs >= 60 || rel >= 40;
      return {
        summary: `Lavage absolu ${fmt(abs)} % ; lavage relatif ${fmt(rel)} %.`,
        sentence: `Lavage surrénalien : absolu ${fmt(abs)} %, relatif ${fmt(rel)} %. Profil ${
          compatible ? 'compatible' : 'non formellement compatible'
        } avec un adénome surrénalien selon les seuils usuels, à confirmer par le radiologiste.`,
        warning: 'Seuils usuels : un lavage absolu >= 60 % ou relatif >= 40 % à 15 min oriente vers un adénome bénin.',
      };
    }

    case 'bosniak': {
      const catMatch = result.summary.match(/Bosniak suggestion:\s*(\S+)/i);
      const cat = catMatch?.[1] ?? 'IIF';
      return {
        summary: `Catégorie Bosniak suggérée (simplifiée) : ${cat}`,
        sentence: `Les caractéristiques de la lésion kystique rénale orientent vers une catégorie Bosniak ${cat} selon cet outil simplifié; la classification définitive requiert la validation du radiologiste.`,
        warning:
          'Cet outil simplifié ne remplace pas la classification Bosniak v2019 complète ni l’évaluation directe du rehaussement et de la morphologie.',
      };
    }

    case 'tirads': {
      const match = result.summary.match(/(\d+)\s+points,\s*(TR\d)/i);
      const pts = match?.[1] ?? '0';
      const tr = match?.[2] ?? 'TR1';
      const size = strVal(values, 'sizeCm').trim();
      const sizePhrase = size ? `${size} cm` : 'une taille non précisée';
      return {
        summary: `${pts} points, ${tr}`,
        sentence: `Nodule thyroïdien mesurant ${sizePhrase} totalisant ${pts} points, correspondant à la catégorie ${tr} selon cette grille simplifiée. Les indications de suivi ou de cytoponction doivent être vérifiées selon les critères ACR TI-RADS en vigueur.`,
        warning:
          'Pointage simplifié uniquement; confirmer avec les critères officiels ACR TI-RADS et les pratiques locales.',
      };
    }

    case 'recist': {
      let baseline = 0;
      let current = 0;
      let count = 0;
      for (let i = 1; i <= 5; i += 1) {
        const b = numVal(values, `lesion${i}Baseline`);
        const c = numVal(values, `lesion${i}Current`);
        if (b !== null || c !== null) {
          count += 1;
          baseline += b ?? 0;
          current += c ?? 0;
        }
      }
      if (count === 0 || baseline <= 0) {
        return {
          summary: 'Saisissez au moins une mesure initiale et actuelle d’une lésion cible.',
          sentence: 'La variation RECIST des lésions cibles ne peut être calculée à partir des mesures saisies.',
          warning: 'Ce calculateur de base n’évalue pas les lésions non cibles ni l’apparition de nouvelles lésions.',
        };
      }
      const pct = ((current - baseline) / baseline) * 100;
      const absInc = current - baseline;
      const cat = current === 0 ? 'RC (CR)' : pct <= -30 ? 'RP (PR)' : pct >= 20 && absInc >= 5 ? 'MP (PD)' : 'MS (SD)';
      return {
        summary: `Somme de ${fmt(baseline)} mm à ${fmt(current)} mm (${fmt(pct)} %). ${cat}.`,
        sentence: `La somme des lésions cibles est passée de ${fmt(baseline)} mm à ${fmt(current)} mm (${fmt(
          pct,
        )} %), compatible avec une réponse ${cat} selon une logique RECIST 1.1 simplifiée, à confirmer.`,
        warning:
          'Logique RECIST 1.1 simplifiée; vérifier la sélection des lésions cibles, les lésions non cibles et les nouvelles lésions.',
      };
    }

    default:
      return {
        summary: fallback(result.summary),
        sentence: fallback(result.sentence),
        warning: result.warning ? fallback(result.warning) : undefined,
      };
  }
}
