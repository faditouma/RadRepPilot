import { describe, expect, it } from 'vitest';
import { appropriatenessTopics } from './index';

describe('ACR Appropriateness dataset quality gates', () => {
  it('loads the normalized ACR topic catalog with clean, non-contaminated procedures', () => {
    expect(appropriatenessTopics.length).toBeGreaterThanOrEqual(250);

    for (const topic of appropriatenessTopics) {
      expect(topic.sourceUrl).toMatch(/^https:\/\/(acsearch|www)\.acr\.org\//);

      for (const variant of topic.variants) {
        expect(variant.imagingOptions.length).toBeGreaterThan(0);

        for (const option of variant.imagingOptions) {
          expect(option.procedure.length).toBeLessThanOrEqual(140);
          expect(option.procedure.toLowerCase()).not.toContain('panel members');
          expect(option.procedure.toLowerCase()).not.toContain('summary of literature');
          expect([
            'Usually Appropriate',
            'May Be Appropriate',
            'May Be Appropriate (Disagreement)',
            'Usually Not Appropriate',
          ]).toContain(option.appropriatenessCategory);
          expect(['O', '☢', '☢☢', '☢☢☢', '☢☢☢☢', '☢☢☢☢☢', 'Varies']).toContain(option.radiationLevel);
        }
      }
    }
  });

  it('orders Usually Appropriate options before Usually Not Appropriate options within each scenario', () => {
    const rank = {
      'Usually Appropriate': 0,
      'May Be Appropriate': 1,
      'May Be Appropriate (Disagreement)': 2,
      'Usually Not Appropriate': 3,
    } as const;

    for (const topic of appropriatenessTopics) {
      if (topic.reviewStatus === 'manually_curated') continue;
      for (const variant of topic.variants) {
        for (let i = 1; i < variant.imagingOptions.length; i += 1) {
          const prev = rank[variant.imagingOptions[i - 1].appropriatenessCategory];
          const curr = rank[variant.imagingOptions[i].appropriatenessCategory];
          expect(prev).toBeLessThanOrEqual(curr);
        }
      }
    }
  });
});
