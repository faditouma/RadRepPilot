import { buildFullReport } from '../radrep/reportLogic';
import type { ReportSections } from '../radrep/types';

export type Answers = Record<string, string | string[]>;

export interface QuizOption {
  id: string;
  label: string;
  sentence: string;
}

export interface QuizQuestion {
  id: string;
  label: string;
  section: 'technique' | 'findings' | 'impression';
  kind: 'select' | 'checkbox-group';
  options: QuizOption[];
}

export interface QuizAsset {
  path: string;
  imageUrl?: string;
  slices?: string[];
  seriesLabel?: string;
  cropInset?: string;
  label: string;
  attribution: string;
  sourceUrl: string;
  license: { name: string; url: string };
  modifications: string[];
}

export interface QuizRubricItem {
  id: string;
  title: string;
  expected: Record<string, string[] | undefined>;
  wording?: string;
  explanation: string;
  evidence?: string;
  severity?: string;
  provenance?: string;
  assessable?: boolean;
}

export interface QuizCriticalError {
  when: Record<string, string>;
  message: string;
}

export type ReferenceDraftValue =
  | string
  | {
      indication?: string;
      technique?: string;
      findings?: string;
      impression?: string;
    };

export interface QuizCase {
  id: string;
  version: number;
  title: string;
  modality: string;
  bodySystem: string;
  difficulty: string;
  minutes: number;
  context: string;
  contextProvenance: string;
  creditLimitation: string;
  assessmentEligible: boolean;
  questions: QuizQuestion[];
  hints: string[];
  assets: QuizAsset[];
  conflicts: Array<{ when: Record<string, string>; message: string }>;
  rubric: QuizRubricItem[];
  criticalErrors?: QuizCriticalError[];
  referenceDraft: ReferenceDraftValue;
  sourceDiagnosis: string;
  sourceFindings: string[];
  additionalInterpretations?: string;
  clinicalReview?: string | null;
  rubricVersion?: number;
  linkedWorkflowRoute?: string;
  visualGuideId?: string;
}

export interface EvaluatedRubricItem extends QuizRubricItem {
  checks: Array<{
    key: string;
    value: string | string[] | undefined;
    match: boolean;
    uncertain: boolean;
  }>;
  status: 'aligned' | 'uncertain' | 'review';
  unsupported: boolean;
}

export interface QuizFeedbackResult {
  items: EvaluatedRubricItem[];
  criticalErrors: QuizCriticalError[];
  referenceDraft: string;
  sourceDiagnosis: string;
  sourceFindings: string[];
  additionalInterpretations?: string;
  clinicalReview?: string | null;
  status: 'approved' | 'editorial_draft';
  alignedCount: number;
  totalCount: number;
}

export function formatReferenceDraft(draft: ReferenceDraftValue, indication = ''): string {
  if (typeof draft === 'string') return draft;
  return buildFullReport({
    indication: draft.indication ?? indication,
    technique: draft.technique ?? '',
    findings: draft.findings ?? '',
    impression: draft.impression ?? '',
  });
}

export interface StoredCaseAttempt {
  caseId: string;
  answers: Answers;
  editedReport: string;
  submittedAt: string;
  alignedCount: number;
  totalCount: number;
}

const PROGRESS_STORAGE_KEY = 'radreppilot:xray-practice-v1';

export function generateReport(
  study: QuizCase,
  answers: Answers,
  indicationOverride?: string,
): string {
  const sections: ReportSections = {
    indication: indicationOverride ?? study.context,
    technique: '',
    findings: '',
    impression: '',
  };

  for (const q of study.questions) {
    const value = answers[q.id];
    for (const option of q.options) {
      const selected = Array.isArray(value) ? value.includes(option.id) : value === option.id;
      if (selected) {
        sections[q.section] += (sections[q.section] ? '\n' : '') + option.sentence;
      }
    }
  }

  return buildFullReport(sections);
}

export function answerIssues(study: QuizCase, answers: Answers): string[] {
  const issues: string[] = [];

  for (const q of study.questions) {
    const value = answers[q.id];
    if (!value || (Array.isArray(value) && value.length === 0)) {
      issues.push(`Answer “${q.label}”, or choose uncertain/not assessable.`);
    }
    if (
      Array.isArray(value) &&
      value.length > 1 &&
      value.some((v) => ['none', 'uncertain', 'not_assessable'].includes(v))
    ) {
      issues.push('Choose either a positive observation or an exclusive none/uncertain/not assessable answer.');
    }
  }

  for (const rule of study.conflicts || []) {
    if (Object.entries(rule.when).every(([k, v]) => answers[k] === v)) {
      issues.push(rule.message);
    }
  }

  return issues;
}

export function evaluateCaseAnswers(study: QuizCase, answers: Answers): QuizFeedbackResult {
  const issues = answerIssues(study, answers);
  if (issues.length > 0) {
    throw new Error(issues[0]);
  }

  const items: EvaluatedRubricItem[] = study.rubric.map((group) => {
    const checks = Object.entries(group.expected)
      .filter((entry): entry is [string, string[]] => Array.isArray(entry[1]))
      .map(([key, accepted]) => {
        const value = answers[key];
        return {
          key,
          value,
          match: Array.isArray(value)
            ? accepted.every((v) => value.includes(v))
            : typeof value === 'string' && accepted.includes(value),
          uncertain: Array.isArray(value)
            ? value.some((v) => ['uncertain', 'not_assessable'].includes(v))
            : value === 'uncertain' || value === 'not_assessable',
        };
      });

    const status: EvaluatedRubricItem['status'] = checks.every((x) => x.match)
      ? 'aligned'
      : checks.some((x) => x.uncertain)
        ? 'uncertain'
        : 'review';

    return {
      ...group,
      checks,
      status,
      unsupported: checks.some((x) => !x.match && !x.uncertain),
    };
  });

  const criticalErrors = (study.criticalErrors || []).filter((rule) =>
    Object.entries(rule.when).every(([k, v]) => answers[k] === v),
  );

  const alignedCount = items.filter((item) => item.status === 'aligned').length;

  return {
    items,
    criticalErrors,
    referenceDraft: formatReferenceDraft(study.referenceDraft, study.context),
    sourceDiagnosis: study.sourceDiagnosis,
    sourceFindings: study.sourceFindings,
    additionalInterpretations: study.additionalInterpretations,
    clinicalReview: study.clinicalReview,
    status: study.clinicalReview ? 'approved' : 'editorial_draft',
    alignedCount,
    totalCount: items.length,
  };
}

export function loadCaseProgress(): Record<string, StoredCaseAttempt> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, StoredCaseAttempt>) : {};
  } catch {
    return {};
  }
}

export function saveCaseAttempt(attempt: StoredCaseAttempt): Record<string, StoredCaseAttempt> {
  const existing = loadCaseProgress();
  const next = { ...existing, [attempt.caseId]: attempt };
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function clearCaseAttempt(caseId: string): Record<string, StoredCaseAttempt> {
  const existing = loadCaseProgress();
  const next = { ...existing };
  delete next[caseId];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}
