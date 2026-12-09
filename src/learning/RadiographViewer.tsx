import { useEffect, useRef, useState } from 'react';
import type { QuizCase } from './quizEngine';
import type { LocalizedTeachingCallout } from './caseTeachingMeta';
import { translateCaseText } from './caseFrench';
import { useI18n } from '../i18n/I18nContext';

const WINDOW_PRESETS = [
  { id: 'default', label: 'Default', brightness: 100, contrast: 100 },
  { id: 'contrast', label: 'High Contrast', brightness: 96, contrast: 138 },
  { id: 'soft', label: 'Soft', brightness: 108, contrast: 92 },
  { id: 'bright', label: 'Bright', brightness: 128, contrast: 118 },
] as const;

interface RadiographViewerProps {
  study: QuizCase;
  blindedTitle?: string;
  teachingCallout?: LocalizedTeachingCallout | null;
  canRevealTeaching?: boolean;
  roundsMode?: boolean;
  onToggleRoundsMode?: () => void;
  jumpRequest?: { sliceIndex: number; nonce: number } | null;
}

export function RadiographViewer({
  study,
  blindedTitle,
  teachingCallout,
  canRevealTeaching = false,
  roundsMode = false,
  onToggleRoundsMode,
  jumpRequest,
}: RadiographViewerProps) {
  const { clinicalText, language, text } = useI18n();
  const caseLabel = (str: string) => translateCaseText(str, language, clinicalText);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pendingJumpSliceRef = useRef<number | null>(null);
  const [view, setView] = useState(0);
  const [sliceIndex, setSliceIndex] = useState(0);
  const [cinePlaying, setCinePlaying] = useState(false);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [inverted, setInverted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [retry, setRetry] = useState(0);
  const [showCallout, setShowCallout] = useState(false);

  const asset = study.assets[view] || study.assets[0];
  const slices = asset?.slices && asset.slices.length > 1 ? asset.slices : null;
  const isStack = Boolean(slices && slices.length > 1);
  const totalSlices = slices ? slices.length : 1;

  const keySliceIndex =
    isStack && view === 0 && typeof teachingCallout?.keySliceIndex === 'number'
      ? Math.max(0, Math.min(totalSlices - 1, teachingCallout.keySliceIndex))
      : undefined;

  const secondarySliceIndex =
    isStack && view === 0 && typeof teachingCallout?.secondarySliceIndex === 'number'
      ? Math.max(0, Math.min(totalSlices - 1, teachingCallout.secondarySliceIndex))
      : undefined;

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
    setInverted(false);
  };

  useEffect(() => {
    setView(0);
    setCinePlaying(false);
    setShowCallout(false);
    resetView();
  }, [study.id]);

  useEffect(() => {
    if (!canRevealTeaching) {
      setShowCallout(false);
    }
  }, [canRevealTeaching]);

  useEffect(() => {
    const pendingTarget = pendingJumpSliceRef.current;
    pendingJumpSliceRef.current = null;
    const defaultStart = slices ? Math.max(0, Math.floor(slices.length * 0.25)) : 0;
    const startSlice =
      slices && pendingTarget !== null
        ? Math.max(0, Math.min(slices.length - 1, pendingTarget))
        : defaultStart;
    setSliceIndex(startSlice);
    setCinePlaying(false);
    setScale(1);
    setPan({ x: 0, y: 0 });
    setLoaded(false);
    setError(false);
  }, [view, study.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Allow external "Jump to Key Slice" triggers from Step 3 Attending Review (even from view !== 0)
  useEffect(() => {
    if (!jumpRequest) return;
    const primarySlices = study.assets[0]?.slices;
    if (!primarySlices || primarySlices.length <= 1) return;
    const clamped = Math.max(0, Math.min(primarySlices.length - 1, jumpRequest.sliceIndex));
    setCinePlaying(false);
    if (view !== 0) {
      pendingJumpSliceRef.current = clamped;
      setView(0);
    } else {
      setSliceIndex(clamped);
    }
  }, [jumpRequest, study.assets]); // eslint-disable-line react-hooks/exhaustive-deps

  // Gentle neighboring slice preload (-2 to +3) to avoid Wikimedia HTTP 429 burst throttling
  useEffect(() => {
    if (!slices || typeof Image === 'undefined') return;
    const indices: number[] = [];
    for (let offset = -2; offset <= 3; offset += 1) {
      if (offset === 0) continue;
      const idx = sliceIndex + offset;
      if (idx >= 0 && idx < slices.length) indices.push(idx);
    }
    if (canRevealTeaching && keySliceIndex !== undefined && !indices.includes(keySliceIndex)) {
      indices.push(keySliceIndex);
    }
    indices.forEach((idx) => {
      const img = new Image();
      img.src = slices[idx];
    });
  }, [canRevealTeaching, keySliceIndex, sliceIndex, slices]);

  // Cine loop timer
  useEffect(() => {
    if (!cinePlaying || !isStack) return;
    const timer = window.setInterval(() => {
      setSliceIndex((prev) => (prev + 1) % totalSlices);
    }, 220);
    return () => window.clearInterval(timer);
  }, [cinePlaying, isStack, totalSlices]);

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  const changeScale = (delta: number) =>
    setScale((s) => Math.max(0.5, Math.min(5, Number((s + delta).toFixed(2)))));

  const stepSlice = (delta: number) => {
    if (!isStack) return;
    setSliceIndex((prev) => Math.max(0, Math.min(totalSlices - 1, prev + delta)));
  };

  const jumpToSlice = (targetIdx: number) => {
    if (!isStack) return;
    setCinePlaying(false);
    setSliceIndex(Math.max(0, Math.min(totalSlices - 1, targetIdx)));
  };

  const clampPan = (x: number, y: number) => {
    const r = box.current?.getBoundingClientRect();
    const maxX = ((r?.width || 600) * Math.max(scale, 1)) / 2;
    const maxY = ((r?.height || 500) * Math.max(scale, 1)) / 2;
    setPan({
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    });
  };

  const currentSrcBase =
    isStack && slices
      ? slices[Math.min(sliceIndex, slices.length - 1)]
      : asset?.imageUrl || asset?.path || '';
  const imageSrc = retry
    ? `${currentSrcBase}${currentSrcBase.includes('?') ? '&' : '?'}retry=${retry}`
    : currentSrcBase;
  const filterCss = `brightness(${brightness}%) contrast(${contrast}%)${inverted ? ' invert(1)' : ''}`;
  const isAtKeySlice =
    canRevealTeaching && keySliceIndex !== undefined && sliceIndex === keySliceIndex;
  const isAtSecondarySlice =
    canRevealTeaching && secondarySliceIndex !== undefined && sliceIndex === secondarySliceIndex;

  return (
    <div className={`lrn-viewer ${roundsMode ? 'rounds-expanded' : ''}`} ref={box}>
      <div className="lrn-viewer-toolbar">
        <span>
          {isStack
            ? `${text(study.modality)} · ${text('Slice')} ${sliceIndex + 1} / ${totalSlices}`
            : `${text(study.modality)} · ${text('Image')} ${view + 1} / ${study.assets.length}`}{' '}
          · {Math.round(scale * 100)}%
        </span>
        <div className="lrn-viewer-controls">
          {isStack ? (
            <button
              aria-pressed={cinePlaying}
              className={cinePlaying ? 'active' : ''}
              onClick={() => setCinePlaying((p) => !p)}
              type="button"
            >
              {cinePlaying ? `⏸ ${text('Pause')}` : `▶ ${text('Cine')}`}
            </button>
          ) : null}
          <button aria-label={text('Zoom out')} onClick={() => changeScale(-0.25)} type="button">
            −
          </button>
          <button aria-label={text('Zoom in')} onClick={() => changeScale(0.25)} type="button">
            +
          </button>
          <button aria-pressed={inverted} className={inverted ? 'active' : ''} onClick={() => setInverted((v) => !v)} type="button">
            {text('Invert')}
          </button>
          <button onClick={resetView} type="button">
            {text('Reset')}
          </button>
          {onToggleRoundsMode ? (
            <button
              aria-pressed={roundsMode}
              className={roundsMode ? 'active' : 'lrn-rounds-btn'}
              onClick={onToggleRoundsMode}
              type="button"
            >
              {roundsMode ? text('Exit Rounds View') : text('Rounds View')}
            </button>
          ) : null}
          <button
            onClick={async () => {
              try {
                if (fullscreen) await document.exitFullscreen();
                else await box.current?.requestFullscreen();
              } catch {
                // Fullscreen unavailable
              }
            }}
            type="button"
          >
            {fullscreen ? text('Exit fullscreen') : text('Fullscreen')}
          </button>
        </div>
      </div>

      <div className="lrn-window-bar">
        <div className="lrn-window-sliders">
          <label>
            <span>{text('Brightness')}</span>
            <input
              aria-label={text('Brightness')}
              max={180}
              min={40}
              onChange={(e) => setBrightness(Number(e.target.value))}
              type="range"
              value={brightness}
            />
          </label>
          <label>
            <span>{text('Contrast')}</span>
            <input
              aria-label={text('Contrast')}
              max={200}
              min={50}
              onChange={(e) => setContrast(Number(e.target.value))}
              type="range"
              value={contrast}
            />
          </label>
        </div>
        <div className="lrn-preset-pills">
          {WINDOW_PRESETS.map((preset) => (
            <button
              className={brightness === preset.brightness && contrast === preset.contrast ? 'active' : ''}
              key={preset.id}
              onClick={() => {
                setBrightness(preset.brightness);
                setContrast(preset.contrast);
              }}
              type="button"
            >
              {text(preset.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Post-submission / Rounds Teaching Action Strip */}
      {canRevealTeaching && teachingCallout ? (
        <div className="lrn-teaching-bar">
          <div className="lrn-teaching-actions">
            {keySliceIndex !== undefined ? (
              <button
                className={`lrn-keyslice-btn ${isAtKeySlice ? 'active' : ''}`}
                onClick={() => jumpToSlice(keySliceIndex)}
                type="button"
              >
                ★ {text('Jump to Key Slice')} ({keySliceIndex + 1}/{totalSlices})
              </button>
            ) : null}
            {secondarySliceIndex !== undefined ? (
              <button
                className={`lrn-keyslice-btn secondary ${isAtSecondarySlice ? 'active' : ''}`}
                onClick={() => jumpToSlice(secondarySliceIndex)}
                type="button"
              >
                ◆ {teachingCallout.secondarySliceLabel} ({secondarySliceIndex + 1}/{totalSlices})
              </button>
            ) : null}
          </div>
          <button
            aria-expanded={showCallout}
            className={`lrn-callout-toggle ${showCallout ? 'active' : ''}`}
            onClick={() => setShowCallout((v) => !v)}
            type="button"
          >
            {showCallout ? text('Hide Attending Callout') : text('Attending Teaching Callout')}
          </button>
        </div>
      ) : null}

      <div
        className="lrn-image-canvas"
        role="region"
        aria-label={
          isStack
            ? text('Cross-sectional stack: scroll mouse wheel to change slices, drag to pan')
            : text('Medical image: zoom with controls, drag to pan')
        }
        tabIndex={0}
        onWheel={(e) => {
          if (!isStack) return;
          e.preventDefault();
          setCinePlaying(false);
          stepSlice(e.deltaY > 0 ? 1 : -1);
        }}
        onKeyDown={(e) => {
          if (['+', '=', '-', '0', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
            e.preventDefault();
          }
          if (['+', '='].includes(e.key)) changeScale(0.25);
          if (e.key === '-') changeScale(-0.25);
          if (e.key === '0') resetView();
          if (e.key === ' ' && isStack) setCinePlaying((p) => !p);
          if (isStack) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') stepSlice(1);
            if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') stepSlice(-1);
          } else {
            if (e.key === 'ArrowLeft') clampPan(pan.x - 40, pan.y);
            if (e.key === 'ArrowRight') clampPan(pan.x + 40, pan.y);
            if (e.key === 'ArrowUp') clampPan(pan.x, pan.y - 40);
            if (e.key === 'ArrowDown') clampPan(pan.x, pan.y + 40);
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
        }}
        onPointerMove={(e) => {
          if (drag.current) {
            clampPan(drag.current.px + e.clientX - drag.current.x, drag.current.py + e.clientY - drag.current.y);
          }
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        {!loaded && !error ? (
          <p className="lrn-image-status" role="status">
            {text('Loading study…')}
          </p>
        ) : null}
        {error ? (
          <div className="lrn-image-status" role="alert">
            <p>{text('The image could not load. Check your connection or retry.')}</p>
            <button
              onClick={() => {
                setError(false);
                setLoaded(false);
                setRetry((r) => r + 1);
              }}
              type="button"
            >
              {text('Retry image')}
            </button>
          </div>
        ) : null}
        {asset ? (
          <img
            key={`${isStack ? asset.path : currentSrcBase}-${retry}`}
            src={imageSrc}
            alt={`${blindedTitle || study.title} — ${asset.label}${isStack ? ` (${sliceIndex + 1}/${totalSlices})` : ''}`}
            draggable={false}
            onLoad={() => {
              setLoaded(true);
              setError(false);
            }}
            onError={() => setError(true)}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
              filter: filterCss,
              clipPath: asset.cropInset ? `inset(${asset.cropInset})` : undefined,
              visibility: loaded && !error ? 'visible' : 'hidden',
            }}
          />
        ) : null}

        {/* DICOM-style corner HUD */}
        <span className="lrn-hud tl" aria-hidden="true">
          {text(study.modality).toUpperCase()} · {caseLabel(asset?.seriesLabel || asset?.label || '')}
        </span>
        {isStack ? (
          <span className="lrn-hud tr" aria-hidden="true">
            IM {sliceIndex + 1}/{totalSlices}
            {isAtKeySlice ? ` · ★ ${text('KEY')}` : ''}
          </span>
        ) : null}
        <span className="lrn-hud bl" aria-hidden="true">
          {isStack ? text('SCROLL WHEEL · SLIDER · SPACE CINE') : text('DRAG TO PAN · +/− ZOOM')}
        </span>
      </div>

      {/* Toggleable Attending Teaching Callout Drawer */}
      {canRevealTeaching && showCallout && teachingCallout ? (
        <div className="lrn-callout-drawer" role="region" aria-label={text('Attending Teaching Callout')}>
          <div className="lrn-callout-head">
            <strong>
              {text('Attending Teaching Callout')}
              {teachingCallout.keySliceLabel ? ` · ${teachingCallout.keySliceLabel}` : ''}
            </strong>
            <button onClick={() => setShowCallout(false)} type="button">
              {text('Hide')}
            </button>
          </div>
          <ul>
            {teachingCallout.keyFindings.map((finding) => (
              <li key={finding}>{finding}</li>
            ))}
          </ul>
          <p className="lrn-callout-pitfall">
            <strong>{text('On-Call Pitfall')}:</strong> {teachingCallout.pitfall}
          </p>
          {teachingCallout.canadianPearl ? (
            <p className="lrn-callout-pearl">
              <strong>{text('Canadian Clinical Pearl')}:</strong> {teachingCallout.canadianPearl}
            </p>
          ) : null}
        </div>
      ) : null}

      {isStack ? (
        <div className="lrn-stack-bar">
          <button
            aria-label={text('Previous slice')}
            disabled={sliceIndex <= 0}
            onClick={() => {
              setCinePlaying(false);
              stepSlice(-1);
            }}
            type="button"
          >
            ◀
          </button>
          <div className="lrn-slider-wrap">
            <input
              aria-label={text('Scroll through slices')}
              className="lrn-slice-slider"
              max={totalSlices - 1}
              min={0}
              onChange={(e) => {
                setCinePlaying(false);
                setSliceIndex(Number(e.target.value));
              }}
              type="range"
              value={sliceIndex}
            />
            {canRevealTeaching && keySliceIndex !== undefined ? (
              <span
                aria-hidden="true"
                className="lrn-key-marker"
                style={{ left: `${(keySliceIndex / Math.max(1, totalSlices - 1)) * 100}%` }}
                title={teachingCallout?.keySliceLabel}
              />
            ) : null}
          </div>
          <button
            aria-label={text('Next slice')}
            disabled={sliceIndex >= totalSlices - 1}
            onClick={() => {
              setCinePlaying(false);
              stepSlice(1);
            }}
            type="button"
          >
            ▶
          </button>
          <span className="lrn-slice-counter">
            {sliceIndex + 1} / {totalSlices}
          </span>
        </div>
      ) : null}

      <div className="lrn-view-bar">
        <div className="lrn-view-buttons">
          {study.assets.map((a, i) => (
            <button
              key={a.path}
              className={view === i ? 'active' : ''}
              aria-pressed={view === i}
              onClick={() => setView(i)}
              type="button"
            >
              {caseLabel(a.label)}
            </button>
          ))}
        </div>
        <span className="lrn-viewer-hint">
          {isStack
            ? text('Mouse wheel or slider to scroll slices · Drag to pan · 0 to reset')
            : text('Drag to pan · +/− to zoom · 0 to reset')}
        </span>
      </div>
    </div>
  );
}
