import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

const featureCards = [
  {
    title: 'GP Imaging Guide (ACR Criteria)',
    text: 'Compare imaging modalities by clinical scenario, review radiation levels, and hand off directly into a focused imaging requisition.',
    to: '/workspace/imaging-guide',
    cta: 'Open Imaging Guide',
  },
  {
    title: 'Resident Reporting Practice',
    text: 'Practice structured reporting across 55 disease-focused workflows with conditional findings, completeness prompts, and editable impressions.',
    to: '/workspace/reporting',
    cta: 'Open Reporting Workflows',
  },
  {
    title: 'Calculators & Local Drafts',
    text: 'Use radiology calculators, RADS previews, and browser-local drafts immediately with zero sign-in required.',
    to: '/workspace/calculators',
    cta: 'Open Calculators',
  },
];

export function PublicHome() {
  const { text } = useI18n();
  return (
    <main className="public-home">
      <section className="public-hero">
        <span className="eyebrow">RadRepPilot</span>
        <h1>{text('Radiology reporting practice & imaging selection, simplified.')}</h1>
        <p>
          {text(
            'Free, no-login educational platform helping radiology residents and medical students practice structured reporting — and helping primary care clinicians choose appropriate imaging using ACR Appropriateness Criteria.',
          )}
        </p>
        <div className="public-safety-line" role="note">
          {text(
            'Educational use only. Do not enter patient-identifying information. RadRepPilot does not interpret images or provide diagnoses.',
          )}
        </div>
        <div className="public-home-actions">
          <Link className="button-link" to="/workspace/imaging-guide">
            {text('GP Imaging Guide (ACR)')}
          </Link>
          <Link className="button-link" to="/workspace/reporting">
            {text('Resident Reporting Practice')}
          </Link>
          <Link className="secondary-link" to="/workspace/requisitions">
            {text('Build Imaging Requisition')}
          </Link>
        </div>
      </section>

      <section className="public-feature-grid" aria-label={text('RadRepPilot features')}>
        {featureCards.map((card) => (
          <article className="public-feature-card" key={card.title}>
            <h2>{text(card.title)}</h2>
            <p>{text(card.text)}</p>
            <Link className="secondary-link" to={card.to}>
              {text(card.cta)}
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
