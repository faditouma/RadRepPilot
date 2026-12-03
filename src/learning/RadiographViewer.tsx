import { useEffect, useRef, useState } from 'react';
import type { QuizCase } from './quizEngine';

export function RadiographViewer({ study }: { study: QuizCase }) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const [view, setView] = useState(0);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [inverted, setInverted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [retry, setRetry] = useState(0);

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
    setInverted(false);
  };

  useEffect(() => {
    setView(0);
    resetView();
  }, [study.id]);

  useEffect(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setLoaded(false);
    setError(false);
  }, [view, study.id]);

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  const changeScale = (delta: number) => setScale((s) => Math.max(0.5, Math.min(5, Number((s + delta).toFixed(2)))));

  const clampPan = (x: number, y: number) => {
    const r = box.current?.getBoundingClientRect();
    const maxX = ((r?.width || 600) * Math.max(scale, 1)) / 2;
    const maxY = ((r?.height || 500) * Math.max(scale, 1)) / 2;
    setPan({
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    });
  };

  const asset = study.assets[view] || study.assets[0];
  const srcBase = asset?.imageUrl || asset?.path || '';
  const imageSrc = retry ? `${srcBase}${srcBase.includes('?') ? '&' : '?'}retry=${retry}` : srcBase;
  const filterCss = `brightness(${brightness}%) contrast(${contrast}%)${inverted ? ' invert(1)' : ''}`;

  return (
    <div className="lrn-viewer" ref={box}>
      <div className="lrn-viewer-toolbar">
        <span>
          Image {view + 1} of {study.assets.length} · {Math.round(scale * 100)}%
        </span>
        <div className="lrn-viewer-controls">
          <button aria-label="Zoom out" onClick={() => changeScale(-0.25)} type="button">
            −
          </button>
          <button aria-label="Zoom in" onClick={() => changeScale(0.25)} type="button">
            +
          </button>
          <button aria-pressed={inverted} onClick={() => setInverted((v) => !v)} type="button">
            Invert
          </button>
          <button onClick={resetView} type="button">
            Reset
          </button>
          <button
            onClick={async () => {
              try {
                if (fullscreen) await document.exitFullscreen();
                else await box.current?.requestFullscreen();
              } catch {
                // Fullscreen not supported in current browser context.
              }
            }}
            type="button"
          >
            {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
        </div>
      </div>

      <div className="lrn-window-bar">
        <label>
          <span>Brightness</span>
          <input
            aria-label="Brightness"
            max={180}
            min={40}
            onChange={(e) => setBrightness(Number(e.target.value))}
            type="range"
            value={brightness}
          />
        </label>
        <label>
          <span>Contrast</span>
          <input
            aria-label="Contrast"
            max={200}
            min={50}
            onChange={(e) => setContrast(Number(e.target.value))}
            type="range"
            value={contrast}
          />
        </label>
      </div>

      <div
        className="lrn-image-canvas"
        role="region"
        aria-label="Radiograph: zoom with controls, drag to pan"
        tabIndex={0}
        onKeyDown={(e) => {
          if (['+', '=', '-', '0', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
            e.preventDefault();
          }
          if (['+', '='].includes(e.key)) changeScale(0.25);
          if (e.key === '-') changeScale(-0.25);
          if (e.key === '0') resetView();
          if (e.key === 'ArrowLeft') clampPan(pan.x - 40, pan.y);
          if (e.key === 'ArrowRight') clampPan(pan.x + 40, pan.y);
          if (e.key === 'ArrowUp') clampPan(pan.x, pan.y - 40);
          if (e.key === 'ArrowDown') clampPan(pan.x, pan.y + 40);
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
            Loading radiograph…
          </p>
        ) : null}
        {error ? (
          <div className="lrn-image-status" role="alert">
            <p>The radiograph could not load. Check your internet connection or retry.</p>
            <button
              onClick={() => {
                setError(false);
                setLoaded(false);
                setRetry((r) => r + 1);
              }}
              type="button"
            >
              Retry image
            </button>
          </div>
        ) : null}
        {asset ? (
          <img
            key={`${asset.path}-${retry}`}
            src={imageSrc}
            alt={`${study.title} — ${asset.label}`}
            draggable={false}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
              filter: filterCss,
              clipPath: asset.cropInset ? `inset(${asset.cropInset})` : undefined,
              visibility: loaded && !error ? 'visible' : 'hidden',
            }}
          />
        ) : null}
      </div>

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
              {a.label}
            </button>
          ))}
        </div>
        <span className="lrn-viewer-hint">Drag to pan · +/− to zoom · 0 to reset</span>
      </div>
    </div>
  );
}
