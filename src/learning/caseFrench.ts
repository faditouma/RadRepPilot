import type { InterfaceLanguage } from '../i18n/I18nContext';
import { caseLibraryStringsFr } from './caseFrenchLibrary';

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

/**
 * Exact idiomatic Canadian medical French translations for Case Studio questions,
 * options, vignettes, series labels, rubrics, hints, critical errors, and draft sentences
 * (eliminating Franglais word-by-word fallbacks on Night-Float and flagship cases).
 */
export const caseStringsFr: Record<string, string> = {
  // Series / View labels
  'Axial CTPA (23 slices)': 'Angio-TDM axiale (23 coupes)',
  'Axial CT Abdomen/Pelvis (28 slices)': 'TDM axiale abdomen/pelvis (28 coupes)',
  'Coronal CT Abdomen/Pelvis (28 slices)': 'TDM coronale abdomen/pelvis (28 coupes)',
  'Coronal CT Head +C (26 slices)': 'TDM cérébrale coronale +C (26 coupes)',
  'Axial CT Abdomen (26 slices)': 'TDM abdominale axiale (26 coupes)',
  'Axial CT Abdomen (28 slices)': 'TDM abdominale axiale (28 coupes)',
  'Coronal CT PV (12 slices)': 'TDM coronale porte-veineuse (12 coupes)',
  'Axial Non-Con CT Head (26 slices)': 'TDM cérébrale axiale sans contraste (26 coupes)',
  'Axial CTA Arch (14 slices)': 'Angio-TDM axiale crosse aortique (14 coupes)',
  'Sagittal T1+C MRI Brain (29 slices)': 'IRM cérébrale sagittale T1+C (29 coupes)',
  'Sagittal PD-FS MRI Knee (24 slices)': 'IRM genou sagittale DP-FS (24 coupes)',
  'Axial FLAIR (23 slices)': 'IRM axiale FLAIR (23 coupes)',
  'Coronal STIR Thigh (17 slices)': 'IRM cuisse coronale STIR (17 coupes)',
  'Axial T2 Popliteal (25 slices)': 'IRM poplitée axiale T2 (25 coupes)',
  'Axial CTPA Stack': 'Série angio-TDM axiale',
  'Axial CT Stack': 'Série TDM axiale',
  'Coronal CT Stack': 'Série TDM coronale',
  PA: 'Incidence PA',
  Lateral: 'Profil',

  // ct-001 (Saddle PE)
  'Saddle pulmonary embolism': 'Embolie pulmonaire en selle',
  'Acute dyspnea, pleuritic chest pain, and tachycardia. Scroll through the axial CT pulmonary angiogram (23 slices) to evaluate the central pulmonary arteries and cardiac chambers.':
    'Dyspnée aiguë, douleur thoracique pleurale et tachycardie. Défilez la série axiale d’angio-TDM pulmonaire (23 coupes) pour évaluer les artères pulmonaires centrales et les cavités cardiaques.',
  'Is pulmonary embolism present on this CTPA stack?':
    'Y a-t-il une embolie pulmonaire sur cette série d’angio-TDM thoracique ?',
  'Yes — large central saddle embolus straddling the pulmonary artery bifurcation':
    'Oui — volumineux thrombus central en selle chevauchant la bifurcation de l’artère pulmonaire',
  'Isolated peripheral subsegmental PE only': 'Embolie pulmonaire sous-segmentaire périphérique isolée seulement',
  'No pulmonary embolism identified': 'Aucune embolie pulmonaire identifiée',
  'Uncertain / limited opacification': 'Incertain / opacification sous-optimale',
  'Describe laterality and proximal extent:': 'Décrivez la latéralité et l’extension proximale :',
  'Bilateral central (main pulmonary artery bifurcation into right & left pulmonary arteries)':
    'Centrale bilatérale (bifurcation du tronc pulmonaire vers les artères pulmonaires droite et gauche)',
  'Unilateral right lobar branch only': 'Branche lobaire droite unilatérale seulement',
  'No filling defect': 'Aucun défaut de remplissage',
  'What action belongs in the Impression / workflow on call?':
    'Quelle mention prioritaire appartient à la conclusion et à la conduite de garde ?',
  'Acute bilateral saddle pulmonary embolism — assess for right-heart strain & urgent clinical communication':
    'Embolie pulmonaire bilatérale en selle aiguë — évaluer la surcharge du VD et effectuer un appel clinique urgent',
  'Routine non-urgent incidental finding': 'Constatation fortuite non urgente de routine',
  'Negative CTPA': 'Angio-TDM thoracique négative',
  'Identify central saddle pulmonary embolism': 'Identifier l’embolie pulmonaire centrale en selle',
  'A large hypodense filling defect straddles the main pulmonary artery bifurcation and extends bilaterally into the right and left main pulmonary arteries.':
    'Un volumineux défaut de remplissage hypodense chevauche la bifurcation du tronc pulmonaire et s’étend bilatéralement dans les artères pulmonaires droite et gauche.',
  'Large acute saddle pulmonary embolus extending into the right and left main pulmonary arteries.':
    'Volumineux thrombus pulmonaire aigu en selle s’étendant dans les artères pulmonaires principales droite et gauche.',
  'Assess right-heart strain & flag urgent communication':
    'Évaluer la surcharge ventriculaire droite et signaler la communication urgente',
  'Central/saddle PE carries high risk of hemodynamic decompensation; explicitly evaluate RV/LV enlargement and perform closed-loop urgent communication.':
    'L’embolie pulmonaire centrale en selle comporte un risque élevé de décompensation hémodynamique; évaluer explicitement le rapport VD/VG et communiquer en boucle fermée sans délai.',
  'Acute saddle pulmonary embolism. Correlate for right-heart strain and hemodynamic stability; urgent direct communication performed.':
    'Embolie pulmonaire aiguë en selle. Corréler pour surcharge du VD et stabilité hémodynamique; communication directe urgente effectuée.',
  'Can’t-miss life-threatening emergency: missed central saddle pulmonary embolism.':
    'Urgence vitale à ne pas manquer : embolie pulmonaire centrale en selle manquée.',
  'Scroll through slices 5 to 14 at the level of the main pulmonary artery bifurcation (just below the aortic arch).':
    'Défilez les coupes 5 à 14 à la hauteur de la bifurcation de l’artère pulmonaire (juste sous la crosse aortique).',
  'Look for a large low-attenuation filling defect straddling the bifurcation into both the right and left main pulmonary arteries (classic saddle embolus).':
    'Recherchez un volumineux défaut de remplissage hypodense à cheval sur la bifurcation vers les artères pulmonaires droite et gauche (thrombus en selle).',
  'On every positive CTPA, check the RV/LV ratio, interventricular septal bowing, and IVC contrast reflux, and communicate immediately.':
    'Sur toute angio-TDM positive, vérifiez le rapport VD/VG, le bombement septal et le reflux dans la VCI, puis appelez immédiatement l’équipe traitante.',
  'CT pulmonary angiogram (selected axial mediastinal-window stack).':
    'Angio-TDM thoracique (série axiale sélectionnée en fenêtre médiastinale).',
  'A large low-attenuation saddle embolus straddles the main pulmonary artery bifurcation with bilateral extension into the right and left main and lobar pulmonary arteries. Assess cardiac chambers and full lung windows on complete dataset.':
    'Volumineux thrombus hypodense en selle chevauchant la bifurcation du tronc pulmonaire avec extension bilatérale dans les artères pulmonaires principales et lobaires. Évaluer les cavités cardiaques et la fenêtre parenchymateuse sur l’examen complet.',
  'Acute large saddle pulmonary embolism with bilateral central pulmonary arterial involvement. Urgent direct clinical communication is indicated to guide immediate management and right-heart strain correlation.':
    'Volumineuse embolie pulmonaire aiguë en selle avec atteinte centrale bilatérale. Communication clinique directe urgente indiquée pour guider la prise en charge immédiate et évaluer la surcharge ventriculaire droite.',
  'A large saddle pulmonary embolus straddles the main pulmonary artery bifurcation with extension into the right and left main pulmonary arteries.':
    'Volumineux thrombus en selle chevauchant la bifurcation du tronc pulmonaire avec extension bilatérale dans les artères pulmonaires droite et gauche.',
  'Isolated subsegmental pulmonary embolism is present.': 'Embolie pulmonaire sous-segmentaire isolée.',
  'No pulmonary embolism is identified.': 'Aucune embolie pulmonaire identifiée.',
  'Evaluation for pulmonary embolism is uncertain.': 'L’évaluation pour embolie pulmonaire demeure incertaine.',
  'Bilateral central thrombus extends across the main pulmonary artery bifurcation into the right and left main and lobar branches.':
    'Thrombus central bilatéral franchissant la bifurcation du tronc pulmonaire vers les branches principales et lobaires droite et gauche.',
  'Thrombus is isolated to the right lobar pulmonary artery.':
    'Thrombus isolé à l’artère pulmonaire lobaire droite.',
  'No intraluminal filling defect.': 'Aucun défaut de remplissage endoluminal.',
  'Acute large saddle pulmonary embolism with bilateral central extension. Assess hemodynamic stability and right-heart strain; urgent direct communication with the treating team is indicated.':
    'Volumineuse embolie pulmonaire aiguë en selle à extension centrale bilatérale. Évaluer la stabilité hémodynamique et la surcharge du VD; communication directe urgente avec l’équipe traitante indiquée.',
  'Incidental non-urgent finding.': 'Constatation fortuite non urgente.',
  'No acute pulmonary embolism.': 'Aucune embolie pulmonaire aiguë.',

  // ct-002 (Appendicitis + Horseshoe kidney)
  'Acute appendicitis with incidental horseshoe kidney':
    'Appendicite aiguë avec rein en fer à cheval fortuit',
  'Right lower quadrant pain and fever. Scroll through the full axial CT abdomen/pelvis stack (28 slices) — catch BOTH the acute surgical cause AND the notable congenital renal variant.':
    'Douleur en fosse iliaque droite et fièvre. Défilez toute la série axiale de TDM abdomino-pelvienne (28 coupes) afin d’identifier la cause chirurgicale aiguë ET la variante congénitale rénale.',
  'What acute inflammatory finding is present in the right lower quadrant?':
    'Quelle anomalie inflammatoire aiguë observez-vous en fosse iliaque droite ?',
  'Dilated, thickened appendix with periappendiceal inflammatory stranding (acute appendicitis)':
    'Appendice dilaté à paroi épaissie avec infiltration inflammatoire péri-appendiculaire (appendicite aiguë)',
  'Normal appendix without RLQ inflammation': 'Appendice normal sans inflammation en FID',
  Uncertain: 'Incertain',
  'Satisfaction-of-search check: What congenital renal anomaly is visible in the mid-abdomen?':
    'Vérification de satisfaction de recherche : quelle anomalie rénale congénitale est visible à l’étage médio-abdominal ?',
  'Horseshoe kidney (lower poles fused across midline anterior to the aorta/IVC)':
    'Rein en fer à cheval (pôles inférieurs fusionnés sur la ligne médiane en avant de l’aorte et de la VCI)',
  'Absent left kidney (solitary right kidney)': 'Agénésie rénale gauche (rein droit unique)',
  'Normal separate bilateral kidneys': 'Reins bilatéraux séparés d’aspect normal',
  'Complete attending impression?': 'Conclusion complète attendue ?',
  'Acute appendicitis + incidental horseshoe kidney': 'Appendicite aiguë + rein en fer à cheval fortuit',
  'Acute appendicitis only (omits renal variant)': 'Appendicite aiguë seulement (omet la variante rénale)',
  'Normal CT abdomen/pelvis': 'TDM abdomino-pelvienne normale',
  'Identify acute appendicitis in the RLQ': 'Identifier l’appendicite aiguë en FID',
  'A dilated, fluid-filled, wall-thickened appendix with adjacent inflammatory fat stranding is present in the right lower quadrant.':
    'Un appendice dilaté à contenu liquidien et paroi épaissie avec infiltration de la graisse adjacente est présent en fosse iliaque droite.',
  'Dilated, thick-walled appendix with periappendiceal stranding compatible with acute appendicitis.':
    'Appendice dilaté à paroi épaissie avec infiltration péri-appendiculaire compatible avec une appendicite aiguë.',
  'Avoid satisfaction of search: identify horseshoe kidney':
    'Éviter la satisfaction de recherche : identifier le rein en fer à cheval',
  'Fusion of the lower renal poles across the midline anterior to the aorta/IVC is a classic horseshoe kidney — essential to report for surgical planning and future procedures.':
    'La fusion des pôles rénaux inférieurs sur la ligne médiane en avant de l’aorte et de la VCI signe un rein en fer à cheval classique — essentiel à documenter avant chirurgie.',
  'Incidental horseshoe kidney with parenchymal isthmus crossing anterior to the aorta.':
    'Rein en fer à cheval fortuit avec isthme parenchymateux pré-aortique.',
  'Missed acute appendicitis in a symptomatic RLQ pain patient.':
    'Appendicite aiguë manquée chez un patient présentant une douleur aiguë en FID.',
  'Scroll through the pelvis and right iliac fossa (slices 3–8) to trace the cecum and dilated thick-walled appendix with periappendiceal fat stranding.':
    'Défilez dans le pelvis et la fosse iliaque droite (coupes 3 à 8) pour suivre le cæcum et l’appendice dilaté à paroi épaissie avec infiltration péri-appendiculaire.',
  'Do NOT stop scrolling once you spot appendicitis! Scroll superiorly into the mid-abdomen (slices 13–17) and inspect the kidneys anterior to the aorta.':
    'Ne vous arrêtez PAS dès l’appendicite repérée ! Remontez à l’étage médio-abdominal (coupes 13 à 17) pour examiner les reins devant l’aorte.',
  'Notice the renal parenchyma crossing the midline anterior to the abdominal aorta — classic horseshoe kidney (important to document prior to any abdominal/pelvic surgery!).':
    'Observez l’isthme parenchymateux rénal franchissant la ligne médiane devant l’aorte — rein en fer à cheval classique (essentiel avant toute chirurgie abdominale !).',
  'Contrast-enhanced CT of the abdomen and pelvis (axial stack).':
    'TDM abdomino-pelvienne avec contraste intraveineux (série axiale).',
  'Right lower quadrant shows a dilated, thick-walled appendix with surrounding periappendiceal inflammatory fat stranding. In the mid-abdomen, the lower poles of both kidneys are fused across the midline by a parenchymal isthmus anterior to the abdominal aorta and IVC (horseshoe kidney).':
    'En fosse iliaque droite, appendice dilaté à paroi épaissie avec infiltration inflammatoire péri-appendiculaire. À l’étage médio-abdominal, fusion médiane des pôles rénaux inférieurs par un isthme parenchymateux en avant de l’aorte abdominale et de la VCI (rein en fer à cheval).',
  '1. Acute appendicitis.': '1. Appendicite aiguë.',
  '2. Incidental horseshoe kidney.': '2. Rein en fer à cheval fortuit.',
  'In the right lower quadrant, the appendix is dilated and thick-walled with surrounding mesenteric fat stranding, consistent with acute appendicitis.':
    'En fosse iliaque droite, l’appendice est dilaté à paroi épaissie avec infiltration inflammatoire de la graisse péri-appendiculaire, compatible avec une appendicite aiguë.',
  'No right lower quadrant inflammatory process is seen.':
    'Aucun processus inflammatoire en fosse iliaque droite.',
  'Right lower quadrant evaluation is uncertain.': 'L’évaluation de la fosse iliaque droite demeure incertaine.',
  'There is a horseshoe kidney with fusion of the lower renal poles by a parenchymal isthmus crossing anterior to the abdominal aorta and IVC.':
    'Présence d’un rein en fer à cheval avec fusion des pôles inférieurs par un isthme parenchymateux pré-aortique et pré-cave.',
  'Solitary right kidney.': 'Rein droit unique.',
  'Both kidneys are normal in position and configuration.':
    'Les deux reins sont en position et de configuration normales.',
  'Renal configuration is uncertain.': 'La configuration rénale demeure incertaine.',
  'Acute appendicitis.': 'Appendicite aiguë.',
  'No acute abdominal abnormality.': 'Aucune anomalie abdominale aiguë.',

  // ct-011 (True normal control)
  'Normal CT abdomen and pelvis (true normal control)':
    'TDM abdomino-pelvienne normale (témoin normal)',
  '45-year-old with transient vague abdominal pain, now comfortable, with normal labs. Scroll carefully through all 28 axial slices of the abdomen and pelvis without overcalling normal structures.':
    'Patient de 45 ans ayant présenté une douleur abdominale diffuse transitoire, maintenant soulagé, avec bilans biologiques normaux. Parcourez attentivement les 28 coupes axiales sans sur-interpréter les structures normales.',
  'After systematically inspecting solid organs, bowel, vessels, and peritoneum, what is your primary call?':
    'Après une revue systématique des organes pleins, du tube digestif, des vaisseaux et du péritoine, quelle est votre conclusion principale ?',
  'Normal abdomen and pelvis — unremarkable solid organs, bowel caliber, vessels, and no free air/fluid':
    'Abdomen et pelvis normaux — organes pleins, calibre digestif et vaisseaux sans particularité, absence d’air ou de liquide libre',
  'Acute perforated appendicitis with abscess': 'Appendicite aiguë perforée avec abcès',
  'High-grade small-bowel obstruction': 'Occlusion mécanique serrée de l’intestin grêle',
  'Confirm key pertinent negatives for abdominal pain evaluation:':
    'Confirmez les négatifs pertinents essentiels pour une douleur abdominale :',
  'No pneumoperitoneum, no bowel obstruction, no acute appendicitis/diverticulitis, and normal aorta':
    'Absence de pneumopéritoine, d’occlusion digestive, d’appendicite/diverticulite aiguë et aorte de calibre normal',
  'Skip pertinent negatives when normal': 'Omettre les négatifs pertinents lorsque l’examen est normal',
  'Select disciplined negative Impression:': 'Choisissez une conclusion négative rigoureuse :',
  'No acute intra-abdominal or pelvic abnormality': 'Aucune anomalie intra-abdominale ou pelvienne aiguë',
  'Equivocal mild nonspecific haziness — recommend urgent repeat CT tomorrow':
    'Légère densification aspécifique équivoque — recommander une TDM de contrôle urgente demain',
  'Accurately recognize normal abdomen/pelvis without overcalling':
    'Reconnaître un examen abdomino-pelvien normal sans sur-appel',
  'Calling true normal exams confidently (without inventing pathology or hedging for unnecessary repeat scans) is critical for night-float call readiness.':
    'Conclure franchement à un examen normal (sans inventer d’anomalie ni demander de TDM de contrôle inutile) est fondamental en garde de nuit.',
  'No acute intra-abdominal or pelvic abnormality.': 'Aucune anomalie intra-abdominale ou pelvienne aiguë.',
  'Document high-yield pertinent negatives cleanly': 'Documenter clairement les négatifs pertinents essentiels',
  'Clinicians rely on explicit confirmation of no free air, obstruction, or aortic catastrophe.':
    'Les cliniciens s’appuient sur la confirmation explicite de l’absence d’air libre, d’occlusion ou de catastrophe aortique.',
  'No free air, bowel obstruction, acute inflammation, or aortic aneurysm.':
    'Absence de pneumopéritoine, d’occlusion digestive, d’inflammation aiguë ou d’anévrisme aortique.',
  'Major overcall: false-positive diagnosis of perforated appendicitis on a normal abdomen CT.':
    'Sur-appel majeur : diagnostic faussement positif d’appendicite perforée sur une TDM abdominale normale.',
  'Major overcall: false-positive SBO on normal-caliber bowel loops.':
    'Sur-appel majeur : diagnostic faussement positif d’occlusion sur des anses digestives de calibre normal.',
  'Use a disciplined systematic sweep: Liver/Biliary -> Spleen -> Pancreas/Adrenals -> Kidneys -> Aorta/IVC -> Bowel/Mesentery -> Bones.':
    'Adoptez une lecture systématique rigoureuse : Foie/Voies biliaires -> Rate -> Pancréas/Surrénales -> Reins -> Aorte/VCI -> Tube digestif/Mésentère -> Os.',
  'Training yourself to recognize normal cross-sectional anatomy confidently prevents dangerous false-positive calls on call!':
    'S’entraîner à reconnaître l’anatomie normale avec assurance évite des sur-appels nuisibles en garde.',
  'Verify pertinent negatives clearly rather than hedging normal perivisceral fat as "mild stranding."':
    'Confirmez clairement les négatifs pertinents plutôt que de sur-interpréter la graisse normale comme une « discrète infiltration ».',
  'CT abdomen and pelvis (axial stack).': 'TDM abdomino-pelvienne (série axiale).',
  'Liver, gallbladder, spleen, pancreas, adrenal glands, and bilateral kidneys demonstrate normal morphology without focal lesion or hydronephrosis. Small and large bowel loops are normal in caliber with no wall thickening, transition point, or extraluminal gas/fluid. The abdominal aorta is normal in caliber.':
    'Le foie, la vésicule biliaire, la rate, le pancréas, les surrénales et les deux reins sont de morphologie normale sans lésion focale ni hydronéphrose. Les anses grêles et le côlon sont de calibre normal sans épaississement pariétal, zone de transition ni air ou liquide extraluminal. L’aorte abdominale est de calibre normal.',
  'The liver, spleen, pancreas, adrenal glands, and kidneys are unremarkable without focal mass or hydronephrosis. Bowel caliber is normal without wall thickening, obstruction, or extraluminal gas/fluid.':
    'Le foie, la rate, le pancréas, les surrénales et les reins sont sans particularité, sans masse focale ni hydronéphrose. Calibre digestif normal sans épaississement pariétal, occlusion ni air/liquide extraluminal.',
  'Perforated appendicitis with RLQ abscess.': 'Appendicite perforée avec abcès en FID.',
  'High-grade SBO present.': 'Occlusion serrée de l’intestin grêle.',
  'Specifically, there is no free intraperitoneal air, no abnormal fluid collection, no abdominal aortic aneurysm, and no acute inflammatory process.':
    'En particulier, absence de pneumopéritoine, de collection liquidienne anormale, d’anévrisme de l’aorte abdominale ou de processus inflammatoire aigu.',
  'Pertinent negatives omitted.': 'Négatifs pertinents omis.',
  'Normal CT of the abdomen and pelvis. No acute abnormality to explain abdominal pain.':
    'TDM abdomino-pelvienne normale. Aucune anomalie aiguë expliquant la douleur abdominale.',
  'Equivocal study; short-interval repeat CT advised.':
    'Examen équivoque; TDM de contrôle à court terme conseillée.',

  // xr-003 (Normal chest radiographs)
  'Normal chest; no signs of injury described by the source':
    'Thorax normal; aucun signe de traumatisme décrit par la source',
  'A 21-year-old woman presented with left-sided thoracic pain after a collision with another player during soccer.':
    'Femme de 21 ans consultant pour douleur thoracique gauche après une collision au soccer.',
  'Which supplied views are available?': 'Quelles incidences sont fournies ?',
  'PA and lateral radiographs': 'Radiographies de face (PA) et de profil',
  'AP radiograph only': 'Radiographie AP seulement',
  'CT series': 'Série tomodensitométrique',
  'Not assessable from supplied images': 'Non évaluable sur les images fournies',
  'What measurement limitation belongs in your report?':
    'Quelle limite métrologique doit figurer dans votre rapport ?',
  'No reliable spatial calibration is supplied': 'Aucune calibration spatiale fiable n’est fournie',
  'Calibrated measurements are available': 'Des mesures calibrées sont disponibles',
  'What broad conclusion is supported by the supplied images?':
    'Quelle conclusion globale est appuyée par les images fournies ?',
  'No convincing injury is identified': 'Aucune lésion traumatique convaincante n’est identifiée',
  'A visible osseous injury': 'Lésion osseuse visible',
  'Pleural air is visible': 'Air pleural visible (pneumothorax)',
  'Choose the conclusion that matches your observations.':
    'Choisissez la conclusion concordant avec vos observations :',
  'No convincing acute injury on supplied images':
    'Aucune lésion aiguë convaincante sur les images fournies',
  'Visible osseous injury': 'Lésion osseuse visible',
  Pneumothorax: 'Pneumothorax',
  'Use the same systematic review even when the image initially appears unremarkable.':
    'Appliquez la même lecture systématique même lorsque le cliché paraît normal d’emblée.',
  'Identify the supplied projections': 'Identifier les incidences fournies',
  'The paired source pages identify their respective projections and provide the same patient history.':
    'Les deux incidences sources précisent leurs projections respectives et le même contexte clinique.',
  'PA and lateral chest radiographs.': 'Radiographies thoraciques de face (PA) et de profil.',
  'Avoid unsupported injury findings': 'Éviter les constatations traumatiques non étayées',
  'The source describes a normal chest without signs of injury. This is not evidence for an exhaustive normal report or for excluding occult injury.':
    'La source décrit un thorax normal sans signe de blessure. Les images ne montrent aucune lésion aiguë convaincante.',
  'No convincing acute injury on the supplied chest images.':
    'Aucune lésion aiguë convaincante sur les clichés thoraciques fournis.',
  'Supplied PA and lateral chest radiographs. The lateral source notes prior field cropping.':
    'Radiographies thoraciques PA et de profil fournies (champ recadré sur le profil source).',
  'No convincing acute injury is identified on the supplied images. A complete original examination is not supplied.':
    'Aucune lésion aiguë convaincante n’est identifiée sur les images fournies. L’examen original complet n’est pas disponible.',
  'No convincing acute injury on the supplied chest radiographs.':
    'Aucune lésion aiguë convaincante sur les radiographies thoraciques fournies.',
  'Supplied PA and lateral chest radiographs reviewed.':
    'Revue des radiographies thoraciques PA et de profil fournies.',
  'AP chest radiograph reviewed.': 'Revue d’une radiographie thoracique AP.',
  'CT series reviewed.': 'Revue d’une série TDM.',
  'I am uncertain about this observation.': 'Observation incertaine.',
  'This finding cannot be assessed from the supplied images.':
    'Cette constatation ne peut être évaluée sur les images fournies.',
  'No reliable spatial calibration is supplied; calibrated measurements are not reported.':
    'Aucune calibration spatiale fiable n’est fournie; aucune mesure calibrée n’est rapportée.',
  'Spatially calibrated measurements are available.': 'Mesures spatialement calibrées disponibles.',
  'No convincing injury is identified on the supplied radiographs.':
    'Aucune lésion traumatique convaincante n’est identifiée sur les radiographies fournies.',
  'A visible osseous injury is present.': 'Présence d’une lésion osseuse visible.',
  'Pleural air is visible.': 'Présence d’air pleural.',
  'No convincing acute injury on the supplied images.':
    'Aucune lésion aiguë convaincante sur les images fournies.',
  'Visible osseous injury.': 'Lésion osseuse visible.',
  'Pneumothorax.': 'Pneumothorax.',

  // ct-005 (Sigmoid volvulus)
  'Sigmoid volvulus with mesenteric whirlpool sign':
    'Volvulus sigmoïdien avec signe du tourbillon mésentérique',
  'Young adult presenting with acute severe abdominal distension, crampy pain, and obstipation. Scroll through the coronal CT abdomen/pelvis stack (28 slices) to identify the dilated loop and mesenteric twist.':
    'Jeune adulte présentant une distension abdominale sévère, des coliques et un arrêt des matières et des gaz. Défilez la série coronale de TDM abdomino-pelvienne (28 coupes) pour repérer l’anse dilatée et la torsion mésentérique.',
  'What acute large-bowel torsion pattern is demonstrated on the coronal stack?':
    'Quel tableau de torsion colique aiguë est mis en évidence sur la série coronale ?',
  'Markedly dilated sigmoid colon with twisted mesenteric vessels ("whirlpool sign")':
    'Côlon sigmoïde massivement dilaté avec torsion des vaisseaux mésentériques (« signe du tourbillon »)',
  'Mild paralytic ileus without transition point': 'Iléus paralytique léger sans zone de transition',
  'Uncertain / indeterminate': 'Incertain / indéterminé',
  'Which secondary sign determines closed-loop strangulation / ischemia urgency?':
    'Quel signe secondaire détermine l’urgence d’ischémie / strangulation en anse fermée ?',
  'Evaluate bowel wall enhancement, pneumatosis, mesenteric edema/fluid, and cecal diameter':
    'Évaluer le rehaussement pariétal, la pneumatose, l’œdème/liquide mésentérique et le calibre cæcal',
  'Bowel wall appearance does not affect surgical timing':
    'L’aspect de la paroi digestive n’influence pas le délai opératoire',
  'Select the most appropriate Impression & escalation:':
    'Choisissez la conclusion et l’escalade clinique appropriées :',
  'Sigmoid volvulus with whirlpool sign — urgent surgical/GI notification for endoscopic detorsion or surgery':
    'Volvulus sigmoïdien avec signe du tourbillon — appel urgent en chirurgie/gastroentérologie pour détorsion ou chirurgie',
  'Routine outpatient colonoscopy in 3 months': 'Coloscopie externe de routine dans 3 mois',
  'Identify sigmoid volvulus & whirlpool sign':
    'Identifier le volvulus sigmoïdien et le signe du tourbillon',
  'A massively distended sigmoid loop converging toward spiraled mesenteric vessels (whirlpool sign) confirms sigmoid volvulus.':
    'Une anse sigmoïdienne massivement distendue convergeant vers des vaisseaux mésentériques spiralés (signe du tourbillon) confirme le volvulus sigmoïdien.',
  'Markedly dilated sigmoid colon with mesenteric whirlpool sign diagnostic of sigmoid volvulus.':
    'Côlon sigmoïde massivement dilaté avec signe du tourbillon mésentérique diagnostique d’un volvulus sigmoïdien.',
  'Assess ischemia markers & recommend urgent surgical communication':
    'Évaluer les signes d’ischémie et recommander un appel chirurgical urgent',
  'Closed-loop colonic obstruction carries high risk of strangulation and cecal perforation; immediate surgical communication is essential.':
    'L’occlusion colique en anse fermée comporte un risque élevé de strangulation et de perforation cæcale; un appel chirurgical immédiat est essentiel.',
  'Acute sigmoid volvulus; correlate urgently with General Surgery for detorsion/resection.':
    'Volvulus sigmoïdien aigu; aviser d’urgence la chirurgie générale pour détorsion ou résection.',
  'Missed closed-loop large-bowel volvulus with risk of bowel ischemia and perforation.':
    'Volvulus colique en anse fermée manqué, avec risque d’ischémie et de perforation.',
  'Scroll through mid-coronal slices to follow the massively distended colonic loop extending superiorly out of the pelvis.':
    'Défilez les coupes médio-coronales pour suivre l’anse colique massivement distendue s’élevant hors du pelvis.',
  'Trace the mesenteric vessels converging toward the pelvic transition point — notice their swirled "whirlpool" configuration.':
    'Suivez les vaisseaux mésentériques convergeant vers la zone de transition pelvienne — observez l’aspect spiralé en « tourbillon ».',
  'Always check for upstream cecal dilatation (>9–12 cm perforation risk), wall hypoenhancement, pneumatosis, and free intraperitoneal air.':
    'Vérifiez toujours le calibre cæcal d’amont (> 9–12 cm : risque de perforation), l’hyporehaussement pariétal, la pneumatose et le pneumopéritoine.',
  'Contrast-enhanced CT abdomen and pelvis (coronal stack).':
    'TDM abdomino-pelvienne avec contraste intraveineux (série coronale).',
  'A markedly dilated, gas-distended redundant sigmoid colon extends superiorly from the pelvis and converges toward a pelvic transition point with classic swirling of the mesenteric vasculature ("whirlpool sign"). Evaluate bowel wall enhancement, free fluid, pneumatosis, and proximal cecal diameter closely.':
    'Côlon sigmoïde redondant et massivement distendu par du gaz s’élevant depuis le pelvis et convergeant vers une zone de transition pelvienne avec enroulement spiralé classique des vaisseaux mésentériques (« signe du tourbillon »). Évaluer attentivement le rehaussement pariétal, le liquide libre, la pneumatose et le calibre cæcal.',
  'Acute sigmoid volvulus with mesenteric whirlpool sign. Immediate direct communication with General Surgery is indicated to assess viability and coordinate urgent endoscopic detorsion or surgical intervention.':
    'Volvulus sigmoïdien aigu avec signe du tourbillon mésentérique. Communication directe immédiate avec la chirurgie générale indiquée pour évaluer la viabilité intestinale et coordonner une détorsion endoscopique ou une chirurgie urgente.',
  'There is a markedly dilated, gas- and fluid-filled redundant sigmoid colon loop arising from the pelvis with spiraling of the twisted mesenteric vessels ("whirlpool sign") at the transition point, diagnostic of sigmoid volvulus.':
    'Anse sigmoïdienne redondante massivement dilatée à contenu hydro-aérique issue du pelvis avec enroulement spiralé des vaisseaux mésentériques (« signe du tourbillon ») à la zone de transition, diagnostique d’un volvulus sigmoïdien.',
  'Diffuse mild bowel distension without a transition point or mesenteric twist.':
    'Distension digestive diffuse légère sans zone de transition ni torsion mésentérique.',
  'Bowel configuration is indeterminate.': 'Configuration digestive indéterminée.',
  'Bowel wall enhancement, pneumatosis intestinalis, mesenteric free fluid, and upstream cecal dilatation must be assessed closely for strangulation or impending perforation.':
    'Le rehaussement pariétal, la pneumatose intestinale, le liquide libre mésentérique et la dilatation cæcale d’amont doivent être évalués attentivement pour éliminer une strangulation ou une perforation imminente.',
  'Bowel wall appearance not evaluated.': 'Aspect pariétal digestif non évalué.',
  'Acute sigmoid volvulus with classic mesenteric whirlpool sign. Urgent direct communication with General Surgery / GI is recommended to evaluate for ischemia and timely detorsion or surgical management.':
    'Volvulus sigmoïdien aigu avec signe classique du tourbillon mésentérique. Communication directe urgente avec la chirurgie générale / gastroentérologie recommandée pour évaluer l’ischémie et planifier la détorsion ou la chirurgie.',
  'Non-urgent colonic redundancy.': 'Dolichocôlon non urgent.',

  // Common conflict / validation prompts
  'Avoid unnecessary repeat CT hedging when systematic survey is normal.':
    'Évitez de recommander une TDM de contrôle inutile lorsque la revue systématique est normale.',
  'Choose either a positive observation or an exclusive none/uncertain/not assessable answer.':
    'Choisissez soit une observation positive, soit une réponse exclusive (aucun / incertain / non évaluable).',
  'Unsupported clinical certainty: the supplied image alone does not establish clinically confirmed tension physiology without hemodynamic correlation.':
    'Certitude clinique non étayée : l’image seule ne permet pas d’affirmer un pneumothorax sous tension sans corrélation hémodynamique.',
  ...caseLibraryStringsFr,
};

export function getLocalizedCaseTitle(caseId: string, fallbackTitle: string, language: InterfaceLanguage): string {
  if (language !== 'fr') return fallbackTitle;
  return caseTitlesFr[caseId] ?? fallbackTitle;
}

export function translateCaseText(
  english: string,
  language: InterfaceLanguage,
  fallbackClinical: (s: string) => string,
): string {
  if (language !== 'fr' || !english) return english;
  const exact = caseStringsFr[english.trim()];
  if (exact) return exact;
  const answerPrompt = english.match(/^Answer “(.+)”, or choose uncertain\/not assessable\.$/);
  if (answerPrompt) {
    const qFr = caseStringsFr[answerPrompt[1]] ?? fallbackClinical(answerPrompt[1]);
    return `Répondez à « ${qFr} », ou choisissez incertain / non évaluable.`;
  }
  return fallbackClinical(english);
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
      return caseStringsFr[trimmed] ?? translateClinical(trimmed);
    })
    .join('\n');
}
