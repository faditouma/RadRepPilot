import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomeRoute } from './pages/HomeRoute';
import { I18nProvider } from './i18n/I18nContext';
import './styles.css';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Disclaimer = lazy(() => import('./pages/Disclaimer').then((m) => ({ default: m.Disclaimer })));
const Feedback = lazy(() => import('./pages/Feedback').then((m) => ({ default: m.Feedback })));
const Preferences = lazy(() => import('./pages/Preferences').then((m) => ({ default: m.Preferences })));
const Reports = lazy(() => import('./pages/Reports').then((m) => ({ default: m.Reports })));
const Workspace = lazy(() => import('./pages/Workspace').then((m) => ({ default: m.Workspace })));
const CasePracticePage = lazy(() =>
  import('./learning/CasePracticePage').then((m) => ({ default: m.CasePracticePage })),
);

function RouteLoadingFallback() {
  return (
    <main style={{ padding: '3rem 1.5rem', textAlign: 'center', color: '#465a73' }}>
      Loading workspace…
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
              <Route path="/about" element={<About />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/cases" element={<CasePracticePage />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/preferences" element={<Preferences />} />
            </Route>
            <Route path="/workspace" element={<Workspace />} />
            <Route path="/workspace/:workspaceSection" element={<Workspace />} />
            <Route path="/login" element={<Navigate to="/workspace/overview" replace />} />
            <Route path="/signup" element={<Navigate to="/workspace/overview" replace />} />
            <Route path="/account-setup" element={<Navigate to="/workspace/overview" replace />} />
            <Route path="/dashboard" element={<Navigate to="/workspace/overview" replace />} />
            <Route path="/reports/new" element={<Navigate to="/workspace/reporting" replace />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </I18nProvider>
  </React.StrictMode>,
);
