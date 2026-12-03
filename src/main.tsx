import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { About } from './pages/About';
import { Disclaimer } from './pages/Disclaimer';
import { Feedback } from './pages/Feedback';
import { HomeRoute } from './pages/HomeRoute';
import { Preferences } from './pages/Preferences';
import { Reports } from './pages/Reports';
import { Workspace } from './pages/Workspace';
import { CasePracticePage } from './learning/CasePracticePage';
import { I18nProvider } from './i18n/I18nContext';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <I18nProvider>
      <HashRouter>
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
      </HashRouter>
    </I18nProvider>
  </React.StrictMode>,
);
