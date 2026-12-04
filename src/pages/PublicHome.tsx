import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

export function PublicHome() {
  const { text } = useI18n();

  return (
    <main className="v2-home">
      <section className="v2-hero">
        <span className="v2-pill">{text('Bilingual · Open Access · Zero AI Hallucinations')}</span>
        <h1>{text('Active radiology practice and imaging selection.')}</h1>
        <p>
          {text(
            'Choose the right study with ACR criteria, read real radiographs, and compare your draft report side-by-side against attending review.',
          )}
        </p>
      </section>

      <section className="v2-doors" aria-label={text('Primary pathways')}>
        <Link className="v2-door-card primary" to="/cases">
          <span className="v2-door-tag">{text('For Residents & Medical Students')}</span>
          <h2>{text('Case Studio')}</h2>
          <p>{text('Inspect real radiographs with PACS-style windowing, commit findings, and compare against attending reference reports.')}</p>
          <div className="v2-door-meta">
            <span>{text('Interactive viewer')}</span>
            <span>{text('Side-by-side attending diff')}</span>
            <span>{text('Zero login')}</span>
          </div>
          <span className="v2-door-cta">{text('Open Case Studio →')}</span>
        </Link>

        <Link className="v2-door-card" to="/imaging">
          <span className="v2-door-tag">{text('For GPs, Clerks & EM / FM')}</span>
          <h2>{text('30-Second Imaging Selector')}</h2>
          <p>{text('Pick a clinical scenario across 258 ACR topics, see first-line vs. avoid studies, and copy a 2-line requisition.')}</p>
          <div className="v2-door-meta">
            <span>{text('258 ACR topics')}</span>
            <span>{text('Radiation icons')}</span>
            <span>{text('2-line requisition')}</span>
          </div>
          <span className="v2-door-cta">{text('Open Imaging Selector →')}</span>
        </Link>
      </section>

      <section className="v2-utility-strip" aria-label={text('Supporting tools')}>
        <Link className="v2-utility-link" to="/templates">
          <strong>{text('55 Reporting Templates')}</strong>
          <span>{text('Structured CT, MRI, US, and X-ray workflows')}</span>
        </Link>

        <Link className="v2-utility-link" to="/templates?tab=calculators">
          <strong>{text('Calculators & RADS')}</strong>
          <span>{text('RV/LV, ASPECTS, adrenal washout, and RADS previews')}</span>
        </Link>

        <Link className="v2-utility-link" to="/about">
          <strong>{text('Academic Governance & Review')}</strong>
          <span>{text('Faculty validation framework & transparent provenance')}</span>
        </Link>
      </section>
    </main>
  );
}
