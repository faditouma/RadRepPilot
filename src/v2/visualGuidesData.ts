export type VisualGuideCategory =
  | 'Chest & Vascular'
  | 'Neuro'
  | 'Abdomen'
  | 'MSK & Trauma'
  | 'Protocols & US';

export type VisualDiagramKind =
  | 'ctpa-rv-strain'
  | 'contrast-phases'
  | 'ich-comparison'
  | 'aortic-dissection'
  | 'appendicitis-cutoffs'
  | 'sbo-volvulus'
  | 'diverticulitis-pancreatitis'
  | 'adrenal-bosniak'
  | 'brain-mass-approach'
  | 'cxr-landmarks'
  | 'pocus-fast-ruq'
  | 'msk-meniscus-hip';

export interface VisualGuide {
  id: string;
  title: string;
  subtitle: string;
  category: VisualGuideCategory;
  modalityBadge: string;
  accent: 'blue' | 'teal' | 'red' | 'amber' | 'indigo' | 'emerald';
  diagramKind: VisualDiagramKind;
  illustrationSrc?: string;
  takeaway: string;
  protocolSteps: Array<{ step: string; detail: string }>;
  keyCutoffs: Array<{ value: string; label: string; tone?: 'normal' | 'warn' | 'critical' }>;
  mustNotMiss: string[];
  mimicsAndPitfalls: string[];
  statTrigger: string;
  referenceNote: string;
  linkedCaseIds: string[];
  linkedImagingTopicId?: string;
}

export const visualGuideCategories: Array<'All' | VisualGuideCategory> = [
  'All',
  'Chest & Vascular',
  'Neuro',
  'Abdomen',
  'MSK & Trauma',
  'Protocols & US',
];

export const visualGuides: VisualGuide[] = [
  {
    id: 'ctpa-pe-rv-strain',
    title: 'CTPA Pulmonary Embolism & RV Strain',
    subtitle: 'Bolus quality, central burden & right-heart risk stratification',
    category: 'Chest & Vascular',
    modalityBadge: 'CTPA · CHEST',
    accent: 'red',
    diagramKind: 'ctpa-rv-strain',
    illustrationSrc: './guides/ctpa-pe-rv-strain.jpg',
    takeaway: 'Every positive CTPA requires immediate RV/LV ratio assessment and direct clinical communication.',
    protocolSteps: [
      { step: '1. Verify PA Bolus', detail: 'Check main PA attenuation (>=250 HU); distinguish true filling defect from flow artifact.' },
      { step: '2. Map Proximal Extent', detail: 'Audit main PA bifurcation (saddle), lobar, segmental & subsegmental branches.' },
      { step: '3. Grade RV Strain', detail: 'Measure axial RV/LV short-axis ratio, septal flattening/bowing, and IVC contrast reflux.' },
      { step: '4. Audit Lung & Pleura', detail: 'Check peripheral wedge infarcts (Hampton hump region) and alternative chest pain causes.' },
    ],
    keyCutoffs: [
      { value: '>= 250 HU', label: 'Diagnostic main PA opacification target', tone: 'normal' },
      { value: 'RV/LV > 1.0', label: 'Right-heart strain threshold (axial)', tone: 'critical' },
      { value: '< 1.5 mm', label: 'Thin slice reconstruction for subsegmental audit', tone: 'normal' },
    ],
    mustNotMiss: [
      'Central saddle embolus straddling the pulmonary artery bifurcation.',
      'Interventricular septal flattening or bowing toward the LV.',
      'Reflux of dense contrast deep into the IVC and hepatic veins.',
      'Concomitant proximal DVT extension if venous phase included.',
    ],
    mimicsAndPitfalls: [
      'Transient interruption of contrast (Valsalva) diluting central PA bolus.',
      'Hilar / interlobar lymph nodes mimicking intraluminal filling defects.',
      'Respiratory motion streak along lingula and left lower lobe arteries.',
      'Mucus plugging mimicking peripheral pulmonary arterial clot on thick slices.',
    ],
    statTrigger: 'STAT direct call to ED / ICU for saddle, main/lobar bilateral PE, or any sign of RV strain (PERT activation if unstable).',
    referenceNote: 'PERC / Wells · ACR Appropriateness Criteria · ESC PE Guidelines',
    linkedCaseIds: ['ct-001'],
    linkedImagingTopicId: 'suspected-pulmonary-embolism',
  },
  {
    id: 'ct-contrast-phases',
    title: 'CT Contrast Timing & Organ Phase Cheat Sheet',
    subtitle: 'Ordering & verifying the right phase on abdominal & vascular CT',
    category: 'Protocols & US',
    modalityBadge: 'CT · PROTOCOLS',
    accent: 'teal',
    diagramKind: 'contrast-phases',
    illustrationSrc: './guides/ct-contrast-phases.jpg',
    takeaway: 'Matched bolus timing solves most liver, renal, bowel ischemia, and active bleed questions in one scan.',
    protocolSteps: [
      { step: '1. Non-Contrast (0 s)', detail: 'Renal stones, acute hemorrhage, fat/calcification, baseline liver/adrenal attenuation.' },
      { step: '2. Arterial (25–35 s)', detail: 'CTA dissection/GI bleed, HCC hyperenhancement, pancreatic neuroendocrine & vascular trauma.' },
      { step: '3. Portal Venous (65–75 s)', detail: 'Routine acute abdomen (appendicitis, SBO, diverticulitis), hypovascular metastases & DVT/mesenteric veins.' },
      { step: '4. Delayed (3–10 min)', detail: 'Solid-organ laceration pseudoaneurysm vs. active extravasation, cholangiocarcinoma, adrenal washout.' },
    ],
    keyCutoffs: [
      { value: '25–35 s', label: 'Late arterial (liver HCC / pancreas)', tone: 'warn' },
      { value: '65–75 s', label: 'Portal venous (workhorse abdomen)', tone: 'normal' },
      { value: '7–15 min', label: 'Excretory / delayed urothelial & washout', tone: 'normal' },
    ],
    mustNotMiss: [
      'Order non-contrast + arterial + portal venous ("GI bleed / multiphasic CTA") for active hemorrhage.',
      'Check aortic vs. portal enhancement before calling hypovascular liver or splenic lesions.',
      'Dual-phase CT head/neck or chest CTA requires tight arterial tracking.',
    ],
    mimicsAndPitfalls: [
      'Pseudothrombosis in the IVC during early venous phase from unopacified renal vein inflow.',
      'Transient hepatic attenuation differences (THAD) mimicking true arterial tumors.',
      'Dense oral barium/contrast obscuring active GI intraluminal contrast extravasation (avoid oral contrast in GI bleed!).',
    ],
    statTrigger: 'Switch suspected mesenteric ischemia, acute aortic syndrome, or GI bleed requests to multiphasic CTA before scanning.',
    referenceNote: 'ACR Manual on Contrast Media · CAR Protocol Standards',
    linkedCaseIds: ['ct-011', 'ct-015'],
    linkedImagingTopicId: 'acute-nonlocalized-abdominal-pain',
  },
  {
    id: 'acute-ich-trauma-ct',
    title: 'Acute Intracranial Hemorrhage & Herniation Audit',
    subtitle: 'EDH vs. SDH vs. SAH morphology, midline shift & STAT priorities',
    category: 'Neuro',
    modalityBadge: 'CT · NEURO',
    accent: 'red',
    diagramKind: 'ich-comparison',
    illustrationSrc: './guides/acute-ich-trauma-ct.jpg',
    takeaway: 'Shape vs. sutures gives compartment; midline shift, basal cistern effacement & uncal herniation dictate minutes-to-OR.',
    protocolSteps: [
      { step: '1. Classify Compartment', detail: 'EDH (biconvex, stops at sutures), SDH (crescentic, crosses sutures), or SAH (cisterns/sulci).' },
      { step: '2. Quantify Mass Effect', detail: 'Measure septum pellucidum midline shift (mm), effaced basal cisterns, and trapped temporal horn.' },
      { step: '3. Hunt Active Bleeding', detail: 'Check "swirl sign" (hypodense unclotted blood inside acute clot) & bone windows for fracture.' },
      { step: '4. Reverse & Escalate', detail: 'Flag anticoagulation status immediately and trigger STAT Neurosurgery / Stroke notification.' },
    ],
    keyCutoffs: [
      { value: '>= 5 mm', label: 'Critical midline shift surgical alert threshold', tone: 'critical' },
      { value: '60–80 HU', label: 'Acute clotted hemorrhage density on non-con CT', tone: 'warn' },
      { value: '> 30 mL', label: 'ABC/2 parenchymal or EDH high-volume threshold', tone: 'critical' },
    ],
    mustNotMiss: [
      'Effacement of the quadrigeminal, ambient, or suprasellar basal cisterns (impending herniation).',
      'Subarachnoid blood layering symmetrically in the interpeduncular/suprasellar cistern ("star sign").',
      'Always flip to bone windows to spot temporal bone fractures crossing the middle meningeal artery.',
      'Intraventricular extension and acute temporal horn dilatation (early obstructive hydrocephalus).',
    ],
    mimicsAndPitfalls: [
      'Isoacute / hyperacute anemia (<10 g/dL) making acute subdural blood appear nearly isodense to cortex.',
      'Subdural blood layering along the tentorium cerebelli or falx mistakable for normal hyperdense dural thickening.',
      'Intrathecal contrast, pseudosubarachnoid pattern (diffuse cerebral edema), or dense meningioma mimicking SAH.',
    ],
    statTrigger: 'STAT direct call to ED + Neurosurgery for any acute ICH, SAH, midline shift >=5 mm, uncal herniation, or hydrocephalus.',
    referenceNote: 'Canadian CT Head Rule · Brain Trauma Foundation · ACR',
    linkedCaseIds: ['ct-012', 'ct-013', 'ct-014'],
    linkedImagingTopicId: 'head-trauma',
  },
  {
    id: 'aortic-dissection-cta',
    title: 'Acute Aortic Syndrome: Stanford Type A vs. Type B',
    subtitle: 'Intimal flap mapping, root tamponade & malperfusion checklist',
    category: 'Chest & Vascular',
    modalityBadge: 'CTA · AORTA',
    accent: 'red',
    diagramKind: 'aortic-dissection',
    illustrationSrc: './guides/aortic-dissection-cta.jpg',
    takeaway: 'Any ascending aortic involvement is Stanford Type A (emergent open surgery); audit tamponade and branch perfusion first.',
    protocolSteps: [
      { step: '1. Confirm Stanford Class', detail: 'Type A involves ascending aorta (± arch/descending); Type B starts distal to left subclavian.' },
      { step: '2. Audit Life-Threats', detail: 'Inspect pericardium for high-density hemopericardium, aortic root dilatation & coronary ostia.' },
      { step: '3. Track True vs. False', detail: 'True lumen is continuous with aortic root, smaller, brighter & calcified outer wall; false is larger with cobwebs.' },
      { step: '4. Audit End-Organs', detail: 'Check carotids, celiac, SMA, renals, and iliacs for static flap extension or dynamic compression.' },
    ],
    keyCutoffs: [
      { value: 'Type A', label: 'Any ascending flap -> Emergent Cardiac Surgery', tone: 'critical' },
      { value: 'Type B', label: 'Distal to LSA -> ICU BP/HR control (TEVAR if complicated)', tone: 'warn' },
      { value: '>= 5 mm', label: 'Intramural hematoma crescent thickness (non-con >50 HU)', tone: 'warn' },
    ],
    mustNotMiss: [
      'High-attenuation hemopericardium (cardiac tamponade is leading acute cause of death in Type A).',
      'Right or left coronary artery ostial occlusion arising from false lumen.',
      'Bowel, renal, or lower-extremity asymmetric hypoenhancement indicating visceral malperfusion.',
      'Non-contrast series hyperdense crescent diagnostic of Intramural Hematoma (IMH).',
    ],
    mimicsAndPitfalls: [
      'Aortic root pulsation motion artifact (ECG-gating resolves false double-wall crescent!).',
      'Pericardial superior aortic recess fluid mimicking localized IMH or dissection.',
      'Aberrant right subclavian artery (arteria lusoria) posterior to esophagus mistaken for mediastinal hematoma.',
    ],
    statTrigger: 'STAT call to Cardiac / Vascular Surgery & ED for Type A dissection, rupture, IMH, or complicated Type B malperfusion.',
    referenceNote: 'ACC/AHA Aortic Disease Guidelines · ACR Acute Aortic Syndrome',
    linkedCaseIds: ['ct-015', 'ct-010'],
    linkedImagingTopicId: 'suspected-acute-aortic-syndrome',
  },
  {
    id: 'acute-appendicitis-mimics',
    title: 'CT Acute Appendicitis & RLQ Look-Alike Trap Check',
    subtitle: 'Thresholds, perforation clues & why finding appendicitis is never the finish line',
    category: 'Abdomen',
    modalityBadge: 'CT · RLQ PAIN',
    accent: 'amber',
    diagramKind: 'appendicitis-cutoffs',
    illustrationSrc: './guides/acute-appendicitis-mimics.jpg',
    takeaway: 'Check diameter (>6 mm), wall enhancement & perforation — then finish scanning the kidneys, ileum, ovaries & vessels.',
    protocolSteps: [
      { step: '1. Trace Cecal Base', detail: 'Locate ileocecal valve and trace the blind-ending appendix tip continuously in axial + coronal.' },
      { step: '2. Measure & Inspect', detail: 'Look for >6–7 mm fluid-filled lumen, wall thickening (>2 mm), hyperemia, stranding & appendicolith.' },
      { step: '3. Rule Out Perforation', detail: 'Audit for focal mural defect, extraluminal gas/appendicolith, or organized RLQ abscess (>=3–4 cm).' },
      { step: '4. Audit RLQ Mimics & Variants', detail: 'Check Meckel diverticulitis, terminal ileitis, epiploic appendagitis, and incidental renal fusion.' },
    ],
    keyCutoffs: [
      { value: '> 6–7 mm', label: 'Abnormal non-compressible distended caliber', tone: 'warn' },
      { value: '> 2 mm', label: 'Mural thickening + mucosal hyperemia', tone: 'warn' },
      { value: 'Free Gas / Defect', label: 'Focal wall discontinuity = Perforated', tone: 'critical' },
    ],
    mustNotMiss: [
      'Dropped appendicolith outside the appendix lumen (strong indicator of perforation!).',
      'Incidental congenital anomalies (horseshoe kidney, malrotation) before laparoscopic ports are placed.',
      'Normal appendix + inflamed distal ileal outpouching = Meckel diverticulitis mimic.',
      'Ovarian torsion or ruptured hemorrhagic cyst in reproductive-age patients.',
    ],
    mimicsAndPitfalls: [
      'Air-filled compressible 7 mm appendix without surrounding fat stranding can be normal!',
      'Epiploic appendagitis (classic oval fat-density lesion with central dot & hyperattenuating rim — do NOT operate!).',
      'Right-sided colonic diverticulitis or cecal mucinous neoplasm masking appendiceal obstruction.',
    ],
    statTrigger: 'Direct surgical call for perforated appendicitis, abscess requiring IR drainage, or acute Meckel diverticulitis.',
    referenceNote: 'ACR RLQ Pain Criteria · WSES Appendicitis Guidelines',
    linkedCaseIds: ['ct-002', 'ct-006'],
    linkedImagingTopicId: 'right-lower-quadrant-pain',
  },
  {
    id: 'bowel-obstruction-volvulus',
    title: 'Bowel Obstruction, Closed-Loop & Volvulus Workflow',
    subtitle: 'Caliber thresholds, transition points, Rigler triad & ischemia triggers',
    category: 'Abdomen',
    modalityBadge: 'CT / XR · GI',
    accent: 'red',
    diagramKind: 'sbo-volvulus',
    illustrationSrc: './guides/bowel-obstruction-volvulus.jpg',
    takeaway: 'Never stop at "SBO present" — hunt for the transition zone, a second beak (closed-loop), and signs of strangulation.',
    protocolSteps: [
      { step: '1. Confirm Caliber', detail: 'Small bowel >=3 cm, colon >=6 cm (cecum >=9 cm perforation danger zone).' },
      { step: '2. Pinpoint Transition', detail: 'Distinguish dilated proximal loops from decompressed distal ileum; check hernia orifices & scars.' },
      { step: '3. Hunt Specific Etiologies', detail: 'Single vs. dual adjacent transition beaks (closed-loop), whirlpool sign (volvulus), or ectopic stone (Rigler triad).' },
      { step: '4. Clear Strangulation', detail: 'Audit bowel wall enhancement (symmetric vs. absent/target), mesenteric fluid/engorgement & pneumatosis.' },
    ],
    keyCutoffs: [
      { value: '>= 3.0 cm', label: 'Dilated small bowel threshold', tone: 'warn' },
      { value: '>= 9–12 cm', label: 'Cecum critical perforation danger zone', tone: 'critical' },
      { value: 'Absent Enhance', label: 'Specific sign of bowel wall ischemia/necrosis', tone: 'critical' },
    ],
    mustNotMiss: [
      'Pneumobilia + SBO + ectopic calcified/laminated stone = Gallstone ileus / Bouveret syndrome (Rigler triad).',
      'Radial C- or U-shaped fluid-filled loop with converging engorged mesenteric vessels (closed-loop SBO).',
      'Sigmoid or cecal volvulus mesenteric whirlpool sign.',
      'Missed incarcerated femoral, obturator, or Spigelian hernia in elderly patients.',
    ],
    mimicsAndPitfalls: [
      'Post-operative paralytic ileus dilates both small bowel AND colon smoothly without a discrete transition beak.',
      'Fecalization ("small bowel feces sign") often sits directly upstream from the mechanical transition zone — use it as a homing beacon!',
      'Non-contrast scan misses subtle bowel wall hypoenhancement vs. hyperenhancement of congestion.',
    ],
    statTrigger: 'STAT surgical call for closed-loop obstruction, sigmoid/cecal volvulus, wall hypoenhancement, pneumatosis, or perforation.',
    referenceNote: 'ACR Suspected Small-Bowel Obstruction · Bologna SBO Guidelines',
    linkedCaseIds: ['ct-004', 'ct-005', 'ct-007', 'xr-006'],
    linkedImagingTopicId: 'suspected-small-bowel-obstruction',
  },
  {
    id: 'diverticulitis-pancreatitis-ct',
    title: 'Diverticulitis Staging & Revised Atlanta Pancreatitis',
    subtitle: 'Complicated perforation/abscess vs. <4-week & >=4-week collections',
    category: 'Abdomen',
    modalityBadge: 'CT · GI ACUTE',
    accent: 'amber',
    diagramKind: 'diverticulitis-pancreatitis',
    illustrationSrc: './guides/diverticulitis-pancreatitis-ct.jpg',
    takeaway: 'Spot tiny extraluminal air bubbles in diverticulitis and use strict 4-week Revised Atlanta terms in pancreatitis.',
    protocolSteps: [
      { step: '1. Acute Diverticulitis Audit', detail: 'Identify thickened colonic wall + diverticula + disproportionate fat stranding.' },
      { step: '2. Stage Hinchey Complexity', detail: 'Check pericolic gas locules, drainable abscess (>=3–4 cm), and distant pneumoperitoneum.' },
      { step: '3. Pancreatitis Timing Rule', detail: 'Avoid CT <24–48h in clear clinical pancreatitis unless excluding alternative surgical mimic.' },
      { step: '4. Apply Revised Atlanta', detail: 'Use APFC (<4 wk) vs. Pseudocyst (>=4 wk) for pure fluid; ANC / WON if necrotic debris present.' },
    ],
    keyCutoffs: [
      { value: '4 Weeks', label: 'Threshold between Acute (APFC/ANC) & Walled-Off', tone: 'normal' },
      { value: '>= 3–4 cm', label: 'Diverticular abscess IR drainage threshold', tone: 'warn' },
      { value: 'Non-Enhancing', label: 'Pancreatic parenchymal necrosis indicator', tone: 'critical' },
    ],
    mustNotMiss: [
      'Tiny extraluminal pericolic gas bubbles just outside the sigmoid colon.',
      'Splenic vein or superior mesenteric vein thrombosis in severe acute pancreatitis.',
      'Gastroduodenal/splenic artery pseudoaneurysm inside necrotic pancreatitis collections.',
      'Residual gallstones/choledocholithiasis as reversible biliary cause.',
    ],
    mimicsAndPitfalls: [
      'Calling <4 week acute fluid a "pseudocyst" — misleads management and follow-up.',
      'Colorectal adenocarcinoma mimicking focal sigmoid diverticulitis (shouldering, lymphadenopathy, minimal stranding) -> advise colonoscopy follow-up!',
      'Early (<24h) CT falsely appearing interstitial before focal pancreatic necrosis demarcates.',
    ],
    statTrigger: 'Urgent call for diffuse pneumoperitoneum, drainable abscess, infected necrosis gas bubbles, or peripancreatic pseudoaneurysm.',
    referenceNote: 'Revised Atlanta Classification · Hinchey / WSES Diverticulitis',
    linkedCaseIds: ['ct-016', 'ct-017'],
    linkedImagingTopicId: 'left-lower-quadrant-pain',
  },
  {
    id: 'adrenal-bosniak-incidentals',
    title: 'Incidentalomas: Adrenal Nodule & Bosniak v2019 Ladder',
    subtitle: 'Preventing over-biopsy while catching indeterminate high-risk lesions',
    category: 'Abdomen',
    modalityBadge: 'CT / MRI · INCIDENTAL',
    accent: 'teal',
    diagramKind: 'adrenal-bosniak',
    illustrationSrc: './guides/adrenal-bosniak-incidentals.jpg',
    takeaway: 'Adrenal macroscopic fat or <=10 HU lipid-rich adenoma means STOP — no biopsy. Check septa thickness & enhancement in renal cysts.',
    protocolSteps: [
      { step: '1. Adrenal "Leave-Me-Alone"', detail: 'Macroscopic fat = benign myelolipoma; homogeneous <=10 HU on non-con CT = benign adenoma.' },
      { step: '2. Adrenal Washout (if >10 HU)', detail: 'Obtain 60–70s venous + 15-min delayed CT: APW >=60% or RPW >=40% supports benign adenoma.' },
      { step: '3. Bosniak I / II Renal Cyst', detail: 'Thin <=2 mm wall, few thin septa, <=20 HU (or >=70 HU hyperdense <=3 cm) -> benign, ignore.' },
      { step: '4. Bosniak IIF / III / IV', detail: 'Minimal thickening (IIF = follow-up); thick >=4 mm/irregular septa (III) or enhancing nodule >=4 mm (IV) = Urology.' },
    ],
    keyCutoffs: [
      { value: '<= 10 HU', label: 'Benign lipid-rich adrenal adenoma (non-con)', tone: 'normal' },
      { value: 'APW >= 60%', label: 'Adrenal washout benign cutoff (15-min delay)', tone: 'normal' },
      { value: '>= 4 mm Nodule', label: 'Enhancing solid component = Bosniak IV', tone: 'critical' },
    ],
    mustNotMiss: [
      'Never biopsy a suspected pheochromocytoma without biochemical catecholamine exclusion first!',
      'Hypervascular RCC / HCC metastases can falsely meet washout criteria -> know cancer history.',
      'Macroscopic fat within an adrenal nodule is diagnostic myelolipoma (unlike retroperitoneal liposarcoma).',
    ],
    mimicsAndPitfalls: [
      'Pseudoenhancement of small (<1.5 cm) endophytic renal cysts inside intensely enhancing cortex.',
      'Exophytic renal angiomyolipoma (AML — macroscopic fat + vessel feeding into renal cortex) vs. liposarcoma.',
      'Recommending biopsy or PET on a 2 cm <=10 HU adrenal adenoma in a patient without malignancy history.',
    ],
    statTrigger: 'Urgent biochemical screen & surgical warning if hypervascular adrenal mass + hypertension/spells (rule out pheochromocytoma before any procedure).',
    referenceNote: 'ACR Incidental Findings Committee · Bosniak Classification v2019',
    linkedCaseIds: ['ct-008'],
    linkedImagingTopicId: 'adrenal-mass-evaluation',
  },
  {
    id: 'brain-tumor-mri-approach',
    title: 'Brain Mass & Hydrocephalus Systematic MRI Approach',
    subtitle: 'Intra- vs. extra-axial signs & posterior fossa high-yield differentials',
    category: 'Neuro',
    modalityBadge: 'MRI / CT · NEURO',
    accent: 'indigo',
    diagramKind: 'brain-mass-approach',
    illustrationSrc: './guides/brain-tumor-mri-approach.jpg',
    takeaway: 'Localize compartment first (CSF cleft = extra-axial), grade hydrocephalus/herniation second, then screen the spine on 4th-ventricle tumors.',
    protocolSteps: [
      { step: '1. Intra vs. Extra-Axial', detail: 'Extra-axial buckles gray-white junction inward and displays CSF cleft + broad dural base/tail.' },
      { step: '2. Grade Herniation & CSF', detail: 'Check fourth ventricular outflow, third/lateral ventricle dilatation & transependymal FLAIR edema.' },
      { step: '3. Diff-Weighted & Contrast', detail: 'Dense DWI restriction in pediatric/young posterior fossa favors medulloblastoma over pilocytic astrocytoma.' },
      { step: '4. Stage the Neuroaxis', detail: 'Any 4th-ventricular tumor (medulloblastoma, ependymoma) requires contrast MRI of the whole spine.' },
    ],
    keyCutoffs: [
      { value: 'CSF Cleft + Tail', label: 'Hallmark extra-axial dural mass (e.g. Meningioma)', tone: 'normal' },
      { value: 'Bright DWI / Dark ADC', label: 'High cellularity / Medulloblastoma signature', tone: 'warn' },
      { value: 'Whole-Spine T1+C', label: 'Mandatory drop-metastasis screen (4th ventricle)', tone: 'critical' },
    ],
    mustNotMiss: [
      'Obstructive hydrocephalus with periventricular transependymal edema or cerebellar tonsillar descent.',
      'Dural venous sinus invasion/thrombosis adjacent to convexity/sphenoid meningiomas.',
      'Leptomeningeal "sugar-coating" drop metastases along the cauda equina and cord surface.',
    ],
    mimicsAndPitfalls: [
      'Bilateral symmetric dense basal ganglia/dentate calcifications (Fahr disease) mistaken for acute deep hemorrhage on CT.',
      'Tumefactive demyelination (open-ring incomplete enhancement facing cortex) mimicking glioblastoma.',
      'Forgetting spine MRI before lumbar puncture in any posterior fossa mass (herniation risk!).',
    ],
    statTrigger: 'STAT Neurosurgery call for acute obstructive hydrocephalus, tonsillar herniation, or significant midline shift.',
    referenceNote: 'ACR Brain Tumors · Pediatric & Adult Neuro-Oncology Guidelines',
    linkedCaseIds: ['ct-003', 'ct-009', 'mri-001', 'mri-003'],
    linkedImagingTopicId: 'brain-tumors',
  },
  {
    id: 'cxr-emergencies-lines',
    title: 'On-Call Chest & Abdominal Radiograph Emergencies + Lines',
    subtitle: 'Pneumothorax, subdiaphragmatic free air & exact ICU tube landmarks',
    category: 'Chest & Vascular',
    modalityBadge: 'X-RAY · ON-CALL',
    accent: 'blue',
    diagramKind: 'cxr-landmarks',
    illustrationSrc: './guides/cxr-emergencies-lines.jpg',
    takeaway: 'Sweep apices/costophrenic sulci for hidden supine pneumothorax, check under the right diaphragm, and verify every tube tip in cm.',
    protocolSteps: [
      { step: '1. Check Lines & Tubes First', detail: 'ETT 3–5 cm above carina; CVC/PICC at cavoatrial junction; NGT course & tip below diaphragm.' },
      { step: '2. Audit Pneumothorax', detail: 'Apical visceral pleural line (upright) OR deep radiolucent costophrenic sulcus ("deep sulcus sign", supine).' },
      { step: '3. Rule Out Tension & Edema', detail: 'Contralateral mediastinal shift + flattened hemidiaphragm = tension; Kerley B + bat-wing = edema.' },
      { step: '4. Check Subdiaphragmatic Zone', detail: 'Crescentic lucency under right hemidiaphragm -> acute perforated hollow viscus.' },
    ],
    keyCutoffs: [
      { value: '3–5 cm', label: 'ETT tip above tracheal carina (neutral head)', tone: 'normal' },
      { value: 'Cavoatrial Jct', label: 'Optimal CVC / PICC tip (~2 VB below carina)', tone: 'normal' },
      { value: 'Deep Sulcus / Shift', label: 'Supine PTX / Tension emergency trigger', tone: 'critical' },
    ],
    mustNotMiss: [
      'Contralateral mediastinal shift and hemidiaphragm depression (tension pneumothorax — treat immediately!).',
      'Misplaced feeding/NG tube entering right or left mainstem bronchus before enteral feeds start!',
      'Rigler double-wall sign or crescentic subdiaphragmatic air (perforated viscus).',
      'Retrocardiac or basal silhouette loss on chest radiograph (missed pneumonia).',
    ],
    mimicsAndPitfalls: [
      'Scapular medial border or skin fold mimicking a visceral pleural line (trace vessels beyond it!).',
      'Chilaiditi hepatodiaphragmatic colonic interposition (look for haustra) mimicking free intraperitoneal air.',
      'Supine AP projection magnifying apparent cardiac silhouette width compared with upright PA.',
    ],
    statTrigger: 'STAT bedside team call for tension pneumothorax, unclipped right mainstem ETT, bronchopulmonary NGT placement, or free air.',
    referenceNote: 'ACR ICU Chest Portable · CAR Critical Communication Standards',
    linkedCaseIds: ['xr-002', 'xr-003', 'xr-004', 'xr-005', 'xr-008'],
    linkedImagingTopicId: 'acute-respiratory-illness-in-immunocompetent-patients',
  },
  {
    id: 'fast-ruq-dvt-ultrasound',
    title: 'Emergency Ultrasound: FAST, RUQ, Renal, DVT & TI-RADS',
    subtitle: 'High-yield point-of-care & diagnostic sonography criteria on call',
    category: 'Protocols & US',
    modalityBadge: 'ULTRASOUND · POCUS',
    accent: 'emerald',
    diagramKind: 'pocus-fast-ruq',
    illustrationSrc: './guides/fast-ruq-dvt-ultrasound.jpg',
    takeaway: 'Anechoic wedge in Morison pouch = hemoperitoneum; stone + >3 mm wall = cholecystitis; non-compressible vein = DVT.',
    protocolSteps: [
      { step: '1. Trauma FAST (4 Windows)', detail: 'Inspect Morison pouch (RUQ), splenorenal (LUQ), rectovesical/pouch of Douglas & pericardium.' },
      { step: '2. RUQ Biliary Triad', detail: 'Gallstones + gallbladder wall >3 mm + pericholecystic fluid + sonographic Murphy sign; CBD <=6 mm.' },
      { step: '3. Vascular Compression', detail: 'Normal CFV/femoral/popliteal veins coapt completely with gentle probe pressure; check color/phasicity.' },
      { step: '4. Thyroid ACR TI-RADS', detail: 'Score Composition, Echogenicity, Shape (taller-than-wide), Margins & Echogenic Foci vs. size.' },
    ],
    keyCutoffs: [
      { value: '> 3.0 mm', label: 'Thickened gallbladder wall (cholecystitis)', tone: 'warn' },
      { value: 'CBD <= 6 mm', label: 'Normal common bile duct (+1 mm/decade >60y)', tone: 'normal' },
      { value: 'Non-Compressible', label: 'Diagnostic ultrasound sign of acute DVT', tone: 'critical' },
    ],
    mustNotMiss: [
      'Free fluid wedged between liver and right kidney (Morison pouch positive FAST).',
      'Echogenic thrombus distending common femoral vein (proximal DVT -> high PE risk).',
      'Complicated emphysematous or gangrenous cholecystitis (intramural gas / sloughed membranes).',
      'Moderate-to-severe hydronephrosis in febrile obstructing stone (infected obstructed system = emergent decompression!).',
    ],
    mimicsAndPitfalls: [
      'Smooth gallbladder wall thickening (>3 mm) from ascites, cirrhosis, hypoalbuminemia, or heart failure — NOT cholecystitis without stone/Murphy/fluid.',
      'Parapelvic renal cysts mimicking hydronephrosis (trace continuity across calyces to renal pelvis!).',
      'Lymph node or Baker cyst mistaken for popliteal/femoral vein thrombus.',
    ],
    statTrigger: 'STAT clinical call for positive trauma FAST, acute proximal DVT, obstructive pyelonephritis, or gangrenous cholecystitis.',
    referenceNote: 'ACR Appropriateness Criteria · ACR TI-RADS · SRU Consensus',
    linkedCaseIds: ['us-001', 'us-002', 'us-003', 'us-004', 'us-005'],
    linkedImagingTopicId: 'suspected-lower-extremity-deep-vein-thrombosis',
  },
  {
    id: 'msk-knee-fracture-checklist',
    title: 'Acute MSK Call: Displaced Meniscus, Occult Hip & Sarcoma Rules',
    subtitle: 'Must-know MRI signs, X-ray fracture traps & >5 cm soft-tissue mass red flags',
    category: 'MSK & Trauma',
    modalityBadge: 'MRI / XR · MSK',
    accent: 'indigo',
    diagramKind: 'msk-meniscus-hip',
    illustrationSrc: './guides/msk-knee-fracture-checklist.jpg',
    takeaway: 'Check "Double PCL" on knee MRI, get hip MRI if X-ray is negative with weight-bearing pain, and never "whoops" excise a >5 cm mass.',
    protocolSteps: [
      { step: '1. Knee Bucket-Handle Audit', detail: 'Look on sagittal for absent bow-tie sign + "Double PCL" (or flipped anterior horn); confirm coronal notch fragment.' },
      { step: '2. Hip Fracture / Shenton Audit', detail: 'Trace femoral neck cortex, greater/lesser trochanters, Shenton arc & obturator ring; MRI if occult.' },
      { step: '3. Shoulder Dislocation Views', detail: 'Two orthogonal views (AP + Scapular-Y / Axillary) to prevent missing posterior dislocation!' },
      { step: '4. Deep Soft-Tissue Mass', detail: 'Any lesion >5 cm or deep to fascia -> refer Orthopedic Oncology BEFORE biopsy or excision.' },
    ],
    keyCutoffs: [
      { value: 'Double PCL', label: 'Flipped bucket-handle meniscal fragment in notch', tone: 'warn' },
      { value: '> 5 cm / Deep', label: 'Soft-tissue mass rule -> Sarcoma Center referral', tone: 'critical' },
      { value: '2 Views Min', label: 'Mandatory trauma orthogonal X-ray rule', tone: 'normal' },
    ],
    mustNotMiss: [
      'Displaced bucket-handle meniscal fragment causing mechanical knee locking -> prompt Orthopedic Sports Medicine.',
      'Occult non-displaced femoral neck fracture invisible on initial hip X-ray in osteoporotic falls (order Hip MRI / CT).',
      'Cystic adventitial disease or popliteal entrapment in young non-smokers with claudication on routine knee MRI.',
      'Infiltrative fascial "tail sign" on STIR in soft-tissue myxofibrosarcoma.',
    ],
    mimicsAndPitfalls: [
      'Meniscofemoral ligaments (Humphrey/Wrisberg) or transverse geniculate ligament mimicking an intra-articular meniscal fragment.',
      'Subtle light-bulb sign of posterior shoulder dislocation missed when only a single AP shoulder radiograph is reviewed.',
      'Misidentifying popliteal arterial wall cysts on axial T2 as routine medial Baker cysts.',
    ],
    statTrigger: 'Urgent Orthopedic call for open fracture, neurovascular compromise (e.g. popliteal arterial occlusion), or unstable displaced hip fracture.',
    referenceNote: 'ACR Acute Hip / Knee / Soft-Tissue Mass Criteria · OAR MSK',
    linkedCaseIds: ['mri-002', 'mri-004', 'mri-005', 'xr-001', 'xr-007'],
    linkedImagingTopicId: 'acute-hip-pain',
  },
];
