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

export function HeroWorkstationVisual() {
  const { text } = useI18n();
  return (
    <div className="v2-hero-visual" aria-hidden="true">
      <div className="v2-hv-topbar">
        <div className="v2-hv-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="v2-hv-label">{text('RADREPPILOT · CLINICAL WORKSPACE')}</span>
        <span className="v2-hv-badge">EN / FR</span>
      </div>

      <div className="v2-hv-body">
        <div className="v2-hv-viewport">
          <svg viewBox="0 0 220 180" className="v2-hv-xray" fill="none">
            <defs>
              <radialGradient id="lungGlow" cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="220" height="180" rx="10" fill="#070d16" />
            <rect width="220" height="180" rx="10" fill="url(#lungGlow)" />
            {/* Spine / Trachea */}
            <path d="M110 22v136" stroke="#334155" strokeWidth="7" strokeLinecap="round" strokeDasharray="6 6" />
            <path d="M110 26v42" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
            {/* Clavicles */}
            <path d="M104 42 Q80 34 52 44" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            <path d="M116 42 Q140 34 168 44" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            {/* Right Lung Field */}
            <path
              d="M99 48 C76 48 56 72 52 108 C49 132 56 146 72 146 C86 146 96 138 100 130 Z"
              fill="#1e293b"
              fillOpacity="0.55"
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            {/* Left Lung Field */}
            <path
              d="M121 48 C144 48 164 72 168 108 C171 132 164 146 148 146 C134 146 124 138 120 130 Z"
              fill="#1e293b"
              fillOpacity="0.55"
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            {/* Ribs subtle arcs */}
            <path d="M62 72 Q84 64 98 70M56 92 Q80 84 98 90M54 114 Q78 106 98 112" stroke="#94a3b8" strokeWidth="1" strokeOpacity="0.28" />
            <path d="M158 72 Q136 64 122 70M164 92 Q140 84 122 90M166 114 Q142 106 122 112" stroke="#94a3b8" strokeWidth="1" strokeOpacity="0.28" />
            {/* Focus reticle on RML / apical zone */}
            <circle cx="77" cy="96" r="16" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="77" cy="96" r="3" fill="#38bdf8" />
            <text x="14" y="24" fill="#94a3b8" fontSize="9" fontFamily="ui-monospace, monospace">PA · W/L</text>
            <text x="184" y="24" fill="#38bdf8" fontSize="9" fontFamily="ui-monospace, monospace">L</text>
            <text x="14" y="168" fill="#64748b" fontSize="8.5" fontFamily="ui-monospace, monospace">ZOOM 100% · WINDOWING</text>
          </svg>
        </div>

        <div className="v2-hv-steps">
          <div className="v2-hv-step">
            <span className="v2-hv-dot green" />
            <div>
              <strong>{text('Imaging Selector')}</strong>
              <small>{text('Evidence-based ordering')}</small>
            </div>
          </div>
          <div className="v2-hv-step">
            <span className="v2-hv-dot blue" />
            <div>
              <strong>{text('Active Case Studio')}</strong>
              <small>{text('Commit findings before reveal')}</small>
            </div>
          </div>
          <div className="v2-hv-step">
            <span className="v2-hv-dot teal" />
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
