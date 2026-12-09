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
import { VisualGuidesPage } from './v2/VisualGuidesPage';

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
    expect(frText).toContain('Guides visuels');
    expect(frText).toContain("Sélecteur d'imagerie");
    expect(frText).toContain('Modèles');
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

    // Toggle FR and verify Imaging Selector + Requisition translate cleanly
    const frBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    act(() => {
      frBtn!.click();
    });
    expect(container.textContent).toContain("Sélecteur d'imagerie en 30 secondes");
    expect(container.textContent).toContain('Habituellement approprié');
    const frTextarea = container.querySelector('textarea') as HTMLTextAreaElement | null;
    expect(frTextarea?.value).toContain('Examen demandé :');
    expect(frTextarea?.value).toContain('Question clinique :');
  });

  it('renders Case Studio with 35 multi-modality cases, scrollable CT stack viewer, clean header, live FR toggle, and embedded Visual Protocol card', () => {
    mount(
      <>
        <Navbar />
        <CasePracticePage />
      </>,
      ['/cases'],
    );

    const initText = container.textContent ?? '';
    expect(initText).not.toContain('Awaiting Faculty Validation');
    expect(initText).not.toContain('Faculty Review Sheet');
    expect(initText).toContain('All (35)');
    expect(initText).toContain('CT (17)');
    expect(initText).toContain('MRI (5)');
    expect(initText).toContain('Ultrasound (5)');
    expect(initText).toContain('X-ray (8)');

    // Default case (ct-001) renders scrollable CT slice scrubber + Cine button
    const sliceSlider = container.querySelector('input.lrn-slice-slider') as HTMLInputElement | null;
    expect(sliceSlider).toBeTruthy();
    expect(Number(sliceSlider?.max)).toBeGreaterThanOrEqual(20);
    expect(container.textContent).toContain('Cine');

    // Switch to FR and confirm Case Studio title, draft headings, and UI translate dynamically
    const frBtnCase = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    expect(frBtnCase).toBeTruthy();
    act(() => {
      frBtnCase!.click();
    });
    expect(container.textContent).toContain('Angio-TDM thoracique · Dyspnée aiguë et tachycardie');

    const enBtnCase = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'EN');
    act(() => {
      enBtnCase!.click();
    });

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
    expect(text).toContain('Visual Protocol & Cheat Sheet');
    expect(text).toContain('Image source & license');
  });

  it('renders Visual Guides gallery with editorial images, translates cleanly to FR, filters categories, and opens Screenshot View modal', () => {
    mount(
      <>
        <Navbar />
        <VisualGuidesPage />
      </>,
      ['/guides'],
    );

    const initText = container.textContent ?? '';
    expect(initText).toContain('Visual Guides');
    expect(initText).toContain('All (12)');
    expect(initText).toContain('CTPA Pulmonary Embolism & RV Strain');

    const ctpaImg = container.querySelector('img.v2-vg-hero-img[src="./guides/ctpa-pe-rv-strain.jpg"]');
    expect(ctpaImg).toBeTruthy();

    // Switch to French and confirm Visual Guide cards translate 100%
    const frBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    act(() => {
      frBtn!.click();
    });
    const frText = container.textContent ?? '';
    expect(frText).toContain('Guides visuels');
    expect(frText).toContain('Angio-TDM thoracique : Embolie pulmonaire et surcharge du VD');
    expect(frText).toContain('Protocole et étapes');
    expect(frText).toContain('Seuils clés');

    const enBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'EN');
    act(() => {
      enBtn!.click();
    });

    const neuroTab = Array.from(container.querySelectorAll<HTMLButtonElement>('button[role="tab"]')).find((b) =>
      b.textContent?.includes('Neuro ('),
    );
    expect(neuroTab).toBeTruthy();
    act(() => {
      neuroTab!.click();
    });
    expect(container.textContent).toContain('Acute Intracranial Hemorrhage & Herniation Audit');
    expect(container.textContent).not.toContain('CTPA Pulmonary Embolism & RV Strain');

    const screenshotBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Screenshot View'),
    );
    expect(screenshotBtn).toBeTruthy();
    act(() => {
      screenshotBtn!.click();
    });
    expect(container.querySelector('[role="dialog"]')).toBeTruthy();
    expect(container.textContent).toContain('Screenshot View — framed cleanly for capture or noon rounds');

    const closeBtn = Array.from(container.querySelectorAll('[role="dialog"] button')).find(
      (b) => b.textContent === 'Close',
    ) as HTMLButtonElement | undefined;
    expect(closeBtn).toBeTruthy();
    act(() => {
      closeBtn!.click();
    });
    expect(container.querySelector('[role="dialog"]')).toBeNull();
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
    expect(govText).toContain('CanMEDS Framework in Daily Practice');
    expect(govText).toContain('Acknowledgments & Clinical References');
    expect(govText).toContain('American College of Radiology (ACR) Appropriateness Criteria');
    expect(govText).not.toContain('Zero AI Hallucinations');
    expect(govText).not.toContain('Awaiting Faculty Validation');
  });

  it('supports Night-Float Call Simulator, Rounds View, Key Slice jump, Teaching Callout, Report Craft Coach, and all 12 Visual Guide JPGs', () => {
    // 1. Verify all 12 Visual Guides render editorial JPGs including the 3 newly completed illustrations
    mount(<VisualGuidesPage />, ['/guides']);
    const heroImgs = Array.from(container.querySelectorAll<HTMLImageElement>('img.v2-vg-hero-img'));
    expect(heroImgs.length).toBe(12);
    const srcs = heroImgs.map((img) => img.getAttribute('src'));
    expect(srcs).toContain('./guides/diverticulitis-pancreatitis-ct.jpg');
    expect(srcs).toContain('./guides/cxr-emergencies-lines.jpg');
    expect(srcs).toContain('./guides/msk-knee-fracture-checklist.jpg');

    // 2. Verify Case Studio Rounds View + Night-Float Call Simulator + Report Craft Coach + Key Slice
    mount(
      <>
        <Navbar />
        <CasePracticePage />
      </>,
      ['/cases'],
    );

    // Toggle Rounds View on & off
    const roundsBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Rounds View');
    expect(roundsBtn).toBeTruthy();
    act(() => {
      roundsBtn!.click();
    });
    expect(container.textContent).toContain('Demo / Rounds View');
    expect(container.textContent).toContain('Exit Rounds View');

    const exitRoundsBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.textContent === 'Exit Rounds View',
    );
    act(() => {
      exitRoundsBtn!.click();
    });

    // Switch into Night-Float Call Simulator mode
    const nfTab = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Night-Float Call Simulator'),
    );
    expect(nfTab).toBeTruthy();
    act(() => {
      nfTab!.click();
    });

    const nfText = container.textContent ?? '';
    expect(nfText).toContain('Blinded On-Call Worklist · 5 Mixed Cases');
    expect(nfText).toContain('Can’t-Miss Sensitivity');
    expect(nfText).toContain('Specificity / No-Overcall');
    expect(nfText).toContain('Satisfaction-of-Search Catch');
    expect(nfText).toContain('Diagnosis blinded until signed');

    // Complete and sign STAT #1 (ct-001)
    const fieldsets = container.querySelectorAll('fieldset.lrn-question');
    expect(fieldsets.length).toBe(3);
    act(() => {
      fieldsets.forEach((fs) => {
        const firstInput = fs.querySelector('input');
        firstInput!.click();
      });
    });

    const signBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Sign Blinded Read & Reveal Attending Review'),
    );
    expect(signBtn).toBeTruthy();
    act(() => {
      signBtn!.click();
    });

    const afterSign = container.textContent ?? '';
    expect(afterSign).toContain('1 / 5 Signed');
    expect(afterSign).toContain('1 / 3 (100%)');
    expect(afterSign).toContain('Jump to Key Slice');
    expect(afterSign).toContain('Attending Teaching Callout');
    expect(afterSign).toContain('Report Craft & Communication Coach');

    // Toggle Attending Teaching Callout open
    const calloutBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Attending Teaching Callout'),
    );
    expect(calloutBtn).toBeTruthy();
    act(() => {
      calloutBtn!.click();
    });
    expect(container.textContent).toContain('On-Call Pitfall');
    expect(container.textContent).toContain('Canadian Clinical Pearl');

    // Switch to FR inside Night-Float & verify clean French translation
    const frBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    act(() => {
      frBtn!.click();
    });
    const frNf = container.textContent ?? '';
    expect(frNf).toContain('Simulateur de garde de nuit');
    expect(frNf).toContain('Sensibilité aux urgences');
    expect(frNf).toContain('Y a-t-il une embolie pulmonaire sur cette série d’angio-TDM thoracique ?');
    expect(frNf).not.toContain('Is embolie pulmonaire');
    expect(frNf).toContain('Coach de rédaction et communication');
    expect(frNf).toContain('Aller à la coupe clé');
    expect(frNf).toContain('Perle clinique canadienne');

    // Verify blinded ct-011 never leaks normal-control spoilers in DOM or Step 2 textarea
    const enBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'EN');
    act(() => {
      enBtn!.click();
    });
    const slot3Btn = Array.from(container.querySelectorAll<HTMLButtonElement>('button.lrn-nf-row')).find((b) =>
      b.textContent?.includes('ON-CALL #3'),
    );
    expect(slot3Btn).toBeTruthy();
    act(() => {
      slot3Btn!.click();
    });
    const draftTextarea = container.querySelector<HTMLTextAreaElement>('textarea.lrn-report-textarea');
    expect(draftTextarea?.value.toLowerCase()).not.toContain('without overcalling');
    expect(container.textContent?.toLowerCase()).not.toContain('disciplined negative impression');
  });

  it('renders clean Canadian medical French across all 7 calculators and library Case Studio cases', () => {
    mount(
      <>
        <Navbar />
        <TemplatesHubPage />
      </>,
      ['/templates?tab=calculators'],
    );
    const frToggle = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'FR');
    act(() => {
      frToggle!.click();
    });
    expect(container.textContent).toContain('Calculateur du rapport VD/VG');
    expect(container.textContent).toContain('Saisissez les diamètres du VD et du VG');
    expect(container.textContent).not.toContain('Enter RV');
    expect(container.textContent).not.toContain('provenant de the provided');

    mount(
      <>
        <Navbar />
        <CasePracticePage />
      </>,
      ['/cases'],
    );
    const hipCaseBtn = Array.from(container.querySelectorAll<HTMLButtonElement>('button.lrn-case-card')).find((b) =>
      b.textContent?.includes('Radiographie bassin/hanche 07'),
    );
    expect(hipCaseBtn).toBeTruthy();
    act(() => {
      hipCaseBtn!.click();
    });
    expect(container.textContent).toContain('Femme de 79 ans présentant une douleur persistante à la hanche');
    expect(container.textContent).not.toContain('79-ans-old');
    expect(container.textContent).not.toContain('femoral cou');
  });
});
