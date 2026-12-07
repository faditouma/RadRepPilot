import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { CompassIcon, LayersIcon, ScanIcon, ShieldCheckIcon } from '../v2/V2Icons';

export function About() {
  const { text } = useI18n();

  return (
    <main className="v2-prose-page">
      <header className="v2-hero">
        <span className="v2-pill">
          <ShieldCheckIcon size={14} />
          {text('Open-Access Canadian Radiology Education')}
        </span>
        <h1>{text('Built for practical radiology training and on-call clarity.')}</h1>
        <p>
          {text(
            'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation, screenshot-ready visual protocols, and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.',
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
            <h3>{text('2. Active-Recall Call Practice')}</h3>
          </div>
          <p>
            {text(
              'Scroll through real CT and MRI series, inspect ultrasound and radiographs, and commit your findings in a structured report before comparing side-by-side with reference wording and critical-error alerts.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <LayersIcon size={18} />
            </span>
            <h3>{text('3. Screenshot-Ready Visual Guides')}</h3>
          </div>
          <p>
            {text(
              'Every pathology and protocol pairs with a clean visual cheat sheet highlighting key thresholds, mimics, and STAT escalation rules designed for quick review or PNG export.',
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
        <span className="v2-group-label">{text('Explore the Workstation')}</span>
        <p style={{ margin: 0, color: '#334155', lineHeight: 1.55 }}>
          {text(
            'Jump directly into multi-modality case practice, browse visual protocol cheat sheets, or check imaging appropriateness without signing in. Feedback and case suggestions are always welcome at ',
          )}
          <a href="mailto:radreppilot@gmail.com">radreppilot@gmail.com</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
          <Link className="v2-acr-link" to="/cases">
            <ScanIcon size={15} />
            {text('Open Case Studio')} →
          </Link>
          <Link className="v2-acr-link" to="/guides">
            <LayersIcon size={15} />
            {text('Open Visual Guides')} →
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
            'Open-license teaching images and scrollable CT/MRI stacks in Case Studio are sourced from Wikimedia Commons contributors (including Hellerhoff, Mikael Häggström, M.D., Cerevisae, Dr. George Jallo, J. Heuser, Drahreg01, Bill Rhodes, and Moustafa A. Mansour) under CC0, Public Domain, CC BY, and CC BY-SA licenses, with individual attribution displayed after case submission.',
          )}
        </p>
      </section>
    </main>
  );
}
