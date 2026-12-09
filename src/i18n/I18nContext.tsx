import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translateClinicalDisplayText, translateClinicalExactText } from './clinicalFrench';

export type InterfaceLanguage = 'en' | 'fr';

const LANGUAGE_STORAGE_KEY = 'radreppilot-interface-language';

const frenchText: Record<string, string> = {
  Home: 'Accueil',
  Workspace: 'Espace de travail',
  About: 'À propos',
  Disclaimer: 'Avis de non-responsabilité',
  Feedback: 'Commentaires',
  Dashboard: 'Tableau de bord',
  Reports: 'Rapports',
  'New Report': 'Nouveau rapport',
  Preferences: 'Préférences',
  Login: 'Connexion',
  Signup: 'Créer un compte',
  Logout: 'Déconnexion',
  'Radiology reporting education platform': "Plateforme éducative de rédaction en radiologie",
  'Public navigation': 'Navigation publique',
  'App navigation': "Navigation de l'application",
  'RadRepPilot home': 'Accueil RadRepPilot',
  'Choose interface language': "Choisir la langue de l'interface",
  English: 'English',
  French: 'Français',
  'Privacy reminder:': 'Rappel de confidentialité :',
  'Please do not enter patient-identifying information. RadRepPilot is an educational reporting-support tool and does not interpret images, provide diagnoses, or replace radiologist review.':
    "N'inscrivez aucun renseignement permettant d'identifier un patient. RadRepPilot est un outil éducatif d'aide à la rédaction; il n'interprète pas les images, ne pose pas de diagnostic et ne remplace pas la révision par un radiologiste.",
  'Free educational platform for radiology reporting practice. User-entered content only.':
    "Plateforme éducative gratuite pour s'exercer à la rédaction en radiologie. Contenu saisi par l'utilisateur seulement.",
  'Footer navigation': 'Navigation du pied de page',
  'Radiology reporting practice, organized.': 'La rédaction en radiologie, mieux structurée.',
  'RadRepPilot is a free educational platform that helps learners practise structured radiology reporting, save draft reports, and customize reporting preferences.':
    "RadRepPilot est une plateforme éducative gratuite qui aide les apprenants à pratiquer la rédaction structurée en radiologie, à enregistrer des brouillons et à personnaliser leurs préférences.",
  'Educational use only. Do not enter patient-identifying information. RadRepPilot does not interpret images or provide diagnoses.':
    "Usage éducatif seulement. N'inscrivez aucun renseignement permettant d'identifier un patient. RadRepPilot n'interprète pas les images et ne pose pas de diagnostic.",
  'Start using RadRepPilot': 'Commencer à utiliser RadRepPilot',
  'Create free account': 'Créer un compte gratuit',
  'Learn more': 'En savoir plus',
  'Structured reporting practice': 'Pratique de la rédaction structurée',
  'Draft findings and impressions in a focused educational workspace.':
    'Rédigez les constatations et la conclusion dans un espace éducatif ciblé.',
  'Saved reports': 'Rapports enregistrés',
  'Create an account to keep a personal library of anonymized practice drafts.':
    "Créez un compte pour conserver une bibliothèque personnelle de brouillons d'exercice anonymisés.",
  'Customize language, reporting style, and default structure when signed in.':
    'Personnalisez la langue, le style de rédaction et la structure par défaut après la connexion.',
  'RadRepPilot features': 'Fonctionnalités de RadRepPilot',
  Account: 'Compte',
  'Sign in to the RadRepPilot workspace. Do not enter patient-identifying information.':
    "Connectez-vous à l'espace RadRepPilot. N'inscrivez aucun renseignement permettant d'identifier un patient.",
  Email: 'Courriel',
  Password: 'Mot de passe',
  'Signing in...': 'Connexion en cours…',
  'Sign in': 'Se connecter',
  'Need an account?': "Besoin d'un compte?",
  'Create one': 'Créer un compte',
  'Create a RadRepPilot workspace account. This remains prototype-only and must not store PHI.':
    "Créez un compte RadRepPilot. Cette version demeure un prototype et ne doit contenir aucun renseignement de santé identifiable.",
  'Creating account...': 'Création du compte…',
  'Create account': 'Créer le compte',
  'Already have an account?': 'Vous avez déjà un compte?',
  'Workspace Overview': "Vue d'ensemble de l'espace de travail",
  'Imaging Requisition Workspace': "Demandes d'imagerie",
  'Imaging Guide': "Guide d'imagerie",
  'Reporting Workflows': 'Parcours de rédaction',
  Calculators: 'Calculateurs',
  'Report Builder': 'Générateur de rapport',
  'Example Outputs': 'Exemples de résultats',
  'Local Drafts': 'Brouillons locaux',
  'Safety and Scope': 'Sécurité et portée',
  'RadRepPilot Workspace': 'Espace de travail RadRepPilot',
  Overview: "Vue d'ensemble",
  'Reporting workflows': 'Parcours de rédaction',
  'Imaging requisitions': "Demandes d'imagerie",
  'Report builder': 'Générateur de rapport',
  Examples: 'Exemples',
  'Local drafts': 'Brouillons locaux',
  Safety: 'Sécurité',
  Menu: 'Menu',
  Close: 'Fermer',
  Modules: 'Modules',
  'Workspace tools': "Outils de l'espace de travail",
  'Start a focused task': 'Commencer une tâche ciblée',
  'From clinical question to clear draft.': "De la question clinique à un brouillon clair.",
  'Choose the workspace that matches what you need to prepare.': "Choisissez l'espace adapté à ce que vous devez préparer.",
  'Workspace actions': "Actions de l'espace de travail",
  'Structured findings and editable reports': 'Constatations structurées et rapports modifiables',
  'Focused measurements and classifications': 'Mesures et classifications ciblées',
  'Compare appropriate imaging options': "Comparer les options d'imagerie appropriées",
  'Build concise, question-led requests': 'Créer des demandes concises axées sur la question clinique',
  'Choose study': "Choisir l'examen",
  'Structure findings': 'Structurer les constatations',
  'Generate report': 'Générer le rapport',
  'Educational use only. Do not enter patient-identifying information.':
    "Usage éducatif seulement. N'inscrivez aucun renseignement permettant d'identifier un patient.",
  'Report draft': 'Brouillon du rapport',
  'Save local draft': 'Enregistrer localement',
  Expand: 'Développer',
  Collapse: 'Réduire',
  Preview: 'Aperçu',
  Edit: 'Modifier',
  Indication: 'Indication',
  Technique: 'Technique',
  Findings: 'Constatations',
  Impression: 'Conclusion',
  'Incidental findings / follow-up': 'Constatations fortuites / suivi',
  Recommendations: 'Recommandations',
  'Internal notes': 'Notes internes',
  'Regenerate from structured fields': 'Régénérer à partir des champs structurés',
  'Copy full report': 'Copier le rapport complet',
  'Copy impression': 'Copier la conclusion',
  'Save draft': 'Enregistrer le brouillon',
  Reset: 'Réinitialiser',
  'Advanced insert options': "Options d'insertion avancées",
  'Start entering structured findings to generate a draft.':
    'Commencez à saisir les constatations structurées pour générer un brouillon.',
  'Report draft panel collapsed. Expand to preview, edit, copy, or save the draft.':
    'Le panneau du brouillon est réduit. Développez-le pour afficher, modifier, copier ou enregistrer le rapport.',
  'Clinical context': 'Contexte clinique',
  'Optional context fields': 'Champs contextuels facultatifs',
  'This workflow has no dedicated clinical context fields.': 'Ce parcours ne comporte aucun champ contextuel particulier.',
  'Calculators / classification systems': 'Calculateurs / systèmes de classification',
  'Linked helpers': 'Outils associés',
  'Free text': 'Texte libre',
  'Additional findings / radiologist comment': 'Constatations supplémentaires / commentaire du radiologiste',
  Limitations: 'Limites',
  'Limitations / uncertainty': 'Limites / incertitude',
  'Teaching note': "Note d'enseignement",
  'Educational scope': 'Portée éducative',
  'RadRepPilot organizes user-entered findings into draft language. Verify source images, measurements, and final wording before use.':
    "RadRepPilot organise les constatations saisies par l'utilisateur sous forme de brouillon. Vérifiez les images sources, les mesures et le libellé final avant utilisation.",
  'Core findings': 'Constatations principales',
  'Structured imaging findings': "Constatations d'imagerie structurées",
  'Common negatives': 'Éléments négatifs courants',
  'Auto-derived from selected states': 'Dérivés automatiquement des états sélectionnés',
  'Absent/normal selections are included in the draft when appropriate. Positive findings suppress contradictory negatives.':
    'Les sélections absentes ou normales sont incluses dans le brouillon lorsque cela est approprié. Les constatations positives éliminent les éléments négatifs contradictoires.',
  'Quick start': 'Démarrage rapide',
  'Start from a common scenario': "Commencer à partir d'un scénario courant",
  'Start with normal template': 'Commencer avec le modèle normal',
  'Start with positive template': 'Commencer avec le modèle positif',
  'Workflow tools': 'Outils du parcours',
  Tools: 'Outils',
  'Optional support': 'Soutien facultatif',
  'Key negatives': 'Éléments négatifs clés',
  'Common negatives to include': 'Éléments négatifs courants à inclure',
  'Select only items verified by the user/radiologist.': "Sélectionnez uniquement les éléments vérifiés par l'utilisateur ou le radiologiste.",
  'Clinical indication': 'Indication clinique',
  'Relevant clinical context': 'Contexte clinique pertinent',
  'Relevant clinical history': 'Antécédents cliniques pertinents',
  Comparison: 'Comparaison',
  'Comparison study': 'Examen comparatif',
  'Comparison date': 'Date de comparaison',
  'Technical quality': 'Qualité technique',
  'Exam quality': "Qualité de l'examen",
  'Technique / protocol': 'Technique / protocole',
  'Additional findings': 'Constatations supplémentaires',
  'Incidental findings': 'Constatations fortuites',
  'Findings override': 'Remplacement des constatations',
  'Impression override': 'Remplacement de la conclusion',
  'Diagnostic confidence': 'Degré de confiance diagnostique',
  Laterality: 'Latéralité',
  Location: 'Emplacement',
  Measurements: 'Mesures',
  Present: 'Présent',
  Absent: 'Absent',
  Indeterminate: 'Indéterminé',
  'Not assessed': 'Non évalué',
  'Not adequately assessed': 'Évaluation insuffisante',
  Diagnostic: 'Diagnostique',
  Limited: 'Limité',
  Nondiagnostic: 'Non diagnostique',
  Yes: 'Oui',
  No: 'Non',
  yes: 'oui',
  no: 'non',
  present: 'présent',
  absent: 'absent',
  indeterminate: 'indéterminé',
  'not assessed': 'non évalué',
  diagnostic: 'diagnostique',
  limited: 'limité',
  nondiagnostic: 'non diagnostique',
  'About RadRepPilot': 'À propos de RadRepPilot',
  'RadRepPilot is a free educational platform designed to help medical learners, residents, and clinicians practise structured radiology reporting.':
    'RadRepPilot est une plateforme éducative gratuite conçue pour aider les étudiants en médecine, les résidents et les cliniciens à pratiquer la rédaction structurée en radiologie.',
  'The platform provides a focused workspace for organizing findings, drafting impressions, refining requisition language, and developing consistent reporting habits.':
    "La plateforme offre un espace ciblé pour organiser les constatations, rédiger les conclusions, améliorer les demandes d'imagerie et développer des habitudes de rédaction cohérentes.",
  'The goal is to support clear, concise, and clinically useful communication between imaging providers and referring clinicians. RadRepPilot is intended for learning, workflow practice, and report-writing support. It is not a diagnostic tool and does not replace image interpretation by a qualified radiologist.':
    "L'objectif est de favoriser une communication claire, concise et cliniquement utile entre les professionnels de l'imagerie et les cliniciens demandeurs. RadRepPilot est destiné à l'apprentissage, à la pratique des parcours de travail et au soutien à la rédaction. Ce n'est pas un outil diagnostique et il ne remplace pas l'interprétation des images par un radiologiste qualifié.",
  'Future versions will include user accounts, saved reports, customizable reporting preferences, and a feedback pathway for users to suggest improvements.':
    "Les versions futures comprendront des comptes utilisateurs, des rapports enregistrés, des préférences personnalisables et un moyen de proposer des améliorations.",
  'Educational and Safety Disclaimer': 'Avis éducatif et de sécurité',
  'RadRepPilot is provided for educational and report-writing practice only.':
    "RadRepPilot est fourni uniquement à des fins éducatives et d'exercice de rédaction.",
  'It does not interpret medical images, establish diagnoses, recommend management, or replace clinical judgment, local protocols, or radiologist review.':
    "Il n'interprète pas les images médicales, n'établit pas de diagnostic, ne recommande pas de prise en charge et ne remplace ni le jugement clinique, ni les protocoles locaux, ni la révision par un radiologiste.",
  'Users must not enter patient-identifying information, including names, dates of birth, medical record numbers, health insurance numbers, addresses, or any other information that could identify a patient.':
    "Les utilisateurs ne doivent saisir aucun renseignement permettant d'identifier un patient, notamment le nom, la date de naissance, le numéro de dossier médical, le numéro d'assurance maladie, l'adresse ou tout autre renseignement identifiable.",
  'Any generated or drafted wording should be reviewed and adapted by an appropriate clinician before use. RadRepPilot is intended to support learning and communication, not to provide clinical decision-making or patient-specific medical advice.':
    "Tout libellé généré ou rédigé doit être révisé et adapté par un clinicien qualifié avant utilisation. RadRepPilot soutient l'apprentissage et la communication; il ne fournit pas de décision clinique ni de conseil médical propre à un patient.",
  'Help Improve RadRepPilot': 'Aidez-nous à améliorer RadRepPilot',
  'Feedback from learners, residents, radiologists, referring clinicians, and educators helps improve the platform.':
    'Les commentaires des étudiants, résidents, radiologistes, cliniciens demandeurs et enseignants contribuent à améliorer la plateforme.',
  'RadRepPilot is being developed as a public-good educational project. Feedback from learners, residents, radiologists, referring clinicians, and educators is essential to improving the platform.':
    "RadRepPilot est développé comme un projet éducatif d'intérêt public. Les commentaires des étudiants, résidents, radiologistes, cliniciens demandeurs et enseignants sont essentiels à son amélioration.",
  'Use this page to report bugs, suggest features, comment on usability, or share ideas for future reporting templates and educational tools.':
    "Utilisez cette page pour signaler un problème, proposer une fonctionnalité, commenter la convivialité ou partager des idées de futurs modèles et outils éducatifs.",
  'Feedback can also be sent directly to': 'Les commentaires peuvent également être envoyés directement à',
  'Please do not include patient-identifying information in feedback messages.':
    "N'incluez aucun renseignement permettant d'identifier un patient dans vos messages.",
  'Radiology Reporting': 'Rédaction en radiologie',
  'Radiology Reporting Modules': 'Modules de rédaction en radiologie',
  'Structured Reporting Modules': 'Modules de rédaction structurée',
  'Select a modality to begin.': 'Sélectionnez une modalité pour commencer.',
  'Select a body system': 'Sélectionnez une région anatomique',
  'Select a workflow': 'Sélectionnez un parcours',
  'Back one step': 'Étape précédente',
  'Back to imaging modalities': "Retour aux modalités d'imagerie",
  'Change workflow': 'Changer de parcours',
  'Reset selection': 'Réinitialiser la sélection',
  Modality: 'Modalité',
  workflows: 'parcours',
  'Open workflow': 'Ouvrir le parcours',
  'X-ray': 'Radiographie',
  Ultrasound: 'Échographie',
  MRI: 'IRM',
  'Nuclear Medicine': 'Médecine nucléaire',
  Chest: 'Thorax',
  Abdomen: 'Abdomen',
  Spine: 'Rachis',
  'Lines/Tubes': 'Cathéters / tubes',
  'Abdomen/RUQ': 'Abdomen / quadrant supérieur droit',
  'Renal/Bladder': 'Reins / vessie',
  'Pelvic/Gynecology': 'Pelvis / gynécologie',
  Thyroid: 'Thyroïde',
  Scrotal: 'Scrotum',
  'Vascular/DVT': 'Vasculaire / TVP',
  'Soft Tissue': 'Tissus mous',
  'Neuro/Head': 'Neuro / tête',
  'Abdomen/Pelvis': 'Abdomen / pelvis',
  Vascular: 'Vasculaire',
  Oncology: 'Oncologie',
  Pelvis: 'Pelvis',
  Cardiac: 'Cardiaque',
  'Insert into Report Builder': 'Insérer dans le générateur de rapport',
  Insert: 'Insérer',
  'Save Draft': 'Enregistrer le brouillon',
  'Generated text': 'Texte généré',
  'Generated requisition': "Demande d'imagerie générée",
  'Editable requisition': "Demande d'imagerie modifiable",
  'Copy requisition': 'Copier la demande',
  'Generated requisition will appear here.': "La demande d'imagerie générée apparaîtra ici.",
  'Output style': 'Style de sortie',
  Tone: 'Ton',
  Minimal: 'Minimal',
  Standard: 'Standard',
  Detailed: 'Détaillé',
  'Polite requisition': 'Demande courtoise',
  'Direct clinical': 'Direct et clinique',
  'Clear/reset': 'Effacer / réinitialiser',
  Complaint: 'Motif',
  'Clinical questions': 'Questions cliniques',
  'Recommended imaging': 'Imagerie recommandée',
  Form: 'Formulaire',
  Split: 'Partagé',
  'Core requisition fields': 'Champs essentiels de la demande',
  'More patient details': 'Plus de renseignements sur le patient',
  'Radiology question / request': 'Question / demande en radiologie',
  'Key clinical question': 'Question clinique principale',
  Exam: 'Examen',
  'PMHx documented?': 'Antécédents documentés?',
  'Not specified': 'Non précisé',
  'No relevant PMHx': 'Aucun antécédent pertinent',
  'Relevant PMHx present': 'Antécédents pertinents présents',
  'Relevant PMHx': 'Antécédents pertinents',
  'Pregnancy status': 'Statut de grossesse',
  'Renal function / contrast issue': 'Fonction rénale / enjeu lié au contraste',
  Anticoagulation: 'Anticoagulation',
  'Prior imaging': 'Imagerie antérieure',
  'Relevant surgery': 'Chirurgie pertinente',
  'Cancer history': 'Antécédents de cancer',
  Immunosuppression: 'Immunosuppression',
  'Show missing details': 'Afficher les renseignements manquants',
  'Show readiness details': "Afficher l'état de préparation",
  'Verify the generated wording before using it clinically.': 'Vérifiez le libellé généré avant toute utilisation clinique.',
  'Optional quick fills': 'Remplissages rapides facultatifs',
  'Additional request details': 'Renseignements supplémentaires sur la demande',
  'Less common details': 'Renseignements moins courants',
  'Why this matters to radiology': 'Pourquoi cela importe en radiologie',
  'Use natural wording: characterize, compare, evaluate, assess stability, assess for complication, or rule out when appropriate.':
    'Utilisez un libellé naturel : caractériser, comparer, évaluer, vérifier la stabilité, rechercher une complication ou exclure lorsque cela est approprié.',
  Optional: 'Facultatif',
  'Optional comparison': 'Comparaison facultative',
  'If relevant': 'Si pertinent',

  // v2 Navigation, Shell & Footer
  'Case Studio': 'Studio de cas',
  'Imaging Selector': "Sélecteur d'imagerie",
  Templates: 'Modèles',
  Governance: 'Gouvernance',
  'Main navigation': 'Navigation principale',
  'Educational tool · No patient identifiers · Verify with local protocol.':
    'Outil éducatif · Aucun identifiant patient · Vérifier selon le protocole local.',

  // v2 Home & Hero Visual
  'Bilingual · Open Access · Evidence-Based': 'Bilingue · Accès libre · Fondé sur les données probantes',
  'Active radiology practice and imaging selection.': "Pratique active en radiologie et choix d'imagerie.",
  'Choose the right study with evidence-based guidance, read real radiographs, and compare your draft report side-by-side against attending review.':
    "Choisissez l'examen approprié grâce à des repères fondés sur les données probantes, interprétez de vraies radiographies et comparez votre rapport à la révision du patron.",
  'Open Case Studio': 'Ouvrir le Studio de cas',
  '30-Second Imaging Selector': "Sélecteur d'imagerie en 30 secondes",
  'Primary pathways': 'Parcours principaux',
  'For Residents & Medical Students': 'Pour résidents et étudiants en médecine',
  'Inspect 8 on-call radiographs with PACS-style windowing, commit findings, and compare against attending reference reports.':
    "Analysez 8 radiographies de garde avec fenêtrage de type PACS, consignez vos constatations et comparez-les aux rapports de référence.",
  '8 On-call cases': '8 cas de garde',
  'Side-by-side attending diff': 'Comparaison côte à côte',
  'Faculty review sheet': 'Fiche professorale',
  'Start practicing cases →': 'Commencer les cas →',
  'For GPs, Clerks & EM / FM': 'Pour médecins de famille, externes et urgence',
  'Pick a clinical scenario, see first-line vs. avoid studies, and copy a crisp 2-line requisition.':
    "Choisissez un scénario clinique, visualisez les examens de première intention ou à éviter, et copiez une demande concise en 2 lignes.",
  'Evidence-based guidance': 'Repères fondés sur les données probantes',
  'Radiation scale': "Échelle d'irradiation",
  '2-line requisition': 'Demande en 2 lignes',
  'Find appropriate imaging →': "Trouver l'examen approprié →",
  'Supporting tools': 'Outils complémentaires',
  '55 Reporting Templates': '55 guides de rédaction',
  'Interactive search patterns & sample reports': 'Plans de lecture interactifs et exemples de rapports',
  'Calculators & RADS': 'Calculateurs et RADS',
  'RV/LV, ASPECTS, adrenal washout, and RADS previews': 'VD/VG, ASPECTS, lavage surrénalien et aperçus RADS',
  'Academic Governance & Review': 'Gouvernance académique et révision',
  'Faculty validation workflow & clinical acknowledgments': 'Validation professorale et remerciements cliniques',
  'RADREPPILOT · CLINICAL WORKSPACE': 'RADREPPILOT · ESPACE CLINIQUE',
  'Evidence-based ordering': 'Prescription fondée sur les preuves',
  'Active Case Studio': 'Studio de cas actif',
  'Commit findings before reveal': 'Consigner avant la révélation',
  'Attending Reference Diff': 'Comparaison avec le patron',
  'Side-by-side structured review': 'Révision structurée côte à côte',

  // v2 30-Second Imaging Selector
  'Clinical Imaging Guidance': "Orientation en imagerie clinique",
  'Pick a clinical scenario, see first-line vs. avoid studies, and copy a 2-line requisition.':
    "Choisissez un scénario clinique, repérez les examens recommandés ou à éviter et copiez une demande en 2 lignes.",
  'Search clinical topics': 'Rechercher un sujet clinique',
  'Search symptom, diagnosis, or modality (e.g. headache, PE, appendicitis, hip, ankle)...':
    'Rechercher un symptôme, diagnostic ou examen (ex. céphalée, EP, appendicite, hanche, cheville)…',
  matches: 'résultats',
  'Clinical topics': 'Sujets cliniques',
  'Search results': 'Résultats de recherche',
  scenarios: 'scénarios',
  'No matching clinical topic found.': 'Aucun sujet clinique correspondant.',
  Neuro: 'Neurologie',
  'MSK & Spine': 'MSK et rachis',
  'Vascular & GU / Gyn': 'Vasculaire et GU / Gyn',
  Headache: 'Céphalée',
  'Stroke / TIA': 'AVC / AIT',
  'Spinal Trauma': 'Traumatisme rachidien',
  Seizure: 'Convulsion',
  'Suspected PE': 'EP suspectée',
  'Chest Pain (ACS)': 'Douleur thoracique (SCA)',
  'Pneumonia / Cough': 'Pneumonie / toux',
  'Pleural Effusion': 'Épanchement pleural',
  'RLQ / Appendicitis': 'FID / Appendicite',
  'RUQ / Biliary': 'HCD / Biliaire',
  'LLQ / Diverticulitis': 'FIG / Diverticulite',
  'Renal Colic': 'Colique néphrétique',
  Pancreatitis: 'Pancréatite',
  'Bowel Obstruction': 'Occlusion intestinale',
  'Low Back Pain': 'Lombalgie',
  'Acute Hip Pain': 'Douleur aiguë de la hanche',
  'Ankle Trauma': 'Traumatisme de la cheville',
  'Shoulder Pain': "Douleur de l'épaule",
  'Hand / Wrist Trauma': 'Traumatisme main / poignet',
  'Knee Pain': 'Douleur du genou',
  'Suspected DVT': 'TVP suspectée',
  Hematuria: 'Hématurie',
  'Acute Pelvic Pain': 'Douleur pelvienne aiguë',
  'Thyroid Nodule': 'Nodule thyroïdien',
  'Step 1 · Select clinical scenario': 'Étape 1 · Sélectionner le scénario clinique',
  'Reference criteria': 'Critères de référence',
  'Clinical scenarios': 'Scénarios cliniques',
  'Step 2 · Compare studies (click any study to draft requisition)':
    'Étape 2 · Comparer les examens (cliquez sur un examen pour rédiger la demande)',
  'Usually Appropriate': 'Habituellement approprié',
  'May Be Appropriate': 'Peut être approprié',
  'Usually Not Appropriate': 'Habituellement non approprié',
  'Imaging usually not indicated': 'Imagerie habituellement non indiquée',
  'Imaging is usually not indicated for this scenario. Consider clinical management first; review conditional alternatives below only if red flags or clinical status change.':
    "L'imagerie n'est habituellement pas indiquée dans ce scénario. Privilégiez d'abord la prise en charge clinique; consultez les options conditionnelles ci-dessous uniquement en cas de signaux d'alarme ou d'évolution clinique.",
  'Selected ✓': 'Sélectionné ✓',
  Use: 'Utiliser',
  Hide: 'Masquer',
  Show: 'Afficher',
  Avoid: 'À éviter',
  'Hide studies to avoid': 'Masquer les examens à éviter',
  'High-Value Care: Show': 'Pertinence clinique : afficher',
  'Usually Not Appropriate studies': 'examens habituellement non appropriés',
  'O · No radiation': 'O · Aucune radiation',
  '☢ · Very low': '☢ · Très faible',
  '☢☢ · Low': '☢☢ · Faible',
  '☢☢☢ · Moderate': '☢☢☢ · Modérée',
  '☢☢☢☢ · High': '☢☢☢☢ · Élevée',
  '☢☢☢☢☢ · Very high': '☢☢☢☢☢ · Très élevée',
  Varies: 'Variable',
  'Step 3 · Copy Requisition': 'Étape 3 · Copier la demande',
  'Focused 2-Line Requisition': 'Demande ciblée en 2 lignes',
  'Copy Requisition': 'Copier la demande',
  'Age / sex': 'Âge / sexe',
  'e.g. 54F (no PHI)': 'ex. 54F (sans PHI)',
  'Key clinical detail or red flag': "Précision clinique ou signal d'alarme",
  'Add duration, exam finding, anticoagulation, or eGFR...':
    'Durée, examen physique, anticoagulation ou DFGe…',
  'Editable 2-line requisition': 'Demande modifiable en 2 lignes',

  // v2 Case Studio
  'Active Call Practice': 'Pratique active de garde',
  'On-Call Cases': 'cas de garde',
  'Inspect real radiographs, commit your findings, and compare side-by-side against attending review.':
    'Analysez de vraies radiographies, consignez vos constatations et comparez votre rapport à la révision du patron.',
  'Validated by': 'Validé par',
  'Awaiting Faculty Validation': 'En attente de validation professorale',
  'Faculty Review Sheet': "Fiche d'évaluation professorale",
  'Close Review Sheet': 'Fermer la fiche',
  '3-Minute Academic Peer Review': 'Révision académique par les pairs (3 min)',
  'Copy Review Packet': 'Copier la fiche',
  'Email Sign-Off': 'Envoyer par courriel',
  'Filter cases by body system': 'Filtrer les cas par système',
  All: 'Tous',
  Musculoskeletal: 'Musculosquelettique',
  'Available practice cases': "Cas d'exercice disponibles",
  aligned: 'alignés',
  view: 'vue',
  views: 'vues',
  'Clinical vignette': 'Vignette clinique',
  'Search-pattern hints': 'Indices de lecture systématique',
  'Reveal hint 1': "Afficher l'indice 1",
  'Reveal hint': "Afficher l'indice",
  'Commit your own read first, or reveal hints one step at a time.':
    "Formulez d'abord votre propre interprétation ou affichez les indices un à un.",
  'Step 1 · Commit findings': 'Étape 1 · Consigner les constatations',
  'Structured Observations': 'Observations structurées',
  'Step 2 · Draft report': 'Étape 2 · Rédiger le rapport',
  'Your Report Draft': 'Votre brouillon de rapport',
  'Reset text': 'Réinitialiser le texte',
  Copy: 'Copier',
  'Editable practice report draft': "Brouillon de rapport d'exercice modifiable",
  'Update Attending Review': 'Mettre à jour la révision',
  'Submit & Compare with Attending Review': 'Soumettre et comparer avec le patron',
  'Step 3 · Attending Review': 'Étape 3 · Révision du patron',
  'Rubric Alignment': 'Alignement sur la grille',
  'Critical / Can’t-Miss Learning Point': 'Point critique à ne pas manquer',
  'Your Draft Report': 'Votre brouillon',
  'Attending Reference Draft': 'Rapport de référence du patron',
  Aligned: 'Aligné',
  Uncertain: 'Incertain',
  Review: 'À revoir',
  'Image source & license (revealed after submission)': "Source et licence de l'image (révélées après soumission)",
  'Check imaging guidance: Acute Shoulder Pain': "Voir l'orientation clinique : Douleur aiguë de l'épaule",
  'Check imaging guidance: Acute Respiratory Illness': "Voir l'orientation clinique : Maladie respiratoire aiguë",
  'Check imaging guidance: Acute Respiratory / Pneumonia': "Voir l'orientation clinique : Pneumonie / thorax aigu",
  'Check imaging guidance: Acute Nonlocalized Abdominal Pain': "Voir l'orientation clinique : Douleur abdominale aiguë",
  'Check imaging guidance: Suspected Small-Bowel Obstruction': "Voir l'orientation clinique : Occlusion du grêle suspectée",
  'Check imaging guidance: Acute Hip Pain': "Voir l'orientation clinique : Douleur aiguë de la hanche",
  'Check imaging guidance: Suspected & Known Heart Failure': "Voir l'orientation clinique : Insuffisance cardiaque",

  // v2 Educational Templates Playbook & Hub
  'Guided Reporting Playbooks': 'Guides de rédaction structurée',
  'Templates & Calculators': 'Modèles et calculateurs',
  'Educational reporting playbooks, systematic search checklists, calculators, and local drafts.':
    'Guides de rédaction éducatifs, listes de vérification systématiques, calculateurs et brouillons locaux.',
  'Template library views': 'Vues de la bibliothèque de modèles',
  'All Templates': 'Tous les modèles',
  'Study Guide & Examples': 'Guide d’étude et exemples',
  'Custom Field Builder': 'Générateur personnalisé',
  'Core clinical question': 'Question clinique principale',
  'Typical technique': 'Technique habituelle',
  'Systematic Search Pattern': 'Plan de lecture systématique',
  'Check off each domain as you review a study to build disciplined reporting habits.':
    'Cochez chaque élément lors de votre lecture pour développer une approche systématique.',
  'Essential Key Negatives': 'Éléments négatifs essentiels',
  'Always explicitly address these key exclusions when clinically relevant.':
    'Mentionnez explicitement ces exclusions clés lorsque cliniquement pertinentes.',
  'Interactive Clinical Scenarios': 'Scénarios cliniques interactifs',
  'Select a scenario to inspect an attending-style structured report, then edit or copy.':
    'Sélectionnez un scénario pour examiner un rapport structuré de référence, puis modifiez-le ou copiez-le.',
  'Standard Negative / Baseline': 'Normal / Examen de base',
  'Sample Structured Report': 'Exemple de rapport structuré',
  'Copy Report': 'Copier le rapport',
  'Incidental & Follow-Up Pearls': 'Perles sur les trouvailles fortuites',
  'Need to enter custom measurements or detailed fields?':
    'Besoin de saisir des mesures ou des champs détaillés ?',
  'Open Custom Field Builder': 'Ouvrir le générateur personnalisé',
  'Filter reporting templates': 'Filtrer les modèles de rédaction',
  'Search templates (e.g. CTPA, appendicitis, prostate MRI, thyroid US, fracture)...':
    'Rechercher un modèle (ex. angio-TDM, appendicite, IRM prostate, échographie thyroïde, fracture)…',
  'Filter by modality': 'Filtrer par modalité',
  'Draft saved locally in this browser.': 'Brouillon enregistré localement dans ce navigateur.',
  'Saved to Local Drafts.': 'Enregistré dans les brouillons locaux.',
  'No local drafts saved yet. Open any template and click Save Draft to store an anonymized practice report locally in this browser.':
    "Aucun brouillon local enregistré. Ouvrez un modèle et cliquez sur Enregistrer le brouillon pour conserver un exercice anonymisé dans ce navigateur.",
  Delete: 'Supprimer',

  // v2 Governance & Acknowledgments
  'Academic Governance & Clinical Validation': 'Gouvernance académique et validation clinique',
  'Built for Canadian radiology education and peer review.':
    "Conçu pour l'enseignement canadien en radiologie et la révision par les pairs.",
  'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.':
    "RadRepPilot relie la prescription d'imagerie fondée sur les preuves à l'interprétation active et à la rédaction structurée — sans connexion, sans identifiant patient et avec une provenance clinique transparente.",
  '1. Evidence-Based & Deterministic': '1. Fondé sur les données probantes et déterministe',
  'Imaging guidance is benchmarked internally against established appropriateness criteria, with transparent links to official reference sources. Case rubrics and attending drafts are explicitly authored and versioned.':
    "L'orientation en imagerie est validée à l'interne selon des critères de pertinence reconnus, avec des liens transparents vers les références officielles. Les grilles et rapports de référence sont rédigés et versionnés explicitement.",
  '2. Active-Recall Call Pedagogy': '2. Pédagogie active de garde',
  'Rather than passive scrolling, learners commit observations and draft a structured report before comparing side-by-side with an attending reference report and critical-finding alerts.':
    "Plutôt que de lire passivement, les apprenants consignent leurs observations et rédigent un brouillon avant de le comparer côte à côte au rapport de référence et aux alertes critiques.",
  '3. Faculty Validation & Attribution': '3. Validation professorale et attribution',
  'Every case displays its review status and includes a 1-click Faculty Review Sheet. Academic staff who review and sign off on cases receive transparent scholarly attribution supporting CanMEDS Educator roles.':
    "Chaque cas affiche son statut de révision et inclut une fiche d'évaluation en un clic. Les médecins patrons qui révisent et valident les cas reçoivent une attribution académique transparente (rôle d'érudit/éducateur CanMEDS).",
  '4. Privacy, Licensing & Open Access': '4. Confidentialité, licences et accès libre',
  'No user accounts, no backend database, and no patient-identifying information. Every teaching image carries verified open-license provenance (CC0 / CC BY) revealed only after case submission.':
    "Aucun compte utilisateur, aucune base de données distante et aucun identifiant patient. Chaque image pédagogique comporte une licence libre vérifiée (CC0 / CC BY) révélée uniquement après la soumission.",
  'For Staff Radiologists & Educators': 'Pour les radiologistes patrons et éducateurs',
  'Validate a case in 3 minutes': 'Valider un cas en 3 minutes',
  'Open any case in Case Studio and click "Faculty Review Sheet" to inspect the image provenance, structured questions, critical-error triggers, and attending reference report — then copy or email your edits/sign-off to ':
    'Ouvrez un cas dans le Studio de cas et cliquez sur « Fiche d\'évaluation professorale » pour examiner la provenance des images, les questions, les alertes critiques et le rapport de référence, puis envoyez vos commentaires à ',
  'Open Imaging Selector': "Ouvrir le Sélecteur d'imagerie",
  'Acknowledgments & Clinical References': 'Remerciements et références cliniques',
  'Imaging appropriateness pathways in RadRepPilot are internally validated against publicly available American College of Radiology (ACR) Appropriateness Criteria® reference tables. Clinicians should always verify final ordering decisions against official ACR documents and local institutional protocols.':
    "Les parcours de pertinence en imagerie de RadRepPilot sont validés à l'interne à partir des tableaux publics des critères de pertinence de l'American College of Radiology (ACR Appropriateness Criteria®). Les cliniciens doivent toujours vérifier leurs choix finaux selon les documents officiels de l'ACR et les protocoles locaux.",
  'Open-license teaching radiographs in Case Studio are sourced from Wikimedia Commons contributors (including Mikael Häggström, M.D., Hellerhoff, Bill Rhodes, and Moustafa A. Mansour) under CC0, CC BY, and CC BY-SA licenses, with individual attribution displayed after case submission.':
    "Les radiographies pédagogiques en libre accès du Studio de cas proviennent de contributeurs Wikimedia Commons (notamment Mikael Häggström, M.D., Hellerhoff, Bill Rhodes et Moustafa A. Mansour) sous licences CC0, CC BY et CC BY-SA, avec attribution individuelle affichée après soumission.",

  // v2 Local Preferences
  Settings: 'Paramètres',
  'Local Preferences': 'Préférences locales',
  'Customize your default language and reporting style. Settings are stored locally in your browser with no account required.':
    'Personnalisez votre langue et votre style de rédaction par défaut. Les réglages sont enregistrés localement dans votre navigateur sans compte requis.',
  'Reporting defaults': 'Paramètres de rédaction par défaut',
  'Default language': 'Langue par défaut',
  'Preferred reporting structure': 'Structure de rapport préférée',
  'Reporting style': 'Style de rédaction',
  'Include teaching points by default': 'Inclure les points pédagogiques par défaut',
  'Include differential diagnosis prompts by default': 'Inclure le diagnostic différentiel par défaut',
  'Save preferences': 'Enregistrer les préférences',
  'Reset defaults': 'Réinitialiser',
  'Preferences saved locally in this browser.': 'Préférences enregistrées localement dans ce navigateur.',
  'Preferences reset to defaults.': 'Préférences réinitialisées par défaut.',
  Concise: 'Concis',
  'Findings and Impression': 'Constatations et conclusion',
  'Indication, Technique, Findings, Impression': 'Indication, technique, constatations, conclusion',
  'Structured template': 'Modèle structuré',
  'Normal PA chest radiograph preview': 'Aperçu d’une radiographie thoracique PA normale',
  'Clinical Calculators': 'Calculateurs cliniques',
  'Search calculators': 'Rechercher un calculateur',
  'Search ASPECTS, RV/LV, washout...': 'Rechercher ASPECTS, VD/VG, lavage…',
  'Calculated result': 'Résultat calculé',
  'Report-ready sentence': 'Phrase prête pour le rapport',
  'Target lesion': 'Lésion cible',
  'Baseline (mm)': 'Initial (mm)',
  'Current (mm)': 'Actuel (mm)',

  // v2 Multi-Modality Scrollable Case Studio
  CT: 'TDM',
  'Choose the right study with evidence-based guidance, scroll real CT & MRI stacks and read radiographs, and compare your draft report side-by-side against attending review.':
    "Choisissez l'examen approprié grâce à des repères fondés sur les preuves, parcourez de vraies séries TDM et IRM ainsi que des radiographies, et comparez votre rapport à la révision du patron.",
  'Scroll real CT & MRI stacks, inspect ultrasound and on-call radiographs with PACS-style windowing, commit findings, and compare against attending reference reports.':
    "Parcourez de vraies coupes TDM et IRM, analysez des échographies et radiographies de garde avec fenêtrage PACS, consignez vos constatations et comparez-les aux rapports de référence.",
  '16 Multi-modality cases': '16 cas multimodaux',
  'Scrollable CT & MRI': 'Séries TDM et IRM',
  'US & X-ray': 'Écho et radiographie',
  'Multi-Modality Call Practice': 'Pratique multimodale de garde',
  Cases: 'cas',
  'Scroll real CT & MRI stacks, inspect ultrasound and radiographs, commit findings, and compare side-by-side against attending review.':
    'Parcourez de vraies séries TDM et IRM, inspectez des échographies et radiographies, consignez vos constatations et comparez-les à la révision du patron.',
  'Filter cases by modality': 'Filtrer les cas par modalité',
  slices: 'coupes',
  'Scrollable stack': 'Série déroulante',
  Slice: 'Coupe',
  Image: 'Image',
  Cine: 'Ciné',
  Pause: 'Pause',
  Invert: 'Inverser',
  'Exit fullscreen': 'Quitter le plein écran',
  Fullscreen: 'Plein écran',
  Brightness: 'Luminosité',
  Contrast: 'Contraste',
  Default: 'Par défaut',
  'High Contrast': 'Contraste élevé',
  Soft: 'Doux',
  Bright: 'Lumineux',
  'Loading study…': "Chargement de l'examen…",
  'The image could not load. Check your connection or retry.':
    "L'image n'a pas pu se charger. Vérifiez votre connexion ou réessayez.",
  'Retry image': "Réessayer l'image",
  'Scroll through slices': 'Parcourir les coupes',
  'SCROLL WHEEL · SLIDER · SPACE CINE': 'MOLETTE · CURSEUR · ESPACE CINÉ',
  'DRAG TO PAN · +/− ZOOM': 'GLISSER · +/− ZOOM',
  'Mouse wheel or slider to scroll slices · Drag to pan · 0 to reset':
    'Molette ou curseur pour défiler les coupes · Glisser pour déplacer · 0 pour réinitialiser',
  'Drag to pan · +/− to zoom · 0 to reset':
    'Glisser pour déplacer · +/− pour zoomer · 0 pour réinitialiser',
  'Check imaging guidance: Suspected Pulmonary Embolism':
    "Voir l'orientation clinique : Embolie pulmonaire suspectée",
  'Check imaging guidance: Right Lower Quadrant Pain':
    "Voir l'orientation clinique : Douleur de la fosse iliaque droite",
  'Check imaging guidance: Headache': "Voir l'orientation clinique : Céphalée",
  'Check imaging guidance: Brain Tumors': "Voir l'orientation clinique : Tumeurs cérébrales",
  'Check imaging guidance: Knee Pain': "Voir l'orientation clinique : Douleur du genou",
  'Check imaging guidance: Right Upper Quadrant Pain':
    "Voir l'orientation clinique : Douleur de l'hypochondre droit",
  'Check imaging guidance: Flank Pain / Renal Colic':
    "Voir l'orientation clinique : Douleur du flanc / colique néphrétique",
  'Check imaging guidance: Adrenal Mass Evaluation':
    "Voir l'orientation clinique : Évaluation d'une masse surrénalienne",
  'Check imaging guidance: Dysphagia': "Voir l'orientation clinique : Dysphagie",
  'Check imaging guidance: Head Trauma': "Voir l'orientation clinique : Traumatisme crânien",
  'Check imaging guidance: Suspected Acute Aortic Syndrome':
    "Voir l'orientation clinique : Syndrome aortique aigu suspecté",
  'Check imaging guidance: Left Lower Quadrant Pain':
    "Voir l'orientation clinique : Douleur de la fosse iliaque gauche",
  'Check imaging guidance: Acute Pancreatitis': "Voir l'orientation clinique : Pancréatite aiguë",
  'Check imaging guidance: Soft-Tissue Masses': "Voir l'orientation clinique : Masses des tissus mous",
  'Check imaging guidance: Major Blunt Trauma': "Voir l'orientation clinique : Polytraumatisme fermé",
  'Check imaging guidance: Suspected Lower Extremity DVT':
    "Voir l'orientation clinique : TVP des membres inférieurs suspectée",
  'Check imaging guidance: Thyroid Disease': "Voir l'orientation clinique : Pathologie thyroïdienne",

  // Visual Clinical Guides, 35-Case Hub & Clean About
  'Visual Guides': 'Guides visuels',
  'Visual Guide': 'Guide visuel',
  'All Visual Guides': 'Tous les guides visuels',
  'Screenshot-Ready Clinical Visuals': 'Visuels cliniques prêts à capturer',
  Guides: 'guides',
  'Clean, high-yield radiology protocols, key measurements, and can’t-miss mimics framed for phone screenshots or crisp PNG export.':
    "Protocoles radiologiques essentiels, seuils clés et pièges diagnostiques conçus pour la capture d'écran ou l'exportation PNG.",
  'Search visual guides': 'Rechercher un guide visuel',
  'Search PE, stroke, appendicitis, Bosniak, FAST, contrast phases...':
    'Rechercher EP, AVC, appendicite, Bosniak, FAST, phases de contraste…',
  'Filter guides by specialty': 'Filtrer les guides par spécialité',
  'No visual guides matched your search.': 'Aucun guide visuel ne correspond à votre recherche.',
  'Chest & Vascular': 'Thorax et vasculaire',
  'MSK & Trauma': 'MSK et traumatologie',
  'Protocols & US': 'Protocoles et échographie',
  'Head & Neck': 'Tête et cou',
  'Protocol & Steps': 'Protocole et étapes',
  'Key Cutoffs': 'Seuils clés',
  'Must-Not-Miss Signs': 'Signes à ne pas manquer',
  'Mimics & Pitfalls': 'Imitations et pièges',
  'STAT / Action Trigger': 'Déclencheur d’alerte STAT',
  'Screenshot View': 'Vue capture',
  'Screenshot View — framed cleanly for capture or noon rounds':
    'Vue capture — cadrée proprement pour capture ou enseignement',
  'Save Card (PNG)': 'Enregistrer (PNG)',
  'Practice Linked Case': 'Pratiquer le cas lié',
  'Visual Protocol & Cheat Sheet': 'Protocole visuel et fiche synthèse',
  '35 Multi-modality cases': '35 cas multimodaux',
  'Visual cheat sheets': 'Fiches visuelles',
  '12 Visual Clinical Guides': '12 guides cliniques visuels',
  'Screenshot-ready protocols, cutoffs & flowcharts': 'Protocoles visuels, seuils clés et organigrammes',
  'Open-Access Canadian Radiology Education': 'Formation canadienne en radiologie en libre accès',
  'Built for practical radiology training and on-call clarity.':
    'Conçu pour l’entraînement pratique en radiologie et la clarté de garde.',
  'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation, screenshot-ready visual protocols, and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.':
    'RadRepPilot relie la prescription d’imagerie fondée sur les preuves à l’interprétation active, aux protocoles visuels et à la rédaction structurée — sans connexion, sans identifiant patient et avec provenance clinique transparente.',
  '2. Active-Recall Call Practice': '2. Pratique active de garde',
  'Scroll through real CT and MRI series, inspect ultrasound and radiographs, and commit your findings in a structured report before comparing side-by-side with reference wording and critical-error alerts.':
    'Parcourez de vraies séries TDM et IRM, analysez des échographies et radiographies, et consignez vos constatations dans un rapport structuré avant de le comparer côte à côte au rapport de référence et aux alertes critiques.',
  '3. Screenshot-Ready Visual Guides': '3. Guides visuels prêts à capturer',
  'Every pathology and protocol pairs with a clean visual cheat sheet highlighting key thresholds, mimics, and STAT escalation rules designed for quick review or PNG export.':
    'Chaque pathologie et protocole s’accompagne d’une fiche visuelle claire mettant en relief seuils critiques, pièges et alertes STAT, conçue pour la révision rapide ou l’export PNG.',
  'Explore the Workstation': 'Explorer la station de travail',
  'Jump directly into multi-modality case practice, browse visual protocol cheat sheets, or check imaging appropriateness without signing in. Feedback and case suggestions are always welcome at ':
    'Accédez directement aux cas multimodaux, aux fiches visuelles ou au sélecteur d’imagerie sans inscription. Vos commentaires et suggestions de cas sont toujours bienvenus à ',
  'Open Visual Guides': 'Ouvrir les guides visuels',
  Introductory: 'Initiation',
  Beginner: 'Débutant',
  Intermediate: 'Intermédiaire',
  Advanced: 'Avancé',
  Clear: 'Effacer',
  'Copy sentence': 'Copier la phrase',
  'Unable to evaluate answers.': 'Impossible d’évaluer les réponses.',
  'PA CHEST': 'THORAX PA',
  L: 'G',
  'W/L · ZOOM 100%': 'F/N · ZOOM 100 %',
  'Radiology report': 'Rapport radiologique',
  'Calculator sentence': 'Phrase de calculateur',
  'Night-Float Call Simulator': 'Simulateur de garde de nuit',
  'Try the blinded 5-case Night-Float Call Simulator': 'Essayer le simulateur de garde de nuit à l’aveugle (5 cas)',
  'Night-Float Simulator': 'Simulateur de garde',
  'Rounds View': 'Mode présentation',
  'Exit Rounds View': 'Quitter la présentation',
  'Demo / Rounds View': 'Mode présentation / tournée',
  'Rounds View controls': 'Contrôles du mode présentation',
  'Report Craft Coach': 'Coach de rédaction',
  'Canadian clinical pearls': 'Perles cliniques canadiennes',
  'Canadian Clinical Pearl': 'Perle clinique canadienne',
  'Scroll real CT & MRI stacks, run a blinded 5-case Night-Float Call Simulator, inspect key slices with PACS windowing, and audit your draft report against attending review.':
    'Défilez de vraies séries TDM et IRM, complétez un simulateur de garde de nuit à l’aveugle (5 cas), examinez les coupes clés et comparez votre rapport à la révision du patron.',
  'Pick a clinical scenario, see first-line vs. avoid studies with ALARA radiation context and Canadian clinical pearls, and copy a crisp 2-line requisition.':
    'Choisissez un scénario clinique, comparez examens de première intention et examens à éviter avec repères ALARA et perles canadiennes, puis copiez une requête en 2 lignes.',
  'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation, blinded night-float simulation, screenshot-ready visual protocols, and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.':
    'RadRepPilot relie la prescription d’imagerie fondée sur les preuves à l’interprétation active, à la simulation de garde de nuit à l’aveugle, aux protocoles visuels et à la rédaction structurée — sans connexion, sans identifiant patient et avec provenance clinique transparente.',
  'Educational Philosophy & Clinical Safety Design': 'Philosophie éducative et conception sécuritaire',
  'Every appropriateness recommendation, scoring calculator, reporting template, and communication audit runs on explicit deterministic rules rather than generative AI — eliminating hallucinated measurements or invented clinical advice while keeping official reference sources one click away.':
    'Chaque recommandation de pertinence, calculateur, modèle de rapport et audit de communication repose sur des règles déterministes explicites plutôt que sur l’IA générative — éliminant les mesures hallucinées ou conseils inventés tout en gardant les sources officielles à portée de clic.',
  '2. Active-Recall & Night-Float Discipline': '2. Rappel actif et rigueur de garde de nuit',
  'Scroll real CT and MRI stacks, commit structured findings before reveal, and test blinded on-call sensitivity, specificity on true-normal controls, and satisfaction-of-search vigilance before comparing side-by-side with attending drafts.':
    'Défilez de vraies séries TDM et IRM, consignez vos constatations avant la révélation et testez à l’aveugle votre sensibilité de garde, votre spécificité sur témoins normaux et votre vigilance contre la satisfaction de recherche avant la comparaison avec le patron.',
  '3. CanMEDS-Aligned Clinical Craft': '3. Compétences cliniques alignées sur CanMEDS',
  'Designed around core residency competencies: Medical Expert (systematic search & key slices), Communicator (actionable impressions & closed-loop STAT wording), Health Advocate (ALARA radiation stewardship & Choosing Wisely), and Scholar (visual teaching sheets & open references).':
    'Conçu autour des rôles CanMEDS : Expert médical (lecture systématique et coupes clés), Communicateur (conclusions exploitables et alertes STAT en boucle fermée), Promoteur de la santé (principe ALARA et Choisir avec soin) et Érudit (fiches visuelles et références ouvertes).',
  '4. Zero PHI, Open Licensing & Privacy': '4. Zéro RPS, licences ouvertes et confidentialité',
  'No user accounts, no remote database, and zero patient-identifying information. Drafts and shift progress stay strictly in the local browser, and every teaching image carries verified open-license provenance (CC0 / CC BY / CC BY-SA) revealed after submission.':
    'Aucun compte utilisateur, aucune base de données distante et aucun renseignement personnel sur la santé. Brouillons et progression restent dans le navigateur local, et chaque image porte une licence ouverte vérifiée (CC0 / CC BY / CC BY-SA) révélée après soumission.',
  'CanMEDS Residency Alignment': 'Alignement CanMEDS en résidence',
  'CanMEDS Framework in Daily Practice': 'Le référentiel CanMEDS en pratique quotidienne',
  'Medical Expert': 'Expert médical',
  'Multi-modality active recall, key-slice confirmation, and satisfaction-of-search checks.':
    'Rappel actif multimodal, validation sur coupe clé et prévention de la satisfaction de recherche.',
  Communicator: 'Communicateur',
  'Actionable impressions, pertinent negatives, zero defensive hedging, and closed-loop STAT alerts.':
    'Conclusions exploitables, négatifs pertinents, zéro réserve défensive et alertes STAT en boucle fermée.',
  'Health Advocate': 'Promoteur de la santé',
  'ALARA radiation stewardship, Canadian decision rules (CCHR / CCR), and high-value imaging selection.':
    'Gestion ALARA de l’irradiation, règles cliniques canadiennes (CCHR / CCR) et pertinence d’imagerie.',
  Scholar: 'Érudit',
  'Bilingual EN/FR visual clinical guides, Rounds View teaching mode, and transparent ACR/CAR references.':
    'Guides cliniques visuels bilingues FR/EN, mode présentation pour tournées et références ACR/CAR transparentes.',
  'Jump directly into multi-modality case practice, try the blinded 5-case Night-Float Call Simulator, browse visual protocol cheat sheets, or check imaging appropriateness without signing in. Feedback and case suggestions are always welcome at ':
    'Accédez directement aux cas multimodaux, essayez le simulateur de garde de nuit à l’aveugle (5 cas), parcourez les guides visuels ou vérifiez la pertinence d’imagerie sans inscription. Vos commentaires et suggestions sont toujours bienvenus à ',
  'Imaging appropriateness pathways in RadRepPilot are internally validated against publicly available American College of Radiology (ACR) Appropriateness Criteria® reference tables and aligned with Canadian Association of Radiologists (CAR) referral, critical-communication, and radiation-stewardship standards. Clinicians should always verify final ordering decisions against official guidelines and local institutional protocols.':
    'Les parcours de pertinence d’imagerie de RadRepPilot sont validés à l’interne selon les tableaux publics des ACR Appropriateness Criteria® et alignés sur les normes de l’Association canadienne des radiologistes (CAR) en matière de prescription, de résultats critiques et de radioprotection. Les cliniciens doivent toujours vérifier leurs décisions selon les lignes directrices officielles et protocoles locaux.',
  'Open-license teaching images and scrollable CT/MRI stacks in Case Studio are sourced from Wikimedia Commons contributors (including Hellerhoff, Mikael Häggström, M.D., Cerevisae, Dr. George Jallo, J. Heuser, Drahreg01, Bill Rhodes, and Moustafa A. Mansour) under CC0, Public Domain, CC BY, and CC BY-SA licenses, with individual attribution displayed after case submission.':
    'Les images éducatives et séries TDM/IRM défilables du Studio de cas proviennent de contributeurs Wikimedia Commons (dont Hellerhoff, Mikael Häggström, M.D., Cerevisae, Dr George Jallo, J. Heuser, Drahreg01, Bill Rhodes et Moustafa A. Mansour) sous licences CC0, domaine public, CC BY et CC BY-SA, avec attribution individuelle affichée après soumission.',
  'Case Studio mode': 'Mode du Studio de cas',
  'Case Library': 'Bibliothèque de cas',
  Prev: 'Préc.',
  Next: 'Suiv.',
  'Hide Teaching Key': 'Masquer les points clés',
  'Reveal Teaching Key': 'Révéler les points clés',
  'Blinded On-Call Worklist · 5 Mixed Cases': 'Liste de garde à l’aveugle · 5 cas mixtes',
  'Diagnosis labels are blinded. Mixes can’t-miss emergencies, true-normal controls, and a satisfaction-of-search trap to evaluate real on-call judgment.':
    'Les titres diagnostiques sont masqués. Combine urgences critiques, témoins normaux et piège de satisfaction de recherche pour évaluer le jugement réel de garde.',
  Signed: 'Signé',
  'Reset Shift': 'Réinitialiser la garde',
  'Can’t-Miss Sensitivity': 'Sensibilité aux urgences',
  'Critical emergencies caught on blinded read': 'Urgences critiques repérées à l’aveugle',
  'Specificity / No-Overcall': 'Spécificité / Zéro sur-appel',
  'True-normal controls called normal cleanly': 'Témoins normaux conclus normaux sans sur-appel',
  'Satisfaction-of-Search Catch': 'Satisfaction de recherche',
  'Caught (1/1)': 'Repéré (1/1)',
  'Missed (0/1)': 'Manqué (0/1)',
  Pending: 'En attente',
  'Shift Debrief': 'Débriefing de garde',
  'Shift Status': 'État de la garde',
  'Blinded Night-Float worklist': 'Liste de garde de nuit à l’aveugle',
  '2-view radiograph': 'Radiographie 2 incidences',
  'Blinded On-Call Order': 'Requête de garde à l’aveugle',
  'Diagnosis blinded until signed': 'Diagnostic masqué jusqu’à signature',
  'Update Signed Read': 'Mettre à jour la lecture signée',
  'Sign Blinded Read & Reveal Attending Review': 'Signer la lecture à l’aveugle et révéler la révision',
  'Jump to Key Slice': 'Aller à la coupe clé',
  'Next Blinded Case': 'Cas à l’aveugle suivant',
  'Report Craft & Communication Coach': 'Coach de rédaction et communication',
  'Deterministic Communication Audit': 'Audit déterministe de communication',
  'criteria met': 'critères satisfaits',
  Pass: 'Conforme',
  Refine: 'À préciser',
  'N/A': 'S.O.',
  'Zoom out': 'Zoom arrière',
  'Zoom in': 'Zoom avant',
  'Hide Attending Callout': 'Masquer les notes du patron',
  'Attending Teaching Callout': 'Notes d’enseignement du patron',
  'Cross-sectional stack: scroll mouse wheel to change slices, drag to pan':
    'Série en coupes : faites défiler la molette pour changer de coupe, glissez pour déplacer',
  'Medical image: zoom with controls, drag to pan':
    'Image médicale : zoomez avec les boutons, glissez pour déplacer',
  KEY: 'CLÉ',
  'On-Call Pitfall': 'Piège de garde',
  'Previous slice': 'Coupe précédente',
  'Next slice': 'Coupe suivante',
  Caught: 'Repéré ✓',
  Missed: 'Manqué',
  'Normal ✓': 'Normal ✓',
  Overcalled: 'Sur-appel',
};

export function translateInterfaceText(english: string, language: InterfaceLanguage): string {
  if (language !== 'fr') return english;
  return frenchText[english] ?? translateClinicalExactText(english, language);
}

export function translateClinicalInterfaceText(english: string, language: InterfaceLanguage): string {
  if (language !== 'fr') return english;
  return frenchText[english] ?? translateClinicalDisplayText(english, language);
}

interface I18nContextValue {
  language: InterfaceLanguage;
  setLanguage: (language: InterfaceLanguage) => void;
  text: (english: string) => string;
  clinicalText: (english: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function initialLanguage(): InterfaceLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<InterfaceLanguage>(initialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage restrictions (e.g. private mode)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language === 'fr' ? 'fr-CA' : 'en-CA';
    }
  }, [language]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      text: (english) => translateInterfaceText(english, language),
      clinicalText: (english) => translateClinicalInterfaceText(english, language),
    }),
    [language],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}

export const i18nStorageKey = LANGUAGE_STORAGE_KEY;
