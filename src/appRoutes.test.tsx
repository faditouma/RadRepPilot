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

  it('renders v2 Home and minimal 4-link Navbar with zero Login/Signup or prototype clutter', () => {
    mount(
      <>
        <Navbar />
        <PublicHome />
      </>,
    );

    const text = container.textContent ?? '';
    expect(text).toContain('RadRepPilot');
    expect(text).toContain('Evidence-Based');
    expect(text).not.toContain('Zero AI Hallucinations');
    expect(text).toContain('Case Studio');
    expect(text).toContain('30-Second Imaging Selector');
    expect(text).toContain('Templates');
    expect(text).toContain('Governance');
    expect(text).not.toMatch(/\bLogin\b/);
    expect(text).not.toMatch(/\bSignup\b/);
    expect(text).not.toContain('Create free account');
    expect(text).not.toContain('portfolio prototype');
  });

  it('renders 30-Second Imaging Selector with clinically meaningful "Imaging usually not indicated" state and zero robotic filler', () => {
    mount(<ImagingSelectorPage />, ['/imaging?topic=low-back-pain']);

    const text = container.textContent ?? '';
    expect(text).toContain('30-Second Imaging Selector');
    expect(text).toContain('Low Back Pain');
    expect(text).toContain('Imaging usually not indicated');
    expect(text).not.toContain('Usually Appropriate (0)');
    expect(text).toContain('Focused 2-Line Requisition');
    expect(text).not.toContain('is listed as Usually Appropriate for this extracted ACR scenario');
    expect(text).not.toContain('Clinical summary pending');

    const acrLink = Array.from(container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Verify on ACR.org'),
    );
    expect(acrLink?.getAttribute('href')).toMatch(/^https:\/\/(acsearch|www)\.acr\.org\//);

    // Click Suspected PE quick-pick (Scenario 1 = low/intermediate + negative D-dimer -> Imaging usually not indicated)
    const peBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Suspected PE');
    expect(peBtn).toBeTruthy();
    act(() => {
      peBtn!.click();
    });
    expect(container.textContent).toContain('Suspected Pulmonary Embolism');
    expect(container.textContent).toContain('Imaging usually not indicated');

    // Click High pretest probability scenario -> Usually Appropriate
    const highProbBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('High pretest probability'),
    );
    expect(highProbBtn).toBeTruthy();
    act(() => {
      highProbBtn!.click();
    });
    expect(container.textContent).toContain('Usually Appropriate');
  });

  it('renders Case Studio with 8 cases, Faculty Review Sheet, and side-by-side Attending Review', () => {
    mount(<CasePracticePage />, ['/cases']);

    expect(container.textContent).toContain('Awaiting Faculty Validation');
    expect(container.textContent).toContain('All (8)');

    // Open Faculty Review Sheet
    const reviewSheetBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Faculty Review Sheet'),
    );
    expect(reviewSheetBtn).toBeTruthy();
    act(() => {
      reviewSheetBtn!.click();
    });
    expect(container.textContent).toContain('RADREPPILOT · FACULTY REVIEW PACKET');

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

  it('renders Templates Hub with all 55 workflows, opens CTPA cleanly, and renders Governance without AI buzzwords', () => {
    mount(<TemplatesHubPage />, ['/templates']);

    expect(container.textContent).toContain('Templates (55)');

    const ctpaBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('CT Pulmonary Angiography'),
    );
    expect(ctpaBtn).toBeTruthy();
    act(() => {
      ctpaBtn!.click();
    });
    expect(container.textContent).toContain('All Templates');

    mount(<Preferences />);
    const form = container.querySelector('form');
    act(() => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(container.textContent).toContain('Preferences saved locally in this browser');

    mount(<About />);
    expect(container.textContent).toContain('Evidence-Based & Deterministic');
    expect(container.textContent).not.toContain('Zero AI Hallucinations');
    expect(container.textContent).toContain('Faculty Validation & Attribution');
  });
});
