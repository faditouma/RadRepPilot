/**
 * Exact idiomatic Canadian medical French dictionary for all 30 non-Night-Float
 * Case Studio cases (vignettes, source diagnoses, series/view labels, questions,
 * options, rubric titles, critical errors, and conflict validation messages).
 */
export const caseLibraryStringsFr: Record<string, string> = {
  // Conflicts across Night-Float / shared cases
  'Findings report no PE while Impression reports saddle PE.':
    'Les constatations excluent une EP tandis que la conclusion indique une EP en selle.',
  'Findings report a normal RLQ while Impression reports appendicitis.':
    'Les constatations décrivent une FID normale tandis que la conclusion indique une appendicite.',
  'Findings describe mild ileus while Impression reports sigmoid volvulus.':
    'Les constatations décrivent un iléus léger tandis que la conclusion indique un volvulus du sigmoïde.',

  // ct-003 (Sphenoid wing meningioma)
  'Progressive headache and focal neurologic symptoms. Scroll through the coronal contrast-enhanced head CT stack (26 slices) to localize the lesion (intra- vs extra-axial) and assess mass effect.':
    'Céphalées progressives et symptômes neurologiques focaux. Défilez la série coronale de TDM cérébrale injectée (26 coupes) pour localiser la lésion (intra- ou extra-axiale) et évaluer l’effet de masse.',
  'Sphenoid wing meningioma with vasogenic edema': 'Méningiome de l’aile du sphénoïde avec œdème vasogénique',
  'Characterize the enhancing mass and its compartment:': 'Caractérisez la masse rehaussée et son compartiment :',
  'Well-circumscribed, homogeneously enhancing extra-axial dural-based mass (sphenoid wing meningioma pattern)':
    'Masse extra-axiale bien limitée, à large base durale et rehaussement homogène (aspect de méningiome sphénoïdal)',
  'Thin-walled centrally necrotic ring-enhancing intra-axial abscess':
    'Abcès intra-axial à paroi fine, centre nécrotique et rehaussement annulaire',
  'No intracranial mass': 'Aucune masse intracrânienne',
  'Assess surrounding brain parenchyma and mass effect:': 'Évaluez le parenchyme cérébral adjacent et l’effet de masse :',
  'Surrounding hypodense vasogenic edema with sulcal effacement and midline shift':
    'Œdème vasogénique hypodense périlésionnel avec effacement sulcal et déviation de la ligne médiane',
  'No perilesional edema or mass effect': 'Aucun œdème périlésionnel ni effet de masse',
  'Most appropriate clinical impression?': 'Quelle est la conclusion clinique la plus appropriée ?',
  'Large extra-axial dural-based mass favoring sphenoid wing meningioma with vasogenic edema & mass effect; MRI & neurosurgical correlation advised':
    'Volumineuse masse extra-axiale à base durale évoquant un méningiome de l’aile du sphénoïde avec œdème vasogénique et effet de masse; IRM et avis neurochirurgical recommandés',
  'Normal contrast head CT': 'TDM cérébrale injectée normale',
  'Recognize extra-axial homogeneously enhancing dural mass':
    'Reconnaître une masse durale extra-axiale à rehaussement homogène',
  'Quantify/report vasogenic edema and mass effect': 'Quantifier et documenter l’œdème vasogénique et l’effet de masse',
  'Missed large intracranial mass with vasogenic edema and mass effect.':
    'Volumineuse masse intracrânienne avec œdème vasogénique et effet de masse manquée.',
  'Findings deny a mass while Impression reports meningioma.':
    'Les constatations excluent une masse tandis que la conclusion indique un méningiome.',

  // ct-004 (Bouveret syndrome)
  'Older adult with intractable vomiting and upper abdominal distension. Scroll through the axial CT abdomen stack (26 slices) and look for all components of Rigler’s triad.':
    'Adulte âgé présentant des vomissements incoercibles et une distension abdominale haute. Défilez la série axiale de TDM abdominale (26 coupes) pour rechercher les trois éléments de la triade de Rigler.',
  'Bouveret syndrome (gallstone ileus / Rigler’s triad)': 'Syndrome de Bouveret (iléus biliaire / triade de Rigler)',
  'Which combination of findings (Rigler’s triad) is demonstrated on this CT stack?':
    'Quelle combinaison de signes (triade de Rigler) observez-vous sur cette série TDM ?',
  'Pneumobilia + marked gastric/proximal duodenal distension + impacted ectopic gallstone in the duodenum/pylorus':
    'Aérobilie + distension gastrique/duodénale proximale majeure + calcul biliaire ectopique enclavé dans le duodénum/pylore',
  'Uncomplicated acute interstitial pancreatitis only': 'Pancréatite aiguë interstitielle non compliquée uniquement',
  'Normal upper abdominal CT': 'TDM abdominale supérieure normale',
  'Best unifying diagnosis?': 'Quel est le diagnostic unificateur le plus probable ?',
  'Bouveret syndrome (gastric outlet obstruction from gallstone ileus / cholecystoduodenal fistula)':
    'Syndrome de Bouveret (obstruction gastrique sur iléus biliaire / fistule cholécysto-duodénale)',
  'Acute appendicitis': 'Appendicite aiguë',
  'Normal exam': 'Examen normal',
  'Identify Rigler’s triad (pneumobilia, gastric distension, ectopic stone)':
    'Identifier la triade de Rigler (aérobilie, distension gastrique, calcul ectopique)',
  'Recognize Bouveret syndrome & bilioenteric fistula':
    'Reconnaître le syndrome de Bouveret et la fistule bilio-digestive',
  'Missed gastric outlet obstruction and Rigler’s triad.':
    'Obstruction de la vidange gastrique et triade de Rigler manquées.',
  'Findings are normal while Impression states Bouveret syndrome.':
    'Les constatations sont normales tandis que la conclusion indique un syndrome de Bouveret.',

  // ct-006 (Meckel diverticulitis)
  '80-year-old woman with right lower quadrant pain and elevated inflammatory markers. Scroll through the portal-venous coronal CT stack (12 slices) to localize the inflamed blind-ending structure.':
    'Femme de 80 ans présentant une douleur en fosse iliaque droite et un syndrome inflammatoire biologique. Défilez la série coronale en phase portale (12 coupes) pour localiser la structure borgne enflammée.',
  "Acute Meckel's diverticulitis": 'Diverticulite aiguë de Meckel',
  'Where does the inflamed blind-ending outpouching arise?':
    'Sur quel segment digestif s’implante le diverticule borgne enflammé ?',
  'Distal ileum (acute Meckel diverticulitis with surrounding inflammatory stranding)':
    'Iléon distal (diverticulite aiguë de Meckel avec infiltration inflammatoire périphérique)',
  'No focal bowel inflammation': 'Aucune inflammation digestive focale',
  'What key diagnostic rule differentiates Meckel diverticulitis from acute appendicitis on CT?':
    'Quelle règle diagnostique clé permet de distinguer une diverticulite de Meckel d’une appendicite aiguë à la TDM ?',
  'Tracing a separate normal appendix arising from the cecum while the lesion attaches to the distal ileum':
    'Identifier un appendice cæcal distinct et normal tout en démontrant l’implantation de la lésion sur l’iléon distal',
  'RLQ location alone establishes appendicitis': 'La localisation en FID suffit à poser le diagnostic d’appendicite',
  'Select attending Impression:': 'Choisissez la conclusion attendue :',
  'Acute Meckel diverticulitis — surgical evaluation for inflamed distal ileal outpouching':
    'Diverticulite aiguë de Meckel — évaluation chirurgicale pour diverticule iléal distal enflammé',
  'Uncomplicated constipation': 'Constipation non compliquée',
  'Identify inflamed ileal outpouching (Meckel diverticulitis)':
    'Identifier le diverticule iléal enflammé (diverticulite de Meckel)',
  'Verify separate normal appendix as key mimic differentiator':
    'Vérifier la normalité d’un appendice distinct pour écarter le principal piège',
  'Missed acute inflammatory surgical lesion in the right lower abdomen.':
    'Lésion inflammatoire chirurgicale aiguë de la fosse iliaque droite manquée.',
  'Findings indicate normal bowel while Impression diagnoses Meckel diverticulitis.':
    'Les constatations décrivent un tube digestif normal tandis que la conclusion pose une diverticulite de Meckel.',

  // ct-007 (Gallstone ileus with perforation)
  'Older adult with acute severe epigastric-to-midabdominal pain, bilious vomiting, and leukocytosis. Scroll through the axial CT stack (28 slices) checking the biliary tree, small bowel lumen, and bowel wall.':
    'Adulte âgé présentant une douleur épigastrique et médio-abdominale aiguë sévère, des vomissements bilieux et une leucocytose. Défilez la série axiale TDM (28 coupes) en évaluant les voies biliaires, la lumière et la paroi du grêle.',
  'Gallstone ileus with small bowel necrosis & perforation':
    'Iléus biliaire avec nécrose et perforation de l’intestin grêle',
  'Which constellation defines gallstone ileus (Rigler triad) on this stack?':
    'Quelle constellation définit l’iléus biliaire (triade de Rigler) sur cette série ?',
  'Pneumobilia + small-bowel obstruction + obstructing ectopic gallstone with severe wall ischemia/perforation':
    'Aérobilie + occlusion du grêle + calcul biliaire ectopique obstructif avec ischémie/perforation pariétale sévère',
  'Asymptomatic gallbladder stone without obstruction': 'Lithiase vésiculaire asymptomatique sans occlusion',
  'What complication elevates this beyond simple mechanical SBO?':
    'Quelle complication aggrave ce tableau au-delà d’une occlusion mécanique simple du grêle ?',
  'Small-bowel wall necrosis and perforation at the site of impaction':
    'Nécrose pariétale et perforation du grêle au site d’enclavement du calcul',
  'No ischemic complication; safe for conservative NG decompression alone':
    'Aucune complication ischémique; traitement conservateur par sonde nasogastrique suffisant',
  'Best attending Impression:': 'Quelle est la meilleure conclusion attendue ?',
  'Gallstone ileus complicated by small-bowel necrosis/perforation — emergent surgical call':
    'Iléus biliaire compliqué de nécrose et perforation du grêle — appel chirurgical d’urgence',
  'Elective outpatient hepatobiliary referral': 'Orientation élective en chirurgie hépatobiliaire externe',
  'Recognize Rigler triad + impacted ectopic gallstone':
    'Reconnaître la triade de Rigler et le calcul ectopique enclavé',
  'Flag bowel necrosis/perforation for emergent surgery':
    'Signaler la nécrose/perforation intestinale pour chirurgie urgente',
  'Critical miss: failed to flag bowel wall necrosis/perforation requiring emergent surgery.':
    'Omission critique : nécrose/perforation pariétale imposant une chirurgie urgente non signalée.',
  'Findings indicate uncomplicated cholelithiasis while Impression reports perforated gallstone ileus.':
    'Les constatations indiquent une lithiase vésiculaire simple tandis que la conclusion rapporte un iléus biliaire perforé.',

  // ct-008 (Adrenal myelolipoma)
  'Asymptomatic 58-year-old undergoing abdominal CT for unrelated vague discomfort. Scroll through the axial upper-abdominal stack (26 slices) and characterize the right suprarenal mass.':
    'Patient asymptomatique de 58 ans passant une TDM abdominale pour un inconfort vague sans lien. Défilez la série axiale de l’abdomen supérieur (26 coupes) et caractérisez la masse surrénalienne droite.',
  'Benign adrenal myelolipoma': 'Myélolipome surrénalien bénin',
  'What internal tissue composition characterizes the large suprarenal lesion?':
    'Quelle composition tissulaire interne caractérise cette volumineuse lésion surrénalienne ?',
  'Predominantly macroscopic fat density (−30 to −100 HU) intermixed with soft-tissue myeloid elements':
    'Graisse macroscopique prédominante (-30 à -100 UH) mêlée à des composantes tissulaires myéloïdes',
  'Homogeneous simple water-attenuation cyst (0 HU)': 'Kyste simple homogène de densité liquidienne (0 UH)',
  'Does a classic fat-containing adrenal myelolipoma require biopsy or PET-CT?':
    'Un myélolipome surrénalien graisseux typique nécessite-t-il une biopsie ou une TEP-TDM ?',
  'No — macroscopic fat in a well-circumscribed adrenal mass is virtually pathognomonic of benign myelolipoma':
    'Non — la présence de graisse macroscopique dans une masse surrénalienne bien limitée est quasi pathognomonique d’un myélolipome bénin',
  'Yes — immediate CT-guided biopsy required to exclude metastasis':
    'Oui — biopsie guidée par TDM immédiate requise pour exclure une métastase',
  'Select appropriate attending Impression:': 'Choisissez la conclusion appropriée :',
  'Benign adrenal myelolipoma (incidental finding; no follow-up or biopsy indicated unless symptomatic/giant)':
    'Myélolipome surrénalien bénin (découverte fortuite; aucun suivi ni biopsie indiqué sauf symptôme ou taille géante)',
  'Suspected adrenal cortical carcinoma — urgent oncology staging':
    'Suspicion de corticosurrénalome — bilan d’extension oncologique urgent',
  'Recognize macroscopic fat inside adrenal mass': 'Reconnaître la graisse macroscopique intralésionnelle',
  'Avoid unnecessary biopsy / over-investigation': 'Éviter une biopsie ou une sur-investigation inutile',
  'Unnecessary invasive recommendation: classic macroscopic-fat adrenal myelolipoma is benign.':
    'Recommandation invasive inutile : un myélolipome surrénalien à graisse macroscopique typique est bénin.',
  'Macroscopic fat indicates benign myelolipoma rather than carcinoma.':
    'La graisse macroscopique signe un myélolipome bénin plutôt qu’un carcinome.',

  // ct-009 (Fahr disease)
  'Patient presenting with progressive extrapyramidal symptoms and neuropsychiatric decline. Scroll through the non-contrast axial head CT stack (26 slices) and distinguish extensive calcification from acute hemorrhage.':
    'Patient consultant pour syndrome extrapyramidal progressif et déclin neuropsychiatrique. Défilez la série axiale de TDM cérébrale sans contraste (26 coupes) pour distinguer des calcifications étendues d’une hémorragie aiguë.',
  'Fahr disease (bilateral striatopallidodentate calcinosis)':
    'Maladie de Fahr (calcinose striato-pallido-dentelée bilatérale)',
  'How would you characterize the bilateral hyperdensities in the basal ganglia, thalami, and dentate nuclei?':
    'Comment caractérisez-vous les hyperdensités bilatérales des noyaux gris centraux, thalami et noyaux dentelés ?',
  'Dense, symmetric, coarse calcifications involving basal ganglia, thalami, and subcortical white matter (Fahr pattern)':
    'Calcifications denses, grossières et symétriques des noyaux gris centraux, des thalami et de la substance blanche sous-corticale (aspect de Fahr)',
  'Acute hypertensive intraventricular & lobar hemorrhage with mass effect':
    'Hémorragie hypertensive aiguë intraventriculaire et lobaire avec effet de masse',
  'What critical step separates Primary Fahr Disease from Secondary Fahr Syndrome?':
    'Quelle étape essentielle distingue une maladie de Fahr primaire d’un syndrome de Fahr secondaire ?',
  'Exclude reversible metabolic causes first (serum calcium, phosphate, PTH, vitamin D)':
    'Exclure d’abord les causes métaboliques réversibles (calcémie, phosphatémie, PTH, vitamine D)',
  'Immediate IV thrombolysis': 'Thrombolyse intraveineuse immédiate',
  'Extensive bilateral basal ganglia/cerebellar calcifications (Fahr disease/syndrome) — correlate with calcium/PTH':
    'Calcifications bilatérales étendues des noyaux gris centraux et du cervelet (maladie/syndrome de Fahr) — bilan phosphocalcique et PTH recommandés',
  'Normal non-contrast head CT': 'TDM cérébrale sans contraste normale',
  'Distinguish symmetric coarse calcification from acute hemorrhage':
    'Distinguer les calcifications symétriques d’une hémorragie aiguë',
  'Recommend Ca / PO4 / PTH correlation': 'Recommander un bilan phosphocalcique et PTH',
  'Never conflate bilateral basal ganglia calcifications or deep hyperdensities with thrombolysis eligibility.':
    'Ne jamais confondre des calcifications des noyaux gris centraux ou des hyperdensités profondes avec une indication de thrombolyse.',
  'Findings indicate acute hemorrhage while Impression states Fahr calcification.':
    'Les constatations indiquent une hémorragie aiguë tandis que la conclusion rapporte des calcifications de Fahr.',

  // ct-010 (Arteria lusoria)
  'Adult undergoing contrast-enhanced chest CT for mild dysphagia and superior mediastinal evaluation. Scroll through the 14-slice axial CTA series from the aortic arch superiorly to trace the supra-aortic great vessels.':
    'Adulte passant une angio-TDM thoracique pour dysphagie légère et évaluation du médiastin supérieur. Défilez les 14 coupes axiales à partir de la crosse aortique pour suivre les troncs supra-aortiques.',
  'Aberrant right subclavian artery (arteria lusoria)': 'Artère subclavière droite aberrante (arteria lusoria)',
  'Which congenital aortic arch anomaly is demonstrated coursing behind the esophagus?':
    'Quelle anomalie congénitale de la crosse aortique chemine en arrière de l’œsophage ?',
  'Aberrant right subclavian artery (arteria lusoria) arising from a left aortic arch and passing retroesophageally':
    'Artère subclavière droite aberrante (arteria lusoria) naissant d’une crosse aortique gauche à trajet rétro-œsophagien',
  'Stanford Type A ascending aortic dissection flap': 'Voile intimal de dissection aortique ascendante Stanford type A',
  'Conventional 3-vessel bovine/normal arch branching': 'Disposition classique normale à 3 vaisseaux de la crosse aortique',
  'What associated dilated origin variant should you specifically look for at the aorta takeoff?':
    'Quelle variante dilatée devez-vous rechercher spécifiquement à l’origine aortique de ce vaisseau ?',
  'Kommerell diverticulum at the origin of the aberrant right subclavian artery':
    'Diverticule de Kommerell à l’origine de l’artère subclavière droite aberrante',
  'No origin assessment required': 'Aucune évaluation de l’origine requise',
  'Select clinical Impression:': 'Choisissez la conclusion clinique :',
  'Aberrant right subclavian artery (arteria lusoria) — correlate clinically with dysphagia lusoria / prior to mediastinal procedures':
    'Artère subclavière droite aberrante (arteria lusoria) — évaluer une dysphagie lusoria et signaler avant tout geste médiastinal ou œsophagien',
  'Acute aortic transection requiring emergent thoracotomy':
    'Rupture aortique aiguë nécessitant une thoracotomie d’urgence',
  'Identify retroesophageal aberrant right subclavian artery':
    'Identifier l’artère subclavière droite aberrante rétro-œsophagienne',
  'Inspect origin for Kommerell diverticulum': 'Vérifier l’origine pour un diverticule de Kommerell',
  'Congenital aberrant right subclavian variant should not be mislabeled as acute aortic rupture.':
    'Une variante congénitale d’artère subclavière aberrante ne doit pas être confondue avec une rupture aortique aiguë.',

  // ct-012 (Acute SDH)
  '76-year-old on apixaban with progressive confusion and headache 48 hours after a minor ground-level fall. Evaluate the extra-axial spaces, ventricles, and midline.':
    'Patient de 76 ans sous apixaban présentant confusion progressive et céphalée 48 heures après une chute de sa hauteur. Évaluez les espaces extra-axiaux, les ventricules et la ligne médiane.',
  'Acute subdural hematoma with midline shift': 'Hématome sous-dural aigu avec déviation de la ligne médiane',
  'Axial Non-Con CT Head': 'TDM cérébrale axiale sans contraste',
  'Describe the extra-axial collection morphology and crossing behavior:':
    'Décrivez la morphologie de la collection extra-axiale et son rapport aux sutures :',
  'Crescentic (concavo-convex) extra-axial collection crossing cranial sutures — acute subdural hematoma':
    'Collection extra-axiale en croissant (concavo-convexe) franchissant les sutures crâniennes — hématome sous-dural aigu',
  'Biconvex lenticular collection bounded strictly by cranial sutures (epidural)':
    'Collection biconvexe lenticulaire limitée strictement par les sutures (épidurale)',
  'No extra-axial hemorrhage': 'Aucune hémorragie extra-axiale',
  'What critical secondary signs must be measured immediately on head CT?':
    'Quels signes secondaires critiques doivent être mesurés immédiatement sur la TDM cérébrale ?',
  'Midline shift (in mm), ventricular compression, sulcal effacement, and basal cistern patency':
    'Déviation de la ligne médiane (en mm), compression ventriculaire, effacement sulcal et perméabilité des citernes basales',
  'Ignore midline structures unless skull fracture is present':
    'Ignorer les structures médianes en l’absence de fracture crânienne',
  'Select urgent Impression:': 'Choisissez la conclusion urgente :',
  'Large acute subdural hematoma with mass effect and midline shift — STAT Neurosurgery call & anticoagulation reversal':
    'Volumineux hématome sous-dural aigu avec effet de masse et déviation médiane — appel STAT en neurochirurgie et antagonisation anticoagulante',
  'Benign chronic arachnoid cyst — routine clinic follow-up':
    'Kyste arachnoïdien chronique bénin — suivi clinique de routine',
  'Identify crescentic acute subdural hematoma crossing sutures':
    'Identifier l’hématome sous-dural aigu en croissant franchissant les sutures',
  'Quantify midline shift & perform STAT neurosurgical notification':
    'Quantifier la déviation médiane et effectuer un appel STAT en neurochirurgie',
  'Critical can’t-miss neuro emergency: missed large acute subdural hematoma with mass effect.':
    'Urgence neurochirurgicale critique : volumineux hématome sous-dural aigu avec effet de masse manqué.',
  'Findings indicate normal CT while Impression warns of subdural hematoma.':
    'Les constatations décrivent une TDM normale tandis que la conclusion signale un hématome sous-dural.',

  // ct-013 (Acute EDH)
  '87-year-old after head strike with rapid drop in Glasgow Coma Scale. Evaluate the convexity extra-axial collection and herniation risk.':
    'Patient de 87 ans après traumatisme crânien avec baisse rapide du score de Glasgow. Évaluez la collection extra-axiale de la convexité et le risque d’engagement.',
  'Acute epidural hematoma': 'Hématome épidural aigu',
  'What classic configuration defines this acute extra-axial hemorrhage?':
    'Quelle morphologie classique définit cette hémorragie extra-axiale aiguë ?',
  'Hyperdense biconvex (lentiform / "lemon-shaped") collection compressing brain — acute epidural hematoma':
    'Collection hyperdense biconvexe (lentiforme / « en lentille ») comprimant le cerveau — hématome épidural aigu',
  'Thin chronic crescentic hygroma without mass effect': 'Fin hygroma chronique en croissant sans effet de masse',
  'Normal brain CT': 'TDM cérébrale normale',
  'Why do lower-attenuation "swirl" foci inside an acute EDH matter?':
    'Pourquoi des foyers hypodenses en « tourbillon » (swirl sign) au sein d’un HED aigu sont-ils capitaux ?',
  'Indicates hyperacute unclotted active arterial bleeding ("swirl sign") and rapid expansion risk':
    'Signe un saignement artériel actif hyperaigu non coagulé (« swirl sign ») et un risque d’expansion rapide',
  'Represents benign old encephalomalacia': 'Correspond à une encéphalomalacie ancienne bénigne',
  'Select STAT Impression:': 'Choisissez la conclusion STAT :',
  'Large acute epidural hematoma with severe mass effect — emergent Neurosurgery notification':
    'Volumineux hématome épidural aigu avec effet de masse sévère — appel d’urgence en neurochirurgie',
  'Schedule non-urgent outpatient brain MRI in 4 weeks':
    'Planifier une IRM cérébrale externe non urgente dans 4 semaines',
  'Identify biconvex acute epidural hematoma': 'Identifier l’hématome épidural aigu biconvexe',
  'Recognize active hemorrhage ("swirl sign") urgency':
    'Reconnaître l’urgence d’un saignement actif (« swirl sign »)',
  'Fatal emergency miss: large acute epidural hematoma with impending herniation.':
    'Urgence vitale manquée : volumineux hématome épidural aigu avec menace d’engagement.',
  'Findings indicate normal CT while Impression reports epidural hematoma.':
    'Les constatations indiquent une TDM normale tandis que la conclusion rapporte un hématome épidural.',

  // ct-014 (Acute SAH)
  'Patient presenting with abrupt maximal-intensity ("worst headache of life") onset, neck stiffness, and photophobia. Evaluate the basal cisterns and Sylvian fissures.':
    'Patient consultant pour céphalée brutale d’intensité maximale d’emblée (« pire céphalée de sa vie »), raideur nucale et photophobie. Évaluez les citernes basales et les vallées sylviennes.',
  'Acute aneurysmal-pattern subarachnoid hemorrhage': 'Hémorragie sous-arachnoïdienne aiguë d’allure anévrismale',
  'Axial Non-Con CT Head (Basal Cisterns)': 'TDM cérébrale axiale sans contraste (citernes basales)',
  'Where is abnormal hyperdensity distributed on this non-contrast CT head?':
    'Où se situe l’hyperdensité anormale sur cette TDM cérébrale sans contraste ?',
  'Diffuse hyperdensity filling the suprasellar cistern, interpeduncular cistern, and Sylvian fissures — acute SAH':
    'Hyperdensité diffuse comblant la citerne suprasellaire, la citerne interpédonculaire et les vallées sylviennes — HSA aiguë',
  'Dark CSF-filled basal cisterns without hemorrhage': 'Citernes basales hypodenses remplies de LCS sans hémorragie',
  'What next study is immediately indicated in non-traumatic basal cistern SAH?':
    'Quel examen complémentaire est immédiatement indiqué devant une HSA basale non traumatique ?',
  'Emergent CTA Head (+ Neck) to identify ruptured cerebral aneurysm + STAT Neurosurgery':
    'Angio-TDM cérébrale (+ cervicale) en urgence pour rechercher un anévrisme rompu + appel STAT en neurochirurgie',
  'No vascular imaging needed; discharge with oral analgesics':
    'Aucune imagerie vasculaire requise; congé avec analgésiques oraux',
  'Detect diffuse basal-cistern subarachnoid hemorrhage':
    'Détecter l’hémorragie sous-arachnoïdienne diffuse des citernes basales',
  'Recommend emergent CTA Head + STAT communication':
    'Recommander une angio-TDM cérébrale urgente et un appel STAT',
  'Missed aneurysmal subarachnoid hemorrhage in a thunderclap headache presentation.':
    'Hémorragie sous-arachnoïdienne anévrismale manquée devant une céphalée en coup de tonnerre.',
  'Findings note normal cisterns while Impression requests urgent aneurysm CTA.':
    'Les constatations décrivent des citernes normales tandis que la conclusion demande une angio-TDM urgente.',

  // ct-015 (Stanford Type A dissection)
  'Hypertensive patient with sudden maximal-onset tearing anterior chest pain radiating to the interscapular back and unequal upper-extremity blood pressures. Evaluate both the ascending and descending thoracic aorta.':
    'Patient hypertendu présentant une douleur thoracique antérieure brutale déchirante irradiant entre les omoplates et une asymétrie tensionnelle aux membres supérieurs. Évaluez l’aorte thoracique ascendante et descendante.',
  'Stanford Type A aortic dissection': 'Dissection aortique Stanford type A',
  'Axial CTA Thorax': 'Angio-TDM thoracique axiale',
  'Which Stanford classification applies when the intimal flap involves the ascending aorta?':
    'Quelle classification de Stanford s’applique lorsque le voile intimal touche l’aorte ascendante ?',
  'Stanford Type A aortic dissection (intimal flap visible in both ascending and descending aorta)':
    'Dissection aortique Stanford type A (voile intimal visible dans l’aorte ascendante et descendante)',
  'Stanford Type B dissection (ascending aorta completely spared)':
    'Dissection Stanford type B (aorte ascendante entièrement épargnée)',
  'No intimal flap; normal thoracic aorta': 'Aucun voile intimal; aorte thoracique normale',
  'What 3 life-threatening Type A complications must be audited across the full CTA?':
    'Quelles 3 complications mortelles d’une dissection type A doivent être vérifiées sur toute l’angio-TDM ?',
  'Hemopericardium/tamponade, coronary ostia/aortic root involvement, and arch/visceral branch malperfusion':
    'Hémopéricarde/tamponnade, atteinte des ostia coronaires/racine aortique et malperfusion des branches de la crosse ou viscérales',
  'Only descending aortic diameter matters acutely':
    'Seul le calibre de l’aorte descendante importe en phase aiguë',
  'Stanford Type A aortic dissection — STAT Cardiac/Cardiothoracic Surgery call + strict impulse/BP control':
    'Dissection aortique Stanford type A — appel STAT en chirurgie cardiaque + contrôle strict de la tension et de la fréquence cardiaque',
  'Chronic incidental aneurysm — repeat CTA in 12 months':
    'Anévrisme chronique fortuit — angio-TDM de contrôle dans 12 mois',
  'Correctly classify Stanford Type A (ascending involvement)':
    'Classifier correctement en Stanford type A (atteinte ascendante)',
  'Audit hemopericardium, coronary/root extension & malperfusion':
    'Vérifier hémopéricarde, atteinte coronaire/racine et malperfusion',
  'Fatal can’t-miss vascular emergency: missed acute Stanford Type A aortic dissection.':
    'Urgence vasculaire vitale à ne pas manquer : dissection aortique aiguë Stanford type A manquée.',
  'Critical misclassification: ascending flap means Stanford Type A (emergent surgery), not Type B.':
    'Erreur critique de classification : un voile intimal ascendant définit un type A (chirurgie urgente), non un type B.',
  'Findings describe normal aorta while Impression calls Type A dissection.':
    'Les constatations décrivent une aorte normale tandis que la conclusion pose une dissection type A.',

  // ct-016 (Perforated diverticulitis)
  'Adult presenting with acute left lower quadrant pain, fever, leukocytosis, and focal guarding. Inspect the sigmoid colon, pericolic fat, and adjacent extraluminal gas.':
    'Adulte consultant pour douleur aiguë en fosse iliaque gauche, fièvre, leucocytose et défense focale. Inspectez le côlon sigmoïde, la graisse péricolique et l’air extraluminal adjacent.',
  'Acute perforated sigmoid diverticulitis': 'Diverticulite sigmoïdienne aiguë perforée',
  'Axial CT Pelvis (LLQ)': 'TDM pelvienne axiale (FIG)',
  'What finding elevates this beyond uncomplicated sigmoid diverticulitis?':
    'Quel signe classe cette atteinte au-delà d’une diverticulite sigmoïdienne non compliquée ?',
  'Sigmoid colonic wall thickening & fat stranding WITH extraluminal free gas (perforated diverticulitis)':
    'Épaississement pariétal sigmoïdien et infiltration graisseuse AVEC bulles d’air extraluminal (diverticulite perforée)',
  'Incidentally noted uncomplicated diverticulosis without inflammation':
    'Diverticulose non compliquée fortuite sans inflammation',
  'Why does distinguishing contained paracolic air/abscess vs. diffuse free peritonitis matter clinically?':
    'Pourquoi est-il capital de distinguer un air/abcès péricolique cloisonné d’une péritonite généralisée ?',
  'Guides Hinchey staging (IV antibiotics ± percutaneous IR drainage vs. emergent surgical washout)':
    'Guide la stadification de Hinchey (antibiothérapie IV ± drainage percutané RI vs lavage chirurgical d’urgence)',
  'Managed identically with oral fiber supplementation':
    'Prise en charge identique par supplémentation orale en fibres',
  'Select appropriate Impression:': 'Choisissez la conclusion appropriée :',
  'Complicated acute sigmoid diverticulitis with perforation — urgent Surgery consultation':
    'Diverticulite sigmoïdienne aiguë compliquée de perforation — consultation chirurgicale urgente',
  'Normal colon; elective screening colonoscopy': 'Côlon normal; coloscopie de dépistage élective',
  'Detect sigmoid diverticulitis + extraluminal perforation gas':
    'Détecter la diverticulite sigmoïdienne et l’air extraluminal de perforation',
  'Assess abscess size & staging implications':
    'Évaluer la taille d’un abcès éventuel et les implications de stadification',
  'Missed complicated perforated sigmoid diverticulitis.':
    'Diverticulite sigmoïdienne aiguë compliquée perforée manquée.',
  'Findings report uncomplicated diverticulosis while Impression reports perforated diverticulitis.':
    'Les constatations décrivent une diverticulose simple tandis que la conclusion rapporte une diverticulite perforée.',

  // ct-017 (Acute pancreatitis)
  'Adult presenting with severe epigastric pain radiating to the back, nausea, and serum lipase >5x upper limit of normal. Inspect the pancreas and peripancreatic fat planes.':
    'Adulte consultant pour douleur épigastrique sévère transfixiante, nausées et lipasémie > 5 fois la normale. Examinez le pancréas et les plans graisseux péripancréatiques.',
  'Acute exudative pancreatitis': 'Pancréatite aiguë exsudative',
  'Axial CT Upper Abdomen': 'TDM abdominale supérieure axiale',
  'What acute pancreatic abnormality is demonstrated?': 'Quelle anomalie pancréatique aiguë est mise en évidence ?',
  'Enlarged, edematous pancreas with extensive peripancreatic fat stranding and acute peripancreatic fluid':
    'Pancréas augmenté de volume et œdémateux avec infiltration graisseuse péripancréatique étendue et coulée liquidienne aiguë',
  'Crisp, normal feathery pancreatic lobulations without fluid':
    'Lobulations pancréatiques normales et nettes sans liquide péripancréatique',
  'Under Revised Atlanta Criteria, what parenchymal & vascular checks are mandatory on contrast-enhanced CT?':
    'Selon la classification d’Atlanta révisée, quelles vérifications parenchymateuses et vasculaires sont obligatoires sur la TDM injectée ?',
  'Verify uniform parenchymal enhancement (exclude necrosis), fluid age (<4 wk vs ≥4 wk), and splenic/portal vein patency':
    'Vérifier l’homogénéité du rehaussement parenchymateux (exclure la nécrose), l’ancienneté (< 4 sem. vs >= 4 sem.) et la perméabilité veineuse splénique/porte',
  'No vascular or enhancement check needed on contrast CT':
    'Aucune vérification vasculaire ni de rehaussement requise sur la TDM injectée',
  'Acute exudative pancreatitis with acute peripancreatic fluid — assess for gallstones & biliary dilatation':
    'Pancréatite aiguë exsudative avec collection liquidienne péripancréatique aiguë — rechercher une lithiase biliaire et une dilatation des voies biliaires',
  'Normal upper abdomen CT': 'TDM abdominale supérieure normale',
  'Identify acute pancreatitis & peripancreatic fluid':
    'Identifier la pancréatite aiguë et le liquide péripancréatique',
  'Check necrosis, splenic/portal vein & Revised Atlanta terminology':
    'Vérifier la nécrose, les veines splénique/porte et la terminologie d’Atlanta révisée',
  'Missed severe acute exudative pancreatitis.': 'Pancréatite aiguë exsudative sévère manquée.',
  'Findings indicate normal pancreas while Impression diagnoses pancreatitis.':
    'Les constatations décrivent un pancréas normal tandis que la conclusion diagnostique une pancréatite.',

  // mri-001 (Medulloblastoma)
  'Progressive ataxia, morning headache, and vomiting. Scroll through the sagittal post-contrast T1 MRI brain stack (29 slices) and evaluate the posterior fossa and ventricular system.':
    'Ataxie progressive, céphalées matinales et vomissements. Défilez la série sagittale IRM T1+C cérébrale (29 coupes) pour évaluer la fosse postérieure et le système ventriculaire.',
  'Posterior fossa medulloblastoma with obstructive hydrocephalus':
    'Médulloblastome de la fosse postérieure avec hydrocéphalie obstructive',
  'Where is the principal intracranial mass located?': 'Où se situe la masse intracrânienne principale ?',
  'Midline posterior fossa / fourth ventricle mass with heterogeneous enhancement':
    'Masse médiane de la fosse postérieure / quatrième ventricule à rehaussement hétérogène',
  'Small sellar / pituitary microadenoma': 'Petit microadénome sellaire / hypophysaire',
  'No mass lesion': 'Aucune lésion de masse',
  'What critical secondary complication is visible upstream?':
    'Quelle complication secondaire critique est visible en amont ?',
  'Obstructive hydrocephalus (enlarged lateral & third ventricles) with tonsillar crowding':
    'Hydrocéphalie obstructive (dilatation des ventricules latéraux et du troisième ventricule) avec engagement amygdalien',
  'Normal slit-like ventricles without hydrocephalus': 'Ventricules fins normaux sans hydrocéphalie',
  'Best impression and staging next step?': 'Meilleure conclusion et étape de bilan suivante ?',
  'Midline posterior fossa tumor (e.g., medulloblastoma vs. ependymoma) with obstructive hydrocephalus; urgent neurosurgery & MRI whole spine to exclude drop metastases':
    'Tumeur médiane de la fosse postérieure (médulloblastome vs épendymome) avec hydrocéphalie obstructive; neurochirurgie urgente et IRM médullaire complète pour exclure des métastases leptoméningées',
  'Normal MRI brain': 'IRM cérébrale normale',
  'Identify midline posterior fossa / 4th ventricular mass':
    'Identifier la masse médiane de la fosse postérieure / 4e ventricule',
  'Flag obstructive hydrocephalus & recommend whole-spine MRI':
    'Signaler l’hydrocéphalie obstructive et recommander une IRM médullaire complète',
  'Missed midline posterior fossa tumor with obstructive hydrocephalus.':
    'Tumeur médiane de la fosse postérieure avec hydrocéphalie obstructive manquée.',
  'Findings deny a mass while Impression reports posterior fossa tumor.':
    'Les constatations excluent une masse tandis que la conclusion rapporte une tumeur de la fosse postérieure.',

  // mri-002 (Bucket-handle meniscal tear)
  'Young athlete with acute knee locking and joint-line pain after a twisting injury. Scroll through the sagittal PD fat-suppressed MRI knee stack (24 slices) to inspect the menisci and intercondylar notch.':
    'Jeune athlète présentant un blocage aigu du genou et une douleur à l’interligne après un traumatisme en torsion. Défilez la série sagittale DP-FS du genou (24 coupes) pour inspecter les ménisques et l’échancrure intercondylienne.',
  'Bucket-handle tear of the lateral meniscus': 'Déchirure en anse de seau du ménisque latéral',
  'What key meniscal abnormality is demonstrated?': 'Quelle anomalie méniscale principale est démontrée ?',
  'Displaced bucket-handle meniscal tear (diminished posterior horn with displaced fragment)':
    'Déchirure méniscale déplacée en anse de seau (corne postérieure amputée avec fragment déplacé)',
  'Intact normal bow-tie menisci bilaterally': 'Ménisques intacts à aspect normal en nœud papillon',
  'Assess the joint space and clinical significance:': 'Évaluez l’articulation et la portée clinique :',
  'Displaced bucket-handle lateral meniscal tear — orthopedic referral indicated (mechanical locking)':
    'Déchirure déplacée en anse de seau du ménisque latéral — référence orthopédique indiquée (blocage mécanique)',
  'Normal knee MRI': 'IRM du genou normale',
  'Identify displaced bucket-handle meniscal tear': 'Identifier la déchirure méniscale déplacée en anse de seau',
  'Missed displaced bucket-handle meniscal tear in a locked knee.':
    'Déchirure méniscale déplacée en anse de seau manquée devant un genou bloqué.',
  'Findings state intact menisci while Impression reports a bucket-handle tear.':
    'Les constatations décrivent des ménisques intacts tandis que la conclusion indique une anse de seau.',

  // mri-003 (Anaplastic ependymoma)
  'Pediatric/young adult with morning vomiting, ataxia, and papilledema. Toggle between BOTH scrollable MRI series below ("Axial FLAIR" 23 slices and "Axial T1+C" 24 slices) to evaluate tumor location, enhancement, and hydrocephalus.':
    'Enfant ou jeune adulte présentant vomissements matinaux, ataxie et œdème papillaire. Alternez entre les DEUX séries IRM déroulantes ci-dessous (« FLAIR axiale » 23 coupes et « T1+C axiale » 24 coupes) pour évaluer la localisation tumorale, le rehaussement et l’hydrocéphalie.',
  'Fourth ventricular anaplastic ependymoma': 'Épendymome anaplasique du quatrième ventricule',
  'Axial T1+C (24 slices)': 'IRM axiale T1+C (24 coupes)',
  'Where is the mass centered, and how does it relate to ventricular exit foramina?':
    'Où est centrée la masse et quel est son rapport avec les foramens de sortie ventriculaires ?',
  'Fourth ventricular mass extending/squeezing through foramina with heterogeneous T1+C enhancement & obstructive hydrocephalus':
    'Masse du quatrième ventricule s’insinuant par les foramens avec rehaussement hétérogène T1+C et hydrocéphalie obstructive',
  'Extra-axial convexity meningioma': 'Méningiome extra-axial de la convexité',
  'Normal posterior fossa and ventricles': 'Fosse postérieure et ventricules normaux',
  'What critical additional imaging is required whenever a fourth ventricular tumor is suspected?':
    'Quelle imagerie complémentaire est indispensable dès qu’une tumeur du quatrième ventricule est suspectée ?',
  'Contrast-enhanced MRI of the entire spine (screen for CSF drop metastases) + urgent Neurosurgery':
    'IRM injectée de toute la colonne vertébrale (dépistage de métastases leptoméningées) + neurochirurgie urgente',
  'Routine repeat brain MRI in 1 year only': 'IRM cérébrale de contrôle de routine dans 1 an seulement',
  'Localize fourth ventricular mass + obstructive hydrocephalus across FLAIR & T1+C':
    'Localiser la masse du 4e ventricule et l’hydrocéphalie obstructive sur FLAIR et T1+C',
  'Recommend whole-spine MRI (drop metastases) + Neurosurgery':
    'Recommander une IRM médullaire complète (métastases leptoméningées) + neurochirurgie',
  'Critical miss: large posterior fossa tumor with obstructive hydrocephalus.':
    'Omission critique : volumineuse tumeur de la fosse postérieure avec hydrocéphalie obstructive.',
  'Findings indicate normal MRI while Impression recommends drop-metastasis spine staging.':
    'Les constatations indiquent une IRM normale tandis que la conclusion demande un bilan médullaire de métastases.',

  // mri-004 (Myxofibrosarcoma)
  'Adult presenting with a progressively enlarging, painless deep thigh mass >5 cm. Scroll through the coronal STIR MRI stack (17 slices) to assess compartmental extent, margination, and tail sign.':
    'Adulte consultant pour masse profonde indolore de la cuisse > 5 cm en croissance progressive. Défilez la série IRM coronale STIR (17 coupes) pour évaluer l’extension compartimentale, les contours et le signe de la queue fasciale.',
  'Soft-tissue myxofibrosarcoma of the thigh': 'Myxofibrosarcome des tissus mous de la cuisse',
  'Which MRI features raise high suspicion for a soft-tissue sarcoma (e.g., myxofibrosarcoma)?':
    'Quelles caractéristiques IRM font fortement suspecter un sarcome des tissus mous (p. ex. myxofibrosarcome) ?',
  'Large (>5 cm) deep/subfascial heterogeneous hyperintense mass with infiltrative fascial extension ("tail sign")':
    'Volumineuse masse profonde sous-fasciale (> 5 cm) hétérogène hypersignal STIR avec extension fasciale infiltrante (« tail sign »)',
  'Small homogeneous subcutaneous fat lesion completely suppressed on STIR':
    'Petite lésion graisseuse sous-cutanée homogène complètement supprimée en STIR',
  'What critical management rule protects patient prognosis for suspicious >5 cm deep soft-tissue masses?':
    'Quelle règle de prise en charge essentielle protège le pronostic devant toute masse profonde suspecte > 5 cm ?',
  'Complete contrast-enhanced MRI staging + urgent referral to a multidisciplinary Sarcoma Center BEFORE biopsy/excision':
    'IRM complète avec contraste + référence urgente vers un centre multidisciplinaire des sarcomes AVANT toute biopsie ou exérèse',
  'Immediate unplanned office enucleation without oncology input':
    'Énucléation immédiate non planifiée en clinique sans avis oncologique',
  'Identify large STIR-hyperintense mass with fascial tail features':
    'Identifier la volumineuse masse hypersignal STIR avec signe de la queue fasciale',
  'Recommend Sarcoma Center / Orthopedic Oncology referral prior to biopsy':
    'Recommander l’orientation en oncologie orthopédique / centre de sarcomes avant biopsie',
  'Critical management error: unplanned "whoops" excision of a soft-tissue sarcoma compromises local control.':
    'Erreur critique de prise en charge : une exérèse non planifiée (« whoops ») d’un sarcome compromet le contrôle local.',
  'Simple lipomas suppress on STIR and do not require sarcoma biopsy coordination.':
    'Un lipome simple s’efface en STIR et ne justifie pas un bilan de sarcome.',

  // mri-005 (Cystic adventitial disease)
  'Non-smoking young adult presenting with progressive unilateral calf claudication and diminished popliteal pulse on knee flexion. Scroll through the axial T2 MRI stack (25 slices) centered at the knee/popliteal fossa.':
    'Jeune adulte non-fumeur présentant une claudication unilatérale progressive du mollet et un pouls poplité diminué à la flexion du genou. Défilez la série IRM axiale T2 (25 coupes) centrée sur le creux poplité.',
  'Cystic adventitial disease of the popliteal artery': 'Dégénérescence kystique adventitielle de l’artère poplitée',
  'What perivascular abnormality compresses the popliteal artery lumen?':
    'Quelle anomalie périvasculaire comprime la lumière de l’artère poplitée ?',
  'T2-hyperintense multilocular intramural/subadventitial cyst enveloping and narrowing the popliteal artery (cystic adventitial disease)':
    'Kyste multiloculaire hypersignal T2 intramural/sous-adventitiel engainant et sténosant l’artère poplitée (maladie kystique adventitielle)',
  'Typical Baker cyst strictly between medial head gastrocnemius & semimembranosus without arterial narrowing':
    'Kyste de Baker typique strictement entre le gastrocnémien médial et le semi-membraneux sans sténose artérielle',
  'Completely normal popliteal vessels': 'Vaisseaux poplités tout à fait normaux',
  'What two non-atherosclerotic differentials must radiologists consider in young patients with calf claudication?':
    'Quels deux diagnostics non athérosclérotiques le radiologiste doit-il évoquer chez un sujet jeune avec claudication ?',
  'Cystic adventitial disease & popliteal artery entrapment syndrome — Vascular Surgery evaluation':
    'Dégénérescence kystique adventitielle et syndrome de piégeage de l’artère poplitée — évaluation en chirurgie vasculaire',
  'Routine ankle sprain — NSAIDs only': 'Entorse banale de la cheville — AINS seulement',
  'Localize intramural popliteal cyst compressing artery vs. Baker cyst':
    'Distinguer un kyste adventitiel comprimant l’artère poplitée d’un kyste de Baker',
  'Findings indicate normal vessels while Impression diagnoses cystic adventitial disease.':
    'Les constatations décrivent des vaisseaux normaux tandis que la conclusion diagnostique une maladie kystique adventitielle.',

  // us-001 (Acute cholecystitis)
  'Right upper quadrant pain, fever, and positive sonographic Murphy sign. Review the gallbladder ultrasound image and summarize key sonographic criteria.':
    'Douleur en hypochondre droit, fièvre et signe de Murphy échographique positif. Examinez l’échographie vésiculaire et résumez les critères échographiques clés.',
  'Acute calculous cholecystitis': 'Cholécystite aiguë lithiasique',
  'Gallbladder ultrasound': 'Échographie de la vésicule biliaire',
  'Which classic sonographic findings are demonstrated?':
    'Quels signes échographiques classiques sont démontrés ?',
  'Gallstones with posterior acoustic shadowing + gallbladder wall thickening (>3 mm) & pericholecystic fluid':
    'Calculs vésiculaires avec cône d’ombre postérieur + épaississement pariétal (> 3 mm) et liquide périvésiculaire',
  'Thin-walled, stone-free normal gallbladder': 'Vésicule biliaire normale à paroi fine sans calcul',
  'Cholelithiasis with gallbladder wall thickening & pericholecystic fluid — acute calculous cholecystitis in this clinical setting':
    'Cholélithiase avec épaississement pariétal et liquide périvésiculaire — cholécystite aiguë lithiasique dans ce contexte clinique',
  'Uncomplicated asymptomatic cholelithiasis only': 'Cholélithiase asymptomatique non compliquée seulement',
  'Normal RUQ ultrasound': 'Échographie de l’HCD normale',
  'Identify gallstones, wall thickening, and acute cholecystitis':
    'Identifier les calculs, l’épaississement pariétal et la cholécystite aiguë',
  'Missed acute calculous cholecystitis.': 'Cholécystite aiguë lithiasique manquée.',
  'Findings describe a normal gallbladder while Impression states acute cholecystitis.':
    'Les constatations décrivent une vésicule normale tandis que la conclusion indique une cholécystite aiguë.',

  // us-002 (Hydronephrosis)
  'Right flank pain and acute rise in serum creatinine. Evaluate the right renal collecting system and parenchyma on grayscale ultrasound.':
    'Douleur au flanc droit et élévation aiguë de la créatininémie. Évaluez les cavités pyélocalicielles et le parenchyme rénal droit en échographie mode B.',
  'Moderate right hydronephrosis': 'Hydronéphrose droite modérée',
  'Right kidney longitudinal US': 'Échographie longitudinale du rein droit',
  'How is the right renal collecting system best described?':
    'Comment décrire au mieux le système collecteur rénal droit ?',
  'Moderate hydronephrosis (dilated anechoic renal pelvis and calyces)':
    'Hydronéphrose modérée (dilatation anéchogène du bassinet et des calices)',
  'No hydronephrosis': 'Absence d’hydronéphrose',
  'Most appropriate clinical impression & next consideration?':
    'Quelle conclusion clinique et quelle étape suivante sont les plus appropriées ?',
  'Moderate right hydronephrosis concerning for urinary tract obstruction; assess bladder/ureter or consider non-contrast CT KUB if clinically indicated':
    'Hydronéphrose droite modérée suspecte d’obstruction urinaire; évaluer vessie/uretère ou envisager une TDM abdomino-pelvienne sans contraste si indiqué',
  'Normal renal ultrasound': 'Échographie rénale normale',
  'Identify moderate hydronephrosis & obstruction workup':
    'Identifier l’hydronéphrose modérée et la démarche d’obstruction',
  'Missed moderate hydronephrosis in a patient with flank pain and acute kidney injury.':
    'Hydronéphrose modérée manquée chez un patient avec douleur au flanc et insuffisance rénale aiguë.',
  'Findings deny hydronephrosis while Impression reports moderate hydronephrosis.':
    'Les constatations excluent une hydronéphrose tandis que la conclusion indique une hydronéphrose modérée.',

  // us-003 (FAST Morison pouch)
  '29-year-old after high-speed motor vehicle collision with abdominal tenderness and borderline tachycardia. Inspect the hepatorenal recess (Morison pouch).':
    'Patient de 29 ans après accident de la route à haute vélocité avec sensibilité abdominale et tachycardie limite. Inspectez l’espace hépatorénal (poche de Morison).',
  'Positive FAST exam — Hemoperitoneum in Morison pouch':
    'Écho-FAST positif — hémopéritoine dans la poche de Morison',
  "RUQ FAST Ultrasound (Morison's Pouch)": 'Écho-FAST HCD (poche de Morison)',
  "What is present in the hepatorenal space (Morison's pouch) between the liver and right kidney?":
    'Qu’observez-vous dans l’espace hépatorénal (poche de Morison) entre le foie et le rein droit ?',
  'Anechoic (black) stripe of free intraperitoneal fluid — positive FAST exam (hemoperitoneum)':
    'Lame anéchogène (noire) de liquide intrapéritonéal libre — écho-FAST positif (hémopéritoine)',
  'Negative FAST — liver directly abuts right kidney without fluid':
    'Écho-FAST négatif — foie directement accolé au rein droit sans liquide',
  'How does hemodynamic stability dictate the next step after a positive FAST?':
    'Comment la stabilité hémodynamique dicte-t-elle la conduite après un écho-FAST positif ?',
  'Positive FAST: emergent OR if unstable; contrast-enhanced trauma CT Abdomen/Pelvis if stabilized — STAT Trauma call':
    'FAST positif : bloc opératoire d’urgence si instable; TDM traumatologique injectée si stabilisé — appel STAT traumatologie',
  'Small physiologic fluid only — safe for immediate discharge':
    'Faible lame physiologique seulement — congé immédiat sécuritaire',
  'Detect anechoic free fluid in Morison pouch (positive FAST)':
    'Détecter le liquide libre anéchogène dans la poche de Morison (FAST positif)',
  'Can’t-miss trauma emergency: missed positive hemoperitoneum on RUQ FAST.':
    'Urgence traumatologique critique : hémopéritoine positif manqué sur l’écho-FAST.',
  'Findings indicate negative FAST while Impression reports positive hemoperitoneum.':
    'Les constatations indiquent un FAST négatif tandis que la conclusion rapporte un hémopéritoine.',

  // us-004 (DVT)
  '62-year-old post-orthopedic surgery with acute painful unilateral left leg swelling and calf warmth. Inspect the left common femoral vein (CFV) gray-scale and compression appearance.':
    'Patient de 62 ans en post-opératoire orthopédique présentant un œdème aigu douloureux unilatéral du membre inférieur gauche et une chaleur du mollet. Inspectez la veine fémorale commune gauche en mode B et en compression.',
  'Acute left common femoral vein DVT': 'TVP aiguë de la veine fémorale commune gauche',
  'Transverse Ultrasound Left CFV': 'Échographie transversale VFC gauche',
  'What ultrasound findings confirm deep vein thrombosis (DVT)?':
    'Quels signes échographiques confirment une thrombose veineuse profonde (TVP) ?',
  'Echogenic intraluminal thrombus expanding a non-compressible common femoral vein':
    'Thrombus endoluminal échogène distendant une veine fémorale commune incompressible',
  'Anechoic vein collapsing completely under probe compression':
    'Veine anéchogène se collabant complètement sous la compression de la sonde',
  'Acute left common femoral vein DVT (proximal DVT) — initiate anticoagulation & assess PE symptoms':
    'TVP aiguë de la veine fémorale commune gauche (TVP proximale) — instaurer une anticoagulation et évaluer des symptômes d’EP',
  'No evidence of DVT': 'Aucun signe de TVP',
  'Identify echogenic thrombus & non-compressibility of left CFV':
    'Identifier le thrombus échogène et la non-compressibilité de la VFC gauche',
  'Can’t-miss vascular emergency: missed acute proximal common femoral vein DVT.':
    'Urgence vasculaire critique : TVP proximale aiguë de la veine fémorale commune manquée.',
  'Findings indicate compressible vein while Impression diagnoses proximal DVT.':
    'Les constatations indiquent une veine compressible tandis que la conclusion diagnostique une TVP proximale.',

  // us-005 (Thyroid TI-RADS)
  'Adult with an incidentally noted palpable right thyroid lobe abnormality and normal TSH. Inspect the dominant solid-appearing lesion with punctate bright foci vs. the adjacent simple lower-pole cyst.':
    'Adulte présentant une anomalie palpable fortuite du lobe thyroïdien droit avec TSH normale. Inspectez la lésion solide dominante avec foyers échogènes punctiformes par rapport au kyste simple inférieur adjacent.',
  'Right thyroid calcified nodule + benign lower-pole cyst':
    'Nodule thyroïdien droit calcifié + kyste bénin du pôle inférieur',
  'Right Thyroid Ultrasound': 'Échographie thyroïdienne droite',
  'Which two distinct thyroid lesions are visible, and which requires ACR TI-RADS scoring?':
    'Quelles deux lésions thyroïdiennes distinctes sont visibles et laquelle requiert un pointage ACR TI-RADS ?',
  'A simple lower-pole anechoic cyst (benign TI-RADS 1) AND a suspicious calcified nodule with echogenic foci':
    'Un kyste simple anéchogène du pôle inférieur (bénin TI-RADS 1) ET un nodule calcifié suspect avec foyers échogènes',
  'Purely normal thyroid gland with zero nodules or cysts': 'Glande thyroïde normale sans nodule ni kyste',
  'Under ACR TI-RADS, what 5 features must be systematically scored to determine FNA vs. surveillance?':
    'Selon ACR TI-RADS, quels 5 critères doivent être cotés systématiquement pour guider cytoponction vs suivi ?',
  'Composition, Echogenicity, Shape (taller-than-wide), Margin, and Echogenic Foci (+ max size)':
    'Composition, échogénicité, forme (plus haut que large), contours et foyers échogènes (+ grand axe)',
  'Vascularity on Doppler alone determines FNA threshold':
    'La vascularisation Doppler seule détermine le seuil de cytoponction',
  'Differentiate benign lower-pole cyst from calcified nodule':
    'Distinguer le kyste bénin du pôle inférieur du nodule calcifié',
  'Apply 5-category ACR TI-RADS scoring criteria': 'Appliquer les 5 catégories de cotation ACR TI-RADS',
  'Findings indicate benign cyst only while Impression requests full ACR TI-RADS scoring.':
    'Les constatations ne mentionnent qu’un kyste bénin tandis que la conclusion demande une cotation ACR TI-RADS complète.',

  // xr-001 (Clavicle fracture)
  'Clinical history and indication were not supplied with the source image. Describe the selected shoulder-region radiograph; do not infer a mechanism of injury or additional views.':
    'L’histoire clinique et l’indication n’étaient pas fournies avec l’image source. Décrivez la radiographie sélectionnée de la région de l’épaule sans présumer du mécanisme ni d’incidences supplémentaires.',
  'Right clavicle fracture': 'Fracture de la clavicule droite',
  'Selected radiograph': 'Radiographie sélectionnée',
  'How should the supplied examination be described?': 'Comment décrire l’examen fourni ?',
  'Selected image(s); a complete examination is not supplied':
    'Image(s) sélectionnée(s); un examen complet n’est pas fourni',
  'Complete examination with calibrated measurements': 'Examen complet avec mesures calibrées',
  'Which broad osseous observation is supported?': 'Quelle observation osseuse générale est étayée par l’image ?',
  'A fracture is visible': 'Une fracture est visible',
  'No fracture is visible': 'Aucune fracture n’est visible',
  'Where is the principal osseous finding?': 'Où se situe l’anomalie osseuse principale ?',
  'Right clavicle': 'Clavicule droite',
  'Left clavicle': 'Clavicule gauche',
  'Right proximal humerus': 'Humérus proximal droit',
  'No focal osseous finding': 'Aucune anomalie osseuse focale',
  'Choose the impression that best matches your observations.':
    'Choisissez la conclusion qui correspond le mieux à vos observations.',
  'Clavicular fracture': 'Fracture claviculaire',
  'No acute osseous abnormality': 'Aucune anomalie osseuse aiguë',
  'Proximal humeral fracture': 'Fracture de l’humérus proximal',
  'State the study limitations': 'Mentionner les limites de l’examen',
  'Identify the fracture and its location': 'Identifier la fracture et sa localisation',
  'Your findings and impression disagree about whether a fracture is present. Reconcile them before submitting.':
    'Vos constatations et votre conclusion divergent quant à la présence d’une fracture. Harmonisez-les avant de soumettre.',

  // xr-002 (Left pneumothorax)
  'Source-patient history and indication are unavailable. Review the selected frontal chest image. The source’s separate fictional vignette is not used as this patient’s history.':
    'L’histoire et l’indication du patient source ne sont pas disponibles. Analysez la radiographie thoracique de face sélectionnée.',
  'Left pneumothorax': 'Pneumothorax gauche',
  'Which broad pleural observation is supported?': 'Quelle observation pleurale générale est étayée ?',
  'No pleural abnormality is visible': 'Aucune anomalie pleurale visible',
  'Pleural opacity without pleural air': 'Opacité pleurale sans air pleural',
  'Where is the principal pleural abnormality?': 'De quel côté se situe l’anomalie pleurale principale ?',
  Left: 'Gauche',
  Right: 'Droit',
  'Both sides': 'Bilatérale',
  'No focal pleural abnormality': 'Aucune anomalie pleurale focale',
  'Which additional source-supported observations did you identify?':
    'Quelles observations supplémentaires étayées par l’image avez-vous relevées ?',
  'Tracheal/cardiac displacement away from the affected side':
    'Déplacement trachéal/médiastinal vers le côté controlatéral',
  'A small pleural effusion on the affected side': 'Petit épanchement pleural du côté atteint',
  'No additional observation': 'Aucune observation supplémentaire',
  'Choose a cautious impression consistent with your observations.':
    'Choisissez une conclusion prudente cohérente avec vos observations.',
  'Pneumothorax; clinical tension physiology is not established here':
    'Pneumothorax; une physiologie sous tension n’est pas établie cliniquement sur l’image seule',
  'No pleural abnormality': 'Aucune anomalie pleurale',
  'Tension pneumothorax is clinically confirmed': 'Pneumothorax sous tension cliniquement confirmé',
  'Identify the pleural finding and side': 'Identifier l’anomalie pleurale et son côté',
  'Recognize displacement': 'Reconnaître le déplacement médiastinal',
  'Recognize the additional pleural finding': 'Reconnaître l’anomalie pleurale associée',
  'Your pleural findings and impression are incompatible. Reconcile them before submitting.':
    'Vos constatations pleurales et votre conclusion sont incompatibles. Harmonisez-les avant de soumettre.',
  'Your findings and impression disagree about injury. Reconcile them before submitting.':
    'Vos constatations et votre conclusion divergent quant à un traumatisme. Harmonisez-les avant de soumettre.',
  'Your findings and impression disagree about pleural air. Reconcile them before submitting.':
    'Vos constatations et votre conclusion divergent quant à la présence d’air pleural. Harmonisez-les avant de soumettre.',

  // xr-004 (RML pneumonia)
  '67-year-old adult with cough and fever. Review the frontal chest radiograph and identify the principal parenchymal finding and anatomic localization.':
    'Adulte de 67 ans présentant toux et fièvre. Analysez la radiographie thoracique de face et identifiez l’anomalie parenchymateuse principale ainsi que sa localisation anatomique.',
  'Right middle lobe lobar pneumonia': 'Pneumonie lobaire du lobe moyen droit',
  'Frontal chest radiograph': 'Radiographie thoracique de face',
  'What is the principal pulmonary parenchymal finding?':
    'Quelle est l’anomalie parenchymateuse pulmonaire principale ?',
  'Focal airspace consolidation': 'Consolidation alvéolaire focale',
  'Clear lungs with no focal consolidation': 'Parenchymes pulmonaires clairs sans consolidation focale',
  'Which anatomic border is obscured (silhouette sign), localizing the lobe?':
    'Quel contour anatomique est effacé (signe de la silhouette), permettant de localiser le lobe ?',
  'Right heart border (Right middle lobe)': 'Bord droit du cœur (lobe moyen droit)',
  'Right hemidiaphragm only (Right lower lobe)': 'Hémidiaphragme droit seulement (lobe inférieur droit)',
  'Left heart border (Lingula)': 'Bord gauche du cœur (lingula)',
  'Uncertain / not assessable': 'Incertain / non évaluable',
  'Are there overt complications such as large effusion or pneumothorax?':
    'Y a-t-il des complications manifestes telles qu’un épanchement abondant ou un pneumothorax ?',
  'No pneumothorax or large pleural effusion': 'Absence de pneumothorax ou d’épanchement pleural abondant',
  'Pneumothorax present': 'Présence d’un pneumothorax',
  'Right middle lobe consolidation, compatible with pneumonia in this clinical context':
    'Consolidation du lobe moyen droit, compatible avec une pneumonie dans ce contexte clinique',
  'Normal chest radiograph': 'Radiographie thoracique normale',
  'Indeterminate opacity requiring clinical correlation': 'Opacité indéterminée à corréler cliniquement',
  'Identify focal airspace consolidation': 'Identifier la consolidation alvéolaire focale',
  'Localize via right heart border silhouette sign':
    'Localiser grâce au signe de la silhouette sur le bord droit du cœur',
  'Clinically correlated impression without naming an organism':
    'Conclusion cliniquement ancrée sans présumer d’un agent pathogène',
  'Missed lobar consolidation in a symptomatic patient.':
    'Consolidation lobaire manquée chez un patient symptomatique.',
  'Findings report clear lungs, but Impression reports pneumonia.':
    'Les constatations décrivent des poumons clairs alors que la conclusion indique une pneumonie.',

  // xr-005 (Pneumoperitoneum)
  'Acute severe abdominal pain. Two views are provided (upright chest and left lateral decubitus). Screen carefully for urgent surgical findings.':
    'Douleur abdominale aiguë sévère. Deux incidences sont fournies (thorax debout et décubitus latéral gauche). Recherchez attentivement une urgence chirurgicale.',
  'Pneumoperitoneum (free intraperitoneal air)': 'Pneumopéritoine (air intrapéritonéal libre)',
  'View 1 · Upright chest': 'Incidence 1 · Thorax debout',
  'View 2 · Lateral decubitus': 'Incidence 2 · Décubitus latéral',
  'Is free intraperitoneal air (pneumoperitoneum) present?':
    'Y a-t-il de l’air intrapéritonéal libre (pneumopéritoine) ?',
  'Yes — crescentic free subdiaphragmatic air is present': 'Oui — croissant gazeux libre sous-diaphragmatique présent',
  'No free air is present': 'Aucun air libre présent',
  'What does the second (lateral decubitus) view confirm?':
    'Que confirme la seconde incidence (décubitus latéral gauche) ?',
  'Free air rising over the liver / lateral abdominal wall':
    'Air libre mobile s’élevant au-dessus du foie / de la paroi abdominale latérale',
  'Interposed colonic loop (Chilaiditi sign) only': 'Interposition colique (signe de Chilaiditi) uniquement',
  'What communication priority does this finding carry on call?':
    'Quelle priorité de communication cette constatation impose-t-elle en garde ?',
  'Critical / urgent surgical communication required': 'Communication chirurgicale critique et urgente requise',
  'Routine outpatient follow-up': 'Suivi externe de routine',
  'Detect subdiaphragmatic free intraperitoneal air': 'Détecter le pneumopéritoine sous-diaphragmatique',
  'Confirm mobile free air on lateral decubitus view':
    'Confirmer la mobilité de l’air libre en décubitus latéral',
  'Flag critical result & exclude recent surgery':
    'Signaler le résultat critique et vérifier l’absence de chirurgie récente',
  'Can’t-miss surgical emergency: missed pneumoperitoneum on upright and decubitus radiographs.':
    'Urgence chirurgicale à ne pas manquer : pneumopéritoine manqué sur les incidences debout et en décubitus.',
  'Findings deny free air while Impression flags critical pneumoperitoneum.':
    'Les constatations excluent l’air libre tandis que la conclusion signale un pneumopéritoine critique.',

  // xr-006 (SBO)
  'Abdominal distension, cramping pain, and vomiting. Assess bowel gas pattern, caliber, mucosal folds, and air-fluid levels.':
    'Distension abdominale, douleurs en crampes et vomissements. Évaluez la répartition des gaz digestifs, le calibre des anses, les plis muqueux et les niveaux hydro-aériques.',
  'Small-bowel obstruction (SBO)': 'Occlusion de l’intestin grêle',
  'Upright abdominal radiograph': 'Radiographie abdominale debout',
  'Which bowel segment is predominantly dilated?': 'Quel segment digestif est principalement dilaté ?',
  'Central dilated small-bowel loops with valvulae conniventes':
    'Anses grêles centrales dilatées avec valvules conniventes',
  'Peripheral colonic dilation only (haustral folds)': 'Dilatation colique périphérique uniquement (haustrations)',
  'Normal non-obstructive bowel gas pattern': 'Répartition gazeuse digestive normale sans occlusion',
  'What air-fluid level pattern is seen?': 'Quel aspect de niveaux hydro-aériques observez-vous ?',
  'Multiple air-fluid levels at differential heights': 'Multiples niveaux hydro-aériques étagés à hauteurs différentes',
  'No air-fluid levels': 'Aucun niveau hydro-aérique',
  'Most appropriate radiographic impression?': 'Quelle est la conclusion radiographique la plus appropriée ?',
  'Findings concerning for small-bowel obstruction; correlate clinically and consider CT if indicated':
    'Signes compatibles avec une occlusion de l’intestin grêle; corrélation clinique et TDM abdominale à envisager si indiqué',
  'Fecal loading / constipation only': 'Stase stercorale / constipation uniquement',
  'Normal abdominal radiograph': 'Radiographie abdominale normale',
  'Recognize dilated central small-bowel loops': 'Reconnaître la dilatation des anses grêles centrales',
  'Identify multiple differential air-fluid levels': 'Identifier les multiples niveaux hydro-aériques étagés',
  'Suggest SBO and note role of CT for transition zone / ischemia':
    'Évoquer une occlusion du grêle et mentionner le rôle de la TDM (zone de transition / ischémie)',
  'Missed radiographic signs of small-bowel obstruction.': 'Signes radiographiques d’occlusion du grêle manqués.',
  'Findings report normal bowel gas while Impression reports small-bowel obstruction.':
    'Les constatations décrivent des gaz digestifs normaux tandis que la conclusion indique une occlusion du grêle.',

  // xr-007 (Femoral neck fracture)
  '79-year-old woman with persistent hip pain after a fall. Carefully trace the femoral neck cortex, trabecular lines, and Shenton’s line.':
    'Femme de 79 ans présentant une douleur persistante à la hanche après une chute. Suivez attentivement la corticale du col fémoral, les travées osseuses et le cintre cervico-obturateur (ligne de Shenton).',
  'Subtle impacted (compressive) femoral neck fracture': 'Fracture engrenée subtile du col fémoral',
  'AP hip radiograph': 'Radiographie de la hanche de face',
  'Is an acute or subacute proximal femoral fracture visible?':
    'Une fracture aiguë ou subaiguë du fémur proximal est-elle visible ?',
  'Yes — subtle impacted / compressive femoral neck fracture':
    'Oui — fracture engrenée / en compression subtile du col fémoral',
  'Displaced femoral shaft fracture': 'Fracture déplacée de la diaphyse fémorale',
  'No fracture visible': 'Aucune fracture visible',
  'Equivocal / uncertain on single view': 'Équivoque / incertain sur une seule incidence',
  'If radiographs are equivocal or negative in an older patient who cannot bear weight after a fall, what is the ACR-preferred next step?':
    'Si les radiographies sont négatives ou équivoques chez un patient âgé incapable de mettre en charge après une chute, quel examen est privilégié ?',
  'MRI hip without IV contrast (or CT if MRI unavailable)':
    'IRM de la hanche sans contraste IV (ou TDM si IRM non disponible)',
  'No further imaging is ever needed': 'Aucune autre imagerie n’est jamais nécessaire',
  'Detect subtle impacted femoral neck fracture': 'Détecter la fracture engrenée subtile du col fémoral',
  'Know the occult hip fracture escalation pathway (MRI)':
    'Connaître la conduite devant une fracture occulte de hanche (IRM)',
  'High-risk miss: occult or impacted femoral neck fracture can displace if missed and discharged without MRI/CT escalation.':
    'Risque majeur : une fracture engrenée ou occulte du col fémoral peut se déplacer si elle est manquée sans IRM/TDM.',

  // xr-008 (Pulmonary edema)
  'Acute dyspnea and hypoxemia. Describe the parenchymal distribution, pleural space, and avoid over-stating a single etiology without clinical context.':
    'Dyspnée aiguë et hypoxémie. Décrivez la distribution parenchymateuse et les espaces pleuraux sans imposer une étiologie unique sans contexte clinique.',
  'Diffuse bilateral pulmonary edema': 'Œdème pulmonaire bilatéral diffus',
  'How is the pulmonary parenchymal abnormality best characterized?':
    'Comment caractériser au mieux l’anomalie parenchymateuse pulmonaire ?',
  'Diffuse bilateral perihilar / alveolar airspace opacities':
    'Opacités alvéolaires bilatérales diffuses à prédominance périhilaire',
  'Solitary peripheral pulmonary nodule': 'Nodule pulmonaire périphérique solitaire',
  'Clear lungs': 'Champs pulmonaires clairs',
  'Assess the pleural spaces:': 'Évaluez les espaces pleuraux :',
  'Mild right pleural effusion; no pneumothorax': 'Petit épanchement pleural droit; absence de pneumothorax',
  'Large pneumothorax': 'Volumineux pneumothorax',
  'Most disciplined clinical impression?': 'Quelle est la conclusion clinique la plus rigoureuse ?',
  'Diffuse bilateral airspace opacities with mild right effusion — pulmonary edema vs. ARDS / multifocal infection':
    'Opacités alvéolaires bilatérales diffuses avec petit épanchement droit — œdème pulmonaire vs SDRA / infection multifocale',
  'Indeterminate study': 'Examen indéterminé',
  'Identify diffuse bilateral airspace opacities': 'Identifier les opacités alvéolaires bilatérales diffuses',
  'Note small right pleural effusion and exclude pneumothorax':
    'Noter le petit épanchement pleural droit et exclure un pneumothorax',
  'Keep differential clinically anchored (edema vs. non-cardiogenic / infection)':
    'Maintenir un différentiel cliniquement ancré (œdème cardiogénique vs non cardiogénique / infection)',
  'Missed diffuse bilateral airspace disease / pulmonary edema.':
    'Syndrome alvéolaire bilatéral diffus / œdème pulmonaire manqué.',
  'Findings describe clear lungs while Impression reports diffuse pulmonary edema.':
    'Les constatations décrivent des poumons clairs tandis que la conclusion indique un œdème pulmonaire diffus.',
};
