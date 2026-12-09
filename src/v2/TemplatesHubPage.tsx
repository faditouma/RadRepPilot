import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { publicModuleNavigationTree } from '../data/moduleNavigationTree';
import {
  reportingWorkflowSchemas,
  type ReportingWorkflowSchema,
  type WorkflowQuickFill,
} from '../data/reportingWorkflowSchemas';
import { generateReportingWorkflowReport } from '../utils/reportGenerators';
import { ReportingWorkflowPage } from '../components/reporting/ReportingWorkflowPage';
import { CalculatorsView } from './CalculatorsView';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { buildFullReport } from '../radrep/reportLogic';
import type { ModuleType, ReportSections, SavedDraft } from '../radrep/types';
import { useI18n } from '../i18n/I18nContext';
import { translateReportBlock } from '../learning/caseFrench';
import { CheckCircleIcon, ClipboardCheckIcon, TemplateIcon } from './V2Icons';

const DRAFT_STORAGE_KEY = 'radreppilot:drafts';

type HubTab = 'templates' | 'calculators' | 'drafts';
type TemplateViewMode = 'playbook' | 'builder';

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

function ReportingPlaybookView({
  schema,
  onSaveDraft,
  onSwitchToBuilder,
}: {
  schema: ReportingWorkflowSchema;
  onSaveDraft: (report: ReportSections, structuredData: unknown, title?: string) => void;
  onSwitchToBuilder: () => void;
}) {
  const { clinicalText, language, text } = useI18n();

  const scenarios = useMemo<WorkflowQuickFill[]>(() => {
    if (schema.quickFills && schema.quickFills.length > 0) return schema.quickFills;
    return [
      {
        id: 'baseline',
        label: 'Standard Negative / Baseline',
        description: schema.clinicalQuestion,
        values: schema.defaultValues,
        intent: 'normal',
      },
    ];
  }, [schema]);

  const [activeScenarioId, setActiveScenarioId] = useState<string>(scenarios[0]?.id ?? 'baseline');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [editableReport, setEditableReport] = useState('');

  const activeScenario = useMemo(
    () => scenarios.find((s) => s.id === activeScenarioId) ?? scenarios[0],
    [activeScenarioId, scenarios],
  );

  const generatedSections = useMemo(() => {
    const mergedValues = {
      ...schema.defaultValues,
      ...(activeScenario?.values ?? {}),
    };
    return generateReportingWorkflowReport(schema.moduleType, mergedValues);
  }, [activeScenario, schema]);

  useEffect(() => {
    setActiveScenarioId(scenarios[0]?.id ?? 'baseline');
    setCheckedItems({});
  }, [schema.moduleType, scenarios]);

  useEffect(() => {
    setEditableReport(translateReportBlock(buildFullReport(generatedSections), language, clinicalText));
  }, [clinicalText, generatedSections, language]);

  const teachingSections = useMemo(
    () =>
      schema.sections.filter((sec) => {
        const lower = sec.title.toLowerCase();
        return !lower.includes('override') && !lower.includes('internal');
      }),
    [schema.sections],
  );

  function toggleCheck(key: string) {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div style={{ display: 'grid', gap: '1.15rem' }}>
      <div>
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.35rem', color: '#0f172a' }}>
          {clinicalText(schema.title)}
        </h2>
        <div className="v2-playbook-meta">
          <div className="v2-playbook-meta-box">
            <span className="v2-group-label" style={{ marginBottom: 0 }}>
              {text('Core clinical question')}
            </span>
            <p>{clinicalText(schema.clinicalQuestion)}</p>
          </div>
          <div className="v2-playbook-meta-box">
            <span className="v2-group-label" style={{ marginBottom: 0 }}>
              {text('Typical technique')}
            </span>
            <p>{clinicalText(schema.techniqueDefault)}</p>
          </div>
        </div>
      </div>

      <div className="v2-playbook-grid">
        {/* Left: Systematic Search Pattern & Key Negatives */}
        <div className="v2-playbook-col">
          <div>
            <span className="v2-group-label">{text('Systematic Search Pattern')}</span>
            <p style={{ margin: '0 0 0.7rem', fontSize: '0.86rem', color: '#64748b' }}>
              {text('Check off each domain as you review a study to build disciplined reporting habits.')}
            </p>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {teachingSections.map((sec, idx) => (
                <div className="v2-checklist-section" key={sec.id}>
                  <div className="v2-checklist-head">
                    <span className="v2-step-num">{idx + 1}</span>
                    <strong>{clinicalText(sec.title)}</strong>
                  </div>
                  <div className="v2-check-items">
                    {sec.fields
                      .filter((f) => !f.id.toLowerCase().includes('override'))
                      .slice(0, 8)
                      .map((field) => {
                        const key = `${sec.id}:${field.id}`;
                        const isChecked = Boolean(checkedItems[key]);
                        return (
                          <button
                            aria-pressed={isChecked}
                            className={`v2-check-pill ${isChecked ? 'checked' : ''}`}
                            key={key}
                            onClick={() => toggleCheck(key)}
                            type="button"
                          >
                            <CheckCircleIcon size={13} />
                            <span>{clinicalText(field.label)}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {schema.keyNegatives.length > 0 ? (
            <div className="v2-negatives-box">
              <span className="v2-group-label" style={{ marginBottom: 0 }}>
                {text('Essential Key Negatives')}
              </span>
              <p style={{ margin: 0, fontSize: '0.82rem', color: '#475569' }}>
                {text('Always explicitly address these key exclusions when clinically relevant.')}
              </p>
              <ul>
                {schema.keyNegatives.map((neg) => (
                  <li key={neg}>{clinicalText(neg)}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Right: Interactive Scenarios & Sample Attending Report */}
        <div className="v2-playbook-col">
          <div className="v2-checklist-section" style={{ background: '#ffffff' }}>
            <span className="v2-group-label" style={{ marginBottom: 0 }}>
              {text('Interactive Clinical Scenarios')}
            </span>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
              {text('Select a scenario to inspect an attending-style structured report, then edit or copy.')}
            </p>

            <div className="v2-scenario-tabs" role="tablist">
              {scenarios.map((sc) => (
                <button
                  aria-pressed={activeScenario?.id === sc.id}
                  className={`v2-scenario-tab ${sc.intent ? `intent-${sc.intent}` : ''} ${
                    activeScenario?.id === sc.id ? 'active' : ''
                  }`}
                  key={sc.id}
                  onClick={() => setActiveScenarioId(sc.id)}
                  type="button"
                >
                  {clinicalText(sc.label)}
                </button>
              ))}
            </div>

            {activeScenario?.description ? (
              <p style={{ margin: '0.15rem 0', fontSize: '0.84rem', color: '#334155' }}>
                {clinicalText(activeScenario.description)}
              </p>
            ) : null}

            <div className="v2-req-head" style={{ marginTop: '0.25rem' }}>
              <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>{text('Sample Structured Report')}</strong>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <CopyButton className="primary-button" label={text('Copy Report')} text={editableReport} />
                <button
                  className="v2-disclosure-btn"
                  onClick={() =>
                    onSaveDraft(
                      { ...generatedSections, findings: editableReport },
                      { scenario: activeScenario?.id },
                      `${clinicalText(schema.shortTitle)} · ${clinicalText(activeScenario?.label ?? 'Draft')}`,
                    )
                  }
                  type="button"
                >
                  {text('Save Draft')}
                </button>
              </div>
            </div>

            <textarea
              aria-label={text('Sample Structured Report')}
              className="v2-sample-textarea"
              onChange={(e) => setEditableReport(e.target.value)}
              rows={13}
              value={editableReport}
            />
          </div>

          {schema.incidentalOptions.length > 0 ? (
            <div className="v2-checklist-section">
              <span className="v2-group-label" style={{ marginBottom: 0 }}>
                {text('Incidental & Follow-Up Pearls')}
              </span>
              <div className="v2-pearl-list">
                {schema.incidentalOptions.slice(0, 4).map((opt) => (
                  <div className="v2-pearl-item" key={opt.label}>
                    <strong>{clinicalText(opt.label)}</strong>
                    <p>{clinicalText(opt.sentence)}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.85rem 1rem',
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              background: '#f8fafc',
            }}
          >
            <span style={{ fontSize: '0.84rem', color: '#475569' }}>
              {text('Need to enter custom measurements or detailed fields?')}
            </span>
            <button className="v2-acr-link" onClick={onSwitchToBuilder} type="button">
              <ClipboardCheckIcon size={14} />
              {text('Open Custom Field Builder')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TemplatesHubPage() {
  const { clinicalText, language, text } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as HubTab) || 'templates';
  const [activeTab, setActiveTab] = useState<HubTab>(
    ['templates', 'calculators', 'drafts'].includes(initialTab) ? initialTab : 'templates',
  );
  const [search, setSearch] = useState('');
  const [modalityFilter, setModalityFilter] = useState('All');
  const [selectedModule, setSelectedModule] = useState<ModuleType | null>(null);
  const [templateViewMode, setTemplateViewMode] = useState<TemplateViewMode>('playbook');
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
      return `${item.title} ${item.description} ${item.modality} ${item.bodySystem} ${clinicalText(item.title)} ${clinicalText(item.description)} ${clinicalText(item.modality)} ${clinicalText(item.bodySystem)}`
        .toLowerCase()
        .includes(q);
    });
  }, [allTemplates, clinicalText, modalityFilter, search]);

  function switchTab(next: HubTab) {
    setActiveTab(next);
    setSelectedModule(null);
    setTemplateViewMode('playbook');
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
          <span className="v2-door-tag">
            <TemplateIcon size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            {text('Guided Reporting Playbooks')}
          </span>
          <h1>{text('Templates & Calculators')}</h1>
          <p>{text('Educational reporting playbooks, systematic search checklists, calculators, and local drafts.')}</p>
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  className="v2-disclosure-btn"
                  onClick={() => {
                    setSelectedModule(null);
                    setTemplateViewMode('playbook');
                  }}
                  type="button"
                >
                  ← {text('All Templates')}
                </button>
                <span className="v2-group-label" style={{ margin: 0 }}>
                  {clinicalText(activeSchema.modality)} · {clinicalText(activeSchema.bodySystem)}
                </span>
              </div>

              <div className="v2-segmented" role="tablist">
                <button
                  className={templateViewMode === 'playbook' ? 'active' : ''}
                  onClick={() => setTemplateViewMode('playbook')}
                  role="tab"
                  type="button"
                >
                  {text('Study Guide & Examples')}
                </button>
                <button
                  className={templateViewMode === 'builder' ? 'active' : ''}
                  onClick={() => setTemplateViewMode('builder')}
                  role="tab"
                  type="button"
                >
                  {text('Custom Field Builder')}
                </button>
              </div>
            </div>

            {templateViewMode === 'playbook' ? (
              <ReportingPlaybookView
                onSaveDraft={(report, structuredData, title) =>
                  handleSaveWorkflowDraft(activeSchema.moduleType, report, structuredData, title)
                }
                onSwitchToBuilder={() => setTemplateViewMode('builder')}
                schema={activeSchema}
              />
            ) : (
              <div className="v2-builder-wrap">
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
              </div>
            )}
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
                  onClick={() => {
                    setSelectedModule(item.moduleType);
                    setTemplateViewMode('playbook');
                  }}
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
        <CalculatorsView
          initialHelperId={pendingHelperId}
          onHelperOpened={() => setPendingHelperId('')}
          onSaveText={(title, sentence, structuredData) => handleSaveTextDraft(title, sentence, structuredData)}
        />
      ) : null}

      {activeTab === 'drafts' ? (
        <section className="v2-card">
          {drafts.length === 0 ? (
            <p style={{ margin: 0, color: '#64748b' }}>
              {text(
                'No local drafts saved yet. Open any template and click Save Draft to store an anonymized practice report locally in this browser.',
              )}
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
                        {text(draft.category ?? 'Radiology report')} · {new Date(draft.dateTime).toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA')}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <CopyButton label={text('Copy')} text={draft.reportText} />
                      <button className="v2-disclosure-btn" onClick={() => deleteDraft(draft.id)} type="button">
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
