import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomeRoute } from './pages/HomeRoute';
import { I18nProvider } from './i18n/I18nContext';
import './styles.css';
import './v2/v2.css';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Disclaimer = lazy(() => import('./pages/Disclaimer').then((m) => ({ default: m.Disclaimer })));
const Feedback = lazy(() => import('./pages/Feedback').then((m) => ({ default: m.Feedback })));
const Preferences = lazy(() => import('./pages/Preferences').then((m) => ({ default: m.Preferences })));
const CasePracticePage = lazy(() =>
  import('./learning/CasePracticePage').then((m) => ({ default: m.CasePracticePage })),
);
const ImagingSelectorPage = lazy(() =>
  import('./v2/ImagingSelectorPage').then((m) => ({ default: m.ImagingSelectorPage })),
);
const TemplatesHubPage = lazy(() =>
  import('./v2/TemplatesHubPage').then((m) => ({ default: m.TemplatesHubPage })),
);
const VisualGuidesPage = lazy(() =>
  import('./v2/VisualGuidesPage').then((m) => ({ default: m.VisualGuidesPage })),
);

function RouteLoadingFallback() {
  return (
    <main style={{ padding: '3rem 1.5rem', textAlign: 'center', color: '#64748b' }}>
      Loading…
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <I18nProvider>
      <HashRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/cases" element={<CasePracticePage />} />
              <Route path="/guides" element={<VisualGuidesPage />} />
              <Route path="/imaging" element={<ImagingSelectorPage />} />
              <Route path="/templates" element={<TemplatesHubPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/preferences" element={<Preferences />} />
            </Route>

            {/* Graceful redirects for all legacy workspace & auth URLs */}
            <Route path="/workspace" element={<Navigate to="/imaging" replace />} />
            <Route path="/workspace/overview" element={<Navigate to="/" replace />} />
            <Route path="/workspace/imaging-guide" element={<Navigate to="/imaging" replace />} />
            <Route path="/workspace/requisitions" element={<Navigate to="/imaging" replace />} />
            <Route path="/workspace/reporting" element={<Navigate to="/templates" replace />} />
            <Route path="/workspace/calculators" element={<Navigate to="/templates?tab=calculators" replace />} />
            <Route path="/workspace/drafts" element={<Navigate to="/templates?tab=drafts" replace />} />
            <Route path="/workspace/:workspaceSection" element={<Navigate to="/templates" replace />} />
            <Route path="/reports" element={<Navigate to="/templates?tab=drafts" replace />} />
            <Route path="/reports/new" element={<Navigate to="/templates" replace />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="/signup" element={<Navigate to="/" replace />} />
            <Route path="/account-setup" element={<Navigate to="/" replace />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </I18nProvider>
  </React.StrictMode>,
);
