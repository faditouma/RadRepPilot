import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

const featureCards = [
  {
    title: 'X-Ray Case Practice (Residents & Students)',
    text: 'Inspect open-license radiographs with interactive zoom, pan, and windowing controls, draft a structured report, and compare against teaching feedback.',
    to: '/cases',
    cta: 'Start Case Practice',
  },
  {
    title: 'GP Imaging Guide (ACR Criteria)',
    text: 'Compare imaging modalities across 258 ACR topics by clinical scenario, review radiation levels, and hand off directly into a focused imaging requisition.',
    to: '/workspace/imaging-guide',
    cta: 'Open Imaging Guide',
  },
  {
    title: '55 Structured Reporting Templates',
    text: 'Practice structured reporting across CT, MRI, ultrasound, X-ray, and PET-CT with conditional findings, calculators, and browser-local drafts.',
    to: '/workspace/reporting',
    cta: 'Open Reporting Workflows',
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
          <Link className="button-link" to="/cases">
            {text('X-Ray Case Practice')}
          </Link>
          <Link className="button-link" to="/workspace/imaging-guide">
            {text('GP Imaging Guide (ACR)')}
          </Link>
          <Link className="secondary-link" to="/workspace/reporting">
            {text('Reporting Workflows')}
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
