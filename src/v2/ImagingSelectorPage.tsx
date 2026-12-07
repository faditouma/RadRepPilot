import { useEffect, useMemo, useState, type ComponentType } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  appropriatenessTopics,
  type AppropriatenessTopic,
  type ImagingOption,
  type RadiationLevel,
} from '../data/appropriateness';
import { cleanVariantTitle } from '../utils/requisitionTopicMatching';
import { CopyButton } from '../components/radrep/RadRepComponents';
import { useI18n } from '../i18n/I18nContext';
import { normalizeClinicalSearchQuery } from '../i18n/clinicalFrench';
import {
  AbdomenIcon,
  AlertTriangleIcon,
  BoneIcon,
  BrainIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  InfoCircleIcon,
  LungsIcon,
  PulseIcon,
} from './V2Icons';

interface QuickPickGroup {
  group: string;
  Icon: ComponentType<{ size?: number }>;
  items: Array<{ label: string; topicId: string }>;
}

const QUICK_PICK_GROUPS: QuickPickGroup[] = [
  {
    group: 'Neuro',
    Icon: BrainIcon,
    items: [
      { label: 'Headache', topicId: 'headache' },
      { label: 'Stroke / TIA', topicId: 'cerebrovascular-diseases-stroke-and-stroke-related-conditions' },
      { label: 'Spinal Trauma', topicId: 'acute-spinal-trauma' },
      { label: 'Seizure', topicId: 'seizures-and-epilepsy' },
    ],
  },
  {
    group: 'Chest',
    Icon: LungsIcon,
    items: [
      { label: 'Suspected PE', topicId: 'suspected-pulmonary-embolism' },
      { label: 'Chest Pain (ACS)', topicId: 'chest-pain-possible-acute-coronary-syndrome' },
      { label: 'Pneumonia / Cough', topicId: 'acute-respiratory-illness-in-immunocompetent-patients' },
      { label: 'Pleural Effusion', topicId: 'workup-of-pleural-effusion-or-pleural-disease' },
    ],
  },
  {
    group: 'Abdomen',
    Icon: AbdomenIcon,
    items: [
      { label: 'RLQ / Appendicitis', topicId: 'right-lower-quadrant-pain' },
      { label: 'RUQ / Biliary', topicId: 'right-upper-quadrant-pain' },
      { label: 'LLQ / Diverticulitis', topicId: 'left-lower-quadrant-pain' },
      { label: 'Renal Colic', topicId: 'acute-onset-flank-pain-suspicion-of-stone-disease-urolithiasis' },
      { label: 'Pancreatitis', topicId: 'acute-pancreatitis' },
      { label: 'Bowel Obstruction', topicId: 'suspected-small-bowel-obstruction' },
    ],
  },
  {
    group: 'MSK & Spine',
    Icon: BoneIcon,
    items: [
      { label: 'Low Back Pain', topicId: 'low-back-pain' },
      { label: 'Acute Hip Pain', topicId: 'acute-hip-pain' },
      { label: 'Ankle Trauma', topicId: 'acute-trauma-to-the-ankle' },
      { label: 'Shoulder Pain', topicId: 'acute-shoulder-pain' },
      { label: 'Hand / Wrist Trauma', topicId: 'acute-hand-and-wrist-trauma' },
      { label: 'Knee Pain', topicId: 'chronic-knee-pain' },
    ],
  },
  {
    group: 'Vascular & GU / Gyn',
    Icon: PulseIcon,
    items: [
      { label: 'Suspected DVT', topicId: 'suspected-lower-extremity-deep-vein-thrombosis' },
      { label: 'Hematuria', topicId: 'hematuria' },
      { label: 'Acute Pelvic Pain', topicId: 'acute-pelvic-pain-in-the-reproductive-age-group' },
      { label: 'Thyroid Nodule', topicId: 'thyroid-disease' },
    ],
  },
];

function radiationLabel(level: RadiationLevel): string {
  switch (level) {
    case 'O':
      return 'O · No radiation';
    case '☢':
      return '☢ · Very low';
    case '☢☢':
      return '☢☢ · Low';
    case '☢☢☢':
      return '☢☢☢ · Moderate';
    case '☢☢☢☢':
      return '☢☢☢☢ · High';
    case '☢☢☢☢☢':
      return '☢☢☢☢☢ · Very high';
    default:
      return 'Varies';
  }
}

function scoreMatch(topic: AppropriatenessTopic, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const title = topic.title.toLowerCase();
  let score = 0;
  if (title === q) score += 200;
  else if (title.startsWith(q)) score += 120;
  else if (title.includes(q)) score += 90;

  if ((topic.keywords ?? []).some((k) => k.toLowerCase().includes(q))) score += 40;
  if (topic.variants.some((v) => v.title.toLowerCase().includes(q))) score += 30;
  if (topic.variants.some((v) => v.imagingOptions.some((o) => o.procedure.toLowerCase().includes(q)))) score += 20;

  const words = q.split(/\s+/).filter((w) => w.length > 1);
  if (words.length > 1) {
    const haystack = `${title} ${topic.variants.map((v) => v.title).join(' ')}`.toLowerCase();
    if (words.every((w) => haystack.includes(w))) score += 50;
  }

  return score;
}

export function ImagingSelectorPage() {
  const { clinicalText, language, text } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    () => searchParams.get('topic') || 'headache',
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedProcedure, setSelectedProcedure] = useState<string>('');
  const [showAvoid, setShowAvoid] = useState(false);
  const [showMayBe, setShowMayBe] = useState(true);
  const [patientNote, setPatientNote] = useState('');
  const [clinicalDetail, setClinicalDetail] = useState('');
  const [requisitionDraft, setRequisitionDraft] = useState('');
  const [reqManuallyEdited, setReqManuallyEdited] = useState(false);

  const normalizedQuery = useMemo(() => normalizeClinicalSearchQuery(query, language), [language, query]);

  const topicById = useMemo(
    () => new Map(appropriatenessTopics.map((topic) => [topic.id, topic])),
    [],
  );

  const searchMatches = useMemo(() => {
    const q = normalizedQuery.trim();
    if (!q) return [];
    return appropriatenessTopics
      .map((topic) => ({ topic, score: scoreMatch(topic, q) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 25)
      .map((item) => item.topic);
  }, [normalizedQuery]);

  const activeTopic = useMemo(() => {
    return topicById.get(selectedTopicId) ?? searchMatches[0] ?? topicById.get('headache') ?? appropriatenessTopics[0];
  }, [searchMatches, selectedTopicId, topicById]);

  const activeVariant = useMemo(() => {
    if (!activeTopic) return undefined;
    return activeTopic.variants.find((v) => v.id === selectedVariantId) ?? activeTopic.variants[0];
  }, [activeTopic, selectedVariantId]);

  const groupedOptions = useMemo(() => {
    const options = activeVariant?.imagingOptions ?? [];
    const firstLine: ImagingOption[] = [];
    const mayBe: ImagingOption[] = [];
    const avoid: ImagingOption[] = [];

    for (const opt of options) {
      if (opt.appropriatenessCategory === 'Usually Appropriate') firstLine.push(opt);
      else if (opt.appropriatenessCategory === 'Usually Not Appropriate') avoid.push(opt);
      else mayBe.push(opt);
    }

    return { firstLine, mayBe, avoid };
  }, [activeVariant]);

  useEffect(() => {
    if (!activeTopic) return;
    setSelectedVariantId(activeTopic.variants[0]?.id ?? '');
    setShowAvoid(false);
    setReqManuallyEdited(false);
  }, [activeTopic?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const defaultProc = groupedOptions.firstLine[0]?.procedure ?? '';
    setSelectedProcedure(defaultProc);
    setReqManuallyEdited(false);
  }, [activeVariant?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reqManuallyEdited || !activeTopic || !activeVariant) return;
    const rawScenario = cleanVariantTitle(activeVariant.title || activeVariant.clinicalScenario);
    const scenarioText = language === 'fr' ? clinicalText(rawScenario) : rawScenario;
    const contextParts = [patientNote.trim(), scenarioText, clinicalDetail.trim()].filter(Boolean);

    if (!selectedProcedure && groupedOptions.firstLine.length === 0) {
      setRequisitionDraft(
        language === 'fr'
          ? `L'imagerie n'est habituellement pas indiquée pour ce scénario.\nContexte clinique : ${contextParts.join(' · ')}. (Sélectionnez une option conditionnelle ci-dessus uniquement si cliniquement justifié.)`
          : `Imaging usually not indicated for this scenario.\nClinical context: ${contextParts.join(' · ')}. (Select a conditional alternative above only if clinically justified.)`,
      );
      return;
    }

    const localizedProcedure = selectedProcedure ? clinicalText(selectedProcedure) : '';
    const studyLine = localizedProcedure
      ? language === 'fr'
        ? `Examen demandé : ${localizedProcedure}`
        : `Requested study: ${localizedProcedure}`
      : language === 'fr'
        ? 'Examen demandé : [Sélectionnez un examen ci-dessus]'
        : 'Requested study: [Select study above]';
    const clinicalLine =
      language === 'fr'
        ? `Question clinique : ${contextParts.join(' · ')}.`
        : `Clinical question: ${contextParts.join(' · ')}.`;
    setRequisitionDraft(`${studyLine}\n${clinicalLine}`);
  }, [
    activeTopic,
    activeVariant,
    clinicalDetail,
    clinicalText,
    groupedOptions.firstLine.length,
    language,
    patientNote,
    reqManuallyEdited,
    selectedProcedure,
  ]);

  function selectTopic(topicId: string) {
    setSelectedTopicId(topicId);
    setSearchParams({ topic: topicId }, { replace: true });
  }

  return (
    <main className="v2-page">
      <header className="v2-page-head">
        <div>
          <span className="v2-door-tag">{text('Clinical Imaging Guidance')}</span>
          <h1>{text('30-Second Imaging Selector')}</h1>
          <p>{text('Pick a clinical scenario, see first-line vs. avoid studies, and copy a 2-line requisition.')}</p>
        </div>
      </header>

      <div className="v2-search-bar">
        <input
          aria-label={text('Search clinical topics')}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={text('Search symptom, diagnosis, or modality (e.g. headache, PE, appendicitis, hip, ankle)...')}
          type="search"
          value={query}
        />
        {query.trim() ? (
          <span className="v2-search-count">
            {searchMatches.length} {text('matches')}
          </span>
        ) : null}
      </div>

      <div className="v2-selector-grid">
        <aside className="v2-rail" aria-label={text('Clinical topics')}>
          {query.trim() ? (
            <div>
              <p className="v2-group-label">{text('Search results')}</p>
              {searchMatches.length ? (
                <div className="v2-topic-list">
                  {searchMatches.map((topic) => (
                    <button
                      className={`v2-topic-item ${activeTopic?.id === topic.id ? 'active' : ''}`}
                      key={topic.id}
                      onClick={() => selectTopic(topic.id)}
                      type="button"
                    >
                      <strong>{clinicalText(topic.title)}</strong>
                      <small>
                        {topic.variants.length} {text('scenarios')}
                      </small>
                    </button>
                  ))}
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
                  {text('No matching clinical topic found.')}
                </p>
              )}
            </div>
          ) : (
            QUICK_PICK_GROUPS.map(({ group, Icon, items }) => (
              <div key={group}>
                <p className="v2-group-heading">
                  <Icon size={14} />
                  <span>{text(group)}</span>
                </p>
                <div className="v2-chip-wrap">
                  {items.map((item) => {
                    if (!topicById.has(item.topicId)) return null;
                    return (
                      <button
                        className={`v2-chip ${activeTopic?.id === item.topicId ? 'active' : ''}`}
                        key={item.topicId}
                        onClick={() => selectTopic(item.topicId)}
                        type="button"
                      >
                        {text(item.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </aside>

        {activeTopic ? (
          <section className="v2-stage">
            <div className="v2-card">
              <div className="v2-topic-header">
                <div>
                  <span className="v2-group-label">{text('Step 1 · Select clinical scenario')}</span>
                  <h2>{clinicalText(activeTopic.title)}</h2>
                </div>
                {activeTopic.sourceUrl ? (
                  <a
                    className="v2-acr-link"
                    href={activeTopic.sourceUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {text('Reference criteria')} ↗
                  </a>
                ) : null}
              </div>

              <div className="v2-scenario-list" role="radiogroup" aria-label={text('Clinical scenarios')}>
                {activeTopic.variants.map((variant) => {
                  const isActive = activeVariant?.id === variant.id;
                  return (
                    <button
                      aria-pressed={isActive}
                      className={`v2-scenario-pill ${isActive ? 'active' : ''}`}
                      key={variant.id}
                      onClick={() => setSelectedVariantId(variant.id)}
                      type="button"
                    >
                      {clinicalText(cleanVariantTitle(variant.title || variant.clinicalScenario))}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeVariant ? (
              <div className="v2-card">
                <span className="v2-group-label">
                  {text('Step 2 · Compare studies (click any study to draft requisition)')}
                </span>

                {/* First-Line or Imaging Usually Not Indicated */}
                <div className="v2-tier">
                  {groupedOptions.firstLine.length > 0 ? (
                    <>
                      <div className="v2-tier-head">
                        <span className="v2-tier-badge green">
                          <CheckCircleIcon size={14} />
                          {text('Usually Appropriate')} ({groupedOptions.firstLine.length})
                        </span>
                      </div>
                      <div className="v2-option-grid">
                        {groupedOptions.firstLine.map((opt) => (
                          <button
                            className={`v2-option-card green ${selectedProcedure === opt.procedure ? 'selected' : ''}`}
                            key={`${opt.procedure}-${opt.radiationLevel}`}
                            onClick={() => {
                              setSelectedProcedure(opt.procedure);
                              setReqManuallyEdited(false);
                            }}
                            type="button"
                          >
                            <strong>{clinicalText(opt.procedure)}</strong>
                            <div className="v2-option-foot">
                              <span className="v2-rad-pill">{text(radiationLabel(opt.radiationLevel))}</span>
                              <span>{selectedProcedure === opt.procedure ? text('Selected ✓') : text('Use')}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="v2-tier-head">
                        <span className="v2-tier-badge neutral">
                          <InfoCircleIcon size={14} />
                          {text('Imaging usually not indicated')}
                        </span>
                      </div>
                      <div className="v2-not-indicated-box" role="status">
                        <InfoCircleIcon size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>
                          {text(
                            'Imaging is usually not indicated for this scenario. Consider clinical management first; review conditional alternatives below only if red flags or clinical status change.',
                          )}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* AMBER: May Be Appropriate */}
                {groupedOptions.mayBe.length > 0 ? (
                  <div className="v2-tier">
                    <div className="v2-tier-head">
                      <span className="v2-tier-badge amber">
                        <AlertTriangleIcon size={14} />
                        {text('May Be Appropriate')} ({groupedOptions.mayBe.length})
                      </span>
                      <button
                        className="v2-disclosure-btn"
                        onClick={() => setShowMayBe((v) => !v)}
                        type="button"
                      >
                        {showMayBe ? text('Hide') : text('Show')}
                      </button>
                    </div>
                    {showMayBe ? (
                      <div className="v2-option-grid">
                        {groupedOptions.mayBe.map((opt) => (
                          <button
                            className={`v2-option-card amber ${selectedProcedure === opt.procedure ? 'selected' : ''}`}
                            key={`${opt.procedure}-${opt.radiationLevel}`}
                            onClick={() => {
                              setSelectedProcedure(opt.procedure);
                              setReqManuallyEdited(false);
                            }}
                            type="button"
                          >
                            <strong>{clinicalText(opt.procedure)}</strong>
                            <div className="v2-option-foot">
                              <span className="v2-rad-pill">{text(radiationLabel(opt.radiationLevel))}</span>
                              <span>{selectedProcedure === opt.procedure ? text('Selected ✓') : text('Use')}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* RED: Usually Not Appropriate (High-Value Care / Choosing Wisely) */}
                {groupedOptions.avoid.length > 0 ? (
                  <div className="v2-tier">
                    <button
                      className="v2-disclosure-btn"
                      onClick={() => setShowAvoid((v) => !v)}
                      type="button"
                    >
                      {showAvoid
                        ? text('Hide studies to avoid')
                        : `${text('High-Value Care: Show')} ${groupedOptions.avoid.length} ${text('Usually Not Appropriate studies')}`}
                    </button>
                    {showAvoid ? (
                      <div className="v2-option-grid">
                        {groupedOptions.avoid.map((opt) => (
                          <div className="v2-option-card red" key={`${opt.procedure}-${opt.radiationLevel}`}>
                            <strong>{clinicalText(opt.procedure)}</strong>
                            <div className="v2-option-foot">
                              <span className="v2-rad-pill">{text(radiationLabel(opt.radiationLevel))}</span>
                              <span style={{ color: '#b91c1c', fontWeight: 600 }}>{text('Avoid')}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Step 3: Crisp 2-Line Requisition Composer */}
            <div className="v2-req-box">
              <div className="v2-req-head">
                <div className="v2-door-top">
                  <span className="v2-icon-box subtle">
                    <ClipboardCheckIcon size={16} />
                  </span>
                  <div>
                    <span className="v2-group-label" style={{ marginBottom: 2 }}>
                      {text('Step 3 · Copy Requisition')}
                    </span>
                    <h3>{text('Focused 2-Line Requisition')}</h3>
                  </div>
                </div>
                <CopyButton className="primary-button" label={text('Copy Requisition')} text={requisitionDraft} />
              </div>

              <div className="v2-req-inputs">
                <input
                  aria-label={text('Age / sex')}
                  onChange={(e) => {
                    setPatientNote(e.target.value);
                    setReqManuallyEdited(false);
                  }}
                  placeholder={text('e.g. 54F (no PHI)')}
                  type="text"
                  value={patientNote}
                />
                <input
                  aria-label={text('Key clinical detail or red flag')}
                  onChange={(e) => {
                    setClinicalDetail(e.target.value);
                    setReqManuallyEdited(false);
                  }}
                  placeholder={text('Add duration, exam finding, anticoagulation, or eGFR...')}
                  type="text"
                  value={clinicalDetail}
                />
              </div>

              <textarea
                aria-label={text('Editable 2-line requisition')}
                className="v2-req-textarea"
                onChange={(e) => {
                  setRequisitionDraft(e.target.value);
                  setReqManuallyEdited(true);
                }}
                rows={3}
                value={requisitionDraft}
              />
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
