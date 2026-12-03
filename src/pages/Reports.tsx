import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { formatReportDate, loadSavedReportSummaries, type SavedReportSummary } from '../lib/savedReports';
import { useI18n } from '../i18n/I18nContext';
import { PageShell } from './PageShell';

export function Reports() {
  const { text } = useI18n();
  const [reports, setReports] = useState<SavedReportSummary[]>([]);

  useEffect(() => {
    setReports(loadSavedReportSummaries());
  }, []);

  return (
    <PageShell
      eyebrow={text('Local Drafts')}
      title={text('Saved Practice Drafts')}
      description={text('Review anonymized practice drafts stored locally in this browser. No sign-in required.')}
    >
      {reports.length > 0 ? (
        <section className="settings-section">
          <h2>{text('Saved drafts')}</h2>
          <div className="recent-report-list">
            {reports.map((report) => (
              <article className="recent-report-row" key={report.id}>
                <div>
                  <strong>{report.title}</strong>
                  <span>
                    {report.modality} · {report.bodyRegion}
                  </span>
                </div>
                <time dateTime={report.createdAt}>{formatReportDate(report.createdAt)}</time>
              </article>
            ))}
          </div>
          <div className="public-home-actions" style={{ marginTop: '1rem' }}>
            <Link className="dashboard-card-link" to="/workspace/drafts">
              {text('Manage drafts in workspace')}
            </Link>
          </div>
        </section>
      ) : (
        <section className="settings-section report-empty-card">
          <h2>{text('No saved drafts yet.')}</h2>
          <p>{text('Start a structured reporting workflow or imaging requisition to save anonymized drafts locally in your browser.')}</p>
          <Link className="dashboard-card-link" to="/workspace/reporting">
            {text('Open reporting workflows')}
          </Link>
        </section>
      )}
    </PageShell>
  );
}
