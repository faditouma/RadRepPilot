export const languageOptions = ['English', 'French'] as const;

export const structureOptions = [
  'Findings and Impression',
  'Indication, Technique, Findings, Impression',
  'Structured template',
] as const;

export const reportingStyleOptions = ['Concise', 'Standard', 'Detailed'] as const;

export type PreferencesFormState = {
  default_language: string;
  preferred_structure: string;
  reporting_style: string;
  include_teaching_points: boolean;
  include_differential: boolean;
};

export const defaultPreferencesForm: PreferencesFormState = {
  default_language: 'English',
  preferred_structure: 'Indication, Technique, Findings, Impression',
  reporting_style: 'Standard',
  include_teaching_points: false,
  include_differential: false,
};

const LOCAL_PREFERENCES_KEY = 'radreppilot:preferences';

export function loadLocalPreferences(): PreferencesFormState {
  if (typeof window === 'undefined') return defaultPreferencesForm;

  try {
    const raw = window.localStorage.getItem(LOCAL_PREFERENCES_KEY);
    if (!raw) return defaultPreferencesForm;
    const parsed = JSON.parse(raw) as Partial<PreferencesFormState>;
    return {
      default_language: parsed.default_language || defaultPreferencesForm.default_language,
      preferred_structure: parsed.preferred_structure || defaultPreferencesForm.preferred_structure,
      reporting_style: parsed.reporting_style || defaultPreferencesForm.reporting_style,
      include_teaching_points: Boolean(parsed.include_teaching_points),
      include_differential: Boolean(parsed.include_differential),
    };
  } catch {
    return defaultPreferencesForm;
  }
}

export function saveLocalPreferences(preferences: PreferencesFormState): PreferencesFormState {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LOCAL_PREFERENCES_KEY, JSON.stringify(preferences));
  }
  return preferences;
}

export function resetLocalPreferences(): PreferencesFormState {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(LOCAL_PREFERENCES_KEY);
  }
  return defaultPreferencesForm;
}
