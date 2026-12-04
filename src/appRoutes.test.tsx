// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { Navbar } from './components/layout/Navbar';
import { PublicHome } from './pages/PublicHome';
import { Preferences } from './pages/Preferences';
import { About } from './pages/About';
import { CasePracticePage } from './learning/CasePracticePage';
import { ImagingSelectorPage } from './v2/ImagingSelectorPage';
import { TemplatesHubPage } from './v2/TemplatesHubPage';

let container: HTMLDivElement;
let root: Root;

function mount(ui: React.ReactElement, initialEntries: string[] = ['/']) {
  act(() => {
    root.render(
      <I18nProvider>
        <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
      </I18nProvider>,
    );
  });
}

describe('RadRepPilot v2 open-access routes smoke tests', () => {
  beforeEach(() => {
    (globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    window.localStorage.clear();
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('renders v2 Home and switches cleanly into Canadian French when FR toggle is clicked', () => {
    mount(
      <>
        <Navbar />
        <PublicHome />
      </>,
    );

    const enText = container.textContent ?? '';
    expect(enText).toContain('RadRepPilot');
    expect(enText).toContain('Evidence-Based');
    expect(enText).not.toContain('Zero AI Hallucinations');
    expect(enText).not.toContain('258 ACR topics');
    expect(enText).not.toMatch(/\bLogin\b/);
    expect(enText).not.toMatch(/\bSignup\b/);

    // Verify real radiograph image is rendered in the hero visual
    const heroImg = container.querySelector('img.v2-hv-real-xray') as HTMLImageElement | null;
    expect(heroImg).toBeTruthy();
    expect(heroImg?.getAttribute('src')).toContain('Normal_posteroanterior');

    // Click FR toggle and verify live French translation
    const frBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    expect(frBtn).toBeTruthy();
    act(() => {
      frBtn!.click();
    });

    const frText = container.textContent ?? '';
    expect(frText).toContain('Studio de cas');
    expect(frText).toContain("Sélecteur d'imagerie");
    expect(frText).toContain('Modèles');
    expect(frText).toContain('Gouvernance');
    expect(frText).toContain("Pratique active en radiologie et choix d'imagerie.");
  });

  it('renders 30-Second Imaging Selector without "258 ACR topics" noise, with clinical "Imaging usually not indicated" messaging, and French support', () => {
    mount(
      <>
        <Navbar />
        <ImagingSelectorPage />
      </>,
      ['/imaging?topic=low-back-pain'],
    );

    const text = container.textContent ?? '';
    expect(text).toContain('30-Second Imaging Selector');
    expect(text).toContain('Low Back Pain');
    expect(text).toContain('Imaging usually not indicated');
    expect(text).not.toContain('258 ACR topics');
    expect(text).not.toContain('Usually Appropriate (0)');
    expect(text).not.toContain('is listed as Usually Appropriate for this extracted ACR scenario');

    const refLink = Array.from(container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Reference criteria'),
    );
    expect(refLink?.getAttribute('href')).toMatch(/^https:\/\/(acsearch|www)\.acr\.org\//);

    // Click Suspected PE quick-pick -> Scenario 1 is Imaging usually not indicated
    const peBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Suspected PE');
    expect(peBtn).toBeTruthy();
    act(() => {
      peBtn!.click();
    });
    expect(container.textContent).toContain('Imaging usually not indicated');

    // Click High pretest probability -> Usually Appropriate
    const highProbBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('High pretest probability'),
    );
    expect(highProbBtn).toBeTruthy();
    act(() => {
      highProbBtn!.click();
    });
    expect(container.textContent).toContain('Usually Appropriate');

    // Toggle FR and verify Imaging Selector translates cleanly
    const frBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    act(() => {
      frBtn!.click();
    });
    expect(container.textContent).toContain("Sélecteur d'imagerie en 30 secondes");
    expect(container.textContent).toContain('Habituellement approprié');
  });

  it('renders Case Studio with 16 multi-modality cases, scrollable CT stack viewer, Faculty Review Sheet, and side-by-side Attending Review', () => {
    mount(<CasePracticePage />, ['/cases']);

    expect(container.textContent).toContain('Awaiting Faculty Validation');
    expect(container.textContent).toContain('All (16)');
    expect(container.textContent).toContain('CT (4)');
    expect(container.textContent).toContain('MRI (2)');
    expect(container.textContent).toContain('Ultrasound (2)');
    expect(container.textContent).toContain('X-ray (8)');

    // Default case (ct-001) renders scrollable CT slice scrubber + Cine button
    const sliceSlider = container.querySelector('input.lrn-slice-slider') as HTMLInputElement | null;
    expect(sliceSlider).toBeTruthy();
    expect(Number(sliceSlider?.max)).toBeGreaterThanOrEqual(20);
    expect(container.textContent).toContain('Cine');

    const reviewSheetBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Faculty Review Sheet'),
    );
    expect(reviewSheetBtn).toBeTruthy();
    act(() => {
      reviewSheetBtn!.click();
    });
    expect(container.textContent).toContain('RADREPPILOT · FACULTY REVIEW PACKET');

    // Switch to X-ray tab and complete full active-recall workflow on Chest radiographs 03
    const xrayTab = Array.from(container.querySelectorAll<HTMLButtonElement>('button[role="tab"]')).find((b) =>
      b.textContent?.includes('X-ray (8)'),
    );
    expect(xrayTab).toBeTruthy();
    act(() => {
      xrayTab!.click();
    });

    const case3Btn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Chest radiographs 03'),
    );
    expect(case3Btn).toBeTruthy();
    act(() => {
      case3Btn!.click();
    });

    const fieldsets = container.querySelectorAll('fieldset.lrn-question');
    expect(fieldsets.length).toBe(4);
    act(() => {
      fieldsets.forEach((fs) => {
        const firstInput = fs.querySelector('input');
        expect(firstInput).toBeTruthy();
        firstInput!.click();
      });
    });

    const submitBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Submit & Compare with Attending Review'),
    );
    expect(submitBtn).toBeTruthy();
    act(() => {
      submitBtn!.click();
    });

    const text = container.textContent ?? '';
    expect(text).toContain('Rubric Alignment');
    expect(text).toContain('Your Draft Report');
    expect(text).toContain('Attending Reference Draft');
    expect(text).toContain('Image source & license');
  });

  it('opens educational Reporting Playbook by default for templates and places ACR attribution cleanly in Governance Acknowledgments', () => {
    mount(<TemplatesHubPage />, ['/templates']);

    expect(container.textContent).toContain('Templates (55)');

    const ctpaBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('CT Pulmonary Angiography'),
    );
    expect(ctpaBtn).toBeTruthy();
    act(() => {
      ctpaBtn!.click();
    });

    const playbookText = container.textContent ?? '';
    expect(playbookText).toContain('Study Guide & Examples');
    expect(playbookText).toContain('Systematic Search Pattern');
    expect(playbookText).toContain('Interactive Clinical Scenarios');
    expect(playbookText).toContain('Sample Structured Report');
    expect(playbookText).toContain('Incidental & Follow-Up Pearls');

    // Switch to Calculators & verify brand-new v2 CalculatorsView (ASPECTS toggle pills, single Copy button, no legacy chrome)
    const calcTabBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Calculators & RADS'),
    );
    expect(calcTabBtn).toBeTruthy();
    act(() => {
      calcTabBtn!.click();
    });
    const aspectsNavBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('ASPECTS calculator'),
    );
    expect(aspectsNavBtn).toBeTruthy();
    act(() => {
      aspectsNavBtn!.click();
    });
    expect(container.textContent).toContain('ASPECTS: 10');
    expect(container.querySelectorAll('.v2-calc-toggle').length).toBe(10);
    expect(container.querySelector('.generated-text-panel')).toBeNull();

    mount(<Preferences />);
    const form = container.querySelector('form');
    act(() => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(container.textContent).toContain('Preferences saved locally in this browser');

    mount(<About />);
    const govText = container.textContent ?? '';
    expect(govText).toContain('Evidence-Based & Deterministic');
    expect(govText).toContain('Acknowledgments & Clinical References');
    expect(govText).toContain('American College of Radiology (ACR) Appropriateness Criteria');
  });
});
