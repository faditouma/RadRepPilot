import type { InterfaceLanguage } from '../i18n/I18nContext';

export interface CaseTeachingMeta {
  /** 0-based index of the canonical diagnostic slice in asset[0].slices (for scrollable stacks). */
  keySliceIndex?: number;
  keySliceLabelEn?: string;
  keySliceLabelFr?: string;
  /** Optional secondary bookmark (e.g. satisfaction-of-search finding on another level). */
  secondarySliceIndex?: number;
  secondarySliceLabelEn?: string;
  secondarySliceLabelFr?: string;
  keyFindingsEn: string[];
  keyFindingsFr: string[];
  pitfallEn: string;
  pitfallFr: string;
  canadianPearlEn?: string;
  canadianPearlFr?: string;
}

export interface LocalizedTeachingCallout {
  keySliceIndex?: number;
  keySliceLabel?: string;
  secondarySliceIndex?: number;
  secondarySliceLabel?: string;
  keyFindings: string[];
  pitfall: string;
  canadianPearl?: string;
}

export const CASE_TEACHING_META: Record<string, CaseTeachingMeta> = {
  'ct-001': {
    keySliceIndex: 11,
    keySliceLabelEn: 'Main PA Bifurcation (Saddle Thrombus)',
    keySliceLabelFr: 'Bifurcation de l’AP (thrombus en selle)',
    keyFindingsEn: [
      'Large saddle filling defect straddling the main pulmonary artery bifurcation into both right and left main PAs.',
      'Always scroll down to the 4-chamber level to grade RV/LV ratio (>1.0), septal flattening, and IVC contrast reflux.',
    ],
    keyFindingsFr: [
      'Volumineux défaut de remplissage en selle chevauchant la bifurcation pulmonaire vers les artères droite et gauche.',
      'Défiler jusqu’au plan des 4 cavités pour évaluer le rapport VD/VG (> 1,0), le septum et le reflux dans la VCI.',
    ],
    pitfallEn:
      'Reporting central PE without explicitly stating RV/LV strain or documenting direct STAT communication delays PERT / thrombolysis triage.',
    pitfallFr:
      'Signaler une EP centrale sans préciser la surcharge du VD ni documenter un appel STAT direct retarde la stratification thérapeutique.',
    canadianPearlEn:
      'Canadian PE Stewardship: Apply PERC / Wells + age-adjusted D-dimer before ordering CTPA; once positive, RV/LV ratio >1.0 flags acute right-heart strain.',
    canadianPearlFr:
      'Pertinence clinique canadienne : appliquer PERC / Wells et D-dimères ajustés à l’âge avant l’angio-TDM; si positive, un rapport VD/VG > 1,0 signale une surcharge droite.',
  },
  'ct-002': {
    keySliceIndex: 14,
    keySliceLabelEn: 'Horseshoe Kidney Isthmus (Anterior to Aorta)',
    keySliceLabelFr: 'Isthme du rein en fer à cheval (pré-aortique)',
    secondarySliceIndex: 22,
    secondarySliceLabelEn: 'RLQ Dilated Appendix & Stranding',
    secondarySliceLabelFr: 'Appendice dilaté et infiltration en FID',
    keyFindingsEn: [
      'Dilated, thick-walled fluid-filled appendix in the RLQ with surrounding inflammatory fat stranding.',
      'Satisfaction-of-Search catch: fused lower-pole renal parenchymal isthmus crossing anterior to the abdominal aorta (horseshoe kidney).',
    ],
    keyFindingsFr: [
      'Appendice dilaté à paroi épaissie en FID avec infiltration de la graisse péri-appendiculaire.',
      'Piège de satisfaction de recherche : isthme parenchymateux rénal fusionné passant en avant de l’aorte (rein en fer à cheval).',
    ],
    pitfallEn:
      'Stopping the search pattern as soon as appendicitis is spotted misses congenital renal fusion and anomalous vasculature critical before laparoscopy.',
    pitfallFr:
      'Interrompre sa lecture dès l’appendicite trouvée fait manquer une fusion rénale congénitale importante avant la chirurgie laparoscopique.',
    canadianPearlEn:
      'ALARA & Choosing Wisely Canada: In young or pregnant patients with suspected appendicitis, graded-compression US (or MRI) is preferred before CT.',
    canadianPearlFr:
      'ALARA et Choisir avec soin Canada : chez le jeune adulte ou la patiente enceinte, l’échographie (ou l’IRM) est privilégiée avant la TDM.',
  },
  'ct-003': {
    keySliceIndex: 13,
    keySliceLabelEn: 'Extra-Axial Sphenoid Wing Mass & Edema',
    keySliceLabelFr: 'Masse extra-axiale du sphénoïde et œdème',
    keyFindingsEn: [
      'Broad-based, avidly enhancing extra-axial sphenoid wing mass buckling adjacent gray-white interface.',
      'Marked perilesional vasogenic edema with sulcal effacement and midline mass effect.',
    ],
    keyFindingsFr: [
      'Masse extra-axiale sphénoïdale à large base durale et rehaussement homogène refoulant le cortex.',
      'Œdème vasogénique périlésionnel marqué avec effacement sulcal et effet de masse.',
    ],
    pitfallEn:
      'Focusing solely on tumor histology without quantifying midline shift, basal cistern effacement, and uncal herniation risk.',
    pitfallFr:
      'Décrire la lésion sans quantifier la déviation de la ligne médiane, l’effacement des citernes basales et le risque d’engagement.',
  },
  'ct-004': {
    keySliceIndex: 13,
    keySliceLabelEn: 'Rigler Triad · Ectopic Stone & Pneumobilia',
    keySliceLabelFr: 'Triade de Rigler · Calcul ectopique et aérobilie',
    keyFindingsEn: [
      'Classic Rigler triad: intrahepatic pneumobilia, marked gastric distension (outlet obstruction), and an impacted laminated ectopic gallstone in the proximal duodenum.',
      'Confirm cholecystoduodenal fistula tract and check distal bowel for a second synchronous stone.',
    ],
    keyFindingsFr: [
      'Triade de Rigler classique : aérobilie intrahépatique, distension gastrique majeure et calcul biliaire ectopique enclavé dans le duodénum.',
      'Rechercher la fistule cholécysto-duodénale et vérifier l’absence d’un second calcul plus distal.',
    ],
    pitfallEn:
      'Radiolucent cholesterol gallstones can blend with luminal fluid — inspect subtle concentric rim calcification and always trace pneumobilia to its cause.',
    pitfallFr:
      'Les calculs cholestéroliques peu calcifiés peuvent se fondre dans le liquide gastrique — scruter une fine coque périphérique et toujours expliquer une aérobilie.',
  },
  'ct-005': {
    keySliceIndex: 14,
    keySliceLabelEn: 'Mesenteric Whirlpool Sign & Twisted Sigmoid',
    keySliceLabelFr: 'Signe du tourbillon mésentérique et sigmoïde tordu',
    keyFindingsEn: [
      'Massively distended, gas-filled sigmoid loop arising out of the pelvis with converging beak-like transition points.',
      'Classic spiraling mesenteric vessels ("whirlpool sign") confirming closed-loop volvulus.',
    ],
    keyFindingsFr: [
      'Anse sigmoïdienne massivement distendue issue du pelvis avec double point de transition en bec d’oiseau.',
      'Enroulement spiralé des vaisseaux mésentériques (« signe du tourbillon ») confirmant le volvulus.',
    ],
    pitfallEn:
      'Always audit bowel wall enhancement, cecal caliber (>=9–12 cm), pneumatosis, and free air — signs of ischemia convert endoscopic decompression into emergent surgery.',
    pitfallFr:
      'Toujours vérifier le rehaussement pariétal, le calibre cæcal (>= 9–12 cm), la pneumatose et le pneumopéritoine — tout signe d’ischémie impose la chirurgie urgente.',
  },
  'ct-006': {
    keySliceIndex: 6,
    keySliceLabelEn: 'Blind-Ending Inflamed Ileal Pouch (Meckel)',
    keySliceLabelFr: 'Diverticule iléal enflammé (Meckel)',
    keyFindingsEn: [
      'Blind-ending thick-walled outpouching arising from the antimesenteric distal ileum with prominent RLQ fat stranding.',
      'Key differentiator: trace and explicitly confirm a separate, normal cecal appendix.',
    ],
    keyFindingsFr: [
      'Formation borgne à paroi épaissie implantée sur l’iléon distal avec infiltration marquée de la graisse en FID.',
      'Élément clé : suivre et confirmer explicitement un appendice cæcal distinct et normal.',
    ],
    pitfallEn:
      'Mistaking Meckel diverticulitis for routine appendicitis without identifying the normal appendix alters surgical planning and resection margins.',
    pitfallFr:
      'Confondre une diverticulite de Meckel avec une appendicite sans identifier l’appendice normal modifie la stratégie opératoire.',
  },
  'ct-007': {
    keySliceIndex: 14,
    keySliceLabelEn: 'Ectopic Stone, Non-Enhancing Wall & Pneumobilia',
    keySliceLabelFr: 'Calcul ectopique, paroi non rehaussée et aérobilie',
    keyFindingsEn: [
      'Mechanical SBO with impacted ectopic gallstone, pneumobilia, and focal hypoenhancing/necrotic small-bowel wall.',
      'Audit mesenteric veins, free fluid, and extraluminal gas for frank perforation.',
    ],
    keyFindingsFr: [
      'Occlusion mécanique du grêle sur calcul ectopique, aérobilie et défaut de rehaussement pariétal ischémique.',
      'Rechercher liquide libre, pneumatose et air extraluminal évoquant une perforation.',
    ],
    pitfallEn:
      'Missing wall hypoenhancement or subtle extraluminal gas bubbles delays life-saving operative resection.',
    pitfallFr:
      'Manquer un défaut de rehaussement pariétal ou de fines bulles d’air extraluminales retarde une résection chirurgicale vitale.',
  },
  'ct-008': {
    keySliceIndex: 13,
    keySliceLabelEn: 'Macroscopic Fat Within Adrenal Mass (Myelolipoma)',
    keySliceLabelFr: 'Graisse macroscopique surrénalienne (myélolipome)',
    keyFindingsEn: [
      'Well-circumscribed adrenal mass containing macroscopic fat attenuation (<-20 HU) admixed with soft-tissue myeloid elements.',
      'Pathognomonic benign adrenal myelolipoma — a classic "do-not-touch" incidentaloma.',
    ],
    keyFindingsFr: [
      'Masse surrénalienne bien limitée renfermant de la graisse macroscopique (< -20 UH) mêlée à du tissu myéloïde.',
      'Myélolipome surrénalien bénin pathognomonique — lésion « à ne pas biopsier ».',
    ],
    pitfallEn:
      'Recommending biopsy or PET for a clear macroscopic-fat myelolipoma (or <=10 HU lipid-rich adenoma) triggers unnecessary morbidity and cost.',
    pitfallFr:
      'Recommander une biopsie ou une TEP devant un myélolipome graisseux typique (ou un adénome <= 10 UH) expose à des gestes inutiles.',
    canadianPearlEn:
      'ACR / Bosniak v2019 Incidentaloma Discipline: Macroscopic adrenal fat or <=10 HU non-contrast density needs zero follow-up; for renal cysts, only Bosniak IIF/III/IV warrant surveillance or Urology.',
    canadianPearlFr:
      'Discipline sur les incidentalomes (ACR / Bosniak v2019) : une densité surrénalienne <= 10 UH ou une graisse macroscopique ne nécessite aucun suivi; pour les kystes rénaux, seuls Bosniak IIF/III/IV imposent suivi ou urologie.',
  },
  'ct-009': {
    keySliceIndex: 13,
    keySliceLabelEn: 'Symmetric Basal Ganglia & Dentate Calcifications',
    keySliceLabelFr: 'Calcifications symétriques des noyaux gris centraux',
    keyFindingsEn: [
      'Dense, bilateral symmetric calcifications involving the basal ganglia, thalami, and cerebellar dentate nuclei.',
      'Recommend metabolic workup (calcium, phosphate, PTH) before concluding primary idiopathic Fahr disease.',
    ],
    keyFindingsFr: [
      'Calcifications denses, bilatérales et symétriques des noyaux gris centraux, des thalami et des noyaux dentelés.',
      'Suggérer un bilan phosphocalcique et PTH avant de conclure à une maladie de Fahr idiopathique.',
    ],
    pitfallEn:
      'Confusing dense parenchymal calcification (>100 HU) with acute deep hemorrhage (60–80 HU) on standard brain windows — always check HU and bone windows.',
    pitfallFr:
      'Confondre des calcifications (> 100 UH) avec une hémorragie profonde aiguë (60–80 UH) — vérifier les UH et la fenêtre osseuse.',
  },
  'ct-010': {
    keySliceIndex: 7,
    keySliceLabelEn: 'Retroesophageal Aberrant Right Subclavian Artery',
    keySliceLabelFr: 'Artère subclavière droite aberrante rétro-œsophagienne',
    keyFindingsEn: [
      'Right subclavian artery arises as the last branch of the aortic arch and courses posterior to the esophagus (arteria lusoria).',
      'Audit for aneurysmal Kommerell diverticulum at its origin and esophageal impression (dysphagia lusoria).',
    ],
    keyFindingsFr: [
      'Artère subclavière droite naissant en dernier de la crosse aortique et cheminant en arrière de l’œsophage (arteria lusoria).',
      'Vérifier la présence d’un diverticule de Kommerell à son origine et d’une empreinte œsophagienne.',
    ],
    pitfallEn:
      'Mistaking a retroesophageal vascular variant for a posterior mediastinal mass, adenopathy, or periaortic hematoma.',
    pitfallFr:
      'Confondre cette variante vasculaire rétro-œsophagienne avec une adénopathie ou un hématome médiastinal.',
  },
  'ct-011': {
    keySliceIndex: 14,
    keySliceLabelEn: 'Systematic Survey · Normal Solid Organs & Bowel',
    keySliceLabelFr: 'Revue systématique · Organes pleins et tube digestif normaux',
    keyFindingsEn: [
      'True normal control: homogeneous liver, spleen, pancreas, kidneys, normal bowel caliber, and no free fluid or free air.',
      'High-value reporting requires clear pertinent negatives and a confident normal impression without defensive hedging.',
    ],
    keyFindingsFr: [
      'Témoin normal véritable : foie, rate, pancréas et reins homogènes, calibre digestif normal, absence d’épanchement ou de pneumopéritoine.',
      'Un bon compte rendu normal documente les négatifs pertinents et conclut franchement sans réserve défensive.',
    ],
    pitfallEn:
      'Overcalling normal collapsed bowel or adding "cannot exclude early pathology, recommend repeat CT" increases radiation exposure and downstream over-testing.',
    pitfallFr:
      'Sur-interpréter une anse collabée normale ou ajouter « TDM de contrôle suggérée » augmente inutilement l’irradiation et les examens superflus.',
    canadianPearlEn:
      'ALARA Radiation Stewardship (CAR / Choosing Wisely Canada): Decisive normal reporting prevents unnecessary repeat CT scans and cumulative ionizing radiation.',
    canadianPearlFr:
      'Principe ALARA (CAR / Choisir avec soin Canada) : une conclusion normale claire évite les TDM de contrôle inutiles et limite l’irradiation cumulée.',
  },
  'ct-012': {
    keyFindingsEn: [
      'Crescentic hyperdense extra-axial collection crossing suture lines (acute subdural hematoma) with midline shift.',
      'Check basal cisterns, contralateral temporal horn entrapment, and anticoagulation reversal urgency.',
    ],
    keyFindingsFr: [
      'Collection extra-axiale hyperdense en croissant franchissant les sutures (hématome sous-dural aigu) avec déviation médiane.',
      'Vérifier les citernes basales, la corne temporale controlatérale et l’urgence d’antagonisation anticoagulante.',
    ],
    pitfallEn:
      'In severe anemia, acute subdural blood can appear nearly isodense to cortex — inspect inward gray-white buckling.',
    pitfallFr:
      'En cas d’anémie sévère, un HSD aigu peut être presque isodense au cortex — observer le refoulement de la jonction substance grise-blanche.',
    canadianPearlEn:
      'Canadian CT Head Rule (Stiell et al.): Age >=65, GCS <15 at 2h, suspected skull fracture, >=2 vomiting episodes, or dangerous mechanism mandates urgent non-contrast CT head; anticoagulated patients require low-threshold scanning.',
    canadianPearlFr:
      'Règle canadienne de TDM cérébrale (Stiell et coll.) : âge >= 65 ans, GCS < 15 à 2 h, fracture suspectée, >= 2 vomissements ou mécanisme dangereux imposent une TDM cérébrale sans contraste urgente; seuil très bas sous anticoagulants.',
  },
  'ct-013': {
    keyFindingsEn: [
      'Biconvex (lentiform) hyperdense extra-axial hematoma bounded by cranial sutures (acute epidural hematoma).',
      'Always inspect bone windows for an overlying temporal/parietal fracture crossing the middle meningeal artery.',
    ],
    keyFindingsFr: [
      'Hématome extra-axial biconvexe (lentiforme) limité par les sutures crâniennes (hématome épidural aigu).',
      'Toujours examiner la fenêtre osseuse à la recherche d’une fracture temporo-pariétale croisant l’artère méningée moyenne.',
    ],
    pitfallEn:
      'Missing the hypodense "swirl sign" of hyperacute unclotted arterial bleeding inside an EDH underestimates imminent herniation.',
    pitfallFr:
      'Manquer le « swirl sign » hypodense (saignement artériel actif non coagulé) sous-estime le risque d’engagement imminent.',
    canadianPearlEn:
      'Canadian CT Head Rule: Lucid interval after head trauma with GCS deterioration is a neurosurgical emergency requiring immediate STAT communication.',
    canadianPearlFr:
      'Règle canadienne de TDM cérébrale : intervalle libre suivi d’une dégradation neurologique = urgence neurochirurgicale imposant un appel STAT immédiat.',
  },
  'ct-014': {
    keyFindingsEn: [
      'Symmetric hyperdense blood filling the suprasellar, interpeduncular, and Sylvian basal cisterns ("star sign" of aneurysmal SAH).',
      'Check temporal horns for early obstructive hydrocephalus and recommend immediate CTA Head for aneurysm localization.',
    ],
    keyFindingsFr: [
      'Hyperdensité hématique symétrique des citernes suprasellaire, interpédonculaire et sylviennes (HSA anévrismale).',
      'Vérifier les cornes temporales (hydrocéphalie précoce) et recommander immédiatement une angio-TDM cérébrale.',
    ],
    pitfallEn:
      'Subtle blood pooling in the occipital horns or interpeduncular cistern is easily missed if you do not narrow brain windowing.',
    pitfallFr:
      'Un fin niveau hématique dans les cornes occipitales ou la citerne interpédonculaire passe inaperçu sans fenêtrage cérébral serré.',
    canadianPearlEn:
      'Ottawa SAH Rule & 6-Hour CT Rule (Perry et al.): High-resolution non-contrast CT within 6 hours of thunderclap headache approaches ~98–100% sensitivity when read by experienced radiologists.',
    canadianPearlFr:
      'Règle d’Ottawa pour l’HSA (Perry et coll.) : une TDM sans contraste réalisée < 6 h après une céphalée en coup de tonnerre offre une sensibilité de ~98–100 %.',
  },
  'ct-015': {
    keyFindingsEn: [
      'Intimal dissection flap involving the ascending aorta (Stanford Type A), separating true and false lumens.',
      'Immediately audit hemopericardium (tamponade), aortic root/coronary ostia, and arch/visceral branch perfusion.',
    ],
    keyFindingsFr: [
      'Voile intimal impliquant l’aorte ascendante (Stanford type A), séparant vrai et faux chenaux.',
      'Rechercher aussitôt un hémopéricarde (tamponnade), une atteinte des ostia coronaires et une malperfusion viscérale.',
    ],
    pitfallEn:
      'Never confuse aortic root motion artifact on non-gated CT with a true flap — track the flap across contiguous slices and inspect ECG-gated views when equivocal.',
    pitfallFr:
      'Ne pas confondre un artéfact cinétique de la racine aortique avec un vrai voile intimal — suivre le voile sur plusieurs coupes.',
  },
  'ct-016': {
    keyFindingsEn: [
      'Segmental sigmoid wall thickening, diverticula, disproportionate pericolic fat stranding, and extraluminal gas locules (complicated perforated diverticulitis).',
      'Measure any organized fluid collection (>=3–4 cm IR drainage threshold) and document absence/presence of distant pneumoperitoneum.',
    ],
    keyFindingsFr: [
      'Épaississement sigmoïdien, diverticules, infiltration péricolique disproportionnée et bulles d’air extraluminales (diverticulite perforée).',
      'Mesurer toute collection organisée (seuil de drainage RI >= 3–4 cm) et préciser l’absence ou présence de pneumopéritoine à distance.',
    ],
    pitfallEn:
      'Always recommend interval follow-up colonoscopy after complicated diverticulitis resolves to exclude an underlying perforated sigmoid carcinoma.',
    pitfallFr:
      'Recommander une coloscopie de suivi à distance d’une diverticulite compliquée pour exclure un adénocarcinome colique sous-jacent.',
  },
  'ct-017': {
    keyFindingsEn: [
      'Diffuse pancreatic enlargement with peripancreatic fat stranding and acute peripancreatic fluid (<4 weeks = APFC, NOT pseudocyst).',
      'Audit pancreatic parenchymal enhancement (necrosis), splenic/SMV patency, and gallstones/CBD.',
    ],
    keyFindingsFr: [
      'Hypertrophie pancréatique avec infiltration péripancréatique et collection liquidienne aiguë (< 4 semaines = APFC, PAS un pseudokyste).',
      'Vérifier le rehaussement parenchymateux (nécrose), la perméabilité veineuse splénique/VMS et la lithiase biliaire.',
    ],
    pitfallEn:
      'Calling an acute (<4 week) fluid collection a "pseudocyst" violates Revised Atlanta criteria and misguides gastroenterology/surgical timing.',
    pitfallFr:
      'Qualifier de « pseudokyste » une collection aiguë (< 4 semaines) contrevient à la classification d’Atlanta révisée.',
    canadianPearlEn:
      'Revised Atlanta Classification: <4 weeks = APFC (fluid) or ANC (necrotic); >=4 weeks = Pseudocyst (fluid) or WON (necrotic). Avoid routine CT <48h in clear uncomplicated pancreatitis.',
    canadianPearlFr:
      'Classification d’Atlanta révisée : < 4 semaines = APFC ou ANC; >= 4 semaines = pseudokyste ou WON. Éviter une TDM systématique < 48 h en pancréatite simple typique.',
  },
  'mri-001': {
    keySliceIndex: 14,
    keySliceLabelEn: 'Midline Posterior Fossa Mass & Obstructive Hydrocephalus',
    keySliceLabelFr: 'Masse médiane de fosse postérieure et hydrocéphalie',
    keyFindingsEn: [
      'Midline fourth-ventricular / cerebellar vermian enhancing mass obstructing CSF outflow with third and lateral ventricular dilatation.',
      'Mandatory staging pearl: recommend contrast-enhanced MRI of the entire spine to screen for leptomeningeal drop metastases.',
    ],
    keyFindingsFr: [
      'Masse médiane du 4e ventricule / vermis rehaussée obstruant l’écoulement du LCR avec hydrocéphalie triventiculaire.',
      'Bilan indispensable : recommander une IRM du rachis complet avec gadolinium (métastases méningées par essaimage).',
    ],
    pitfallEn:
      'Failing to flag obstructive hydrocephalus/tonsillar descent risks catastrophic herniation if an unplanned lumbar puncture is performed.',
    pitfallFr:
      'Omettre de signaler l’hydrocéphalie obstructive et le risque d’engagement expose à un danger majeur en cas de ponction lombaire.',
  },
  'mri-002': {
    keySliceIndex: 12,
    keySliceLabelEn: 'Displaced Bucket-Handle Meniscus Fragment',
    keySliceLabelFr: 'Fragment méniscal déplacé en anse de seau',
    keyFindingsEn: [
      'Displaced meniscal fragment flipped into the intercondylar notch / anterior compartment ("Double PCL" or flipped-horn configuration) with absent bow-tie sign.',
      'Inspect ACL integrity, tibial plateau marrow edema, and collateral ligaments.',
    ],
    keyFindingsFr: [
      'Fragment méniscal déplacé en anse de seau dans l’échancrure ou en antérieur (signe du double LCP / corne inversée) avec perte du nœud papillon.',
      'Vérifier l’intégrité du LCA, l’œdème osseux et les ligaments collatéraux.',
    ],
    pitfallEn:
      'Confusing normal meniscofemoral ligaments (Humphrey/Wrisberg) with a displaced fragment — trace continuity to the residual truncated meniscus.',
    pitfallFr:
      'Confondre les ligaments ménisco-fémoraux normaux avec un fragment déplacé — vérifier la troncature du ménisque résiduel.',
  },
  'mri-003': {
    keySliceIndex: 11,
    keySliceLabelEn: 'Fourth Ventricular Tumor & Transependymal Edema',
    keySliceLabelFr: 'Tumeur du 4e ventricule et œdème transépendymaire',
    keyFindingsEn: [
      'Lobulated fourth-ventricular mass insinuating through foramina with obstructive hydrocephalus and FLAIR periventricular edema.',
      'Always recommend whole-spine contrast MRI prior to CSF sampling.',
    ],
    keyFindingsFr: [
      'Masse lobulée du 4e ventricule s’étendant vers les foramens avec hydrocéphalie obstructive et œdème transépendymaire en FLAIR.',
      'Toujours recommander une IRM panmédullaire avec contraste avant tout prélèvement de LCR.',
    ],
    pitfallEn:
      'Overlooking subtle foraminal extension through Luschka or Magendie underestimates surgical complexity.',
    pitfallFr:
      'Omettre l’extension plastique par les foramens de Luschka ou Magendie sous-estime la complexité opératoire.',
  },
  'mri-004': {
    keySliceIndex: 8,
    keySliceLabelEn: 'Deep STIR-Hyperintense Mass & Fascial Tail',
    keySliceLabelFr: 'Masse profonde hyper-STIR et queue fasciale',
    keyFindingsEn: [
      'Large (>5 cm) deep, lobulated STIR-hyperintense soft-tissue mass with infiltrative fascial tail extension.',
      'Critical oncology rule: refer to Orthopedic Oncology / Sarcoma Center BEFORE any biopsy or excision.',
    ],
    keyFindingsFr: [
      'Volumineuse masse profonde (> 5 cm), lobulée, hyperintense en STIR avec extension en « queue fasciale ».',
      'Règle oncologique critique : adresser en centre de sarcome AVANT toute biopsie ou exérèse.',
    ],
    pitfallEn:
      'An unplanned "whoops" excision of an unrecognized sarcoma contaminates tissue planes and worsens local recurrence.',
    pitfallFr:
      'Une exérèse non planifiée (« whoops surgery ») contamine les plans fasciaux et aggrave la récidive locale.',
  },
  'mri-005': {
    keySliceIndex: 12,
    keySliceLabelEn: 'Intramural Popliteal Cyst Compressing Artery',
    keySliceLabelFr: 'Kyste adventitiel comprimant l’artère poplitée',
    keyFindingsEn: [
      'Lobulated T2-hyperintense mucinous cyst arising within the popliteal artery wall, eccentrically compressing the arterial flow void.',
      'Classic cause of intermittent claudication in a young, healthy non-smoker without atherosclerosis.',
    ],
    keyFindingsFr: [
      'Kyste mucoïde lobulé en hypersignal T2 dans la paroi de l’artère poplitée comprimant le signal de flux artériel.',
      'Cause classique de claudication chez le sujet jeune sans athérosclérose.',
    ],
    pitfallEn:
      'Misidentifying an intramural popliteal arterial cyst as a routine medial gastrocnemius-semimembranosus Baker cyst.',
    pitfallFr:
      'Confondre un kyste adventitiel pariétal avec un kyste poplité banal de Baker.',
  },
  'us-001': {
    keyFindingsEn: [
      'Impacted gallstone, thickened gallbladder wall (>3 mm), pericholecystic fluid, and positive sonographic Murphy sign.',
      'Always document common bile duct caliber (<=6 mm normal) to screen for choledocholithiasis.',
    ],
    keyFindingsFr: [
      'Calcul enclavé, paroi vésiculaire épaissie (> 3 mm), liquide périvésiculaire et signe de Murphy échographique positif.',
      'Toujours mesurer le cholédoque (<= 6 mm normal) pour dépister une lithiase de la voie biliaire principale.',
    ],
    pitfallEn:
      'Smooth wall thickening alone occurs in ascites, cirrhosis, or heart failure — correlate with stone impaction and Murphy sign.',
    pitfallFr:
      'Un épaississement pariétal isolé survient aussi dans l’ascite ou l’insuffisance cardiaque — corréler au calcul et au signe de Murphy.',
    canadianPearlEn:
      'ALARA First-Line Ultrasound: RUQ ultrasound has zero ionizing radiation and remains the Canadian & ACR first-line test for suspected acute cholecystitis.',
    canadianPearlFr:
      'Principe ALARA : l’échographie abdominale sans irradiation demeure l’examen de première intention au Canada (CAR / ACR) pour la cholécystite aiguë.',
  },
  'us-002': {
    keyFindingsEn: [
      'Dilated renal pelvis and calyces communicating centrally (moderate right hydronephrosis).',
      'Always correlate with fever/WBC — an obstructed infected kidney is a urologic emergency.',
    ],
    keyFindingsFr: [
      'Dilatation pyélocalicielle communicante (hydronéphrose droite modérée).',
      'Toujours corréler à la fièvre et aux globules blancs — une obstruction infectée est une urgence urologique.',
    ],
    pitfallEn:
      'Do not confuse non-communicating parapelvic renal cysts with true hydronephrosis.',
    pitfallFr:
      'Ne pas confondre des kystes parapyéliques non communicants avec une vraie hydronéphrose.',
  },
  'us-003': {
    keyFindingsEn: [
      'Anechoic free fluid stripe wedged between liver and right kidney in Morison pouch (positive FAST exam).',
      'Unstable trauma -> emergent OR; hemodynamically stable -> contrast CT abdomen/pelvis to grade solid-organ injury.',
    ],
    keyFindingsFr: [
      'Lame liquidienne anéchogène dans l’espace de Morison entre foie et rein droit (FAST positif).',
      'Instable -> bloc opératoire urgent; stable -> TDM abdomino-pelvienne injectée pour grader la lésion viscérale.',
    ],
    pitfallEn:
      'A negative FAST never excludes retroperitoneal hemorrhage or hollow-viscus injury in high-energy blunt trauma.',
    pitfallFr:
      'Un FAST négatif n’exclut jamais un saignement rétropéritonéal ni une lésion d’organe creux.',
  },
  'us-004': {
    keyFindingsEn: [
      'Expanded, non-compressible common femoral vein containing echogenic intraluminal thrombus (acute proximal DVT).',
      'Direct STAT communication required due to high risk of pulmonary embolism.',
    ],
    keyFindingsFr: [
      'Veine fémorale commune distendue et non compressible contenant un thrombus échogène (TVP proximale aiguë).',
      'Communication STAT directe requise en raison du risque élevé d’embolie pulmonaire.',
    ],
    pitfallEn:
      'Loss of venous respiratory phasicity in a patent CFV should trigger suspicion for proximal iliac/IVC obstruction.',
    pitfallFr:
      'Une perte de modulation respiratoire dans une veine fémorale perméable doit faire suspecter une obstruction iliaque ou cave.',
  },
  'us-005': {
    keyFindingsEn: [
      'Solid hypoechoic thyroid nodule with punctate echogenic foci (microcalcifications) alongside a separate benign anechoic lower-pole cyst.',
      'Score all 5 ACR TI-RADS categories (Composition, Echogenicity, Shape, Margin, Echogenic Foci) plus max diameter.',
    ],
    keyFindingsFr: [
      'Nodule thyroïdien solide hypoéchogène avec ponctuations hyperéchogènes (microcalcifications) et kyste bénin distinct au pôle inférieur.',
      'Coter les 5 critères ACR TI-RADS (composition, échogénicité, forme, contours, foyers échogènes) et la taille maximale.',
    ],
    pitfallEn:
      'Never recommend FNA based on nodule size alone without assigning the full ACR TI-RADS point total and risk level.',
    pitfallFr:
      'Ne jamais recommander une cytoponction sur la seule taille sans calculer le score complet ACR TI-RADS.',
    canadianPearlEn:
      'ACR TI-RADS Stewardship: TR1/TR2 nodules require no FNA; TR3 >=2.5 cm, TR4 >=1.5 cm, and TR5 >=1.0 cm trigger FNA thresholds.',
    canadianPearlFr:
      'Pertinence ACR TI-RADS : aucune cytoponction pour TR1/TR2; seuils de cytoponction : TR3 >= 2,5 cm, TR4 >= 1,5 cm, TR5 >= 1,0 cm.',
  },
  'xr-001': {
    keyFindingsEn: [
      'Displaced right clavicle fracture; verify acromioclavicular alignment, glenohumeral congruity, and apical lung for hidden pneumothorax.',
    ],
    keyFindingsFr: [
      'Fracture déplacée de la clavicule droite; vérifier les articulations AC et gléno-humérale ainsi que l’apex pulmonaire (pneumothorax).',
    ],
    pitfallEn:
      'Always confirm two orthogonal views in shoulder trauma to avoid missing a posterior dislocation.',
    pitfallFr:
      'Toujours exiger deux incidences orthogonales en traumatologie de l’épaule pour ne pas manquer une luxation postérieure.',
  },
  'xr-002': {
    keyFindingsEn: [
      'Visible left visceral pleural edge with absent peripheral lung markings and mild mediastinal displacement + small pleural effusion.',
      'Tension physiology is a clinical/hemodynamic diagnosis — describe mediastinal shift objectively and call the bedside team immediately.',
    ],
    keyFindingsFr: [
      'Ligne pleurale viscérale gauche visible sans trame vasculaire périphérique, déplacement médiastinal et petit épanchement.',
      'Le pneumothorax sous tension est un diagnostic clinique — décrire objectivement le déplacement médiastinal et aviser immédiatement l’équipe.',
    ],
    pitfallEn:
      'Never mistake a scapular medial border or skin fold for a pneumothorax — trace pulmonary vessels beyond the line.',
    pitfallFr:
      'Ne pas confondre le bord médial de la scapula ou un pli cutané avec un pneumothorax — suivre les vaisseaux au-delà de la ligne.',
  },
  'xr-003': {
    keyFindingsEn: [
      'Normal PA and lateral chest radiographs: clear lungs, sharp costophrenic angles, normal cardiomediastinal silhouette, and no acute fracture.',
      'True-normal discipline: confirm both projections and avoid overcalling normal vascular markings.',
    ],
    keyFindingsFr: [
      'Radiographies thoraciques PA et profil normales : parenchymes clairs, culs-de-sac libres, silhouette cardiomédiastinale normale.',
      'Discipline sur examen normal : confirmer les deux incidences et éviter de sur-appeler la trame vasculaire normale.',
    ],
    pitfallEn:
      'Adding hedged uncertainty to a technically adequate normal chest X-ray often precipitates unnecessary CT chest orders.',
    pitfallFr:
      'Ajouter des réserves floues sur une radiographie thoracique normale entraîne souvent des TDM thoraciques inutiles.',
  },
  'xr-004': {
    keyFindingsEn: [
      'Focal right middle lobe airspace consolidation silhouetting the right heart border (classic silhouette sign).',
      'Check retrocardiac and costophrenic zones for parapneumonic effusion and consider follow-up CXR in smokers/age >50 to confirm resolution.',
    ],
    keyFindingsFr: [
      'Consolidation alvéolaire du lobe moyen droit effaçant le bord droit du cœur (signe de la silhouette classique).',
      'Vérifier les culs-de-sac (épanchement) et envisager un contrôle radiographique à distance selon l’âge et les facteurs de risque.',
    ],
    pitfallEn:
      'Loss of the right heart border localizes to RML; loss of the right hemidiaphragm localizes to RLL.',
    pitfallFr:
      'L’effacement du bord droit du cœur localise au lobe moyen; l’effacement de la coupole droite localise au lobe inférieur droit.',
  },
  'xr-005': {
    keyFindingsEn: [
      'Crisp crescentic subdiaphragmatic free intraperitoneal air on upright view confirmed over the liver on left lateral decubitus view.',
      'Immediate STAT call to General Surgery / ED after excluding recent laparoscopy/laparotomy.',
    ],
    keyFindingsFr: [
      'Croissant gazeux sous-diaphragmatique sur cliché debout confirmé au-dessus du foie en décubitus latéral gauche.',
      'Appel STAT immédiat à la chirurgie / urgence après exclusion d’une chirurgie abdominale récente.',
    ],
    pitfallEn:
      'Distinguish true free air from Chilaiditi colonic interposition by looking for colonic haustra.',
    pitfallFr:
      'Distinguer un vrai pneumopéritoine d’une interposition colique de Chilaiditi en recherchant des haustrations.',
  },
  'xr-006': {
    keyFindingsEn: [
      'Multiple dilated central small-bowel loops (>3 cm) with valvulae conniventes and stepladder air-fluid levels.',
      'Recommend contrast CT abdomen/pelvis to pinpoint the transition zone and exclude closed-loop ischemia.',
    ],
    keyFindingsFr: [
      'Multiples anses grêles centrales dilatées (> 3 cm) avec valvules conniventes et niveaux hydro-aériques étagés.',
      'Recommander une TDM abdomino-pelvienne injectée pour localiser la zone de transition et éliminer une ischémie.',
    ],
    pitfallEn:
      'A plain radiograph cannot exclude closed-loop strangulation or early bowel necrosis.',
    pitfallFr:
      'La radiographie simple ne permet jamais d’exclure une strangulation en anse fermée ni une ischémie débutante.',
  },
  'xr-007': {
    keyFindingsEn: [
      'Subtle impacted femoral neck fracture with trabecular impaction and interrupted Shenton arc.',
      'If initial hip X-ray is negative despite persistent weight-bearing pain, order non-contrast Hip MRI (first-line for occult fracture).',
    ],
    keyFindingsFr: [
      'Fracture engrenée subtile du col fémoral avec impaction trabéculaire et rupture du cintre cervico-obturateur (ligne de Shenton).',
      'Si la radiographie initiale est normale malgré une impotence douloureuse, l’IRM de hanche sans contraste est l’examen de choix.',
    ],
    pitfallEn:
      'Missing an impacted subcapital fracture leads to secondary displacement and avascular necrosis of the femoral head.',
    pitfallFr:
      'Manquer une fracture sous-capitale engrenée expose à un déplacement secondaire et à une ostéonécrose de la tête fémorale.',
  },
  'xr-008': {
    keyFindingsEn: [
      'Symmetric perihilar bat-wing airspace opacities, upper-lobe pulmonary venous cephalization, Kerley B lines, and cardiomegaly.',
      'Flag acute decompensated heart failure / pulmonary edema for rapid diuresis & cardiopulmonary correlation.',
    ],
    keyFindingsFr: [
      'Opacités alvéolaires périhilaires bilatérales en ailes de papillon, redistribution vasculaire apicale, lignes B de Kerley et cardiomégalie.',
      'Signaler un œdème pulmonaire cardiogénique aigu pour prise en charge rapide.',
    ],
    pitfallEn:
      'Differentiate cardiogenic edema from multifocal pneumonia or ARDS by integrating vascular pedicle width, Kerley lines, and bilateral effusions.',
    pitfallFr:
      'Différencier un œdème cardiogénique d’une pneumonie multifocale ou d’un SDRA par les lignes de Kerley, le pédicule vasculaire et les épanchements.',
  },
};

export function getCaseTeachingCallout(
  caseId: string,
  language: InterfaceLanguage,
  sliceCount = 0,
): LocalizedTeachingCallout | null {
  const meta = CASE_TEACHING_META[caseId];
  if (!meta) return null;

  const isFr = language === 'fr';
  const clampSlice = (idx?: number) =>
    typeof idx === 'number' && sliceCount > 1
      ? Math.max(0, Math.min(sliceCount - 1, idx))
      : undefined;

  return {
    keySliceIndex: clampSlice(meta.keySliceIndex),
    keySliceLabel: isFr ? meta.keySliceLabelFr : meta.keySliceLabelEn,
    secondarySliceIndex: clampSlice(meta.secondarySliceIndex),
    secondarySliceLabel: isFr ? meta.secondarySliceLabelFr : meta.secondarySliceLabelEn,
    keyFindings: isFr ? meta.keyFindingsFr : meta.keyFindingsEn,
    pitfall: isFr ? meta.pitfallFr : meta.pitfallEn,
    canadianPearl: isFr ? meta.canadianPearlFr : meta.canadianPearlEn,
  };
}
