import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import rawCases from './xrayCases.json';
import {
  answerIssues,
  clearCaseAttempt,
  evaluateCaseAnswers,
  formatReferenceDraft,
  generateReport,
  loadCaseProgress,
  saveCaseAttempt,
  type Answers,
  type QuizCase,
  type QuizFeedbackResult,
  type StoredCaseAttempt,
} from './quizEngine';
import { getLocalizedCaseTitle, translateReportBlock } from './caseFrench';
import { RadiographViewer } from './RadiographViewer';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { useI18n } from '../i18n/I18nContext';
import { CompassIcon, LayersIcon, ScanIcon } from '../v2/V2Icons';
import { visualGuides, type VisualGuide } from '../v2/visualGuidesData';
import { VisualGuideCard } from '../v2/VisualGuideCard';
import { exportVisualGuidePng } from '../v2/exportGuideCardPng';
import './learning.css';

const cases = rawCases as unknown as QuizCase[];

const CASE_TO_ACR_TOPIC: Record<string, { label: string; topicId: string }> = {
  'ct-001': { label: 'Check imaging guidance: Suspected Pulmonary Embolism', topicId: 'suspected-pulmonary-embolism' },
  'ct-002': { label: 'Check imaging guidance: Right Lower Quadrant Pain', topicId: 'right-lower-quadrant-pain' },
  'ct-003': { label: 'Check imaging guidance: Headache', topicId: 'headache' },
  'ct-004': { label: 'Check imaging guidance: Suspected Small-Bowel Obstruction', topicId: 'suspected-small-bowel-obstruction' },
  'ct-005': { label: 'Check imaging guidance: Suspected Small-Bowel Obstruction', topicId: 'suspected-small-bowel-obstruction' },
  'ct-006': { label: 'Check imaging guidance: Right Lower Quadrant Pain', topicId: 'right-lower-quadrant-pain' },
  'ct-007': { label: 'Check imaging guidance: Suspected Small-Bowel Obstruction', topicId: 'suspected-small-bowel-obstruction' },
  'ct-008': { label: 'Check imaging guidance: Adrenal Mass Evaluation', topicId: 'adrenal-mass-evaluation' },
  'ct-009': { label: 'Check imaging guidance: Headache', topicId: 'headache' },
  'ct-010': { label: 'Check imaging guidance: Dysphagia', topicId: 'dysphagia' },
  'ct-011': { label: 'Check imaging guidance: Acute Nonlocalized Abdominal Pain', topicId: 'acute-nonlocalized-abdominal-pain' },
  'ct-012': { label: 'Check imaging guidance: Head Trauma', topicId: 'head-trauma' },
  'ct-013': { label: 'Check imaging guidance: Head Trauma', topicId: 'head-trauma' },
  'ct-014': { label: 'Check imaging guidance: Headache', topicId: 'headache' },
  'ct-015': { label: 'Check imaging guidance: Suspected Acute Aortic Syndrome', topicId: 'suspected-acute-aortic-syndrome' },
  'ct-016': { label: 'Check imaging guidance: Left Lower Quadrant Pain', topicId: 'left-lower-quadrant-pain' },
  'ct-017': { label: 'Check imaging guidance: Acute Pancreatitis', topicId: 'acute-pancreatitis' },
  'mri-001': { label: 'Check imaging guidance: Brain Tumors', topicId: 'brain-tumors' },
  'mri-002': { label: 'Check imaging guidance: Knee Pain', topicId: 'chronic-knee-pain' },
  'mri-003': { label: 'Check imaging guidance: Brain Tumors', topicId: 'brain-tumors' },
  'mri-004': { label: 'Check imaging guidance: Soft-Tissue Masses', topicId: 'soft-tissue-masses' },
  'mri-005': { label: 'Check imaging guidance: Knee Pain', topicId: 'chronic-knee-pain' },
  'us-001': { label: 'Check imaging guidance: Right Upper Quadrant Pain', topicId: 'right-upper-quadrant-pain' },
  'us-002': {
    label: 'Check imaging guidance: Flank Pain / Renal Colic',
    topicId: 'acute-onset-flank-pain-suspicion-of-stone-disease-urolithiasis',
  },
  'us-003': { label: 'Check imaging guidance: Major Blunt Trauma', topicId: 'major-blunt-trauma' },
  'us-004': { label: 'Check imaging guidance: Suspected Lower Extremity DVT', topicId: 'suspected-lower-extremity-deep-vein-thrombosis' },
  'us-005': { label: 'Check imaging guidance: Thyroid Disease', topicId: 'thyroid-disease' },
  'xr-001': { label: 'Check imaging guidance: Acute Shoulder Pain', topicId: 'acute-shoulder-pain' },
  'xr-002': {
    label: 'Check imaging guidance: Acute Respiratory Illness',
    topicId: 'acute-respiratory-illness-in-immunocompetent-patients',
  },
  'xr-003': {
    label: 'Check imaging guidance: Acute Respiratory Illness',
    topicId: 'acute-respiratory-illness-in-immunocompetent-patients',
  },
  'xr-004': {
    label: 'Check imaging guidance: Acute Respiratory / Pneumonia',
    topicId: 'acute-respiratory-illness-in-immunocompetent-patients',
  },
  'xr-005': {
    label: 'Check imaging guidance: Acute Nonlocalized Abdominal Pain',
    topicId: 'acute-nonlocalized-abdominal-pain',
  },
  'xr-006': {
    label: 'Check imaging guidance: Suspected Small-Bowel Obstruction',
    topicId: 'suspected-small-bowel-obstruction',
  },
  'xr-007': { label: 'Check imaging guidance: Acute Hip Pain', topicId: 'acute-hip-pain' },
  'xr-008': {
    label: 'Check imaging guidance: Suspected & Known Heart Failure',
    topicId: 'suspected-and-known-heart-failure',
  },
};

export function CasePracticePage() {
  const { clinicalText, language, text } = useI18n();
  const [searchParams] = useSearchParams();
  const requestedCaseId = searchParams.get('case');
  const [modalityFilter, setModalityFilter] = useState<string>('All');
  const [bodyFilter, setBodyFilter] = useState<string>('All');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => {
    if (requestedCaseId && cases.some((c) => c.id === requestedCaseId)) {
      return requestedCaseId;
    }
    return cases[0]?.id ?? '';
  });
  const [progress, setProgress] = useState<Record<string, StoredCaseAttempt>>(() => loadCaseProgress());
  const [answers, setAnswers] = useState<Answers>({});
  const [reportDraft, setReportDraft] = useState('');
  const [reportEdited, setReportEdited] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<QuizFeedbackResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [modalGuide, setModalGuide] = useState<VisualGuide | null>(null);

  useEffect(() => {
    if (requestedCaseId && cases.some((c) => c.id === requestedCaseId)) {
      setModalityFilter('All');
      setBodyFilter('All');
      setSelectedCaseId(requestedCaseId);
    }
  }, [requestedCaseId]);

  useEffect(() => {
    if (!modalGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalGuide(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalGuide]);

  const modalities = useMemo(
    () => ['All', ...Array.from(new Set(cases.map((c) => c.modality)))],
    [],
  );

  const bodySystems = useMemo(
    () => ['All', ...Array.from(new Set(cases.map((c) => c.bodySystem)))],
    [],
  );

  const visibleCases = useMemo(
    () =>
      cases.filter((c) => {
        const matchesMod = modalityFilter === 'All' || c.modality === modalityFilter;
        const matchesSys = bodyFilter === 'All' || c.bodySystem === bodyFilter;
        return matchesMod && matchesSys;
      }),
    [bodyFilter, modalityFilter],
  );

  const activeCase = useMemo(
    () => visibleCases.find((item) => item.id === selectedCaseId) ?? visibleCases[0] ?? cases[0],
    [selectedCaseId, visibleCases],
  );

  useEffect(() => {
    if (!activeCase) return;
    const saved = progress[activeCase.id];
    if (saved) {
      setAnswers(saved.answers);
      setReportDraft(saved.editedReport);
      setReportEdited(true);
      try {
        setFeedback(evaluateCaseAnswers(activeCase, saved.answers));
      } catch {
        setFeedback(null);
      }
    } else {
      setAnswers({});
      setReportDraft(generateReport(activeCase, {}));
      setReportEdited(false);
      setFeedback(null);
    }
    setHintsShown(0);
    setErrorMessage('');
  }, [activeCase?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!activeCase || reportEdited) return;
    setReportDraft(translateReportBlock(generateReport(activeCase, answers), language, clinicalText));
  }, [activeCase, answers, clinicalText, language, reportEdited]);

  const linkedGuide = useMemo(
    () => (activeCase?.visualGuideId ? visualGuides.find((g) => g.id === activeCase.visualGuideId) ?? null : null),
    [activeCase],
  );

  if (!activeCase) {
    return null;
  }

  const issues = answerIssues(activeCase, answers);
  const acrBridge = CASE_TO_ACR_TOPIC[activeCase.id];

  function setSingleAnswer(questionId: string, optionId: string) {
    setErrorMessage('');
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }

  function toggleMultiAnswer(questionId: string, optionId: string) {
    setErrorMessage('');
    setAnswers((prev) => {
      const current = Array.isArray(prev[questionId]) ? (prev[questionId] as string[]) : [];
      const exclusive = ['none', 'uncertain', 'not_assessable'];
      let next: string[];
      if (current.includes(optionId)) {
        next = current.filter((id) => id !== optionId);
      } else if (exclusive.includes(optionId)) {
        next = [optionId];
      } else {
        next = [...current.filter((id) => !exclusive.includes(id)), optionId];
      }
      return { ...prev, [questionId]: next };
    });
  }

  function handleSubmit() {
    if (issues.length > 0) {
      setErrorMessage(clinicalText(issues[0]));
      return;
    }

    try {
      const result = evaluateCaseAnswers(activeCase, answers);
      setFeedback(result);
      setErrorMessage('');
      const updated = saveCaseAttempt({
        caseId: activeCase.id,
        answers,
        editedReport: reportDraft,
        submittedAt: new Date().toISOString(),
        alignedCount: result.alignedCount,
        totalCount: result.totalCount,
      });
      setProgress(updated);
    } catch (err) {
      setErrorMessage(err instanceof Error ? clinicalText(err.message) : text('Unable to evaluate answers.'));
    }
  }

  function handleResetCase() {
    const updated = clearCaseAttempt(activeCase.id);
    setProgress(updated);
    setAnswers({});
    setReportDraft(translateReportBlock(generateReport(activeCase, {}), language, clinicalText));
    setReportEdited(false);
    setFeedback(null);
    setHintsShown(0);
    setErrorMessage('');
  }

  return (
    <main className="lrn-page">
      <header className="v2-page-head">
        <div>
          <span className="v2-door-tag">
            <ScanIcon size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            {text('Multi-Modality Call Practice')} · {cases.length} {text('Cases')}
          </span>
          <h1>{text('Case Studio')}</h1>
          <p>
            {text(
              'Scroll real CT & MRI stacks, inspect ultrasound and radiographs, commit findings, and compare side-by-side against attending review.',
            )}
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <Link className="v2-acr-link" to="/guides">
            <LayersIcon size={14} />
            {text('All Visual Guides')} →
          </Link>
        </div>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem' }}>
        <div className="v2-segmented" role="tablist" aria-label={text('Filter cases by modality')}>
          {modalities.map((mod) => {
            const count = mod === 'All' ? cases.length : cases.filter((c) => c.modality === mod).length;
            return (
              <button
                className={modalityFilter === mod ? 'active' : ''}
                key={mod}
                onClick={() => setModalityFilter(mod)}
                role="tab"
                type="button"
              >
                {text(mod)} ({count})
              </button>
            );
          })}
        </div>

        <div className="v2-chip-wrap" aria-label={text('Filter cases by body system')}>
          {bodySystems.map((sys) => {
            const count =
              sys === 'All'
                ? cases.filter((c) => modalityFilter === 'All' || c.modality === modalityFilter).length
                : cases.filter(
                    (c) => (modalityFilter === 'All' || c.modality === modalityFilter) && c.bodySystem === sys,
                  ).length;
            if (count === 0 && sys !== 'All') return null;
            return (
              <button
                className={`v2-chip ${bodyFilter === sys ? 'active' : ''}`}
                key={sys}
                onClick={() => setBodyFilter(sys)}
                type="button"
              >
                {text(sys)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <section className="lrn-case-strip" aria-label={text('Available practice cases')}>
        {visibleCases.map((item) => {
          const attempt = progress[item.id];
          const isSelected = item.id === activeCase.id;
          const sliceCount = item.assets[0]?.slices?.length ?? 0;
          return (
            <button
              className={`lrn-case-card ${isSelected ? 'active' : ''}`}
              key={item.id}
              onClick={() => setSelectedCaseId(item.id)}
              type="button"
            >
              <div className="lrn-case-meta">
                <span>
                  {text(item.modality)} · {text(item.bodySystem)}
                </span>
                {attempt ? (
                  <span className="lrn-status-pill done">
                    {attempt.alignedCount}/{attempt.totalCount} {text('aligned')}
                  </span>
                ) : sliceCount > 1 ? (
                  <span className="lrn-status-pill">
                    {sliceCount} {text('slices')}
                  </span>
                ) : (
                  <span className="lrn-status-pill">{text(item.difficulty)}</span>
                )}
              </div>
              <strong>{getLocalizedCaseTitle(item.id, item.title, language)}</strong>
              <small>
                ~{item.minutes} min ·{' '}
                {sliceCount > 1
                  ? text('Scrollable stack')
                  : `${item.assets.length} ${item.assets.length === 1 ? text('view') : text('views')}`}
              </small>
            </button>
          );
        })}
      </section>

      <div className="lrn-workspace">
        <section className="lrn-viewer-column">
          <RadiographViewer study={activeCase} />

          <div className="lrn-context-card">
            <span className="v2-group-label">{text('Clinical vignette')}</span>
            <h2>{getLocalizedCaseTitle(activeCase.id, activeCase.title, language)}</h2>
            <p>{clinicalText(activeCase.context)}</p>
          </div>

          {activeCase.hints.length > 0 ? (
            <div className="lrn-hints-card">
              <div className="lrn-hints-head">
                <strong>{text('Search-pattern hints')}</strong>
                {hintsShown < activeCase.hints.length ? (
                  <button
                    className="v2-disclosure-btn"
                    onClick={() => setHintsShown((n) => Math.min(activeCase.hints.length, n + 1))}
                    type="button"
                  >
                    {hintsShown === 0 ? text('Reveal hint 1') : `${text('Reveal hint')} ${hintsShown + 1}`}
                  </button>
                ) : null}
              </div>
              {hintsShown > 0 ? (
                <ul>
                  {activeCase.hints.slice(0, hintsShown).map((hint) => (
                    <li key={hint}>{clinicalText(hint)}</li>
                  ))}
                </ul>
              ) : (
                <p className="lrn-muted">{text('Commit your own read first, or reveal hints one step at a time.')}</p>
              )}
            </div>
          ) : null}
        </section>

        <section className="lrn-form-column">
          <div className="lrn-panel">
            <div className="lrn-panel-head">
              <div>
                <span className="v2-group-label">{text('Step 1 · Commit findings')}</span>
                <h2>{text('Structured Observations')}</h2>
              </div>
              <button className="v2-disclosure-btn" onClick={handleResetCase} type="button">
                {text('Reset')}
              </button>
            </div>

            <div className="lrn-questions">
              {activeCase.questions.map((q, index) => {
                const value = answers[q.id];
                return (
                  <fieldset className="lrn-question" key={q.id}>
                    <legend>
                      <span className="lrn-q-num">{index + 1}.</span> {clinicalText(q.label)}
                    </legend>
                    <div className="lrn-options">
                      {q.options.map((opt) => {
                        const checked = Array.isArray(value) ? value.includes(opt.id) : value === opt.id;
                        return (
                          <label className={`lrn-option ${checked ? 'selected' : ''}`} key={opt.id}>
                            <input
                              checked={checked}
                              name={`${activeCase.id}-${q.id}`}
                              onChange={() =>
                                q.kind === 'checkbox-group'
                                  ? toggleMultiAnswer(q.id, opt.id)
                                  : setSingleAnswer(q.id, opt.id)
                              }
                              type={q.kind === 'checkbox-group' ? 'checkbox' : 'radio'}
                            />
                            <span>{clinicalText(opt.label)}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </div>

          <div className="lrn-panel">
            <div className="lrn-panel-head">
              <div>
                <span className="v2-group-label">{text('Step 2 · Draft report')}</span>
                <h2>{text('Your Report Draft')}</h2>
              </div>
              <div className="lrn-panel-actions">
                {reportEdited ? (
                  <button
                    className="v2-disclosure-btn"
                    onClick={() => {
                      setReportEdited(false);
                      setReportDraft(translateReportBlock(generateReport(activeCase, answers), language, clinicalText));
                    }}
                    type="button"
                  >
                    {text('Reset text')}
                  </button>
                ) : null}
                <CopyButton label={text('Copy')} text={reportDraft} />
              </div>
            </div>

            <textarea
              aria-label={text('Editable practice report draft')}
              className="lrn-report-textarea"
              onChange={(e) => {
                setReportDraft(e.target.value);
                setReportEdited(true);
              }}
              rows={7}
              value={reportDraft}
            />

            {errorMessage ? (
              <div className="lrn-alert error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            <div className="lrn-submit-row">
              <button className="primary-button" onClick={handleSubmit} type="button">
                {feedback ? text('Update Attending Review') : text('Submit & Compare with Attending Review')}
              </button>
              {issues.length > 0 && !errorMessage ? <small className="lrn-muted">{clinicalText(issues[0])}</small> : null}
            </div>
          </div>

          {feedback ? (
            <section className="lrn-panel lrn-feedback-panel" aria-live="polite">
              <div className="lrn-panel-head">
                <div>
                  <span className="v2-group-label">{text('Step 3 · Attending Review')}</span>
                  <h2>
                    {text('Rubric Alignment')}: {feedback.alignedCount} / {feedback.totalCount}
                  </h2>
                </div>
                <span className="lrn-status-pill">{clinicalText(feedback.sourceDiagnosis)}</span>
              </div>

              {feedback.criticalErrors.length > 0 ? (
                <div className="lrn-alert critical" role="alert">
                  <strong>{text('Critical / Can’t-Miss Learning Point')}:</strong>
                  <ul>
                    {feedback.criticalErrors.map((err) => (
                      <li key={err.message}>{clinicalText(err.message)}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="v2-diff-grid">
                <div className="v2-diff-pane">
                  <span className="v2-group-label">{text('Your Draft Report')}</span>
                  <pre>{reportDraft}</pre>
                </div>
                <div className="v2-diff-pane attending">
                  <div className="lrn-panel-head">
                    <span className="v2-group-label" style={{ margin: 0 }}>
                      {text('Attending Reference Draft')}
                    </span>
                    <CopyButton
                      label={text('Copy')}
                      text={translateReportBlock(
                        formatReferenceDraft(activeCase.referenceDraft, activeCase.context),
                        language,
                        clinicalText,
                      )}
                    />
                  </div>
                  <pre>
                    {translateReportBlock(feedback.referenceDraft, language, clinicalText)}
                  </pre>
                </div>
              </div>

              <div className="lrn-rubric-list">
                {feedback.items.map((item) => (
                  <article className={`lrn-rubric-item ${item.status}`} key={item.id}>
                    <div className="lrn-rubric-top">
                      <strong>{clinicalText(item.title)}</strong>
                      <span className={`lrn-rubric-badge ${item.status}`}>
                        {item.status === 'aligned'
                          ? text('Aligned')
                          : item.status === 'uncertain'
                            ? text('Uncertain')
                            : text('Review')}
                      </span>
                    </div>
                    <p>{clinicalText(item.explanation)}</p>
                    {item.wording ? (
                      <p className="lrn-muted">
                        <em>{clinicalText(item.wording)}</em>
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>

              {acrBridge ? (
                <div>
                  <Link className="v2-acr-link" to={`/imaging?topic=${acrBridge.topicId}`}>
                    <CompassIcon size={14} />
                    {text(acrBridge.label)} →
                  </Link>
                </div>
              ) : null}

              {linkedGuide ? (
                <div className="v2-case-guide-embed">
                  <span className="v2-group-label">{text('Visual Protocol & Cheat Sheet')}</span>
                  <VisualGuideCard
                    compact
                    guide={linkedGuide}
                    onOpenScreenshot={(g) => setModalGuide(g)}
                  />
                </div>
              ) : null}

              <div className="lrn-attribution-box">
                <strong>{text('Image source & license (revealed after submission)')}</strong>
                <ul>
                  {activeCase.assets.map((asset) => (
                    <li key={asset.path}>
                      <span>{asset.attribution}</span>{' '}
                      <a href={asset.sourceUrl} rel="noreferrer" target="_blank">
                        Source
                      </a>{' '}
                      ·{' '}
                      <a href={asset.license.url} rel="noreferrer" target="_blank">
                        {asset.license.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}
        </section>
      </div>

      {modalGuide ? (
        <div
          aria-label={text('Screenshot View')}
          aria-modal="true"
          className="v2-vg-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalGuide(null);
          }}
          role="dialog"
        >
          <div className="v2-vg-modal">
            <div className="v2-vg-modal-bar">
              <span>{text('Screenshot View — framed cleanly for capture or noon rounds')}</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="primary-button"
                  onClick={() => exportVisualGuidePng(modalGuide)}
                  type="button"
                >
                  {text('Save Card (PNG)')}
                </button>
                <button
                  className="v2-disclosure-btn"
                  onClick={() => setModalGuide(null)}
                  type="button"
                >
                  {text('Close')}
                </button>
              </div>
            </div>
            <VisualGuideCard guide={modalGuide} inScreenshotModal />
          </div>
        </div>
      ) : null}
    </main>
  );
}
