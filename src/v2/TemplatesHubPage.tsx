import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { publicModuleNavigationTree } from '../data/moduleNavigationTree';
import { reportingWorkflowSchemas } from '../data/reportingWorkflowSchemas';
import { ReportingWorkflowPage } from '../components/reporting/ReportingWorkflowPage';
import { CalculatorRegistry } from '../components/radrep/RegistryComponents';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { buildFullReport } from '../radrep/reportLogic';
import type { ModuleType, ReportSections, SavedDraft } from '../radrep/types';
import { useI18n } from '../i18n/I18nContext';

const DRAFT_STORAGE_KEY = 'radreppilot:drafts';

type HubTab = 'templates' | 'calculators' | 'drafts';

interface TemplateCardItem {
  moduleType: ModuleType;
  title: string;
  description: string;
  modality: string;
  bodySystem: string;
}

function loadLocalDrafts(): SavedDraft[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedDraft[]) : [];
  } catch {
    return [];
  }
}

function persistLocalDrafts(drafts: SavedDraft[]) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
  }
}

export function TemplatesHubPage() {
  const { clinicalText, text } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as HubTab) || 'templates';
  const [activeTab, setActiveTab] = useState<HubTab>(
    ['templates', 'calculators', 'drafts'].includes(initialTab) ? initialTab : 'templates',
  );
  const [search, setSearch] = useState('');
  const [modalityFilter, setModalityFilter] = useState('All');
  const [selectedModule, setSelectedModule] = useState<ModuleType | null>(null);
  const [pendingHelperId, setPendingHelperId] = useState('');
  const [drafts, setDrafts] = useState<SavedDraft[]>(() => loadLocalDrafts());
  const [notice, setNotice] = useState('');

  const allTemplates = useMemo<TemplateCardItem[]>(() => {
    const items: TemplateCardItem[] = [];
    for (const mod of publicModuleNavigationTree) {
      for (const sys of mod.bodySystems) {
        for (const wf of sys.workflows) {
          if (wf.moduleType && wf.moduleType in reportingWorkflowSchemas) {
            items.push({
              moduleType: wf.moduleType,
              title: wf.title,
              description: wf.description,
              modality: mod.name,
              bodySystem: sys.name,
            });
          }
        }
      }
    }
    return items;
  }, []);

  const modalities = useMemo(
    () => ['All', ...Array.from(new Set(allTemplates.map((item) => item.modality)))],
    [allTemplates],
  );

  const filteredTemplates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allTemplates.filter((item) => {
      const matchesMod = modalityFilter === 'All' || item.modality === modalityFilter;
      if (!matchesMod) return false;
      if (!q) return true;
      return `${item.title} ${item.description} ${item.modality} ${item.bodySystem}`.toLowerCase().includes(q);
    });
  }, [allTemplates, modalityFilter, search]);

  function switchTab(next: HubTab) {
    setActiveTab(next);
    setSelectedModule(null);
    setSearchParams(next === 'templates' ? {} : { tab: next }, { replace: true });
  }

  function handleSaveWorkflowDraft(moduleType: ModuleType, report: ReportSections, structuredData: unknown, title?: string) {
    const reportText = buildFullReport(report);
    if (!reportText.trim()) return;
    const nextDraft: SavedDraft = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()),
      title: title?.trim() || report.impression.split('\n')[0]?.slice(0, 80) || `${moduleType} draft`,
      moduleType,
      category: 'Radiology report',
      dateTime: new Date().toISOString(),
      reportText,
      impression: report.impression,
      structuredData,
    };
    const updated = [nextDraft, ...drafts];
    setDrafts(updated);
    persistLocalDrafts(updated);
    setNotice(text('Draft saved locally in this browser.'));
    window.setTimeout(() => setNotice(''), 2500);
  }

  function handleSaveTextDraft(title: string, textBody: string, structuredData?: unknown) {
    if (!textBody.trim()) return;
    const nextDraft: SavedDraft = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()),
      title,
      moduleType: 'calculator',
      category: 'Calculator sentence',
      dateTime: new Date().toISOString(),
      reportText: textBody,
      impression: textBody,
      structuredData,
    };
    const updated = [nextDraft, ...drafts];
    setDrafts(updated);
    persistLocalDrafts(updated);
    setNotice(text('Saved to Local Drafts.'));
    window.setTimeout(() => setNotice(''), 2500);
  }

  function deleteDraft(id: string) {
    const updated = drafts.filter((d) => d.id !== id);
    setDrafts(updated);
    persistLocalDrafts(updated);
  }

  const activeSchema = selectedModule ? reportingWorkflowSchemas[selectedModule] : null;

  return (
    <main className="v2-page">
      <header className="v2-page-head">
        <div>
          <span className="v2-door-tag">{text('Structured Reference Library')}</span>
          <h1>{text('Templates & Calculators')}</h1>
          <p>{text('55 structured reporting templates, radiology calculators, and local drafts.')}</p>
        </div>

        <div className="v2-segmented" role="tablist" aria-label={text('Template library views')}>
          <button
            className={activeTab === 'templates' ? 'active' : ''}
            onClick={() => switchTab('templates')}
            role="tab"
            type="button"
          >
            {text('Templates')} ({allTemplates.length})
          </button>
          <button
            className={activeTab === 'calculators' ? 'active' : ''}
            onClick={() => switchTab('calculators')}
            role="tab"
            type="button"
          >
            {text('Calculators & RADS')}
          </button>
          <button
            className={activeTab === 'drafts' ? 'active' : ''}
            onClick={() => switchTab('drafts')}
            role="tab"
            type="button"
          >
            {text('Local Drafts')} ({drafts.length})
          </button>
        </div>
      </header>

      {notice ? <div className="auth-notice">{notice}</div> : null}

      {activeTab === 'templates' ? (
        activeSchema ? (
          <section className="v2-card">
            <div className="v2-back-bar">
              <button className="v2-disclosure-btn" onClick={() => setSelectedModule(null)} type="button">
                ← {text('All Templates')}
              </button>
              <span className="v2-group-label" style={{ margin: 0 }}>
                {clinicalText(activeSchema.modality)} · {clinicalText(activeSchema.bodySystem)}
              </span>
            </div>

            <ReportingWorkflowPage
              onInsertText={(textBody, label) => handleSaveTextDraft(label, textBody)}
              onOpenHelper={(helperId) => {
                setPendingHelperId(helperId);
                switchTab('calculators');
              }}
              onSaveDraft={(report, structuredData, title) =>
                handleSaveWorkflowDraft(activeSchema.moduleType, report, structuredData, title)
              }
              schema={activeSchema}
            />
          </section>
        ) : (
          <>
            <div className="v2-search-bar">
              <input
                aria-label={text('Filter reporting templates')}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={text('Search templates (e.g. CTPA, appendicitis, prostate MRI, thyroid US, fracture)...')}
                type="search"
                value={search}
              />
              <span className="v2-search-count">{filteredTemplates.length}</span>
            </div>

            <div className="v2-chip-wrap" aria-label={text('Filter by modality')}>
              {modalities.map((mod) => (
                <button
                  className={`v2-chip ${modalityFilter === mod ? 'active' : ''}`}
                  key={mod}
                  onClick={() => setModalityFilter(mod)}
                  type="button"
                >
                  {clinicalText(mod)}
                </button>
              ))}
            </div>

            <div className="v2-template-grid">
              {filteredTemplates.map((item) => (
                <button
                  className="v2-template-card"
                  key={item.moduleType}
                  onClick={() => setSelectedModule(item.moduleType)}
                  type="button"
                >
                  <small>
                    {clinicalText(item.modality)} · {clinicalText(item.bodySystem)}
                  </small>
                  <strong>{clinicalText(item.title)}</strong>
                  <p>{clinicalText(item.description)}</p>
                </button>
              ))}
            </div>
          </>
        )
      ) : null}

      {activeTab === 'calculators' ? (
        <section className="v2-card">
          <CalculatorRegistry
            initialHelperId={pendingHelperId}
            onHelperOpened={() => setPendingHelperId('')}
            onInsertSentence={(sentence, label) => handleSaveTextDraft(label, sentence)}
            onSaveText={(title, _type, sentence, structuredData) => handleSaveTextDraft(title, sentence, structuredData)}
          />
        </section>
      ) : null}

      {activeTab === 'drafts' ? (
        <section className="v2-card">
          {drafts.length === 0 ? (
            <p style={{ margin: 0, color: '#64748b' }}>
              {text('No local drafts saved yet. Open any template and click Save Draft to store an anonymized practice report locally in this browser.')}
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {drafts.map((draft) => (
                <article
                  key={draft.id}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '1rem',
                    display: 'grid',
                    gap: '0.6rem',
                  }}
                >
                  <div className="v2-req-head">
                    <div>
                      <strong>{draft.title}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        {draft.category} · {new Date(draft.dateTime).toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <CopyButton label={text('Copy')} text={draft.reportText} />
                      <button
                        className="v2-disclosure-btn"
                        onClick={() => deleteDraft(draft.id)}
                        type="button"
                      >
                        {text('Delete')}
                      </button>
                    </div>
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.82rem',
                      background: '#f8fafc',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    }}
                  >
                    {draft.reportText}
                  </pre>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : null}
    </main>
  );
}
