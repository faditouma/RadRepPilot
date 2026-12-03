import { describe, expect, it } from 'vitest';
import rawCases from './xrayCases.json';
import { answerIssues, evaluateCaseAnswers, generateReport, type QuizCase } from './quizEngine';

const cases = rawCases as unknown as QuizCase[];

const fixtureCase: QuizCase = {
  id: 'software-only',
  version: 1,
  title: 'QA',
  modality: 'X-ray',
  bodySystem: 'QA',
  difficulty: 'QA',
  minutes: 1,
  context: 'Provided history',
  contextProvenance: 'fixture',
  creditLimitation: '',
  assessmentEligible: false,
  hints: [],
  assets: [],
  questions: [
    {
      id: 'finding',
      label: 'Observation',
      section: 'findings',
      kind: 'select',
      options: [
        { id: 'present', label: 'Present', sentence: 'QA finding present.' },
        { id: 'none', label: 'Absent', sentence: 'QA finding absent.' },
      ],
    },
  ],
  conflicts: [
    {
      when: { finding: 'none', impression: 'positive' },
      message: 'Incompatible selections',
    },
  ],
  rubric: [
    {
      id: 'r1',
      title: 'Primary finding',
      expected: { finding: ['present'] },
      explanation: 'Expected present finding.',
    },
  ],
  referenceDraft: 'Reference draft',
  sourceDiagnosis: 'QA diagnosis',
  sourceFindings: ['QA finding'],
};

describe('client-side X-ray quiz engine', () => {
  it('does not insert normal findings for unassessed answers', () => {
    const report = generateReport(fixtureCase, {});
    expect(report).toContain('Provided history');
    expect(report).not.toContain('FINDINGS');
    expect(report).not.toContain('absent');
  });

  it('reports the selected answer without correcting it', () => {
    expect(generateReport(fixtureCase, { finding: 'none' })).toContain('QA finding absent');
  });

  it('flags inconsistent answers without revealing an answer key', () => {
    expect(answerIssues(fixtureCase, { finding: 'none', impression: 'positive' })).toContain('Incompatible selections');
  });

  it('evaluates rubric alignment client-side and loads all verified X-ray cases with valid image URLs', () => {
    const result = evaluateCaseAnswers(fixtureCase, { finding: 'present' });
    expect(result.alignedCount).toBe(1);
    expect(result.items[0].status).toBe('aligned');

    expect(cases.length).toBeGreaterThanOrEqual(3);
    for (const study of cases) {
      expect(study.assets.length).toBeGreaterThan(0);
      expect(study.questions.length).toBeGreaterThan(0);
      expect(study.rubric.length).toBeGreaterThan(0);
      for (const asset of study.assets) {
        expect(asset.imageUrl).toMatch(/^https:\/\/upload\.wikimedia\.org\//);
        expect(asset.license.name).toBeTruthy();
        expect(asset.sourceUrl).toMatch(/^https:\/\//);
      }
    }
  });
});
