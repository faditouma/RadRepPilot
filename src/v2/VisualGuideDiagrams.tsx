import type { VisualDiagramKind } from './visualGuidesData';

/**
 * Light-slate (#F8FAFC) BioRender / NEJM Visual Abstract editorial SVGs.
 * Strictly text-free so visual illustrations pair cleanly with dynamic EN/FR labels.
 */
export function VisualGuideDiagram({ kind }: { kind: VisualDiagramKind }) {
  return (
    <div className="v2-vg-diagram-box">
      <svg
        aria-hidden="true"
        className="v2-vg-svg"
        viewBox="0 0 640 360"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vgSlateGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
          <linearGradient id="vgBlueOrg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#93c5fd" />
          </linearGradient>
          <linearGradient id="vgTealOrg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ccfbf1" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
          <linearGradient id="vgAmberGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fcd34d" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="640" height="360" fill="url(#vgSlateGrad)" />
        {renderDiagramContent(kind)}
      </svg>
    </div>
  );
}

function renderDiagramContent(kind: VisualDiagramKind) {
  switch (kind) {
    case 'diverticulitis-pancreatitis':
      return (
        <>
          <line x1="320" y1="34" x2="320" y2="326" stroke="#cbd5e1" strokeWidth="2" />
          {/* LEFT: Sigmoid Diverticulitis with Perforation */}
          <g>
            {/* Amber pericolic fat stranding cloud */}
            <ellipse cx="165" cy="185" rx="108" ry="110" fill="url(#vgAmberGlow)" opacity="0.45" />
            {/* Sigmoid tubular bowel with haustra & diverticula */}
            <path
              d="M115 58 C100 105, 112 150, 122 185 C132 225, 115 268, 128 310"
              stroke="#1e293b"
              strokeWidth="44"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M115 58 C100 105, 112 150, 122 185 C132 225, 115 268, 128 310"
              stroke="#93c5fd"
              strokeWidth="36"
              strokeLinecap="round"
              fill="none"
            />
            {/* Outpouching diverticula */}
            <circle cx="90" cy="116" r="11" fill="#60a5fa" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="148" cy="128" r="10" fill="#60a5fa" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="94" cy="245" r="11" fill="#60a5fa" stroke="#1e293b" strokeWidth="2.5" />
            {/* Focal crimson inflamed segment & perforated diverticulum */}
            <path
              d="M116 154 C122 175, 128 198, 124 222"
              stroke="#dc2626"
              strokeWidth="44"
              strokeLinecap="round"
              opacity="0.82"
              fill="none"
            />
            <path
              d="M150 186 C170 184, 180 198, 166 208 C156 214, 146 206, 146 196"
              fill="#dc2626"
              stroke="#7f1d1d"
              strokeWidth="2.5"
            />
            {/* Extraluminal gas bubbles */}
            <circle cx="195" cy="176" r="9" fill="#0f172a" stroke="#dc2626" strokeWidth="2" />
            <circle cx="212" cy="196" r="6" fill="#0f172a" stroke="#dc2626" strokeWidth="1.8" />
            <circle cx="188" cy="212" r="7" fill="#0f172a" stroke="#dc2626" strokeWidth="1.8" />
            <ellipse cx="226" cy="238" rx="22" ry="15" fill="#d97706" opacity="0.72" stroke="#92400e" strokeWidth="2" />
            <circle cx="226" cy="238" r="6" fill="#0f172a" />
          </g>

          {/* RIGHT: Acute Exudative Pancreatitis */}
          <g>
            {/* Duodenal C-loop */}
            <path
              d="M398 118 C362 126, 355 218, 405 236"
              stroke="#1e293b"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M398 118 C362 126, 355 218, 405 236"
              stroke="#dbeafe"
              strokeWidth="20"
              strokeLinecap="round"
              fill="none"
            />
            {/* Swollen peripancreatic fluid halo */}
            <path
              d="M385 152 C430 120, 520 124, 578 148 C605 162, 598 205, 558 214 C505 224, 445 245, 396 226 C375 212, 370 172, 385 152 Z"
              fill="url(#vgTealOrg)"
              opacity="0.75"
              stroke="#0f766e"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Edematous pancreas body & tail */}
            <path
              d="M402 184 C412 162, 444 166, 488 158 C532 150, 566 146, 576 164 C584 180, 555 198, 502 198 C455 198, 434 218, 408 212 C394 208, 394 194, 402 184 Z"
              fill="#f59e0b"
              opacity="0.78"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Necrotic focus / duct */}
            <path d="M418 190 Q492 178 560 166" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="508" cy="176" rx="18" ry="11" fill="#dc2626" opacity="0.85" />
          </g>
        </>
      );

    case 'cxr-landmarks':
      return (
        <>
          {/* Outer thorax silhouette */}
          <path
            d="M150 326 C152 210, 178 102, 240 76 L278 60 L362 60 L400 76 C462 102, 488 210, 490 326"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2.5"
          />
          {/* Right Lung (collapsed at apex for pneumothorax) */}
          <path
            d="M294 98 C258 98, 224 134, 210 188 C196 244, 198 286, 206 300 C244 294, 276 292, 294 298 Z"
            fill="url(#vgBlueOrg)"
            stroke="#1e293b"
            strokeWidth="2.2"
          />
          {/* Retracted crimson apical visceral pleural edge */}
          <path
            d="M210 154 C218 106, 250 84, 286 96"
            fill="none"
            stroke="#dc2626"
            strokeWidth="3.5"
            strokeDasharray="6 3"
          />
          <path
            d="M206 160 C216 112, 248 90, 286 102 L292 128 C256 122, 226 144, 206 160 Z"
            fill="#fecaca"
            opacity="0.55"
          />
          {/* Left Lung */}
          <path
            d="M346 98 C382 98, 416 134, 430 188 C444 244, 442 286, 434 300 C396 294, 364 292, 346 298 Z"
            fill="url(#vgBlueOrg)"
            stroke="#1e293b"
            strokeWidth="2.2"
          />
          {/* Trachea & Carina */}
          <path
            d="M306 42 V146 L272 182 M334 42 V146 L368 182 M306 146 Q320 156 334 146"
            fill="none"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Teal Endotracheal Tube terminating cleanly 3-5 cm above carina */}
          <path d="M320 26 V118" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
          <circle cx="320" cy="118" r="5.5" fill="#0f766e" />
          {/* Cobalt CVC descending right IJV/SVC to cavoatrial junction */}
          <path
            d="M222 46 C248 74, 284 96, 286 142 V198"
            fill="none"
            stroke="#0f4c81"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="286" cy="198" r="5" fill="#0f4c81" />
          {/* Right Hemidiaphragm + Free Air Crescent */}
          <path d="M196 314 Q252 276 306 310" fill="none" stroke="#1e293b" strokeWidth="3" />
          <path
            d="M214 302 Q254 274 292 298 Q254 288 214 302 Z"
            fill="#dc2626"
            opacity="0.85"
          />
        </>
      );

    case 'msk-meniscus-hip':
      return (
        <>
          <line x1="320" y1="34" x2="320" y2="326" stroke="#cbd5e1" strokeWidth="2" />
          {/* LEFT: Sagittal Knee MRI Bucket-Handle (Double PCL) */}
          <g>
            {/* Distal Femur */}
            <path
              d="M116 44 L132 138 C134 166, 178 176, 198 152 C214 134, 198 92, 188 44 Z"
              fill="#e2e8f0"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Proximal Tibia */}
            <path
              d="M104 206 C138 198, 192 198, 222 212 L208 318 L120 318 Z"
              fill="#e2e8f0"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Native Intact PCL */}
            <path
              d="M150 156 C164 174, 178 190, 192 206"
              stroke="#0f4c81"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            {/* Displaced crimson Bucket-Handle Meniscus fragment parallel below PCL (Double PCL) */}
            <path
              d="M138 174 C150 190, 162 200, 174 208"
              stroke="#dc2626"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
            {/* Small triangular posterior horn residual */}
            <polygon points="196,198 220,186 218,205" fill="#0f766e" stroke="#1e293b" strokeWidth="1.5" />
          </g>

          {/* RIGHT: Hip / Femoral Neck Fracture + Shenton Line */}
          <g>
            {/* Acetabulum pelvis */}
            <path
              d="M424 52 C432 94, 410 132, 426 174 C446 214, 496 220, 504 176 C474 172, 464 132, 494 114 C480 86, 472 62, 468 46"
              fill="#e2e8f0"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Proximal Femur Head, Neck & Shaft */}
            <path
              d="M482 128 C514 118, 534 152, 514 178 L556 206 L584 188 L592 222 L578 320 L526 320 L524 236 L484 198 C464 182, 460 138, 482 128 Z"
              fill="#dbeafe"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            {/* Crimson femoral neck fracture line */}
            <path
              d="M506 146 L548 220"
              stroke="#dc2626"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Shenton arc highlight */}
            <path
              d="M446 216 Q492 204 526 238"
              fill="none"
              stroke="#d97706"
              strokeWidth="3.5"
              strokeDasharray="6 4"
            />
          </g>
        </>
      );

    case 'ctpa-rv-strain':
      return (
        <g>
          <path d="M160 220 L290 140 L350 140 L480 220" stroke="#0f4c81" strokeWidth="26" fill="none" strokeLinecap="round" />
          <ellipse cx="320" cy="140" rx="54" ry="20" fill="#dc2626" />
        </g>
      );

    default:
      return (
        <g>
          <rect x="60" y="56" width="520" height="248" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="200" cy="180" r="64" fill="url(#vgBlueOrg)" stroke="#0f4c81" strokeWidth="3" />
          <circle cx="440" cy="180" r="64" fill="url(#vgTealOrg)" stroke="#0f766e" strokeWidth="3" />
          <path d="M274 180 H366" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
  }
}
