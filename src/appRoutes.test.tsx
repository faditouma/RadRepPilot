// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { Navbar } from './components/layout/Navbar';
import { PublicHome } from './pages/PublicHome';
import { Preferences } from './pages/Preferences';
import { CasePracticePage } from './learning/CasePracticePage';
import { ImagingGuidePanel } from './components/appropriateness/ImagingGuidePanel';

let container: HTMLDivElement;
let root: Root;

function mount(ui: React.ReactElement) {
  act(() => {
    root.render(
      <I18nProvider>
        <MemoryRouter>{ui}</MemoryRouter>
      </I18nProvider>,
    );
  });
}

describe('RadRepPilot open-access routes smoke tests', () => {
  beforeEach(() => {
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

  it('renders Home and Navbar without any Login or Signup prompts', () => {
    mount(
      <>
        <Navbar />
        <PublicHome />
      </>,
    );

    const text = container.textContent ?? '';
    expect(text).toContain('RadRepPilot');
    expect(text).toContain('X-Ray Case Practice');
    expect(text).toContain('GP Imaging Guide');
    expect(text).not.toMatch(/\bLogin\b/);
    expect(text).not.toMatch(/\bSignup\b/);
    expect(text).not.toContain('Create free account');
  });

  it('renders Preferences and saves settings locally with zero sign-in', () => {
    mount(<Preferences />);

    const form = container.querySelector('form');
    expect(form).toBeTruthy();
    act(() => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    expect(container.textContent).toContain('Preferences saved locally in this browser');
    expect(window.localStorage.getItem('radreppilot:preferences')).toContain('"reporting_style":"Standard"');
  });

  it('renders GP Imaging Guide with official ACR link and clean GP copy', () => {
    mount(<ImagingGuidePanel />);

    expect(container.textContent).toContain('ACR Appropriateness topics searchable');
    expect(container.textContent).not.toContain('extracted ACR table topics available');

    const headacheBtn = Array.from(container.querySelectorAll('button')).find((b) => b.textContent === 'Headache');
    expect(headacheBtn).toBeTruthy();

    act(() => {
      headacheBtn!.click();
    });

    const acrLink = Array.from(container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Verify against official ACR Appropriateness Criteria'),
    );
    expect(acrLink).toBeTruthy();
    expect(acrLink?.getAttribute('href')).toMatch(/^https:\/\/(acsearch|www)\.acr\.org\//);
  });

  it('renders X-Ray Case Practice, evaluates selections client-side, and reveals teaching feedback', () => {
    mount(<CasePracticePage />);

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
      b.textContent?.includes('Submit & Reveal Teaching Reference'),
    );
    expect(submitBtn).toBeTruthy();
    act(() => {
      submitBtn!.click();
    });

    const text = container.textContent ?? '';
    expect(text).toContain('Rubric Alignment');
    expect(text).toContain('Teaching Reference Draft');
    expect(text).toContain('Image source & license');
  });
});
