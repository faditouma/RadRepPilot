import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { AwardIcon, CompassIcon, LayersIcon, ScanIcon, ShieldCheckIcon } from '../v2/V2Icons';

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
            'RadRepPilot connects evidence-based imaging ordering with active-recall image interpretation, blinded night-float simulation, screenshot-ready visual protocols, and structured reporting — with no login, no patient identifiers, and transparent clinical provenance.',
          )}
        </p>
      </header>

      <section className="v2-gov-grid" aria-label={text('Educational Philosophy & Clinical Safety Design')}>
        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box green">
              <CompassIcon size={18} />
            </span>
            <h3>{text('1. Evidence-Based & Deterministic')}</h3>
          </div>
          <p>
            {text(
              'Every appropriateness recommendation, scoring calculator, reporting template, and communication audit runs on explicit deterministic rules rather than generative AI — eliminating hallucinated measurements or invented clinical advice while keeping official reference sources one click away.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <ScanIcon size={18} />
            </span>
            <h3>{text('2. Active-Recall & Night-Float Discipline')}</h3>
          </div>
          <p>
            {text(
              'Scroll real CT and MRI stacks, commit structured findings before reveal, and test blinded on-call sensitivity, specificity on true-normal controls, and satisfaction-of-search vigilance before comparing side-by-side with attending drafts.',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <LayersIcon size={18} />
            </span>
            <h3>{text('3. CanMEDS-Aligned Clinical Craft')}</h3>
          </div>
          <p>
            {text(
              'Designed around core residency competencies: Medical Expert (systematic search & key slices), Communicator (actionable impressions & closed-loop STAT wording), Health Advocate (ALARA radiation stewardship & Choosing Wisely), and Scholar (visual teaching sheets & open references).',
            )}
          </p>
        </article>

        <article className="v2-gov-card">
          <div className="v2-door-top">
            <span className="v2-icon-box subtle">
              <ShieldCheckIcon size={18} />
            </span>
            <h3>{text('4. Zero PHI, Open Licensing & Privacy')}</h3>
          </div>
          <p>
            {text(
              'No user accounts, no remote database, and zero patient-identifying information. Drafts and shift progress stay strictly in the local browser, and every teaching image carries verified open-license provenance (CC0 / CC BY / CC BY-SA) revealed after submission.',
            )}
          </p>
        </article>
      </section>

      <section className="v2-card" aria-label={text('CanMEDS Residency Alignment')}>
        <div className="v2-door-top">
          <span className="v2-icon-box subtle">
            <AwardIcon size={16} />
          </span>
          <span className="v2-group-label" style={{ margin: 0 }}>
            {text('CanMEDS Framework in Daily Practice')}
          </span>
        </div>
        <div className="v2-canmeds-grid">
          <div className="v2-canmeds-item">
            <strong>{text('Medical Expert')}</strong>
            <span>{text('Multi-modality active recall, key-slice confirmation, and satisfaction-of-search checks.')}</span>
          </div>
          <div className="v2-canmeds-item">
            <strong>{text('Communicator')}</strong>
            <span>{text('Actionable impressions, pertinent negatives, zero defensive hedging, and closed-loop STAT alerts.')}</span>
          </div>
          <div className="v2-canmeds-item">
            <strong>{text('Health Advocate')}</strong>
            <span>{text('ALARA radiation stewardship, Canadian decision rules (CCHR / CCR), and high-value imaging selection.')}</span>
          </div>
          <div className="v2-canmeds-item">
            <strong>{text('Scholar')}</strong>
            <span>{text('Bilingual EN/FR visual clinical guides, Rounds View teaching mode, and transparent ACR/CAR references.')}</span>
          </div>
        </div>
      </section>

      <section className="v2-card">
        <span className="v2-group-label">{text('Explore the Workstation')}</span>
        <p style={{ margin: 0, color: '#334155', lineHeight: 1.55 }}>
          {text(
            'Jump directly into multi-modality case practice, try the blinded 5-case Night-Float Call Simulator, browse visual protocol cheat sheets, or check imaging appropriateness without signing in. Feedback and case suggestions are always welcome at ',
          )}
          <a href="mailto:radreppilot@gmail.com">radreppilot@gmail.com</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.25rem' }}>
          <Link className="v2-acr-link" to="/cases">
            <ScanIcon size={15} />
            {text('Open Case Studio')} →
          </Link>
          <Link className="v2-acr-link" to="/cases?mode=night-float">
            <ShieldCheckIcon size={15} />
            {text('Night-Float Call Simulator')} →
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
            'Imaging appropriateness pathways in RadRepPilot are internally validated against publicly available American College of Radiology (ACR) Appropriateness Criteria® reference tables and aligned with Canadian Association of Radiologists (CAR) referral, critical-communication, and radiation-stewardship standards. Clinicians should always verify final ordering decisions against official guidelines and local institutional protocols.',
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
