import { useEffect, useMemo, useRef, useState } from 'react';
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
import {
  evaluateNightFloatShift,
  getBlindedQuestionLabel,
  getBlindedWorklistHint,
  getBlindedWorklistTitle,
  getNightFloatItem,
  loadNightFloatProgress,
  NIGHT_FLOAT_WORKLIST,
  resetNightFloatProgress,
  saveNightFloatAttempt,
  type NightFloatShiftAttempt,
} from './nightFloatEngine';
import { getCaseTeachingCallout } from './caseTeachingMeta';
import { evaluateReportCraft } from './reportCraftCoach';
import { getLocalizedCaseTitle, translateCaseText, translateReportBlock } from './caseFrench';
import { RadiographViewer } from './RadiographViewer';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { useI18n } from '../i18n/I18nContext';
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  CompassIcon,
  LayersIcon,
  ScanIcon,
  ShieldCheckIcon,
} from '../v2/V2Icons';
import { visualGuides, type VisualGuide } from '../v2/visualGuidesData';
import { getLocalizedVisualGuide } from '../v2/visualGuidesFr';
import { VisualGuideCard } from '../v2/VisualGuideCard';
import { exportVisualGuidePng } from '../v2/exportGuideCardPng';
import './learning.css';

const cases = rawCases as unknown as QuizCase[];
const caseById = new Map(cases.map((c) => [c.id, c]));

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
  'xr-005': { label: 'Check imaging guidance: Acute Nonlocalized Abdominal Pain', topicId: 'acute-nonlocalized-abdominal-pain' },
  'xr-006': { label: 'Check imaging guidance: Suspected Small-Bowel Obstruction', topicId: 'suspected-small-bowel-obstruction' },
  'xr-007': { label: 'Check imaging guidance: Acute Hip Pain', topicId: 'acute-hip-pain' },
  'xr-008': {
    label: 'Check imaging guidance: Suspected & Known Heart Failure',
    topicId: 'suspected-and-known-heart-failure',
  },
};

type StudioMode = 'library' | 'night-float';

export function CasePracticePage() {
  const { clinicalText, language, text } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const viewerAnchorRef = useRef<HTMLDivElement>(null);
  const requestedCaseId = searchParams.get('case');
  const requestedMode = searchParams.get('mode');

  const [studioMode, setStudioMode] = useState<StudioMode>(() =>
    requestedMode === 'night-float' ? 'night-float' : 'library',
  );
  const [modalityFilter, setModalityFilter] = useState<string>('All');
  const [bodyFilter, setBodyFilter] = useState<string>('All');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => {
    if (requestedMode === 'night-float') return NIGHT_FLOAT_WORKLIST[0].caseId;
    if (requestedCaseId && caseById.has(requestedCaseId)) {
      return requestedCaseId;
    }
    return cases[0]?.id ?? '';
  });
  const [progress, setProgress] = useState<Record<string, StoredCaseAttempt>>(() => loadCaseProgress());
  const [nightFloatProgress, setNightFloatProgress] = useState<Record<string, NightFloatShiftAttempt>>(() =>
    loadNightFloatProgress(),
  );
  const [answers, setAnswers] = useState<Answers>({});
  const [reportDraft, setReportDraft] = useState('');
  const [reportEdited, setReportEdited] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<QuizFeedbackResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [modalGuide, setModalGuide] = useState<VisualGuide | null>(null);
  const [roundsMode, setRoundsMode] = useState(false);
  const [roundsRevealTeaching, setRoundsRevealTeaching] = useState(false);
  const [jumpRequest, setJumpRequest] = useState<{ sliceIndex: number; nonce: number } | null>(null);

  useEffect(() => {
    if (requestedMode === 'night-float') {
      setStudioMode('night-float');
      if (!NIGHT_FLOAT_WORKLIST.some((w) => w.caseId === selectedCaseId)) {
        setSelectedCaseId(NIGHT_FLOAT_WORKLIST[0].caseId);
      }
      return;
    }
    if (requestedCaseId && caseById.has(requestedCaseId)) {
      setStudioMode('library');
      setModalityFilter('All');
      setBodyFilter('All');
      setSelectedCaseId(requestedCaseId);
    }
  }, [requestedCaseId, requestedMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (modalGuide) setModalGuide(null);
        else if (roundsMode) setRoundsMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalGuide, roundsMode]);

  const modalities = useMemo(
    () => ['All', ...Array.from(new Set(cases.map((c) => c.modality)))],
    [],
  );

  const bodySystems = useMemo(
    () => ['All', ...Array.from(new Set(cases.map((c) => c.bodySystem)))],
    [],
  );

  const nightFloatCases = useMemo(
    () =>
      NIGHT_FLOAT_WORKLIST.map((item) => caseById.get(item.caseId)).filter(
        (c): c is QuizCase => Boolean(c),
      ),
    [],
  );

  const visibleCases = useMemo(() => {
    if (studioMode === 'night-float') return nightFloatCases;
    return cases.filter((c) => {
      const matchesMod = modalityFilter === 'All' || c.modality === modalityFilter;
      const matchesSys = bodyFilter === 'All' || c.bodySystem === bodyFilter;
      return matchesMod && matchesSys;
    });
  }, [bodyFilter, modalityFilter, nightFloatCases, studioMode]);

  const activeCase = useMemo(
    () => visibleCases.find((item) => item.id === selectedCaseId) ?? visibleCases[0] ?? cases[0],
    [selectedCaseId, visibleCases],
  );

  const activeWorklistItem = useMemo(
    () => (studioMode === 'night-float' && activeCase ? getNightFloatItem(activeCase.id) : undefined),
    [activeCase, studioMode],
  );

  const nightFloatScorecard = useMemo(
    () => evaluateNightFloatShift(nightFloatProgress, cases),
    [nightFloatProgress],
  );

  const blindedIndication =
    studioMode === 'night-float' && activeWorklistItem && !feedback
      ? getBlindedWorklistHint(activeWorklistItem, language)
      : undefined;

  // Sync saved state when switching active case OR mode
  useEffect(() => {
    if (!activeCase) return;
    const saved =
      studioMode === 'night-float' ? nightFloatProgress[activeCase.id] : progress[activeCase.id];
    const worklistItem = studioMode === 'night-float' ? getNightFloatItem(activeCase.id) : undefined;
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
      const initialInd = worklistItem ? getBlindedWorklistHint(worklistItem, language) : undefined;
      setReportDraft(translateReportBlock(generateReport(activeCase, {}, initialInd), language, clinicalText));
      setReportEdited(false);
      setFeedback(null);
    }
    setHintsShown(0);
    setErrorMessage('');
    setRoundsRevealTeaching(false);
    setJumpRequest(null);
  }, [activeCase?.id, studioMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!activeCase || reportEdited) return;
    setReportDraft(
      translateReportBlock(generateReport(activeCase, answers, blindedIndication), language, clinicalText),
    );
  }, [activeCase, answers, blindedIndication, clinicalText, language, reportEdited]);

  const linkedGuide = useMemo(
    () => (activeCase?.visualGuideId ? visualGuides.find((g) => g.id === activeCase.visualGuideId) ?? null : null),
    [activeCase],
  );

  const activeSliceCount = activeCase?.assets[0]?.slices?.length ?? 0;

  const teachingCallout = useMemo(
    () => (activeCase ? getCaseTeachingCallout(activeCase.id, language, activeSliceCount) : null),
    [activeCase, activeSliceCount, language],
  );

  const reportCraft = useMemo(
    () => (activeCase && feedback ? evaluateReportCraft(activeCase, reportDraft, language) : null),
    [activeCase, feedback, language, reportDraft],
  );

  if (!activeCase) {
    return null;
  }

  const issues = answerIssues(activeCase, answers);
  const acrBridge = CASE_TO_ACR_TOPIC[activeCase.id];
  const isBlindedActive = studioMode === 'night-float' && !feedback;
  const displayTitle =
    activeWorklistItem && isBlindedActive
      ? getBlindedWorklistTitle(activeWorklistItem, language)
      : getLocalizedCaseTitle(activeCase.id, activeCase.title, language);
  const canRevealTeaching = Boolean(feedback) || (roundsMode && roundsRevealTeaching && !isBlindedActive);

  const activeIndex = visibleCases.findIndex((c) => c.id === activeCase.id);
  const caseText = (str: string) => translateCaseText(str, language, clinicalText);

  function switchStudioMode(nextMode: StudioMode) {
    setStudioMode(nextMode);
    setRoundsMode(false);
    if (nextMode === 'night-float') {
      const firstUnsigned =
        NIGHT_FLOAT_WORKLIST.find((item) => !nightFloatProgress[item.caseId]) ?? NIGHT_FLOAT_WORKLIST[0];
      setSelectedCaseId(firstUnsigned.caseId);
      setSearchParams({ mode: 'night-float' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  function stepActiveCase(delta: number) {
    if (visibleCases.length <= 1) return;
    const nextIdx = (activeIndex + delta + visibleCases.length) % visibleCases.length;
    setSelectedCaseId(visibleCases[nextIdx].id);
  }

  function triggerJumpToKeySlice(targetIndex: number) {
    setJumpRequest({ sliceIndex: targetIndex, nonce: Date.now() });
    viewerAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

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
      setErrorMessage(caseText(issues[0]));
      return;
    }

    try {
      const result = evaluateCaseAnswers(activeCase, answers);
      setFeedback(result);
      setErrorMessage('');

      if (studioMode === 'night-float') {
        const updatedShift = saveNightFloatAttempt({
          caseId: activeCase.id,
          answers,
          editedReport: reportDraft,
          submittedAt: new Date().toISOString(),
        });
        setNightFloatProgress(updatedShift);
      } else {
        const updated = saveCaseAttempt({
          caseId: activeCase.id,
          answers,
          editedReport: reportDraft,
          submittedAt: new Date().toISOString(),
          alignedCount: result.alignedCount,
          totalCount: result.totalCount,
        });
        setProgress(updated);
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? caseText(err.message) : text('Unable to evaluate answers.'));
    }
  }

  function handleResetCase() {
    if (studioMode === 'night-float') {
      const next = { ...nightFloatProgress };
      delete next[activeCase.id];
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('radreppilot:night-float-v1', JSON.stringify(next));
      }
      setNightFloatProgress(next);
    } else {
      const updated = clearCaseAttempt(activeCase.id);
      setProgress(updated);
    }
    setAnswers({});
    const resetInd =
      studioMode === 'night-float' && activeWorklistItem
        ? getBlindedWorklistHint(activeWorklistItem, language)
        : undefined;
    setReportDraft(translateReportBlock(generateReport(activeCase, {}, resetInd), language, clinicalText));
    setReportEdited(false);
    setFeedback(null);
    setHintsShown(0);
    setErrorMessage('');
  }

  function handleResetNightFloatShift() {
    const empty = resetNightFloatProgress();
    setNightFloatProgress(empty);
    setSelectedCaseId(NIGHT_FLOAT_WORKLIST[0].caseId);
    setAnswers({});
    const firstCase = caseById.get(NIGHT_FLOAT_WORKLIST[0].caseId);
    if (firstCase) {
      const firstInd = getBlindedWorklistHint(NIGHT_FLOAT_WORKLIST[0], language);
      setReportDraft(translateReportBlock(generateReport(firstCase, {}, firstInd), language, clinicalText));
    }
    setReportEdited(false);
    setFeedback(null);
    setErrorMessage('');
  }

  const nextUnsignedNightFloat =
    studioMode === 'night-float'
      ? NIGHT_FLOAT_WORKLIST.find((w) => !nightFloatProgress[w.caseId] && w.caseId !== activeCase.id)
      : undefined;

  return (
    <main className={`lrn-page ${roundsMode ? 'rounds-active' : ''}`}>
      {!roundsMode ? (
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
          <div className="lrn-head-actions">
            <div className="v2-segmented" role="tablist" aria-label={text('Case Studio mode')}>
              <button
                aria-selected={studioMode === 'library'}
                className={studioMode === 'library' ? 'active' : ''}
                onClick={() => switchStudioMode('library')}
                role="tab"
                type="button"
              >
                {text('Case Library')} ({cases.length})
              </button>
              <button
                aria-selected={studioMode === 'night-float'}
                className={studioMode === 'night-float' ? 'active' : ''}
                onClick={() => switchStudioMode('night-float')}
                role="tab"
                type="button"
              >
                {text('Night-Float Call Simulator')} ({nightFloatScorecard.completedCount}/5)
              </button>
            </div>
            <button
              className="v2-disclosure-btn lrn-rounds-trigger"
              onClick={() => setRoundsMode(true)}
              type="button"
            >
              {text('Rounds View')}
            </button>
            <Link className="v2-acr-link" to="/guides">
              <LayersIcon size={14} />
              {text('All Visual Guides')} →
            </Link>
          </div>
        </header>
      ) : (
        <div className="lrn-rounds-banner" role="region" aria-label={text('Rounds View controls')}>
          <div className="lrn-rounds-banner-left">
            <span className="lrn-rounds-pill">{text('Demo / Rounds View')}</span>
            <strong>{displayTitle}</strong>
            <span className="lrn-rounds-vignette">
              {activeWorklistItem && isBlindedActive
                ? getBlindedWorklistHint(activeWorklistItem, language)
                : caseText(activeCase.context)}
            </span>
          </div>
          <div className="lrn-rounds-banner-actions">
            <button onClick={() => stepActiveCase(-1)} type="button">
              ← {text('Prev')}
            </button>
            <button onClick={() => stepActiveCase(1)} type="button">
              {text('Next')} →
            </button>
            {!isBlindedActive && teachingCallout ? (
              <button
                className={roundsRevealTeaching ? 'active' : ''}
                onClick={() => setRoundsRevealTeaching((v) => !v)}
                type="button"
              >
                {roundsRevealTeaching ? text('Hide Teaching Key') : text('Reveal Teaching Key')}
              </button>
            ) : null}
            <button className="primary-exit" onClick={() => setRoundsMode(false)} type="button">
              {text('Exit Rounds View')}
            </button>
          </div>
        </div>
      )}

      {/* Night-Float Call Simulator Banner & Scorecard */}
      {!roundsMode && studioMode === 'night-float' ? (
        <section className="lrn-nf-shell" aria-label={text('Night-Float Call Simulator')}>
          <div className="lrn-nf-header">
            <div>
              <span className="lrn-nf-eyebrow">
                <ShieldCheckIcon size={13} />
                {text('Blinded On-Call Worklist · 5 Mixed Cases')}
              </span>
              <h2>{text('Night-Float Call Simulator')}</h2>
              <p>
                {text(
                  'Diagnosis labels are blinded. Mixes can’t-miss emergencies, true-normal controls, and a satisfaction-of-search trap to evaluate real on-call judgment.',
                )}
              </p>
            </div>
            <div className="lrn-nf-header-actions">
              <span className="lrn-nf-progress-pill">
                {nightFloatScorecard.completedCount} / {nightFloatScorecard.totalCases} {text('Signed')}
              </span>
              <button className="v2-disclosure-btn" onClick={handleResetNightFloatShift} type="button">
                {text('Reset Shift')}
              </button>
            </div>
          </div>

          <div className="lrn-nf-metrics">
            <article className="lrn-nf-metric">
              <span className="v2-group-label">{text('Can’t-Miss Sensitivity')}</span>
              <strong>
                {nightFloatScorecard.sensitivity.caught} / {nightFloatScorecard.sensitivity.total}
                {nightFloatScorecard.sensitivity.percent !== null
                  ? ` (${nightFloatScorecard.sensitivity.percent}%)`
                  : ''}
              </strong>
              <small>{text('Critical emergencies caught on blinded read')}</small>
            </article>

            <article className="lrn-nf-metric">
              <span className="v2-group-label">{text('Specificity / No-Overcall')}</span>
              <strong>
                {nightFloatScorecard.specificity.correctNormals} / {nightFloatScorecard.specificity.total}
                {nightFloatScorecard.specificity.percent !== null
                  ? ` (${nightFloatScorecard.specificity.percent}%)`
                  : ''}
              </strong>
              <small>{text('True-normal controls called normal cleanly')}</small>
            </article>

            <article className={`lrn-nf-metric sos-${nightFloatScorecard.satisfactionOfSearch.status}`}>
              <span className="v2-group-label">{text('Satisfaction-of-Search Catch')}</span>
              <strong>
                {nightFloatScorecard.satisfactionOfSearch.status === 'caught'
                  ? text('Caught (1/1)')
                  : nightFloatScorecard.satisfactionOfSearch.status === 'missed'
                    ? text('Missed (0/1)')
                    : text('Pending')}
              </strong>
              <small>
                {language === 'fr'
                  ? nightFloatScorecard.satisfactionOfSearch.summaryFr
                  : nightFloatScorecard.satisfactionOfSearch.summaryEn}
              </small>
            </article>
          </div>

          <div className={`lrn-nf-debrief ${nightFloatScorecard.allSigned ? 'complete' : ''}`}>
            <strong>{nightFloatScorecard.allSigned ? text('Shift Debrief') : text('Shift Status')}:</strong>{' '}
            <span>{language === 'fr' ? nightFloatScorecard.debriefFr : nightFloatScorecard.debriefEn}</span>
          </div>

          <div className="lrn-nf-worklist" role="list" aria-label={text('Blinded Night-Float worklist')}>
            {NIGHT_FLOAT_WORKLIST.map((item) => {
              const isSelected = item.caseId === activeCase.id;
              const signedAttempt = nightFloatProgress[item.caseId];
              const signed = Boolean(signedAttempt);
              const study = caseById.get(item.caseId);
              const sliceCount = study?.assets[0]?.slices?.length ?? 0;
              let signedLabel = text('Pending');
              if (signed && signedAttempt) {
                if (item.category === 'emergency') {
                  signedLabel = item.isPrimaryCaught?.(signedAttempt.answers) ? text('Caught') : text('Missed');
                } else {
                  signedLabel = item.isNormalPreserved?.(signedAttempt.answers)
                    ? text('Normal ✓')
                    : text('Overcalled');
                }
              }
              return (
                <button
                  className={`lrn-nf-row ${isSelected ? 'active' : ''} ${signed ? 'signed' : ''}`}
                  key={item.caseId}
                  onClick={() => setSelectedCaseId(item.caseId)}
                  type="button"
                >
                  <div className="lrn-nf-row-top">
                    <span className={`lrn-priority-tag ${item.priority.toLowerCase()}`}>{item.priority}</span>
                    <span className={`lrn-status-pill ${signed ? 'done' : ''}`}>{signedLabel}</span>
                  </div>
                  <strong>{getBlindedWorklistTitle(item, language)}</strong>
                  <small>{getBlindedWorklistHint(item, language)}</small>
                  <span className="lrn-nf-meta">
                    {sliceCount > 1 ? `${sliceCount} ${text('slices')}` : text('2-view radiograph')}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Standard Library Filters & Case Strip */}
      {!roundsMode && studioMode === 'library' ? (
        <>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.65rem',
            }}
          >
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
        </>
      ) : null}

      <div className={`lrn-workspace ${roundsMode ? 'rounds-mode' : ''}`}>
        <section className="lrn-viewer-column" ref={viewerAnchorRef}>
          <RadiographViewer
            blindedTitle={isBlindedActive ? displayTitle : undefined}
            canRevealTeaching={canRevealTeaching}
            jumpRequest={jumpRequest}
            onToggleRoundsMode={() => setRoundsMode((v) => !v)}
            roundsMode={roundsMode}
            study={activeCase}
            teachingCallout={teachingCallout}
          />

          {!roundsMode ? (
            <>
              <div className="lrn-context-card">
                <div className="lrn-panel-head">
                  <span className="v2-group-label" style={{ margin: 0 }}>
                    {isBlindedActive ? text('Blinded On-Call Order') : text('Clinical vignette')}
                  </span>
                  {isBlindedActive ? (
                    <span className="lrn-status-pill">{text('Diagnosis blinded until signed')}</span>
                  ) : null}
                </div>
                <h2>{displayTitle}</h2>
                <p>
                  {activeWorklistItem && isBlindedActive
                    ? getBlindedWorklistHint(activeWorklistItem, language)
                    : caseText(activeCase.context)}
                </p>
              </div>

              {!isBlindedActive && activeCase.hints.length > 0 ? (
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
                        <li key={hint}>{caseText(hint)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="lrn-muted">{text('Commit your own read first, or reveal hints one step at a time.')}</p>
                  )}
                </div>
              ) : null}
            </>
          ) : null}
        </section>

        {!roundsMode ? (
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
                        <span className="lrn-q-num">{index + 1}.</span>{' '}
                        {isBlindedActive
                          ? getBlindedQuestionLabel(activeWorklistItem, q.id, caseText(q.label), language)
                          : caseText(q.label)}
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
                              <span>{caseText(opt.label)}</span>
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
                        setReportDraft(
                          translateReportBlock(
                            generateReport(activeCase, answers, blindedIndication),
                            language,
                            clinicalText,
                          ),
                        );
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
                  {studioMode === 'night-float'
                    ? feedback
                      ? text('Update Signed Read')
                      : text('Sign Blinded Read & Reveal Attending Review')
                    : feedback
                      ? text('Update Attending Review')
                      : text('Submit & Compare with Attending Review')}
                </button>
                {issues.length > 0 && !errorMessage ? <small className="lrn-muted">{caseText(issues[0])}</small> : null}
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
                  <span className="lrn-status-pill">{caseText(feedback.sourceDiagnosis)}</span>
                </div>

                {/* Quick Jump to Key Slice + Next Night-Float Case bar */}
                {teachingCallout?.keySliceIndex !== undefined || nextUnsignedNightFloat ? (
                  <div className="lrn-post-actions">
                    {teachingCallout?.keySliceIndex !== undefined ? (
                      <button
                        className="v2-acr-link"
                        onClick={() => triggerJumpToKeySlice(teachingCallout.keySliceIndex!)}
                        type="button"
                      >
                        ★ {text('Jump to Key Slice')} ({teachingCallout.keySliceIndex + 1}/{activeSliceCount})
                        {teachingCallout.keySliceLabel ? ` · ${teachingCallout.keySliceLabel}` : ''}
                      </button>
                    ) : null}
                    {teachingCallout?.secondarySliceIndex !== undefined ? (
                      <button
                        className="v2-disclosure-btn"
                        onClick={() => triggerJumpToKeySlice(teachingCallout.secondarySliceIndex!)}
                        type="button"
                      >
                        ◆ {teachingCallout.secondarySliceLabel} ({teachingCallout.secondarySliceIndex + 1}/{activeSliceCount})
                      </button>
                    ) : null}
                    {nextUnsignedNightFloat ? (
                      <button
                        className="primary-button"
                        onClick={() => setSelectedCaseId(nextUnsignedNightFloat.caseId)}
                        type="button"
                      >
                        {text('Next Blinded Case')} ({getBlindedWorklistTitle(nextUnsignedNightFloat, language)}) →
                      </button>
                    ) : null}
                  </div>
                ) : null}

                {feedback.criticalErrors.length > 0 ? (
                  <div className="lrn-alert critical" role="alert">
                    <strong>{text('Critical / Can’t-Miss Learning Point')}:</strong>
                    <ul>
                      {feedback.criticalErrors.map((err) => (
                        <li key={err.message}>{caseText(err.message)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Deterministic Report Craft & Communication Coach */}
                {reportCraft ? (
                  <div className="lrn-coach-card" aria-label={text('Report Craft & Communication Coach')}>
                    <div className="lrn-panel-head">
                      <div>
                        <span className="v2-group-label" style={{ marginBottom: 2 }}>
                          {text('Deterministic Communication Audit')}
                        </span>
                        <h3>{text('Report Craft & Communication Coach')}</h3>
                      </div>
                      <span
                        className={`lrn-status-pill ${
                          reportCraft.passedCount === reportCraft.applicableCount ? 'done' : ''
                        }`}
                      >
                        {reportCraft.passedCount} / {reportCraft.applicableCount} {text('criteria met')}
                      </span>
                    </div>

                    <div className="lrn-coach-grid">
                      {reportCraft.checks.map((check) => (
                        <article className={`lrn-coach-item status-${check.status}`} key={check.id}>
                          <div className="lrn-coach-item-top">
                            <span className="lrn-coach-icon" aria-hidden="true">
                              {check.status === 'pass' ? (
                                <CheckCircleIcon size={15} />
                              ) : check.status === 'improve' ? (
                                <AlertTriangleIcon size={15} />
                              ) : (
                                <ShieldCheckIcon size={15} />
                              )}
                            </span>
                            <strong>{check.title}</strong>
                            <span className={`lrn-coach-badge ${check.status}`}>
                              {check.status === 'pass'
                                ? text('Pass')
                                : check.status === 'improve'
                                  ? text('Refine')
                                  : text('N/A')}
                            </span>
                          </div>
                          <p>{check.detail}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : null}

                {teachingCallout?.canadianPearl ? (
                  <div className="lrn-pearl-callout">
                    <span className="v2-group-label" style={{ marginBottom: 2 }}>
                      {text('Canadian Clinical Pearl')}
                    </span>
                    <p>{teachingCallout.canadianPearl}</p>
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
                    <pre>{translateReportBlock(feedback.referenceDraft, language, clinicalText)}</pre>
                  </div>
                </div>

                <div className="lrn-rubric-list">
                  {feedback.items.map((item) => (
                    <article className={`lrn-rubric-item ${item.status}`} key={item.id}>
                      <div className="lrn-rubric-top">
                        <strong>{caseText(item.title)}</strong>
                        <span className={`lrn-rubric-badge ${item.status}`}>
                          {item.status === 'aligned'
                            ? text('Aligned')
                            : item.status === 'uncertain'
                              ? text('Uncertain')
                              : text('Review')}
                        </span>
                      </div>
                      <p>{caseText(item.explanation)}</p>
                      {item.wording ? (
                        <p className="lrn-muted">
                          <em>{caseText(item.wording)}</em>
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
        ) : null}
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
                  onClick={() => exportVisualGuidePng(getLocalizedVisualGuide(modalGuide, language), language)}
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
