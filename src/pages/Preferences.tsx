import { type FormEvent, useState } from 'react';
import {
  languageOptions,
  loadLocalPreferences,
  reportingStyleOptions,
  resetLocalPreferences,
  saveLocalPreferences,
  structureOptions,
  type PreferencesFormState,
} from '../lib/userData';
import { useI18n } from '../i18n/I18nContext';
import { PageShell } from './PageShell';

export function Preferences() {
  const { setLanguage, text } = useI18n();
  const [preferences, setPreferences] = useState<PreferencesFormState>(() => loadLocalPreferences());
  const [message, setMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveLocalPreferences(preferences);
    setLanguage(preferences.default_language === 'French' ? 'fr' : 'en');
    setMessage(text('Preferences saved locally in this browser.'));
  }

  function handleReset() {
    const defaults = resetLocalPreferences();
    setPreferences(defaults);
    setLanguage('en');
    setMessage(text('Preferences reset to defaults.'));
  }

  return (
    <PageShell
      eyebrow={text('Settings')}
      title={text('Local Preferences')}
      description={text('Customize your default language and reporting style. Settings are stored locally in your browser with no account required.')}
    >
      {message ? <div className="auth-notice">{message}</div> : null}

      <form className="settings-form" onSubmit={handleSubmit}>
        <section className="settings-section">
          <h2>{text('Reporting defaults')}</h2>
          <div className="settings-grid">
            <label>
              {text('Default language')}
              <select
                onChange={(event) =>
                  setPreferences((current) => ({ ...current, default_language: event.target.value }))
                }
                value={preferences.default_language}
              >
                {languageOptions.map((language) => (
                  <option key={language} value={language}>
                    {text(language)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {text('Preferred reporting structure')}
              <select
                onChange={(event) =>
                  setPreferences((current) => ({ ...current, preferred_structure: event.target.value }))
                }
                value={preferences.preferred_structure}
              >
                {structureOptions.map((structure) => (
                  <option key={structure} value={structure}>
                    {text(structure)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {text('Reporting style')}
              <select
                onChange={(event) =>
                  setPreferences((current) => ({ ...current, reporting_style: event.target.value }))
                }
                value={preferences.reporting_style}
              >
                {reportingStyleOptions.map((style) => (
                  <option key={style} value={style}>
                    {text(style)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="settings-checks">
            <label>
              <input
                checked={preferences.include_teaching_points}
                onChange={(event) =>
                  setPreferences((current) => ({ ...current, include_teaching_points: event.target.checked }))
                }
                type="checkbox"
              />
              {text('Include teaching points by default')}
            </label>
            <label>
              <input
                checked={preferences.include_differential}
                onChange={(event) =>
                  setPreferences((current) => ({ ...current, include_differential: event.target.checked }))
                }
                type="checkbox"
              />
              {text('Include differential diagnosis prompts by default')}
            </label>
          </div>
        </section>

        <div className="public-home-actions">
          <button className="auth-submit" type="submit">
            {text('Save preferences')}
          </button>
          <button className="secondary-button" onClick={handleReset} type="button">
            {text('Reset defaults')}
          </button>
        </div>
      </form>
    </PageShell>
  );
}
