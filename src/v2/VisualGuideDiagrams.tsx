import type { VisualDiagramKind } from './visualGuidesData';

export function VisualGuideDiagram({ kind }: { kind: VisualDiagramKind }) {
  return (
    <div className="v2-vg-diagram-box">
      <svg
        aria-hidden="true"
        className="v2-vg-svg"
        viewBox="0 0 640 144"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0" y="0" width="640" height="144" rx="10" fill="#0b1220" />
        {renderDiagramContent(kind)}
      </svg>
    </div>
  );
}

function box(x: number, y: number, w: number, h: number, stroke: string, fill = '#111c30') {
  return <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

function renderDiagramContent(kind: VisualDiagramKind) {
  switch (kind) {
    case 'ctpa-rv-strain':
      return (
        <>
          {box(18, 16, 185, 112, '#ef4444')}
          <text x="110" y="38" fill="#fca5a5" fontSize="11" fontWeight="700" textAnchor="middle">
            1. PA BIFURCATION
          </text>
          <path d="M55 96 L95 72 L125 72 L165 96" stroke="#38bdf8" strokeWidth="10" fill="none" strokeLinecap="round" />
          <ellipse cx="110" cy="72" rx="18" ry="8" fill="#ef4444" />
          <text x="110" y="114" fill="#e2e8f0" fontSize="10" textAnchor="middle">
            Saddle thrombus (&gt;=250 HU)
          </text>

          <path d="M212 72 H234" stroke="#64748b" strokeWidth="2" markerEnd="url(#arr)" />
          {box(242, 16, 185, 112, '#f59e0b')}
          <text x="334" y="38" fill="#fcd34d" fontSize="11" fontWeight="700" textAnchor="middle">
            2. RV / LV RATIO
          </text>
          <rect x="262" y="54" width="84" height="22" rx="4" fill="#ef4444" opacity="0.85" />
          <text x="304" y="69" fill="#ffffff" fontSize="10" fontWeight="700" textAnchor="middle">
            RV &gt; 1.0x
          </text>
          <rect x="352" y="54" width="56" height="22" rx="4" fill="#38bdf8" opacity="0.7" />
          <text x="380" y="69" fill="#ffffff" fontSize="10" fontWeight="700" textAnchor="middle">
            LV
          </text>
          <text x="334" y="102" fill="#e2e8f0" fontSize="10" textAnchor="middle">
            Septal flattening + IVC reflux
          </text>

          {box(442, 16, 180, 112, '#38bdf8')}
          <text x="532" y="38" fill="#7dd3fc" fontSize="11" fontWeight="700" textAnchor="middle">
            3. ESCALATION
          </text>
          <text x="532" y="66" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">
            STAT DIRECT CALL
          </text>
          <text x="532" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Assess troponin, BNP, BP
          </text>
          <text x="532" y="106" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            &amp; PERT activation
          </text>
        </>
      );

    case 'contrast-phases':
      return (
        <>
          {[
            { x: 16, t: '0 s', name: 'NON-CON', use: 'Stone · Blood · Fat', c: '#94a3b8' },
            { x: 172, t: '25–35 s', name: 'ARTERIAL', use: 'CTA · GI Bleed · HCC', c: '#ef4444' },
            { x: 328, t: '65–75 s', name: 'PORTAL VENOUS', use: 'Appy · SBO · Divertic', c: '#38bdf8' },
            { x: 484, t: '3–10 m', name: 'DELAYED', use: 'Extrav · Adrenal · GU', c: '#10b981' },
          ].map((p, i) => (
            <g key={p.name}>
              {box(p.x, 22, 140, 100, p.c)}
              <text x={p.x + 70} y="44" fill={p.c} fontSize="12" fontWeight="700" textAnchor="middle">
                {p.t}
              </text>
              <text x={p.x + 70} y="70" fill="#ffffff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                {p.name}
              </text>
              <text x={p.x + 70} y="96" fill="#cbd5e1" fontSize="10" textAnchor="middle">
                {p.use}
              </text>
              {i < 3 ? <path d={`M${p.x + 143} 72 H${p.x + 153}`} stroke="#64748b" strokeWidth="2" /> : null}
            </g>
          ))}
        </>
      );

    case 'ich-comparison':
      return (
        <>
          {box(16, 16, 192, 112, '#ef4444')}
          <text x="112" y="38" fill="#fca5a5" fontSize="11.5" fontWeight="700" textAnchor="middle">
            EPIDURAL (EDH)
          </text>
          <path d="M52 80 Q112 42 172 80 Q112 104 52 80 Z" fill="#ef4444" opacity="0.85" />
          <text x="112" y="114" fill="#e2e8f0" fontSize="10" textAnchor="middle">
            Biconvex · Stops at sutures
          </text>

          {box(224, 16, 192, 112, '#f59e0b')}
          <text x="320" y="38" fill="#fcd34d" fontSize="11.5" fontWeight="700" textAnchor="middle">
            SUBDURAL (SDH)
          </text>
          <path d="M262 52 Q335 76 268 98 Q318 76 262 52 Z" fill="#f59e0b" opacity="0.9" />
          <path d="M295 54 C350 54 360 96 295 96" stroke="#f59e0b" strokeWidth="8" fill="none" strokeLinecap="round" />
          <text x="320" y="114" fill="#e2e8f0" fontSize="10" textAnchor="middle">
            Crescent · Crosses sutures
          </text>

          {box(432, 16, 192, 112, '#38bdf8')}
          <text x="528" y="38" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            SUBARACHNOID (SAH)
          </text>
          <polygon
            points="528,48 538,66 558,68 542,80 548,98 528,87 508,98 514,80 498,68 518,66"
            fill="#f8fafc"
            opacity="0.9"
          />
          <text x="528" y="116" fill="#e2e8f0" fontSize="10" textAnchor="middle">
            Star sign · Basal cisterns -&gt; CTA
          </text>
        </>
      );

    case 'aortic-dissection':
      return (
        <>
          {box(20, 16, 290, 112, '#ef4444')}
          <text x="165" y="40" fill="#fca5a5" fontSize="12" fontWeight="700" textAnchor="middle">
            STANFORD TYPE A (Ascending +/- Arch)
          </text>
          <path d="M90 106 V68 A36 32 0 0 1 162 68 V106" stroke="#ef4444" strokeWidth="14" fill="none" />
          <line x1="88" y1="74" x2="102" y2="104" stroke="#ffffff" strokeWidth="2.5" />
          <text x="230" y="70" fill="#ffffff" fontSize="11.5" fontWeight="700" textAnchor="middle">
            EMERGENT OR
          </text>
          <text x="230" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Audit Tamponade + Coronaries
          </text>

          {box(330, 16, 290, 112, '#f59e0b')}
          <text x="475" y="40" fill="#fcd34d" fontSize="12" fontWeight="700" textAnchor="middle">
            STANFORD TYPE B (Distal to LSA)
          </text>
          <path d="M390 106 V68 A36 32 0 0 1 462 68 V106" stroke="#64748b" strokeWidth="14" fill="none" />
          <path d="M462 68 V106" stroke="#f59e0b" strokeWidth="14" fill="none" />
          <line x1="458" y1="72" x2="466" y2="104" stroke="#ffffff" strokeWidth="2.5" />
          <text x="542" y="70" fill="#ffffff" fontSize="11.5" fontWeight="700" textAnchor="middle">
            ICU BP / HR CONTROL
          </text>
          <text x="542" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            TEVAR if Malperfusion/Rupture
          </text>
        </>
      );

    case 'appendicitis-cutoffs':
      return (
        <>
          {box(16, 18, 192, 108, '#10b981')}
          <text x="112" y="44" fill="#6ee7b7" fontSize="13" fontWeight="700" textAnchor="middle">
            &lt;= 6 mm
          </text>
          <text x="112" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            NORMAL APPENDIX
          </text>
          <text x="112" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Air-filled or wispy clean fat
          </text>
          <text x="112" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Also hunt Meckel / Epiploic
          </text>

          {box(224, 18, 192, 108, '#f59e0b')}
          <text x="320" y="44" fill="#fcd34d" fontSize="13" fontWeight="700" textAnchor="middle">
            &gt; 6–7 mm + Stranding
          </text>
          <text x="320" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            ACUTE APPENDICITIS
          </text>
          <text x="320" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Wall &gt;2 mm · Hyperemia · Stone
          </text>
          <text x="320" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Check kidneys / ovaries too!
          </text>

          {box(432, 18, 192, 108, '#ef4444')}
          <text x="528" y="44" fill="#fca5a5" fontSize="13" fontWeight="700" textAnchor="middle">
            Wall Defect / Free Air
          </text>
          <text x="528" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            PERFORATED / ABSCESS
          </text>
          <text x="528" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Dropped appendicolith
          </text>
          <text x="528" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Measure collection for IR
          </text>
        </>
      );

    case 'sbo-volvulus':
      return (
        <>
          {box(16, 18, 192, 108, '#38bdf8')}
          <text x="112" y="44" fill="#7dd3fc" fontSize="12" fontWeight="700" textAnchor="middle">
            1. CALIBER THRESHOLD
          </text>
          <text x="112" y="72" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">
            SB &gt;= 3 cm · Cecum &gt;= 9 cm
          </text>
          <text x="112" y="98" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Track to decompressed loop
          </text>

          {box(224, 18, 192, 108, '#f59e0b')}
          <text x="320" y="44" fill="#fcd34d" fontSize="12" fontWeight="700" textAnchor="middle">
            2. TRANSITION CLUES
          </text>
          <text x="320" y="70" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Feces Sign · Hernia · 2 Beaks
          </text>
          <text x="320" y="96" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Whirlpool (Volvulus)
          </text>
          <text x="320" y="112" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Pneumobilia + Stone (Rigler)
          </text>

          {box(432, 18, 192, 108, '#ef4444')}
          <text x="528" y="44" fill="#fca5a5" fontSize="12" fontWeight="700" textAnchor="middle">
            3. ISCHEMIA ALERT
          </text>
          <text x="528" y="70" fill="#ffffff" fontSize="11.5" fontWeight="700" textAnchor="middle">
            Hypoenhancement · Gas
          </text>
          <text x="528" y="96" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Mesenteric congestion/fluid
          </text>
          <text x="528" y="112" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">
            = STAT GENERAL SURGERY
          </text>
        </>
      );

    case 'diverticulitis-pancreatitis':
      return (
        <>
          {box(20, 16, 290, 112, '#f59e0b')}
          <text x="165" y="40" fill="#fcd34d" fontSize="11.5" fontWeight="700" textAnchor="middle">
            DIVERTICULITIS: COMPLICATED?
          </text>
          <text x="165" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Pericolic Gas · Abscess &gt;=3–4 cm
          </text>
          <text x="165" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Diffuse Free Air -&gt; Emergent Surgery
          </text>
          <text x="165" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Follow-up Colonoscopy to exclude CA
          </text>

          {box(330, 16, 290, 112, '#38bdf8')}
          <text x="475" y="40" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            REVISED ATLANTA PANCREATITIS
          </text>
          <text x="475" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            &lt; 4 Weeks: APFC (fluid) / ANC (necrotic)
          </text>
          <text x="475" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            &gt;= 4 Weeks: Pseudocyst / WON
          </text>
          <text x="475" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Check Splenic Vein + Necrosis (&gt;48h)
          </text>
        </>
      );

    case 'adrenal-bosniak':
      return (
        <>
          {box(20, 16, 290, 112, '#10b981')}
          <text x="165" y="40" fill="#6ee7b7" fontSize="11.5" fontWeight="700" textAnchor="middle">
            ADRENAL NODULE WORKFLOW
          </text>
          <text x="165" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Macro Fat = Myelolipoma (Benign)
          </text>
          <text x="165" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Non-Con &lt;=10 HU = Lipid-Rich Adenoma
          </text>
          <text x="165" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            &gt;10 HU -&gt; Washout (APW &gt;=60% / RPW &gt;=40%)
          </text>

          {box(330, 16, 290, 112, '#38bdf8')}
          <text x="475" y="40" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            BOSNIAK v2019 RENAL CYST
          </text>
          <text x="475" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            I &amp; II: Benign (Ignore) · IIF: Follow-Up
          </text>
          <text x="475" y="90" fill="#fcd34d" fontSize="10" fontWeight="700" textAnchor="middle">
            III: Thick &gt;=4 mm / Irregular Enhancing Wall
          </text>
          <text x="475" y="108" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">
            IV: Enhancing Nodule &gt;=4 mm = Surgical
          </text>
        </>
      );

    case 'brain-mass-approach':
      return (
        <>
          {box(16, 18, 192, 108, '#38bdf8')}
          <text x="112" y="42" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            1. EXTRA-AXIAL SIGNS
          </text>
          <text x="112" y="70" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            CSF Cleft + Dural Tail
          </text>
          <text x="112" y="94" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Inward buckled gray-white
          </text>
          <text x="112" y="110" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            (Meningioma · Schwannoma)
          </text>

          {box(224, 18, 192, 108, '#818cf8')}
          <text x="320" y="42" fill="#c7d2fe" fontSize="11.5" fontWeight="700" textAnchor="middle">
            2. POSTERIOR FOSSA
          </text>
          <text x="320" y="70" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            DWI Bright = Medulloblastoma
          </text>
          <text x="320" y="94" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Squeezes Foramina = Ependymoma
          </text>
          <text x="320" y="110" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Cyst + Nodule = Pilocytic
          </text>

          {box(432, 18, 192, 108, '#ef4444')}
          <text x="528" y="42" fill="#fca5a5" fontSize="11.5" fontWeight="700" textAnchor="middle">
            3. CRITICAL CHECKS
          </text>
          <text x="528" y="70" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Hydrocephalus + Tonsils
          </text>
          <text x="528" y="94" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Order Whole-Spine MRI+C
          </text>
          <text x="528" y="110" fill="#fca5a5" fontSize="10" textAnchor="middle">
            (No LP prior to mass clearance!)
          </text>
        </>
      );

    case 'cxr-landmarks':
      return (
        <>
          {box(16, 18, 192, 108, '#38bdf8')}
          <text x="112" y="44" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            LINES &amp; TUBES
          </text>
          <text x="112" y="68" fill="#ffffff" fontSize="10.5" fontWeight="700" textAnchor="middle">
            ETT: 3–5 cm above Carina
          </text>
          <text x="112" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            CVC: Cavoatrial Junction
          </text>
          <text x="112" y="106" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            NGT: Tip &gt;=10 cm past GEJ
          </text>

          {box(224, 18, 192, 108, '#ef4444')}
          <text x="320" y="44" fill="#fca5a5" fontSize="11.5" fontWeight="700" textAnchor="middle">
            PNEUMOTHORAX
          </text>
          <text x="320" y="68" fill="#ffffff" fontSize="10.5" fontWeight="700" textAnchor="middle">
            Upright: Apical Pleural Line
          </text>
          <text x="320" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Supine: Deep Sulcus Sign
          </text>
          <text x="320" y="106" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">
            Shift = TENSION Emergency
          </text>

          {box(432, 18, 192, 108, '#f59e0b')}
          <text x="528" y="44" fill="#fcd34d" fontSize="11.5" fontWeight="700" textAnchor="middle">
            FREE AIR &amp; EDEMA
          </text>
          <text x="528" y="68" fill="#ffffff" fontSize="10.5" fontWeight="700" textAnchor="middle">
            Subdiaphragmatic Crescent
          </text>
          <text x="528" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Verify haustra (Chilaiditi)
          </text>
          <text x="528" y="106" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Kerley B + Cephalization = CHF
          </text>
        </>
      );

    case 'pocus-fast-ruq':
      return (
        <>
          {box(16, 18, 192, 108, '#10b981')}
          <text x="112" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="700" textAnchor="middle">
            TRAUMA FAST WINDOWS
          </text>
          <text x="112" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Morison Pouch (RUQ) Highest Yield
          </text>
          <text x="112" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            + LUQ · Pelvis · Subxiphoid
          </text>
          <text x="112" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Sharp anechoic wedge = Blood
          </text>

          {box(224, 18, 192, 108, '#f59e0b')}
          <text x="320" y="42" fill="#fcd34d" fontSize="11.5" fontWeight="700" textAnchor="middle">
            RUQ CHOLECYSTITIS
          </text>
          <text x="320" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Stone + Wall &gt;3 mm
          </text>
          <text x="320" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            + Sonographic Murphy Sign
          </text>
          <text x="320" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            + Pericholecystic Fluid
          </text>

          {box(432, 18, 192, 108, '#38bdf8')}
          <text x="528" y="42" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            DVT &amp; TI-RADS
          </text>
          <text x="528" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            CFV/Pop Non-Compressible
          </text>
          <text x="528" y="90" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Thyroid: Score 5 Categories
          </text>
          <text x="528" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Anechoic Cyst = TR1 Benign
          </text>
        </>
      );

    case 'msk-meniscus-hip':
      return (
        <>
          {box(16, 18, 192, 108, '#818cf8')}
          <text x="112" y="42" fill="#c7d2fe" fontSize="11.5" fontWeight="700" textAnchor="middle">
            KNEE BUCKET-HANDLE
          </text>
          <text x="112" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Double PCL · Absent Bow-Tie
          </text>
          <text x="112" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Confirm fragment in notch
          </text>
          <text x="112" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Also scan popliteal artery!
          </text>

          {box(224, 18, 192, 108, '#38bdf8')}
          <text x="320" y="42" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
            HIP &amp; SHOULDER XR
          </text>
          <text x="320" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            Trace Shenton Arc + 2 Views
          </text>
          <text x="320" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Can&apos;t bear weight + Normal XR
          </text>
          <text x="320" y="108" fill="#7dd3fc" fontSize="10" fontWeight="700" textAnchor="middle">
            -&gt; MRI for Occult Fracture
          </text>

          {box(432, 18, 192, 108, '#ef4444')}
          <text x="528" y="42" fill="#fca5a5" fontSize="11.5" fontWeight="700" textAnchor="middle">
            SOFT-TISSUE MASS RULE
          </text>
          <text x="528" y="68" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
            &gt; 5 cm or Deep to Fascia
          </text>
          <text x="528" y="92" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Fascial Tail Sign on STIR
          </text>
          <text x="528" y="108" fill="#fca5a5" fontSize="10" fontWeight="700" textAnchor="middle">
            Refer Oncology BEFORE Biopsy
          </text>
        </>
      );
  }
}
