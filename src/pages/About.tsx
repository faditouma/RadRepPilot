import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

export function About() {
  const { text } = useI18n();

  return (
    <main className="v2-prose-page">
      <header className="v2-hero">
        <span className="v2-pill">{text('Academic Governance & Clinical Validation')}</span>
        <h1>{text('Built for Canadian radiology education and peer review.')}</h1>
        <p>
          {text(
            'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation and structured reporting — with zero login, zero PHI, and zero runtime LLM generation.',
          )}
        </p>
      </header>

      <section className="v2-gov-grid">
        <article className="v2-gov-card">
          <h3>{text('1. Zero AI Hallucinations')}</h3>
          <p>
            {text(
              'Imaging appropriateness ratings come deterministically from structured ACR Appropriateness Criteria tables with direct verification links to ACR.org. Case rubrics and reference drafts are explicitly authored and versioned.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <h3>{text('2. Active-Recall Call Pedagogy')}</h3>
          <p>
            {text(
              'Rather than passive scrolling, learners commit observations and draft a structured report before comparing side-by-side with an attending reference report and critical-finding alerts.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <h3>{text('3. Faculty Validation & Attribution')}</h3>
          <p>
            {text(
              'Every case and curated topic displays its review status explicitly. Academic faculty who review and sign off on cases receive transparent attribution supporting educational scholarship and CanMEDS Educator roles.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <h3>{text('4. Privacy, Licensing & Open Access')}</h3>
          <p>
            {text(
              'No user accounts, no backend database, and no patient-identifying information. Every teaching image carries verified open-license provenance (CC0 / CC BY) revealed only after case submission.',
            )}
          </p>
        </article>
      </section>

      <section className="v2-card">
        <span className="v2-group-label">{text('For Staff Radiologists & Educators')}</span>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{text('Interested in validating cases or ACR pathways?')}</h2>
        <p style={{ margin: 0, color: '#334155', lineHeight: 1.55 }}>
          {text(
            'Reviewing a single case takes roughly 3 minutes: verify image quality, confirm key findings and critical pitfalls, and refine the attending reference report. Send feedback or request a faculty review packet at ',
          )}
          <a href="mailto:radreppilot@gmail.com">radreppilot@gmail.com</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
          <Link className="v2-acr-link" to="/cases">
            {text('Inspect Case Studio')} →
          </Link>
          <Link className="v2-acr-link" to="/imaging">
            {text('Inspect 30-Second Imaging Selector')} →
          </Link>
        </div>
      </section>
    </main>
  );
}
