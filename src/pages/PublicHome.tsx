import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import {
  CalculatorIcon,
  CompassIcon,
  HeroWorkstationVisual,
  LayersIcon,
  ScanIcon,
  ShieldCheckIcon,
  TemplateIcon,
} from '../v2/V2Icons';

export function PublicHome() {
  const { text } = useI18n();

  return (
    <main className="v2-home">
      <section className="v2-hero-split">
        <div className="v2-hero">
          <span className="v2-pill">
            <ShieldCheckIcon size={14} />
            {text('Bilingual · Open Access · Evidence-Based')}
          </span>
          <h1>{text('Active radiology practice and imaging selection.')}</h1>
          <p>
            {text(
              'Choose the right study with evidence-based guidance, scroll real CT & MRI stacks and read radiographs, and compare your draft report side-by-side against attending review.',
            )}
          </p>
          <div className="v2-hero-actions">
            <Link className="v2-btn-primary" to="/cases">
              <ScanIcon size={17} />
              {text('Open Case Studio')}
            </Link>
            <Link className="v2-btn-secondary" to="/imaging">
              <CompassIcon size={17} />
              {text('30-Second Imaging Selector')}
            </Link>
          </div>
          <Link className="v2-hero-sublink" to="/cases?mode=night-float">
            <ShieldCheckIcon size={14} />
            <span>{text('Try the blinded 5-case Night-Float Call Simulator')} →</span>
          </Link>
        </div>

        <HeroWorkstationVisual />
      </section>

      <section className="v2-doors" aria-label={text('Primary pathways')}>
        <Link className="v2-door-card primary" to="/cases">
          <div className="v2-door-top">
            <span className="v2-icon-box">
              <ScanIcon size={20} />
            </span>
            <span className="v2-door-tag">{text('For Residents & Medical Students')}</span>
          </div>
          <h2>{text('Case Studio')}</h2>
          <p>
            {text(
              'Scroll real CT & MRI stacks, run a blinded 5-case Night-Float Call Simulator, inspect key slices with PACS windowing, and audit your draft report against attending review.',
            )}
          </p>
          <div className="v2-door-meta">
            <span>{text('35 Multi-modality cases')}</span>
            <span>{text('Night-Float Simulator')}</span>
            <span>{text('Rounds View')}</span>
            <span>{text('Report Craft Coach')}</span>
          </div>
          <span className="v2-door-cta">{text('Start practicing cases →')}</span>
        </Link>

        <Link className="v2-door-card" to="/imaging">
          <div className="v2-door-top">
            <span className="v2-icon-box green">
              <CompassIcon size={20} />
            </span>
            <span className="v2-door-tag">{text('For GPs, Clerks & EM / FM')}</span>
          </div>
          <h2>{text('30-Second Imaging Selector')}</h2>
          <p>
            {text(
              'Pick a clinical scenario, see first-line vs. avoid studies with ALARA radiation context and Canadian clinical pearls, and copy a crisp 2-line requisition.',
            )}
          </p>
          <div className="v2-door-meta">
            <span>{text('Evidence-based guidance')}</span>
            <span>{text('Radiation scale')}</span>
            <span>{text('Canadian clinical pearls')}</span>
            <span>{text('2-line requisition')}</span>
          </div>
          <span className="v2-door-cta">{text('Find appropriate imaging →')}</span>
        </Link>
      </section>

      <section className="v2-utility-strip" aria-label={text('Supporting tools')}>
        <Link className="v2-utility-link" to="/guides">
          <div className="v2-utility-link-inner">
            <span className="v2-icon-box subtle">
              <LayersIcon size={16} />
            </span>
            <div>
              <strong>{text('12 Visual Clinical Guides')}</strong>
              <div>
                <span>{text('Screenshot-ready protocols, cutoffs & flowcharts')}</span>
              </div>
            </div>
          </div>
        </Link>

        <Link className="v2-utility-link" to="/templates">
          <div className="v2-utility-link-inner">
            <span className="v2-icon-box subtle">
              <TemplateIcon size={16} />
            </span>
            <div>
              <strong>{text('55 Reporting Templates')}</strong>
              <div>
                <span>{text('Interactive search patterns & sample reports')}</span>
              </div>
            </div>
          </div>
        </Link>

        <Link className="v2-utility-link" to="/templates?tab=calculators">
          <div className="v2-utility-link-inner">
            <span className="v2-icon-box subtle">
              <CalculatorIcon size={16} />
            </span>
            <div>
              <strong>{text('Calculators & RADS')}</strong>
              <div>
                <span>{text('RV/LV, ASPECTS, adrenal washout, and RADS previews')}</span>
              </div>
            </div>
          </div>
        </Link>
      </section>
    </main>
  );
}
