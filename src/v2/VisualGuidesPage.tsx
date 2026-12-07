import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  visualGuideCategories,
  visualGuides,
  type VisualGuide,
  type VisualGuideCategory,
} from './visualGuidesData';
import { getLocalizedVisualGuide } from './visualGuidesFr';
import { VisualGuideCard } from './VisualGuideCard';
import { exportVisualGuidePng } from './exportGuideCardPng';
import { DownloadIcon, LayersIcon } from './V2Icons';

export function VisualGuidesPage() {
  const { language, text } = useI18n();
  const [category, setCategory] = useState<'All' | VisualGuideCategory>('All');
  const [query, setQuery] = useState('');
  const [modalGuide, setModalGuide] = useState<VisualGuide | null>(null);

  useEffect(() => {
    if (!modalGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalGuide(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalGuide]);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visualGuides.filter((g) => {
      const catOk = category === 'All' || g.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const loc = getLocalizedVisualGuide(g, language);
      const hay = `${g.title} ${g.subtitle} ${g.modalityBadge} ${g.takeaway} ${loc.title} ${loc.takeaway} ${g.referenceNote}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, language, query]);

  return (
    <main className="v2-page">
      <header className="v2-page-head">
        <div>
          <span className="v2-door-tag">
            <LayersIcon size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            {text('Screenshot-Ready Clinical Visuals')} · {visualGuides.length} {text('Guides')}
          </span>
          <h1>{text('Visual Guides')}</h1>
          <p>
            {text(
              'Clean, high-yield radiology protocols, key measurements, and can’t-miss mimics framed for phone screenshots or crisp PNG export.',
            )}
          </p>
        </div>
      </header>

      <div className="v2-vg-controls">
        <div className="v2-search-box" style={{ flex: '1 1 280px', maxWidth: 440 }}>
          <input
            aria-label={text('Search visual guides')}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={text('Search PE, stroke, appendicitis, Bosniak, FAST, contrast phases...')}
            type="search"
            value={query}
          />
          {query ? (
            <button onClick={() => setQuery('')} type="button">
              {text('Clear')}
            </button>
          ) : null}
        </div>

        <div className="v2-chip-wrap" role="tablist" aria-label={text('Filter guides by specialty')}>
          {visualGuideCategories.map((cat) => {
            const count =
              cat === 'All'
                ? visualGuides.length
                : visualGuides.filter((g) => g.category === cat).length;
            return (
              <button
                className={`v2-chip ${category === cat ? 'active' : ''}`}
                key={cat}
                onClick={() => setCategory(cat)}
                role="tab"
                type="button"
              >
                {text(cat)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filteredGuides.length === 0 ? (
        <div className="v2-card">
          <p style={{ margin: 0, color: '#64748b' }}>
            {text('No visual guides matched your search.')}
          </p>
        </div>
      ) : (
        <section className="v2-vg-grid" aria-label={text('Visual Guides')}>
          {filteredGuides.map((guide) => (
            <VisualGuideCard
              guide={guide}
              key={guide.id}
              onOpenScreenshot={(g) => setModalGuide(g)}
            />
          ))}
        </section>
      )}

      {modalGuide ? (
        <div
          aria-label={text('Screenshot View')}
          aria-modal="true"
          className="v2-vg-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalGuide(null);
          }}
          role="dialog"
        >
          <div className="v2-vg-modal">
            <div className="v2-vg-modal-bar">
              <span>{text('Screenshot View — framed cleanly for capture or noon rounds')}</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="primary-button"
                  onClick={() => exportVisualGuidePng(getLocalizedVisualGuide(modalGuide, language), language)}
                  type="button"
                >
                  <DownloadIcon size={14} />
                  {text('Save Card (PNG)')}
                </button>
                <button
                  className="v2-disclosure-btn"
                  onClick={() => setModalGuide(null)}
                  type="button"
                >
                  {text('Close')}
                </button>
              </div>
            </div>
            <VisualGuideCard guide={modalGuide} inScreenshotModal />
          </div>
        </div>
      ) : null}
    </main>
  );
}
