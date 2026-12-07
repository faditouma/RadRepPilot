import type { InterfaceLanguage } from '../i18n/I18nContext';
import type { VisualGuide } from './visualGuidesData';

export const visualGuidesFr: Record<string, Partial<VisualGuide>> = {
  'ctpa-pe-rv-strain': {
    title: 'Angio-TDM thoracique : Embolie pulmonaire et surcharge du VD',
    subtitle: 'Qualité du bolus, étendue proximale et stratification du risque ventriculaire droit',
    modalityBadge: 'ANGIO-TDM · THORAX',
    takeaway:
      'Toute embolie pulmonaire confirmée impose une évaluation immédiate du rapport VD/VG et une communication clinique directe.',
    protocolSteps: [
      {
        step: '1. Vérifier le bolus AP',
        detail:
          'Confirmer une atténuation >= 250 UH dans le tronc pulmonaire et distinguer un vrai thrombus d’un artéfact de flux.',
      },
      {
        step: '2. Cartographier l’étendue',
        detail:
          'Inspecter la bifurcation (thrombus en selle), les branches lobaires, segmentaires et sous-segmentaires.',
      },
      {
        step: '3. Évaluer le VD',
        detail:
          'Mesurer le rapport axial VD/VG, rechercher un aplatissement/bombement septal et un reflux dans la VCI.',
      },
      {
        step: '4. Parenchyme et plèvre',
        detail:
          'Rechercher un infarctus pulmonaire périphérique ou une autre cause de douleur thoracique.',
      },
    ],
    keyCutoffs: [
      { value: '>= 250 UH', label: 'Seuil minimal d’opacification de l’artère pulmonaire', tone: 'normal' },
      { value: 'VD/VG > 1,0', label: 'Seuil de surcharge ventriculaire droite (axial)', tone: 'critical' },
      { value: '< 1,5 mm', label: 'Coupes fines requises pour l’analyse sous-segmentaire', tone: 'normal' },
    ],
    mustNotMiss: [
      'Thrombus central en selle chevauchant la bifurcation de l’artère pulmonaire.',
      'Aplatissement ou bombement du septum interventriculaire vers le ventricule gauche.',
      'Reflux marqué du produit de contraste dans la VCI et les veines sus-hépatiques.',
      'Extension d’une thrombose veineuse profonde proximale si coupes basses incluses.',
    ],
    mimicsAndPitfalls: [
      'Interruption transitoire du contraste (manœuvre de Valsalva) diluant le bolus pulmonaire.',
      'Ganglions hilaires ou interlobaires mimant un défaut de remplissage endoluminal.',
      'Artéfacts de mouvement respiratoire dans la lingula et le lobe inférieur gauche.',
      'Impaction mucoïde bronchique mimant un thrombus périphérique sur coupes épaisses.',
    ],
    statTrigger:
      'Appel STAT direct à l’urgence / soins intensifs en cas d’EP en selle, bilatérale centrale ou de surcharge du VD.',
    referenceNote: 'PERC / Wells · Critères ACR · Lignes directrices ESC EP',
  },
  'ct-contrast-phases': {
    title: 'TDM : Phases de contraste et fenêtres d’acquisition',
    subtitle: 'Choisir et vérifier la phase optimale en imagerie abdominale et vasculaire',
    modalityBadge: 'TDM · PROTOCOLES',
    takeaway:
      'Le choix de la bonne phase résout d’emblée la majorité des lésions hépatiques, rénales, ischémiques et hémorragiques.',
    protocolSteps: [
      {
        step: '1. Sans contraste (0 s)',
        detail: 'Calculs urinaires, hémorragie aiguë, graisse/calcifications, densité basale surrénalienne ou hépatique.',
      },
      {
        step: '2. Phase artérielle (25–35 s)',
        detail: 'Angio-TDM dissection/saignement digestif, CHC hypervasculaire, tumeur neuroendocrine pancréatique.',
      },
      {
        step: '3. Porte / Veineuse (65–75 s)',
        detail: 'Examen standard de l’abdomen aigu (appendicite, occlusion, diverticulite) et métastases hypovasculaires.',
      },
      {
        step: '4. Tardive (3–10 min)',
        detail: 'Extravasation active vs pseudo-anévrisme, cholangiocarcinome et lavage surrénalien.',
      },
    ],
    keyCutoffs: [
      { value: '25–35 s', label: 'Artérielle tardive (CHC hépatique / pancréas)', tone: 'warn' },
      { value: '65–75 s', label: 'Porte veineuse (référence abdomen aigu)', tone: 'normal' },
      { value: '7–15 min', label: 'Phase excrétoire urologique et lavage', tone: 'normal' },
    ],
    mustNotMiss: [
      'Prescrire sans contraste + artérielle + veineuse (« protocole saignement GI ») en cas d’hémorragie active.',
      'Vérifier la phase d’opacification avant de conclure sur une lésion hépatique ou splénique.',
      'Exiger un déclenchement artériel strict pour toute suspicion de dissection ou d’ischémie mésentérique.',
    ],
    mimicsAndPitfalls: [
      'Pseudothrombose de la VCI en phase veineuse précoce due au flux non opacifié des veines rénales.',
      'Différences transitoires d’atténuation hépatique (THAD) simulant une tumeur artérielle.',
      'Contraste oral baryté ou positif masquant un saignement digestif actif (à proscrire en saignement aigu !).',
    ],
    statTrigger:
      'Convertir d’emblée en protocole multiphasique toute demande pour ischémie mésentérique, syndrome aortique ou saignement GI.',
    referenceNote: 'Manuel ACR sur les produits de contraste · Normes CAR',
  },
  'acute-ich-trauma-ct': {
    title: 'Hémorragie intracrânienne aiguë et engagement cérébral',
    subtitle: 'Hématome épidural vs sous-dural vs HSA, déviation médiane et urgences STAT',
    modalityBadge: 'TDM · NEURO',
    takeaway:
      'La morphologie par rapport aux sutures identifie le compartiment; la déviation médiane et l’effacement des citernes dictent l’urgence neurochirurgicale.',
    protocolSteps: [
      {
        step: '1. Identifier l’espace',
        detail: 'HED (biconvexe, bloqué aux sutures), HSD (en croissant, franchit les sutures), HSA (citernes/sillons).',
      },
      {
        step: '2. Mesurer l’effet de masse',
        detail: 'Chiffrer le déplacement médian (mm), l’effacement des citernes basales et la dilatation temporale.',
      },
      {
        step: '3. Saignement actif & os',
        detail: 'Chercher le signe du tourbillon (« swirl sign ») et vérifier les fractures en fenêtre osseuse.',
      },
      {
        step: '4. Anticoagulants & STAT',
        detail: 'Signaler immédiatement toute anticoagulation et contacter la neurochirurgie sans délai.',
      },
    ],
    keyCutoffs: [
      { value: '>= 5 mm', label: 'Seuil critique d’alerte chirurgicale (déviation médiane)', tone: 'critical' },
      { value: '60–80 UH', label: 'Densité typique du caillot aigu sans contraste', tone: 'warn' },
      { value: '> 30 mL', label: 'Volume élevé critique (ABC/2) parenchymateux ou HED', tone: 'critical' },
    ],
    mustNotMiss: [
      'Effacement des citernes basales périmésencéphaliques ou suprasellaires (engagement imminent).',
      'Sang hyperdense dessinant l’étoile des citernes basales (HSA anévrismale).',
      'Fracture de l’écaille temporale croisant l’artère méningée moyenne en fenêtre osseuse.',
      'Inondation intraventriculaire et élargissement des cornes temporales (hydrocéphalie aiguë).',
    ],
    mimicsAndPitfalls: [
      'Anémie sévère (< 100 g/L) rendant un hématome sous-dural aigu presque isodense au cortex.',
      'Sang sous-dural longeant la tente du cervelet ou la faux pouvant passer pour une dure-mère épaissie.',
      'Pseudo-HSA secondaire à un œdème cérébral diffus et une congestion veineuse corticale.',
    ],
    statTrigger:
      'Appel STAT à l’urgence et à la neurochirurgie pour toute hémorragie aiguë, HSA, déviation >= 5 mm ou engagement.',
    referenceNote: 'Règle canadienne de TDM crânienne · Brain Trauma Foundation · ACR',
  },
  'aortic-dissection-cta': {
    title: 'Syndrome aortique aigu : Stanford type A vs type B',
    subtitle: 'Cartographie du voile intimal, tamponnade et malperfusion viscérale',
    modalityBadge: 'ANGIO-TDM · AORTE',
    takeaway:
      'Toute atteinte de l’aorte ascendante définit un type A (chirurgie d’urgence); vérifier d’abord l’hémopéricarde et la racine aortique.',
    protocolSteps: [
      {
        step: '1. Classer selon Stanford',
        detail: 'Type A touche l’aorte ascendante; Type B débute en aval de l’artère sous-clavière gauche.',
      },
      {
        step: '2. Chercher la tamponnade',
        detail: 'Examiner le péricarde (hémopéricarde hyperdense), l’anneau aortique et les ostia coronaires.',
      },
      {
        step: '3. Vrai vs faux chenal',
        detail: 'Le vrai chenal est plus petit, continu avec l’anneau et calcifié en périphérie; le faux comporte des trabécules.',
      },
      {
        step: '4. Malperfusion des branches',
        detail: 'Contrôler carotides, tronc cœliaque, AMS, artères rénales et iliaques.',
      },
    ],
    keyCutoffs: [
      { value: 'Type A', label: 'Aorte ascendante atteinte -> Chirurgie cardiaque STAT', tone: 'critical' },
      { value: 'Type B', label: 'Distal à l’ASG -> Contrôle TA/FC (TEVAR si compliqué)', tone: 'warn' },
      { value: '>= 5 mm', label: 'Épaisseur d’hématome intramural (sans contraste > 50 UH)', tone: 'warn' },
    ],
    mustNotMiss: [
      'Hémopéricarde hyperdense (la tamponnade est la première cause de mortalité aiguë du type A).',
      'Extension du flap vers les ostia coronaires droit ou gauche.',
      'Hypoperfusion rénale, intestinale ou des membres inférieurs par compression dynamique.',
      'Croissant pariétal hyperdense sur la série sans contraste (hématome intramural aigu).',
    ],
    mimicsAndPitfalls: [
      'Artéfact de pulsation de la racine aortique simulant une dissection (résolu par synchronisation ECG).',
      'Récessus péricardique supérieur rempli de liquide mimant un hématome localisé.',
      'Artère sous-clavière droite aberrante rétro-œsophagienne (arteria lusoria) prise à tort pour un hématome médiastinal.',
    ],
    statTrigger:
      'Appel STAT en chirurgie cardiaque / vasculaire et à l’urgence pour tout type A, rupture, HIM ou malperfusion sur type B.',
    referenceNote: 'Lignes directrices ACC/AHA Aorte · Critères ACR',
  },
  'acute-appendicitis-mimics': {
    title: 'Appendicite aiguë et pièges de la fosse iliaque droite',
    subtitle: 'Seuils de diamètre, perforation et recherche des diagnostics associés',
    modalityBadge: 'TDM · FID',
    takeaway:
      'Mesurer l’appendice (> 6 mm) et rechercher la perforation — puis terminer le balayage des reins, de l’iléon et des annexes.',
    protocolSteps: [
      {
        step: '1. Suivre le bas-fond cæcal',
        detail: 'Repérer la valvule iléo-cæcale et suivre tout l’appendice jusqu’à sa pointe en axial et coronal.',
      },
      {
        step: '2. Mesurer les critères',
        detail: 'Diamètre > 6–7 mm, paroi > 2 mm rehaussée, infiltration graisseuse péri-appendiculaire et stercolithe.',
      },
      {
        step: '3. Écarter la perforation',
        detail: 'Chercher une solution de continuité pariétale, du gaz extra-luminal ou un abcès organisé (>= 3–4 cm).',
      },
      {
        step: '4. Pièges et variantes',
        detail: 'Inspecter l’iléon distal (Meckel), la graisse péricolique (appendagite) et la morphologie rénale (rein en fer à cheval).',
      },
    ],
    keyCutoffs: [
      { value: '> 6–7 mm', label: 'Calibre appendiculaire anormal distendu par du liquide', tone: 'warn' },
      { value: '> 2 mm', label: 'Épaississement pariétal et hyperhémie muqueuse', tone: 'warn' },
      { value: 'Gaz / Défaut', label: 'Discontinuité pariétale ou gaz libre = Perforée', tone: 'critical' },
    ],
    mustNotMiss: [
      'Stercolithe expulsé en dehors de la lumière appendiculaire (signe fort de perforation !).',
      'Anomalie rénale fortuite (rein en fer à cheval croisant l’aorte) importante avant toute laparoscopie.',
      'Appendice normal avec diverticule iléal enflammé = diverticulite de Meckel.',
      'Torsion ovarienne ou kyste hémorragique rompu chez la patiente en âge de procréer.',
    ],
    mimicsAndPitfalls: [
      'Un appendice de 7 mm rempli d’air sans infiltration graisseuse peut être normal.',
      'Appendagite épiploïque (nodule graisseux ovalaire cerclé d’un liseré hyperdense : traitement médical, PAS chirurgical !).',
      'Diverticulite cæcale droite ou mucocèle / néoplasme cæcal obstruant l’ostium appendiculaire.',
    ],
    statTrigger:
      'Appel chirurgical direct en cas d’appendicite perforée, d’abcès nécessitant un drainage ou de diverticulite de Meckel aiguë.',
    referenceNote: 'Critères ACR FID · Lignes directrices WSES',
  },
  'bowel-obstruction-volvulus': {
    title: 'Occlusion intestinale, anse fermée et volvulus',
    subtitle: 'Seuils de calibre, zone de transition, triade de Rigler et signes d’ischémie',
    modalityBadge: 'TDM / RX · DIGESTIF',
    takeaway:
      'Ne pas s’arrêter à « occlusion mécanique » : identifier le point de transition, un double bec (anse fermée) et la viabilité pariétale.',
    protocolSteps: [
      {
        step: '1. Confirmer la dilatation',
        detail: 'Grêle >= 3 cm, côlon >= 6 cm (cæcum >= 9 cm à haut risque de perforation diastatique).',
      },
      {
        step: '2. Localiser la transition',
        detail: 'Suivre les anses dilatées jusqu’aux anses collabées; inspecter orifices herniaires et cicatrices.',
      },
      {
        step: '3. Causes spécifiques',
        detail: 'Double bec adjacent (anse fermée), signe du tourbillon (volvulus) ou calcul ectopique (triade de Rigler).',
      },
      {
        step: '4. Évaluer la viabilité',
        detail: 'Rehaussement pariétal (absent/cible), pneumatose, œdème mésentérique et liquide libre.',
      },
    ],
    keyCutoffs: [
      { value: '>= 3,0 cm', label: 'Seuil de dilatation de l’intestin grêle', tone: 'warn' },
      { value: '>= 9–12 cm', label: 'Calibre cæcal critique à risque de perforation', tone: 'critical' },
      { value: 'Défaut rehaussement', label: 'Signe spécifique d’ischémie / nécrose pariétale', tone: 'critical' },
    ],
    mustNotMiss: [
      'Aérobilie + occlusion du grêle + calcul biliaire ectopique = iléus biliaire / syndrome de Bouveret.',
      'Anse fluidienne en C ou en U avec vaisseaux mésentériques engorgés convergeant (anse fermée).',
      'Signe du tourbillon mésentérique (« whirlpool sign ») dans un volvulus sigmoïdien ou cæcal.',
      'Hernie obturatrice, fémorale ou de Spigel étranglée souvent méconnue chez la personne âgée.',
    ],
    mimicsAndPitfalls: [
      'L’iléus paralytique post-opératoire dilate uniformément grêle ET côlon sans zone de transition franche.',
      'Le signe des fèces du grêle (« small bowel feces sign ») siège juste en amont de l’obstacle : utilisez-le comme repère !',
      'Une TDM sans contraste IV manque facilement un défaut de rehaussement ischémique.',
    ],
    statTrigger:
      'Appel STAT en chirurgie générale pour anse fermée, volvulus, hypoperfusion pariétale, pneumatose ou perforation.',
    referenceNote: 'Critères ACR Occlusion du grêle · Lignes directrices de Bologne',
  },
  'diverticulitis-pancreatitis-ct': {
    title: 'Diverticulite compliquée et pancréatite (Atlanta révisée)',
    subtitle: 'Perforation / abcès sigmoïdien et classification des collections (< 4 vs >= 4 sem.)',
    modalityBadge: 'TDM · ABDOMEN AIGU',
    takeaway:
      'Traquer les micro-bulles de gaz extra-luminal dans la diverticulite et respecter strictement le seuil de 4 semaines selon Atlanta révisée.',
    protocolSteps: [
      {
        step: '1. Diverticulite aiguë',
        detail: 'Épaississement focal du sigmoïde porteur de diverticules et infiltration péricolique marquée.',
      },
      {
        step: '2. Stades compliqués',
        detail: 'Vérifier bulles gazeuses péricoliques, abcès drainable (>= 3–4 cm) ou pneumopéritoine à distance.',
      },
      {
        step: '3. Délai TDM pancréatite',
        detail: 'Éviter la TDM avant 48–72 h si le diagnostic clinico-biologique est évident (sauf doute chirurgical).',
      },
      {
        step: '4. Termes Atlanta révisée',
        detail: 'APFC (< 4 sem.) vs Pseudokyste (>= 4 sem.) si liquide pur; ANC / WON en présence de nécrose.',
      },
    ],
    keyCutoffs: [
      { value: '4 semaines', label: 'Seuil séparant collection aiguë et encapsulée (Atlanta)', tone: 'normal' },
      { value: '>= 3–4 cm', label: 'Seuil usuel pour drainage percutané d’un abcès', tone: 'warn' },
      { value: 'Non rehaussée', label: 'Plage pancréatique avasculaire = nécrose parenchymateuse', tone: 'critical' },
    ],
    mustNotMiss: [
      'Fines bulles d’air extra-luminal au contact immédiat du côlon sigmoïde enflammé.',
      'Thrombose de la veine splénique ou mésentérique supérieure compliquant une pancréatite aiguë.',
      'Pseudo-anévrisme de l’artère splénique ou gastroduodénale au sein d’une nécrose.',
      'Lithiase vésiculaire ou cholédocienne réversible à la source de la pancréatite.',
    ],
    mimicsAndPitfalls: [
      'Nommer à tort « pseudokyste » une collection liquidienne aiguë datant de moins de 4 semaines.',
      'Adénocarcinome colique perforé mimant une diverticulite (recommander coloscopie de contrôle après résolution !).',
      'TDM trop précoce (< 24 h) sous-estimant l’étendue de la nécrose pancréatique.',
    ],
    statTrigger:
      'Appel urgent en cas de pneumopéritoine diffus, d’abcès drainable, de nécrose surinfectée (gaz) ou de pseudo-anévrisme.',
    referenceNote: 'Classification d’Atlanta révisée · Hinchey / WSES',
  },
  'adrenal-bosniak-incidentals': {
    title: 'Incidentalomes : Surrénale et échelle de Bosniak v2019',
    subtitle: 'Éviter les biopsies inutiles tout en repérant les lésions suspectes',
    modalityBadge: 'TDM / IRM · FORTUIT',
    takeaway:
      'Graisse macroscopique ou <= 10 UH surrénalien = bénin sans biopsie. Pour les kystes rénaux, analyser cloisons et nodules rehaussés.',
    protocolSteps: [
      {
        step: '1. Règle « ne pas toucher »',
        detail: 'Graisse macroscopique = myélolipome bénin; lésion homogène <= 10 UH sans contraste = adénome bénin.',
      },
      {
        step: '2. Lavage surrénalien',
        detail: 'Si > 10 UH : TDM portale (60–70 s) + tardive (15 min) : APW >= 60 % ou RPW >= 40 % = bénin.',
      },
      {
        step: '3. Bosniak I et II rénaux',
        detail: 'Paroi fine <= 2 mm, 0–3 cloisons fines, <= 20 UH (ou >= 70 UH hyperdense <= 3 cm) : ignorer.',
      },
      {
        step: '4. Bosniak IIF / III / IV',
        detail: 'Cloisons épaissies minimes (IIF = suivi); paroi >= 4 mm irrégulière (III) ou nodule rehaussé >= 4 mm (IV).',
      },
    ],
    keyCutoffs: [
      { value: '<= 10 UH', label: 'Adénome surrénalien riche en lipides (bénin)', tone: 'normal' },
      { value: 'APW >= 60 %', label: 'Seuil de lavage absolu bénin à 15 min', tone: 'normal' },
      { value: 'Nodule >= 4 mm', label: 'Composante solide rehaussée = Bosniak IV', tone: 'critical' },
    ],
    mustNotMiss: [
      'Ne JAMAIS biopsier une masse surrénalienne suspecte de phéochromocytome sans bilan catécholaminergique !',
      'Des métastases hypervasculaires (rein, CHC) peuvent mimer un lavage bénin : vérifier les antécédents.',
      'La graisse macroscopique intrasurrénalienne confirme un myélolipome bénin.',
    ],
    mimicsAndPitfalls: [
      'Pseudo-rehaussement de petits kystes rénaux endophytiques (< 1,5 cm) au sein du cortex.',
      'Angiomyolipome rénal exophytique (défaut cortical + vaisseau nourricier) vs liposarcome rétropéritonéal.',
      'Recommander une biopsie ou un TEP pour un adénome typique <= 10 UH chez un patient sans cancer.',
    ],
    statTrigger:
      'Bilan biochimique urgent avant tout geste si masse surrénalienne hypervasculaire associée à HTA ou triade de Ménard.',
    referenceNote: 'Comité ACR Incidentalomes · Bosniak v2019',
  },
  'brain-tumor-mri-approach': {
    title: 'Masse cérébrale et hydrocéphalie : Approche IRM systématique',
    subtitle: 'Critères intra- vs extra-axiaux et tumeurs clés de la fosse postérieure',
    modalityBadge: 'IRM / TDM · NEURO',
    takeaway:
      'Déterminer d’abord le compartiment (fente de LCS = extra-axial), évaluer l’hydrocéphalie, puis explorer tout le rachis sur tumeur du V4.',
    protocolSteps: [
      {
        step: '1. Intra vs Extra-axial',
        detail: 'Une masse extra-axiale refoule le cortex en dedans et montre une fente de LCS + une queue durale.',
      },
      {
        step: '2. Hydrocéphalie & engagement',
        detail: 'Évaluer l’effacement du V4, la dilatation des V3/VL, la résorption transépendymaire et les amygdales.',
      },
      {
        step: '3. Diffusion & rehaussement',
        detail: 'Forte restriction DWI dans la fosse postérieure chez l’enfant/jeune adulte = médulloblastome en priorité.',
      },
      {
        step: '4. Bilan du névraxe',
        detail: 'Toute tumeur du 4e ventricule (médulloblastome, épendymome) impose une IRM pan-rachidienne avec gadolinium.',
      },
    ],
    keyCutoffs: [
      { value: 'Fente LCS + Queue', label: 'Signature extra-axiale (ex. méningiome)', tone: 'normal' },
      { value: 'DWI hyper / ADC bas', label: 'Haute cellularité typique du médulloblastome', tone: 'warn' },
      { value: 'IRM Rachis T1+C', label: 'Obligatoire pour métastases leptoméningées (V4)', tone: 'critical' },
    ],
    mustNotMiss: [
      'Hydrocéphalie obstructive aiguë avec œdème transépendymaire FLAIR ou engagement des amygdales cérébelleuses.',
      'Envahissement ou thrombose d’un sinus veineux dural au contact d’un méningiome.',
      'Dissémination leptoméningée en « glaçage » le long de la queue de cheval.',
    ],
    mimicsAndPitfalls: [
      'Calcifications symétriques denses des noyaux gris centraux (maladie de Fahr) prises pour une hémorragie aiguë.',
      'Démyélinisation pseudotumorale (rehaussement en anneau incomplet ouvert vers le cortex) mimant un glioblastome.',
      'Oublier de contre-indiquer la ponction lombaire avant d’avoir éliminé un effet de masse en fosse postérieure.',
    ],
    statTrigger:
      'Appel STAT en neurochirurgie pour hydrocéphalie obstructive aiguë, engagement amygdalien ou déviation médiane sévère.',
    referenceNote: 'Critères ACR Tumeurs cérébrales · Standards neuro-oncologie',
  },
  'cxr-emergencies-lines': {
    title: 'Urgences radiographiques thoraco-abdominales et cathéters',
    subtitle: 'Pneumothorax, pneumopéritoine sous-diaphragmatique et repères de sondes',
    modalityBadge: 'RADIOGRAPHIE · GARDE',
    takeaway:
      'Balayer apex et culs-de-sac (signe du sillon profond), vérifier la coupole droite et chiffrer chaque extrémité de sonde.',
    protocolSteps: [
      {
        step: '1. Vérifier les dispositifs',
        detail: 'TET à 3–5 cm de la carène; VVC/PICC à la jonction cavoatriale; SNG sous le diaphragme.',
      },
      {
        step: '2. Traquer le pneumothorax',
        detail: 'Liseré pleural apical (debout) ou cul-de-sac costo-phrénique profond et hyperclair (décubitus).',
      },
      {
        step: '3. Tension & œdème pulmonaire',
        detail: 'Déviation médiastinale controlatérale = tension; lignes B de Kerley + surcharge hilaire = OAP.',
      },
      {
        step: '4. Coupole diaphragmatique',
        detail: 'Croissant gazeux fin sous la coupole droite = perforation d’organe creux jusqu’à preuve du contraire.',
      },
    ],
    keyCutoffs: [
      { value: '3–5 cm', label: 'Distance idéale extrémité TET au-dessus de la carène', tone: 'normal' },
      { value: 'Jonction cavoatriale', label: 'Cible optimale des cathéters VVC / PICC', tone: 'normal' },
      { value: 'Sillon profond / Shift', label: 'Alerte pneumothorax en décubitus / sous tension', tone: 'critical' },
    ],
    mustNotMiss: [
      'Déviation médiastinale et abaissement de la coupole = pneumothorax sous tension (décompression urgente !).',
      'Sonde nasogastrique mal positionnée dans une bronche souche avant toute alimentation.',
      'Croissant gazeux sous-diaphragmatique ou signe de la double paroi de Rigler (pneumopéritoine).',
      'Foyer de pneumonie rétrocardiaque ou lobaire inférieur effaçant la coupole.',
    ],
    mimicsAndPitfalls: [
      'Bord spinal de l’omoplate ou pli cutané mimant un liseré pleural (suivre les vaisseaux au-delà !).',
      'Syndrome de Chilaiditi (interposition colique sous-phrénique : rechercher les haustrations) simulant un pneumopéritoine.',
      'Agrandissement géométrique apparent de la silhouette cardiaque sur cliché AP couché.',
    ],
    statTrigger:
      'Appel STAT à l’équipe soignante pour pneumothorax sous tension, intubation sélective droite, SNG bronchique ou air libre.',
    referenceNote: 'Critères ACR Soins intensifs · Normes CAR',
  },
  'fast-ruq-dvt-ultrasound': {
    title: 'Échographie d’urgence : FAST, HCD, rein, TVP et TI-RADS',
    subtitle: 'Critères échographiques clés et pièges fréquents sur la garde',
    modalityBadge: 'ÉCHOGRAPHIE · POCUS',
    takeaway:
      'Lame anéchogène dans l’espace de Morison = hémopéritoine; calcul + paroi > 3 mm = cholécystite; veine non compressible = TVP.',
    protocolSteps: [
      {
        step: '1. FAST traumatique (4 vues)',
        detail: 'Espace de Morison (HCD), splénorénal (HCG), cul-de-sac pelvien (Douglas) et péricarde.',
      },
      {
        step: '2. Triade biliaire HCD',
        detail: 'Calculs + paroi vésiculaire > 3 mm + liquide périvésiculaire + signe de Murphy échographique.',
      },
      {
        step: '3. Compression veineuse',
        detail: 'Une veine saine (VFC, fémorale, poplitée) s’écrase totalement sous compression directe.',
      },
      {
        step: '4. Thyroïde ACR TI-RADS',
        detail: 'Scorer composition, échogénicité, forme, contours et foyers échogènes vs diamètre maximal.',
      },
    ],
    keyCutoffs: [
      { value: '> 3,0 mm', label: 'Épaississement pariétal vésiculaire (cholécystite)', tone: 'warn' },
      { value: 'VBP <= 6 mm', label: 'Calibre normal du cholédoque (+1 mm/décennie > 60 ans)', tone: 'normal' },
      { value: 'Non compressible', label: 'Critère diagnostique de thrombose veineuse aiguë', tone: 'critical' },
    ],
    mustNotMiss: [
      'Lame anéchogène en croissant entre foie et rein droit (FAST HCD positif).',
      'Thrombus échogène distendant la veine fémorale commune (TVP proximale à haut risque d’EP).',
      'Cholécystite gangréneuse ou emphysémateuse (membranes flottantes ou air intramural).',
      'Hydronéphrose obstructive chez un patient fébrile = pyélonéphrite obstructive nécessitant drainage urgent.',
    ],
    mimicsAndPitfalls: [
      'Épaississement vésiculaire > 3 mm secondaire à ascite, cirrhose ou insuffisance cardiaque (sans calcul ni Murphy).',
      'Kystes parapyéliques rénaux mimant une hydronéphrose (vérifier l’absence de communication calicielle).',
      'Adénopathie inguinale ou kyste poplité de Baker confondu avec un thrombus veineux.',
    ],
    statTrigger:
      'Appel STAT pour FAST positif en trauma, TVP proximale aiguë, pyélonéphrite obstructive ou cholécystite gangréneuse.',
    referenceNote: 'Critères ACR · ACR TI-RADS · Consensus SRU',
  },
  'msk-knee-fracture-checklist': {
    title: 'Garde MSK : Anse de seau, hanche occulte et règle sarcome',
    subtitle: 'Signes clés en IRM du genou, pièges fracturaires et masses > 5 cm',
    modalityBadge: 'IRM / RX · MSK',
    takeaway:
      'Vérifier le double LCP en IRM du genou, demander une IRM de hanche si Rx normale avec impotence, et ne jamais exciser à l’aveugle une masse > 5 cm.',
    protocolSteps: [
      {
        step: '1. Genou : Anse de seau',
        detail: 'Absence de nœud papillon + signe du « double LCP » (ou double corne antérieure) et fragment dans l’échancrure.',
      },
      {
        step: '2. Hanche & cintre de Shenton',
        detail: 'Suivre corticale du col, trochanters et cintre cervico-obturateur; IRM si douleur majeure et Rx normale.',
      },
      {
        step: '3. Épaule : 2 incidences min.',
        detail: 'Toujours exiger une incidence orthogonale (Y scapulaire / axillaire) pour ne pas rater une luxation postérieure.',
      },
      {
        step: '4. Masse profonde > 5 cm',
        detail: 'Toute masse profonde ou > 5 cm -> adresser en oncologie orthopédique AVANT biopsie ou résection.',
      },
    ],
    keyCutoffs: [
      { value: 'Double LCP', label: 'Fragment méniscal déplacé dans l’échancrure', tone: 'warn' },
      { value: '> 5 cm / Profond', label: 'Règle masse tissus mous -> Centre spécialisé sarcome', tone: 'critical' },
      { value: '2 vues min.', label: 'Règle stricte des incidences orthogonales en trauma', tone: 'normal' },
    ],
    mustNotMiss: [
      'Déchirure méniscale en anse de seau luxée (blocage mécanique -> évaluation orthopédique rapide).',
      'Fracture occulte non déplacée du col fémoral invisible sur la radiographie initiale (indication d’IRM).',
      'Dégénérescence kystique adventitielle ou piège poplité sur l’artère poplitée chez le jeune claudiquant.',
      'Signe de la queue fasciale en STIR évoquant un myxofibrosarcome des tissus mous.',
    ],
    mimicsAndPitfalls: [
      'Ligaments ménisco-fémoraux (Humphrey/Wrisberg) mimant un fragment libre dans l’échancrure.',
      'Luxation postérieure de l’épaule (« signe de l’ampoule ») manquée sur un cliché AP isolé.',
      'Confondre un kyste intramural de l’artère poplitée avec un kyste poplité médial banal de Baker.',
    ],
    statTrigger:
      'Appel urgent en orthopédie ou vasculaire pour fracture ouverte, compression artérielle poplitée ou fracture instable de la hanche.',
    referenceNote: 'Critères ACR Hanche / Genou / Masses des tissus mous',
  },
};

export function getLocalizedVisualGuide(guide: VisualGuide, language: InterfaceLanguage): VisualGuide {
  if (language !== 'fr') return guide;
  const fr = visualGuidesFr[guide.id];
  if (!fr) return guide;
  return {
    ...guide,
    ...fr,
  };
}
