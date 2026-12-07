import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import rawCases from './xrayCases.json';
import { answerIssues, evaluateCaseAnswers, generateReport, type QuizCase } from './quizEngine';
import { visualGuides } from '../v2/visualGuidesData';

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

  it('evaluates rubric alignment client-side and loads all 35 verified multi-modality cases with valid URLs, stacks, and visual guides', () => {
    const result = evaluateCaseAnswers(fixtureCase, { finding: 'present' });
    expect(result.alignedCount).toBe(1);
    expect(result.items[0].status).toBe('aligned');

    expect(cases.length).toBeGreaterThanOrEqual(35);

    const modalities = new Set(cases.map((c) => c.modality));
    expect(modalities.has('CT')).toBe(true);
    expect(modalities.has('MRI')).toBe(true);
    expect(modalities.has('Ultrasound')).toBe(true);
    expect(modalities.has('X-ray')).toBe(true);

    const ctPe = cases.find((c) => c.id === 'ct-001');
    expect(ctPe?.assets[0]?.slices?.length ?? 0).toBeGreaterThanOrEqual(20);

    const mriMultiSeq = cases.find((c) => c.id === 'mri-003');
    expect(mriMultiSeq?.assets.length ?? 0).toBeGreaterThanOrEqual(2);
    expect(mriMultiSeq?.assets[0]?.slices?.length ?? 0).toBeGreaterThanOrEqual(20);
    expect(mriMultiSeq?.assets[1]?.slices?.length ?? 0).toBeGreaterThanOrEqual(20);

    const guideIds = new Set(visualGuides.map((g) => g.id));
    expect(visualGuides.length).toBe(12);

    const guidesWithImages = visualGuides.filter((g) => Boolean(g.illustrationSrc));
    expect(guidesWithImages.length).toBeGreaterThanOrEqual(9);
    for (const g of guidesWithImages) {
      const diskPath = path.resolve(process.cwd(), 'public', g.illustrationSrc!.replace(/^\.\//, ''));
      expect(fs.existsSync(diskPath)).toBe(true);
    }

    for (const study of cases) {
      expect(study.assets.length).toBeGreaterThan(0);
      expect(study.questions.length).toBeGreaterThan(0);
      expect(study.rubric.length).toBeGreaterThan(0);
      expect(study.visualGuideId).toBeTruthy();
      expect(guideIds.has(study.visualGuideId!)).toBe(true);
      for (const asset of study.assets) {
        expect(asset.imageUrl).toMatch(/^https:\/\/upload\.wikimedia\.org\//);
        expect(asset.license.name).toBeTruthy();
        expect(asset.sourceUrl).toMatch(/^https:\/\//);
        if (asset.slices) {
          expect(asset.slices.length).toBeGreaterThan(1);
          for (const sliceUrl of asset.slices) {
            expect(sliceUrl).toMatch(/^https:\/\/upload\.wikimedia\.org\//);
          }
        }
      }
    }
  });
});
