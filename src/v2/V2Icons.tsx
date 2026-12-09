import type { SVGProps } from 'react';
import { useI18n } from '../i18n/I18nContext';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size = 18): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
}

export function ScanIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 8V6a2 2 0 0 1 2-2h2" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 6.5v2M12 15.5v2M6.5 12h2M15.5 12h2" />
    </svg>
  );
}

export function CompassIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
    </svg>
  );
}

export function TemplateIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z" />
      <path d="M9.2 12.2l1.9 1.9 3.8-4" />
    </svg>
  );
}

export function CalculatorIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8.5 7h7M8.5 12h1.5M12 12h1.5M15.5 12h0.1M8.5 16h1.5M12 16h3.5" />
    </svg>
  );
}

export function BrainIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M9.5 4.5a3 3 0 0 0-3 3v.5a2.5 2.5 0 0 0-1 4.7A3 3 0 0 0 8 18h1.5V4.5z" />
      <path d="M14.5 4.5a3 3 0 0 1 3 3v.5a2.5 2.5 0 0 1 1 4.7A3 3 0 0 1 16 18h-1.5V4.5z" />
      <path d="M12 4.5V19" />
    </svg>
  );
}

export function LungsIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 4v8" />
      <path d="M12 9.5c-2.2 0-4.2 1.2-5.4 3.2C5.2 15 4.5 17.5 4.8 19c.3 1.2 1.8 1.5 3.3 1 1.3-.4 2.4-1.5 2.4-3V11" />
      <path d="M12 9.5c2.2 0 4.2 1.2 5.4 3.2 1.4 2.3 2.1 4.8 1.8 6.3-.3 1.2-1.8 1.5-3.3 1-1.3-.4-2.4-1.5-2.4-3V11" />
    </svg>
  );
}

export function AbdomenIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="5" y="4" width="14" height="16" rx="5" />
      <path d="M9 10h6M9 14h6" />
    </svg>
  );
}

export function BoneIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M17 5a2 2 0 1 1 2 2 2 2 0 1 1-2 2l-8 8a2 2 0 1 1-2 2 2 2 0 1 1-2-2 2 2 0 1 1 2-2l8-8a2 2 0 1 1 2-2z" />
    </svg>
  );
}

export function PulseIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M3 12h4l2.2-5 3.6 10 2.2-5H21" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.3l2.3 2.3 4.7-4.9" />
    </svg>
  );
}

export function InfoCircleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10.5v5.5M12 7.5h.01" />
    </svg>
  );
}

export function AlertTriangleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M10.3 4.3L2.8 17.5a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z" />
      <path d="M12 9.5v4M12 16.5h.01" />
    </svg>
  );
}

export function ClipboardCheckIcon({ size = 17, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5h6a1 1 0 0 0-1-1.5h-4a1 1 0 0 0-1 1.5z" />
      <path d="M9 12.5l2 2 4-4" />
    </svg>
  );
}

export function AwardIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L7.5 21l4.5-2.2L16.5 21 15 13.5" />
    </svg>
  );
}

export function LayersIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <polygon points="12 3 3 8 12 13 21 8 12 3" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17.5l9 5 9-5" />
    </svg>
  );
}

export function CameraIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

export function DownloadIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 4v11" />
      <path d="M7.5 11.5L12 16l4.5-4.5" />
      <path d="M4 19h16" />
    </svg>
  );
}

const HERO_RADIOGRAPH_URL =
  'https://upload.wikimedia.org/wikipedia/commons/a/a1/Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg';

export function HeroWorkstationVisual() {
  const { text } = useI18n();
  return (
    <div className="v2-hero-visual">
      <div className="v2-hv-topbar">
        <div className="v2-hv-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="v2-hv-label">{text('RADREPPILOT · CLINICAL WORKSPACE')}</span>
        <span className="v2-hv-badge">EN / FR</span>
      </div>

      <div className="v2-hv-body">
        <div className="v2-hv-viewport">
          <img
            alt={text('Normal PA chest radiograph preview')}
            className="v2-hv-real-xray"
            loading="eager"
            src={HERO_RADIOGRAPH_URL}
          />
          <span className="v2-hv-overlay tl" aria-hidden="true">{text('PA CHEST')}</span>
          <span className="v2-hv-overlay tr" aria-hidden="true">{text('L')}</span>
          <span className="v2-hv-overlay bl" aria-hidden="true">{text('W/L · ZOOM 100%')}</span>
        </div>

        <div className="v2-hv-steps">
          <div className="v2-hv-step">
            <span className="v2-hv-dot green" aria-hidden="true" />
            <div>
              <strong>{text('Imaging Selector')}</strong>
              <small>{text('Evidence-based ordering')}</small>
            </div>
          </div>
          <div className="v2-hv-step">
            <span className="v2-hv-dot blue" aria-hidden="true" />
            <div>
              <strong>{text('Active Case Studio')}</strong>
              <small>{text('Commit findings before reveal')}</small>
            </div>
          </div>
          <div className="v2-hv-step">
            <span className="v2-hv-dot teal" aria-hidden="true" />
            <div>
              <strong>{text('Attending Reference Diff')}</strong>
              <small>{text('Side-by-side structured review')}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
