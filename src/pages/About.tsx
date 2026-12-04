import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { AwardIcon, CompassIcon, ScanIcon, ShieldCheckIcon } from '../v2/V2Icons';

export function About() {
  const { text } = useI18n();

  return (
    <main className="v2-prose-page">
      <header className="v2-hero">
        <span className="v2-pill">
          <ShieldCheckIcon size={14} />
          {text('Academic Governance & Clinical Validation')}
        </span>
        <h1>{text('Built for Canadian radiology education and peer review.')}</h1>
        <p>
          {text(
            'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.',
          )}
        </p>
      </header>

      <section className="v2-gov-grid">
        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box green">
              <CompassIcon size={18} />
            </span>
            <h3>{text('1. Evidence-Based & Deterministic')}</h3>
          </div>
          <p>
            {text(
              'Imaging guidance is benchmarked internally against established appropriateness criteria, with transparent links to official reference sources. Case rubrics and attending drafts are explicitly authored and versioned.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <ScanIcon size={18} />
            </span>
            <h3>{text('2. Active-Recall Call Pedagogy')}</h3>
          </div>
          <p>
            {text(
              'Rather than passive scrolling, learners commit observations and draft a structured report before comparing side-by-side with an attending reference report and critical-finding alerts.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <AwardIcon size={18} />
            </span>
            <h3>{text('3. Faculty Validation & Attribution')}</h3>
          </div>
          <p>
            {text(
              'Every case displays its review status and includes a 1-click Faculty Review Sheet. Academic staff who review and sign off on cases receive transparent scholarly attribution supporting CanMEDS Educator roles.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box subtle">
              <ShieldCheckIcon size={18} />
            </span>
            <h3>{text('4. Privacy, Licensing & Open Access')}</h3>
          </div>
          <p>
            {text(
              'No user accounts, no backend database, and no patient-identifying information. Every teaching image carries verified open-license provenance (CC0 / CC BY) revealed only after case submission.',
            )}
          </p>
        </article>
      </section>

      <section className="v2-card">
        <span className="v2-group-label">{text('For Staff Radiologists & Educators')}</span>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{text('Validate a case in 3 minutes')}</h2>
        <p style={{ margin: 0, color: '#334155', lineHeight: 1.55 }}>
          {text(
            'Open any case in Case Studio and click "Faculty Review Sheet" to inspect the image provenance, structured questions, critical-error triggers, and attending reference report — then copy or email your edits/sign-off to ',
          )}
          <a href="mailto:radreppilot@gmail.com">radreppilot@gmail.com</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
          <Link className="v2-acr-link" to="/cases">
            <ScanIcon size={15} />
            {text('Open Case Studio')} →
          </Link>
          <Link className="v2-acr-link" to="/imaging">
            <CompassIcon size={15} />
            {text('Open Imaging Selector')} →
          </Link>
        </div>
      </section>

      <section className="v2-card" aria-label={text('Acknowledgments & Clinical References')}>
        <span className="v2-group-label">{text('Acknowledgments & Clinical References')}</span>
        <p style={{ margin: 0, color: '#334155', lineHeight: 1.55, fontSize: '0.9rem' }}>
          {text(
            'Imaging appropriateness pathways in RadRepPilot are internally validated against publicly available American College of Radiology (ACR) Appropriateness Criteria® reference tables. Clinicians should always verify final ordering decisions against official ACR documents and local institutional protocols.',
          )}
        </p>
        <p style={{ margin: 0, color: '#475569', lineHeight: 1.55, fontSize: '0.88rem' }}>
          {text(
            'Open-license teaching radiographs in Case Studio are sourced from Wikimedia Commons contributors (including Mikael Häggström, M.D., Hellerhoff, Bill Rhodes, and Moustafa A. Mansour) under CC0, CC BY, and CC BY-SA licenses, with individual attribution displayed after case submission.',
          )}
        </p>
      </section>
    </main>
  );
}
