import { describe, expect, it } from 'vitest';
import rawCases from './xrayCases.json';
import { evaluateCaseAnswers, generateReport, type Answers, type QuizCase } from './quizEngine';
import {
  evaluateNightFloatShift,
  getBlindedQuestionLabel,
  getBlindedWorklistHint,
  getBlindedWorklistTitle,
  NIGHT_FLOAT_WORKLIST,
} from './nightFloatEngine';
import { getCaseTeachingCallout } from './caseTeachingMeta';
import { evaluateReportCraft } from './reportCraftCoach';
import { translateCaseText } from './caseFrench';
import { translateClinicalDisplayText } from '../i18n/clinicalFrench';
import { publicCalculatorRegistry } from '../data/calculatorRegistry';
import { localizeCalculatorResult, translateCalculatorText } from '../v2/calculatorFrench';
import { visualGuides } from '../v2/visualGuidesData';

const cases = rawCases as unknown as QuizCase[];
const caseById = new Map(cases.map((c) => [c.id, c]));

describe('Case Studio data integrity & clinical depth engines', () => {
  it('validates all 35 cases have consistent rubric keys, conflict keys, criticalError messages, and achievable 100% alignment', () => {
    expect(cases.length).toBe(35);

    for (const c of cases) {
      const qMap = new Map(c.questions.map((q) => [q.id, new Set(q.options.map((o) => o.id))]));
      const idealAnswers: Answers = {};

      for (const r of c.rubric) {
        for (const [k, vals] of Object.entries(r.expected || {})) {
          expect(qMap.has(k), `Rubric key ${k} missing on ${c.id}/${r.id}`).toBe(true);
          if (Array.isArray(vals)) {
            for (const v of vals) {
              expect(qMap.get(k)?.has(v), `Rubric value ${v} missing on ${c.id}/${k}`).toBe(true);
            }
            const q = c.questions.find((item) => item.id === k)!;
            if (q.kind === 'checkbox-group') {
              const prev = Array.isArray(idealAnswers[k]) ? (idealAnswers[k] as string[]) : [];
              idealAnswers[k] = Array.from(new Set([...prev, ...vals]));
            } else {
              idealAnswers[k] = vals[0];
            }
          }
        }
      }

      // Fill any non-rubric question with its first option
      for (const q of c.questions) {
        if (!idealAnswers[q.id]) {
          idealAnswers[q.id] = q.kind === 'checkbox-group' ? [q.options[0].id] : q.options[0].id;
        }
      }

      for (const ce of c.criticalErrors ?? []) {
        expect(Boolean(ce.message && ce.message.trim().length > 0), `Empty criticalError message on ${c.id}`).toBe(true);
        for (const [k, v] of Object.entries(ce.when)) {
          expect(qMap.get(k)?.has(v), `Invalid criticalError when ${k}=${v} on ${c.id}`).toBe(true);
        }
      }

      for (const cf of c.conflicts ?? []) {
        for (const [k, v] of Object.entries(cf.when)) {
          expect(qMap.get(k)?.has(v), `Invalid conflict when ${k}=${v} on ${c.id}`).toBe(true);
        }
      }

      const result = evaluateCaseAnswers(c, idealAnswers);
      expect(result.alignedCount, `Ideal answers failed full alignment on ${c.id}`).toBe(result.totalCount);
    }
  });

  it('provides valid in-bounds keySliceIndex and bilingual teaching callouts for all 16 scrollable CT/MRI stacks', () => {
    const stackCases = cases.filter((c) => (c.assets[0]?.slices?.length ?? 0) > 1);
    expect(stackCases.length).toBe(16);

    for (const c of stackCases) {
      const sliceCount = c.assets[0].slices!.length;
      const en = getCaseTeachingCallout(c.id, 'en', sliceCount);
      const fr = getCaseTeachingCallout(c.id, 'fr', sliceCount);

      expect(en, `Missing teaching callout for ${c.id}`).toBeTruthy();
      expect(fr, `Missing FR teaching callout for ${c.id}`).toBeTruthy();
      expect(typeof en!.keySliceIndex).toBe('number');
      expect(en!.keySliceIndex!).toBeGreaterThanOrEqual(0);
      expect(en!.keySliceIndex!).toBeLessThan(sliceCount);
      expect(en!.keyFindings.length).toBeGreaterThan(0);
      expect(fr!.keyFindings.length).toBeGreaterThan(0);
      expect(en!.pitfall.length).toBeGreaterThan(10);
      expect(fr!.pitfall.length).toBeGreaterThan(10);
    }

    // Verify ct-001 lands on true PA bifurcation saddle thrombus slice (index 6 = slice 7/23)
    const ct001Meta = getCaseTeachingCallout('ct-001', 'en', caseById.get('ct-001')!.assets[0].slices!.length);
    expect(ct001Meta?.keySliceIndex).toBe(6);

    // Verify ct-002 primary bookmark lands on RLQ appendix (index 5) and secondary on horseshoe kidney isthmus (index 14)
    const ct002Count = caseById.get('ct-002')!.assets[0].slices!.length;
    const ct002Meta = getCaseTeachingCallout('ct-002', 'en', ct002Count);
    expect(ct002Meta?.keySliceIndex).toBe(5);
    expect(ct002Meta?.secondarySliceIndex).toBe(14);
    expect(ct002Meta!.secondarySliceIndex!).toBeLessThan(ct002Count);
  });

  it('ensures all 12 Visual Guides reference local editorial JPG illustrations', () => {
    expect(visualGuides.length).toBe(12);
    for (const guide of visualGuides) {
      expect(guide.illustrationSrc, `Missing illustrationSrc on ${guide.id}`).toMatch(/^\.\/guides\/.+\.jpg$/);
    }
  });

  it('scores Night-Float Call Simulator sensitivity, specificity, and satisfaction-of-search accurately', () => {
    expect(NIGHT_FLOAT_WORKLIST.length).toBe(5);

    // Blinded labels must not leak diagnosis spoilers AND priority must not correlate 1:1 with emergency vs normal
    const emergencyPriorities = new Set(NIGHT_FLOAT_WORKLIST.filter((i) => i.category === 'emergency').map((i) => i.priority));
    const normalPriorities = new Set(NIGHT_FLOAT_WORKLIST.filter((i) => i.category === 'normal_control').map((i) => i.priority));
    expect(emergencyPriorities.has('STAT') && emergencyPriorities.has('URGENT')).toBe(true);
    expect(normalPriorities.has('STAT') && normalPriorities.has('URGENT')).toBe(true);

    for (const item of NIGHT_FLOAT_WORKLIST) {
      const enTitle = `${getBlindedWorklistTitle(item, 'en')} ${getBlindedWorklistHint(item, 'en')}`.toLowerCase();
      const frTitle = `${getBlindedWorklistTitle(item, 'fr')} ${getBlindedWorklistHint(item, 'fr')}`.toLowerCase();
      expect(enTitle).not.toMatch(/horseshoe|normal control|saddle|volvulus|appendicitis|without overcalling/);
      expect(frTitle).not.toMatch(/fer à cheval|témoin normal|en selle|volvulus|appendicite/);
    }

    // Blinded question prompts must neutralize spoiler stems on ct-011, ct-002, and ct-005
    const ct011Item = NIGHT_FLOAT_WORKLIST.find((i) => i.caseId === 'ct-011')!;
    expect(getBlindedQuestionLabel(ct011Item, 'impression', 'Select disciplined negative Impression:', 'en').toLowerCase()).not.toContain('negative');
    const ct005Item = NIGHT_FLOAT_WORKLIST.find((i) => i.caseId === 'ct-005')!;
    expect(getBlindedQuestionLabel(ct005Item, 'primary_dx', 'What acute large-bowel torsion pattern?', 'en').toLowerCase()).not.toContain('torsion');
    const ct002Item = NIGHT_FLOAT_WORKLIST.find((i) => i.caseId === 'ct-002')!;
    expect(getBlindedQuestionLabel(ct002Item, 'incidental_renal', 'What congenital renal anomaly?', 'en').toLowerCase()).not.toContain('congenital');

    // Empty shift
    const empty = evaluateNightFloatShift({}, cases);
    expect(empty.completedCount).toBe(0);
    expect(empty.allSigned).toBe(false);
    expect(empty.sensitivity.percent).toBeNull();
    expect(empty.specificity.percent).toBeNull();
    expect(empty.satisfactionOfSearch.status).toBe('pending');

    // Perfect shift
    const perfect = evaluateNightFloatShift(
      {
        'ct-001': { caseId: 'ct-001', answers: { pe_status: 'saddle_pe', distribution: 'bilateral_central', communication: 'urgent_pe' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-002': { caseId: 'ct-002', answers: { rlq: 'appendicitis', incidental_renal: 'horseshoe_kidney', impression: 'both' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-011': { caseId: 'ct-011', answers: { overall_call: 'normal_abdomen', negatives_confirm: 'negatives_present', impression: 'normal_imp' }, editedReport: '', submittedAt: '2026-01-01' },
        'xr-003': { caseId: 'xr-003', answers: { views: 'pa_lateral', limits: 'uncalibrated', finding: 'no_injury', impression: 'no_injury' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-005': { caseId: 'ct-005', answers: { primary_dx: 'sigmoid_volvulus', vascular_check: 'check_ischemia', management_impression: 'volvulus_urgent' }, editedReport: '', submittedAt: '2026-01-01' },
      },
      cases,
    );
    expect(perfect.allSigned).toBe(true);
    expect(perfect.sensitivity.caught).toBe(3);
    expect(perfect.sensitivity.percent).toBe(100);
    expect(perfect.specificity.correctNormals).toBe(2);
    expect(perfect.specificity.percent).toBe(100);
    expect(perfect.satisfactionOfSearch.status).toBe('caught');
    // French sensitivity labels must be localized (no English sourceDiagnosis leak)
    expect(perfect.sensitivity.items[0].labelFr).toContain('Embolie pulmonaire en selle');
    expect(perfect.sensitivity.items[0].labelFr).not.toContain('Saddle pulmonary embolism');

    // Mixed shift: missed ct-001 PE, overcalled ct-011 normal, missed horseshoe kidney on ct-002
    const mixed = evaluateNightFloatShift(
      {
        'ct-001': { caseId: 'ct-001', answers: { pe_status: 'none', distribution: 'none', communication: 'normal' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-002': { caseId: 'ct-002', answers: { rlq: 'appendicitis', incidental_renal: 'normal_kidneys', impression: 'appy_only' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-011': { caseId: 'ct-011', answers: { overall_call: 'appendicitis', negatives_confirm: 'limited_none', impression: 'hedged' }, editedReport: '', submittedAt: '2026-01-01' },
        'xr-003': { caseId: 'xr-003', answers: { views: 'pa_lateral', limits: 'uncalibrated', finding: 'no_injury', impression: 'no_injury' }, editedReport: '', submittedAt: '2026-01-01' },
        'ct-005': { caseId: 'ct-005', answers: { primary_dx: 'sigmoid_volvulus', vascular_check: 'check_ischemia', management_impression: 'volvulus_urgent' }, editedReport: '', submittedAt: '2026-01-01' },
      },
      cases,
    );
    expect(mixed.sensitivity.caught).toBe(2);
    expect(mixed.specificity.correctNormals).toBe(1);
    expect(mixed.satisfactionOfSearch.primaryCaught).toBe(true);
    expect(mixed.satisfactionOfSearch.secondaryCaught).toBe(false);
    expect(mixed.satisfactionOfSearch.status).toBe('missed');
  });

  it('audits Report Craft & Communication deterministically in EN and FR', () => {
    const peCase = caseById.get('ct-001')!;
    const normalCase = caseById.get('ct-011')!;

    // Strong urgent EN report
    const strongEn = evaluateReportCraft(
      peCase,
      'FINDINGS:\nLarge saddle pulmonary embolism extending bilaterally. No pleural effusion or pneumothorax.\nIMPRESSION:\n1. Acute central saddle pulmonary embolism with RV/LV strain.\n2. Critical result communicated directly STAT to the ED attending.',
      'en',
    );
    expect(strongEn.passedCount).toBe(4);
    expect(strongEn.applicableCount).toBe(4);
    expect(strongEn.score).toBe(100);

    // Hedged urgent report missing STAT wording and pertinent negatives
    const weakEn = evaluateReportCraft(
      peCase,
      'FINDINGS:\nFilling defect possibly represents thrombus. Cannot exclude artifact. Clinical correlation advised.\nIMPRESSION:\nFilling defect.',
      'en',
    );
    expect(weakEn.checks.find((c) => c.id === 'no-defensive-hedging')?.status).toBe('improve');
    expect(weakEn.checks.find((c) => c.id === 'closed-loop-stat')?.status).toBe('improve');
    expect(weakEn.checks.find((c) => c.id === 'pertinent-negatives')?.status).toBe('improve');

    // Strong French urgent report
    const strongFr = evaluateReportCraft(
      peCase,
      'CONSTATATIONS :\nVolumineuse embolie pulmonaire en selle bilatérale. Absence d’épanchement pleural ou de pneumothorax.\nCONCLUSION :\nEmbolie pulmonaire centrale en selle aiguë. Résultat critique communiqué directement en urgence à l’équipe.',
      'fr',
    );
    expect(strongFr.score).toBe(100);

    // Normal control marks STAT communication as N/A
    const normalEval = evaluateReportCraft(
      normalCase,
      'FINDINGS:\nNormal liver, spleen, pancreas, kidneys, and bowel caliber. No free air or free fluid.\nIMPRESSION:\nNormal CT abdomen and pelvis. No acute intra-abdominal abnormality.',
      'en',
    );
    expect(normalEval.checks.find((c) => c.id === 'closed-loop-stat')?.status).toBe('na');
    expect(normalEval.applicableCount).toBe(3);
    expect(normalEval.passedCount).toBe(3);
    expect(normalEval.score).toBe(100);

    // Negated urgency must NOT falsely pass closed-loop STAT communication
    const negatedUrgency = evaluateReportCraft(
      peCase,
      'FINDINGS:\nNo acute abnormality.\nIMPRESSION:\nNo urgent or emergent finding identified.',
      'en',
    );
    expect(negatedUrgency.checks.find((c) => c.id === 'closed-loop-stat')?.status).toBe('improve');

    // Concise 2-word actionable impression passes; "See above" fails
    const xr001 = caseById.get('xr-001')!;
    expect(
      evaluateReportCraft(xr001, 'FINDINGS:\nRight clavicle fracture.\nIMPRESSION:\nClavicular fracture.', 'en')
        .checks.find((c) => c.id === 'actionable-impression')?.status,
    ).toBe('pass');
    expect(
      evaluateReportCraft(xr001, 'FINDINGS:\nRight clavicle fracture.\nIMPRESSION:\nPlease see findings above.', 'en')
        .checks.find((c) => c.id === 'actionable-impression')?.status,
    ).toBe('improve');

    // Auto-generated correct drafts for ct-001 and ct-010 must not trigger defensive hedging
    const ct001Draft = generateReport(peCase, {
      pe_status: 'saddle_pe',
      distribution: 'bilateral_central',
      communication: 'urgent_pe',
    });
    expect(
      evaluateReportCraft(peCase, ct001Draft, 'en').checks.find((c) => c.id === 'no-defensive-hedging')?.status,
    ).toBe('pass');
  });

  it('provides clean idiomatic French with zero Franglais leaks across all 35 Case Studio cases and all 7 clinical calculators', () => {
    const clinicalFr = (s: string) => translateClinicalDisplayText(s, 'fr');
    const enLeak = /\b(the|with|and|which|what|where|present|showing|findings|scroll|through|check|identify|select|without|is|are|for|this|that|does|not|from|into|should|must|there|how|why)\b/i;

    for (const c of cases) {
      const uiStrings = [
        c.context,
        c.sourceDiagnosis,
        ...c.assets.flatMap((a) => [a.label, a.seriesLabel].filter(Boolean) as string[]),
        ...c.questions.flatMap((q) => [q.label, ...q.options.map((o) => o.label)]),
        ...c.rubric.map((r) => r.title),
        ...(c.criticalErrors ?? []).map((e) => e.message),
      ];
      for (const s of uiStrings) {
        const fr = translateCaseText(s, 'fr', clinicalFr);
        expect(enLeak.test(fr), `English leak in ${c.id}: "${fr}"`).toBe(false);
      }
    }

    expect(publicCalculatorRegistry.length).toBe(7);
    for (const calc of publicCalculatorRegistry) {
      const nameFr = translateCalculatorText(calc.name, 'fr', clinicalFr);
      const descFr = translateCalculatorText(calc.description, 'fr', clinicalFr);
      const raw = calc.compute ? calc.compute(calc.defaultValues ?? {}) : null;
      const loc = localizeCalculatorResult(calc, calc.defaultValues ?? {}, raw, 'fr', clinicalFr);
      expect(enLeak.test(nameFr), `Calc name leak (${calc.id}): "${nameFr}"`).toBe(false);
      expect(enLeak.test(descFr), `Calc desc leak (${calc.id}): "${descFr}"`).toBe(false);
      if (loc) {
        expect(enLeak.test(loc.summary), `Calc summary leak (${calc.id}): "${loc.summary}"`).toBe(false);
        expect(enLeak.test(loc.sentence), `Calc sentence leak (${calc.id}): "${loc.sentence}"`).toBe(false);
      }
    }
  });
});
