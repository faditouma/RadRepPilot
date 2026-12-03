import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import rawCases from './xrayCases.json';
import {
  answerIssues,
  clearCaseAttempt,
  evaluateCaseAnswers,
  generateReport,
  loadCaseProgress,
  saveCaseAttempt,
  type Answers,
  type QuizCase,
  type QuizFeedbackResult,
  type StoredCaseAttempt,
} from './quizEngine';
import { RadiographViewer } from './RadiographViewer';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { useI18n } from '../i18n/I18nContext';
import './learning.css';

const cases = rawCases as unknown as QuizCase[];

export function CasePracticePage() {
  const { text } = useI18n();
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id ?? '');
  const [progress, setProgress] = useState<Record<string, StoredCaseAttempt>>(() => loadCaseProgress());
  const [answers, setAnswers] = useState<Answers>({});
  const [reportDraft, setReportDraft] = useState('');
  const [reportEdited, setReportEdited] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<QuizFeedbackResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const activeCase = useMemo(
    () => cases.find((item) => item.id === selectedCaseId) ?? cases[0],
    [selectedCaseId],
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
    setReportDraft(generateReport(activeCase, answers));
  }, [activeCase, answers, reportEdited]);

  if (!activeCase) {
    return null;
  }

  const issues = answerIssues(activeCase, answers);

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
      setErrorMessage(issues[0]);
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
      setErrorMessage(err instanceof Error ? err.message : 'Unable to evaluate answers.');
    }
  }

  function handleResetCase() {
    const updated = clearCaseAttempt(activeCase.id);
    setProgress(updated);
    setAnswers({});
    setReportDraft(generateReport(activeCase, {}));
    setReportEdited(false);
    setFeedback(null);
    setHintsShown(0);
    setErrorMessage('');
  }

  return (
    <main className="lrn-page">
      <header className="lrn-header">
        <div>
          <span className="eyebrow">{text('Resident & Student Education')}</span>
          <h1>{text('Radiograph Case Practice')}</h1>
          <p>
            {text(
              'Review open-license radiographs with interactive zoom, pan, and windowing controls, build a structured draft report, and compare against a teaching reference — no sign-in required.',
            )}
          </p>
        </div>
        <div className="lrn-header-actions">
          <Link className="secondary-link" to="/workspace/reporting">
            {text('Open 55 Reporting Templates')}
          </Link>
        </div>
      </header>

      <section className="lrn-case-strip" aria-label={text('Available practice cases')}>
        {cases.map((item) => {
          const attempt = progress[item.id];
          const isSelected = item.id === activeCase.id;
          return (
            <button
              className={`lrn-case-card ${isSelected ? 'active' : ''}`}
              key={item.id}
              onClick={() => setSelectedCaseId(item.id)}
              type="button"
            >
              <div className="lrn-case-meta">
                <span>
                  {item.modality} · {item.bodySystem}
                </span>
                {attempt ? (
                  <span className="lrn-status-pill done">
                    {attempt.alignedCount}/{attempt.totalCount} aligned
                  </span>
                ) : (
                  <span className="lrn-status-pill">{item.difficulty}</span>
                )}
              </div>
              <strong>{item.title}</strong>
              <small>
                ~{item.minutes} min · {item.assets.length} {item.assets.length === 1 ? 'view' : 'views'}
              </small>
            </button>
          );
        })}
      </section>

      <div className="lrn-workspace">
        <section className="lrn-viewer-column">
          <RadiographViewer study={activeCase} />

          <div className="lrn-context-card">
            <span className="eyebrow">{text('Case context')}</span>
            <h2>{activeCase.title}</h2>
            <p>{activeCase.context}</p>
            <small className="lrn-provenance">{activeCase.contextProvenance}</small>
          </div>

          {activeCase.hints.length > 0 ? (
            <div className="lrn-hints-card">
              <div className="lrn-hints-head">
                <strong>{text('Progressive hints')}</strong>
                {hintsShown < activeCase.hints.length ? (
                  <button
                    className="secondary-button"
                    onClick={() => setHintsShown((n) => Math.min(activeCase.hints.length, n + 1))}
                    type="button"
                  >
                    {hintsShown === 0 ? text('Show hint 1') : `${text('Show hint')} ${hintsShown + 1}`}
                  </button>
                ) : null}
              </div>
              {hintsShown > 0 ? (
                <ul>
                  {activeCase.hints.slice(0, hintsShown).map((hint) => (
                    <li key={hint}>{hint}</li>
                  ))}
                </ul>
              ) : (
                <p className="lrn-muted">
                  {text('Try inspecting the radiograph first. Reveal hints one step at a time if needed.')}
                </p>
              )}
            </div>
          ) : null}
        </section>

        <section className="lrn-form-column">
          <div className="lrn-panel">
            <div className="lrn-panel-head">
              <div>
                <span className="eyebrow">{text('Step 1 · Structured Observations')}</span>
                <h2>{text('Guided Reporting Questions')}</h2>
              </div>
              <button className="ghost-button" onClick={handleResetCase} type="button">
                {text('Reset case')}
              </button>
            </div>

            <div className="lrn-questions">
              {activeCase.questions.map((q, index) => {
                const value = answers[q.id];
                return (
                  <fieldset className="lrn-question" key={q.id}>
                    <legend>
                      <span className="lrn-q-num">{index + 1}.</span> {q.label}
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
                            <span>{opt.label}</span>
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
                <span className="eyebrow">{text('Step 2 · Editable Report Draft')}</span>
                <h2>{text('Your Structured Draft')}</h2>
              </div>
              <div className="lrn-panel-actions">
                {reportEdited ? (
                  <button
                    className="ghost-button"
                    onClick={() => {
                      setReportEdited(false);
                      setReportDraft(generateReport(activeCase, answers));
                    }}
                    type="button"
                  >
                    {text('Regenerate from answers')}
                  </button>
                ) : null}
                <CopyButton label={text('Copy draft')} text={reportDraft} />
              </div>
            </div>

            <textarea
              aria-label={text('Editable practice report draft')}
              className="lrn-report-textarea"
              onChange={(e) => {
                setReportDraft(e.target.value);
                setReportEdited(true);
              }}
              rows={8}
              value={reportDraft}
            />

            {errorMessage ? (
              <div className="lrn-alert error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            <div className="lrn-submit-row">
              <button className="primary-button" onClick={handleSubmit} type="button">
                {feedback ? text('Update Teaching Feedback') : text('Submit & Reveal Teaching Reference')}
              </button>
              {issues.length > 0 && !errorMessage ? (
                <small className="lrn-muted">{issues[0]}</small>
              ) : null}
            </div>
          </div>

          {feedback ? (
            <section className="lrn-panel lrn-feedback-panel" aria-live="polite">
              <div className="lrn-panel-head">
                <div>
                  <span className="eyebrow">{text('Step 3 · Teaching Comparison')}</span>
                  <h2>
                    {text('Rubric Alignment')}: {feedback.alignedCount} / {feedback.totalCount}
                  </h2>
                </div>
                <span className="lrn-status-pill">{feedback.sourceDiagnosis}</span>
              </div>

              {feedback.criticalErrors.length > 0 ? (
                <div className="lrn-alert critical" role="alert">
                  <strong>{text('High-priority learning point')}:</strong>
                  <ul>
                    {feedback.criticalErrors.map((err) => (
                      <li key={err.message}>{err.message}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="lrn-rubric-list">
                {feedback.items.map((item) => (
                  <article className={`lrn-rubric-item ${item.status}`} key={item.id}>
                    <div className="lrn-rubric-top">
                      <strong>{item.title}</strong>
                      <span className={`lrn-rubric-badge ${item.status}`}>
                        {item.status === 'aligned'
                          ? text('Aligned')
                          : item.status === 'uncertain'
                            ? text('Marked uncertain')
                            : text('Review')}
                      </span>
                    </div>
                    <p>{item.explanation}</p>
                    {item.wording ? <p className="lrn-muted"><em>{item.wording}</em></p> : null}
                  </article>
                ))}
              </div>

              <div className="lrn-reference-box">
                <div className="lrn-panel-head">
                  <h3>{text('Teaching Reference Draft')}</h3>
                  <CopyButton label={text('Copy reference')} text={feedback.referenceDraft} />
                </div>
                <pre>{feedback.referenceDraft}</pre>
                {feedback.sourceFindings.length > 0 ? (
                  <div className="lrn-findings-summary">
                    <strong>{text('Key documented findings')}:</strong>
                    <ul>
                      {feedback.sourceFindings.map((finding) => (
                        <li key={finding}>{finding}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="lrn-attribution-box">
                <strong>{text('Image source & license (shown after submission)')}</strong>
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
    </main>
  );
}
