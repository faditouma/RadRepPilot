import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import type { VisualGuide } from './visualGuidesData';
import { getLocalizedVisualGuide } from './visualGuidesFr';
import { VisualGuideDiagram } from './VisualGuideDiagrams';
import { exportVisualGuidePng } from './exportGuideCardPng';
import { CameraIcon, DownloadIcon, ScanIcon } from './V2Icons';

export function VisualGuideCard({
  guide,
  compact = false,
  inScreenshotModal = false,
  onOpenScreenshot,
}: {
  guide: VisualGuide;
  compact?: boolean;
  inScreenshotModal?: boolean;
  onOpenScreenshot?: (guide: VisualGuide) => void;
}) {
  const { language, text } = useI18n();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [guide.id, guide.illustrationSrc]);

  const localized = getLocalizedVisualGuide(guide, language);
  const primaryCaseId = localized.linkedCaseIds[0];

  return (
    <article className={`v2-vg-card accent-${localized.accent} ${compact ? 'compact' : ''}`}>
      <header className="v2-vg-head">
        <div className="v2-vg-head-top">
          <span className={`v2-vg-mod accent-${localized.accent}`}>{localized.modalityBadge}</span>
          <span className="v2-vg-brand">RadRepPilot · {text('Visual Guide')}</span>
        </div>
        <h3>{localized.title}</h3>
        <p className="v2-vg-takeaway">{localized.takeaway}</p>
      </header>

      <div className="v2-vg-media">
        {localized.illustrationSrc && !imgError ? (
          <img
            alt={localized.title}
            className="v2-vg-hero-img"
            loading="lazy"
            onError={() => setImgError(true)}
            src={localized.illustrationSrc}
          />
        ) : (
          <VisualGuideDiagram kind={localized.diagramKind} />
        )}
      </div>

      <div className="v2-vg-section">
        <span className="v2-group-label">{text('Protocol & Steps')}</span>
        <div className="v2-vg-steps">
          {localized.protocolSteps.map((s) => (
            <div className="v2-vg-step" key={s.step}>
              <strong>{s.step}</strong>
              <p>{s.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="v2-vg-section">
        <span className="v2-group-label">{text('Key Cutoffs')}</span>
        <div className="v2-vg-cutoffs">
          {localized.keyCutoffs.map((c) => (
            <div className={`v2-vg-cutoff tone-${c.tone || 'normal'}`} key={c.label}>
              <strong>{c.value}</strong>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="v2-vg-columns">
        <div className="v2-vg-col good">
          <h4>{text('Must-Not-Miss Signs')}</h4>
          <ul>
            {localized.mustNotMiss.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="v2-vg-col warn">
          <h4>{text('Mimics & Pitfalls')}</h4>
          <ul>
            {localized.mimicsAndPitfalls.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="v2-vg-stat">
        <strong>{text('STAT / Action Trigger')}:</strong> <span>{localized.statTrigger}</span>
      </div>

      <footer className="v2-vg-footer">
        <span className="v2-vg-ref">{localized.referenceNote}</span>
        {!inScreenshotModal ? (
          <div className="v2-vg-actions">
            {onOpenScreenshot ? (
              <button
                className="v2-disclosure-btn"
                onClick={() => onOpenScreenshot(guide)}
                type="button"
              >
                <CameraIcon size={14} />
                {text('Screenshot View')}
              </button>
            ) : null}
            <button
              className="v2-disclosure-btn"
              onClick={() => exportVisualGuidePng(localized, language)}
              type="button"
            >
              <DownloadIcon size={14} />
              {text('Save Card (PNG)')}
            </button>
            {!compact && primaryCaseId ? (
              <Link className="v2-acr-link" to={`/cases?case=${primaryCaseId}`}>
                <ScanIcon size={14} />
                {text('Practice Linked Case')} →
              </Link>
            ) : null}
          </div>
        ) : null}
      </footer>
    </article>
  );
}
