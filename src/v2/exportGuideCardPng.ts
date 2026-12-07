import type { VisualGuide } from './visualGuidesData';

const ACCENT_HEX: Record<VisualGuide['accent'], string> = {
  blue: '#0f4c81',
  teal: '#0f766e',
  red: '#b91c1c',
  amber: '#b45309',
  indigo: '#4338ca',
  emerald: '#15803d',
};

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function exportVisualGuidePng(guide: VisualGuide, language: 'en' | 'fr' = 'en'): void {
  if (typeof document === 'undefined') return;
  const isFr = language === 'fr';
  const width = 1440;
  const pad = 56;
  const contentW = width - pad * 2;
  const height = 1040;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const accent = ACCENT_HEX[guide.accent] || '#0f4c81';

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);

  drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 20);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawRoundedRect(ctx, 28, 28, width - 56, 178, 20);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.fillRect(28, 186, width - 56, 8);

  ctx.font = 'bold 18px Inter, -apple-system, sans-serif';
  const badgeW = ctx.measureText(guide.modalityBadge).width + 36;
  drawRoundedRect(ctx, pad, 56, badgeW, 34, 8);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(guide.modalityBadge, pad + 18, 79);

  ctx.font = '600 18px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  ctx.fillText(isFr ? 'RadRepPilot · Guide clinique visuel' : 'RadRepPilot · Visual Clinical Guide', width - pad, 79);
  ctx.textAlign = 'left';

  ctx.font = 'bold 32px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(guide.title, pad, 128);

  ctx.font = '500 19px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#cbd5e1';
  const takeawayLines = wrapLines(ctx, guide.takeaway, contentW);
  ctx.fillText(takeawayLines[0] || guide.subtitle, pad, 162);

  let y = 224;

  ctx.font = 'bold 16px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(isFr ? 'PROTOCOLE ET ÉTAPES CLÉS' : 'PROTOCOL & SYSTEMATIC STEPS', pad, y);
  y += 18;

  const stepGap = 16;
  const stepW = (contentW - stepGap * (guide.protocolSteps.length - 1)) / guide.protocolSteps.length;
  guide.protocolSteps.forEach((s, idx) => {
    const sx = pad + idx * (stepW + stepGap);
    drawRoundedRect(ctx, sx, y, stepW, 138, 12);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'bold 17px Inter, -apple-system, sans-serif';
    ctx.fillStyle = accent;
    ctx.fillText(s.step, sx + 16, y + 32);

    ctx.font = '500 15px Inter, -apple-system, sans-serif';
    ctx.fillStyle = '#334155';
    const dLines = wrapLines(ctx, s.detail, stepW - 32);
    dLines.slice(0, 4).forEach((line, li) => {
      ctx.fillText(line, sx + 16, y + 60 + li * 20);
    });
  });

  y += 168;

  ctx.font = 'bold 16px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(isFr ? 'SEUILS CLÉS' : 'KEY CUTOFFS & THRESHOLDS', pad, y);
  y += 18;

  const cutW = (contentW - stepGap * (guide.keyCutoffs.length - 1)) / guide.keyCutoffs.length;
  guide.keyCutoffs.forEach((c, idx) => {
    const cx = pad + idx * (cutW + stepGap);
    const toneColor = c.tone === 'critical' ? '#b91c1c' : c.tone === 'warn' ? '#b45309' : accent;
    const toneBg = c.tone === 'critical' ? '#fef2f2' : c.tone === 'warn' ? '#fffbeb' : '#eff6ff';
    drawRoundedRect(ctx, cx, y, cutW, 102, 12);
    ctx.fillStyle = toneBg;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();

    ctx.font = 'bold 25px Inter, -apple-system, sans-serif';
    ctx.fillStyle = toneColor;
    ctx.fillText(c.value, cx + 18, y + 42);

    ctx.font = '500 15px Inter, -apple-system, sans-serif';
    ctx.fillStyle = '#334155';
    const cLines = wrapLines(ctx, c.label, cutW - 36);
    cLines.slice(0, 2).forEach((line, li) => {
      ctx.fillText(line, cx + 18, y + 68 + li * 20);
    });
  });

  y += 132;

  const colW = (contentW - 24) / 2;
  const colH = 310;

  drawRoundedRect(ctx, pad, y, colW, colH, 14);
  ctx.fillStyle = '#f0fdf4';
  ctx.fill();
  ctx.strokeStyle = '#bbf7d0';
  ctx.stroke();

  ctx.font = 'bold 19px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#15803d';
  ctx.fillText(isFr ? 'SIGNES À NE PAS MANQUER' : 'MUST-NOT-MISS SIGNS', pad + 20, y + 36);

  let ly = y + 68;
  ctx.font = '500 16px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#1e293b';
  guide.mustNotMiss.slice(0, 4).forEach((item) => {
    const lines = wrapLines(ctx, `• ${item}`, colW - 40);
    lines.forEach((line) => {
      if (ly < y + colH - 14) {
        ctx.fillText(line, pad + 20, ly);
        ly += 23;
      }
    });
    ly += 8;
  });

  const rx = pad + colW + 24;
  drawRoundedRect(ctx, rx, y, colW, colH, 14);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();
  ctx.strokeStyle = '#fde68a';
  ctx.stroke();

  ctx.font = 'bold 19px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText(isFr ? 'IMITATIONS ET PIÈGES' : 'MIMICS & COMMON PITFALLS', rx + 20, y + 36);

  let ry = y + 68;
  ctx.font = '500 16px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#1e293b';
  guide.mimicsAndPitfalls.slice(0, 4).forEach((item) => {
    const lines = wrapLines(ctx, `• ${item}`, colW - 40);
    lines.forEach((line) => {
      if (ry < y + colH - 14) {
        ctx.fillText(line, rx + 20, ry);
        ry += 23;
      }
    });
    ry += 8;
  });

  y += colH + 22;

  drawRoundedRect(ctx, pad, y, contentW, 84, 12);
  ctx.fillStyle = '#fef2f2';
  ctx.fill();
  ctx.strokeStyle = '#fecaca';
  ctx.stroke();

  ctx.font = 'bold 17px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#b91c1c';
  ctx.fillText(isFr ? 'ALERTE CLINIQUE STAT' : 'STAT / CLINICAL ESCALATION', pad + 18, y + 30);

  ctx.font = '600 16px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#7f1d1d';
  const statLines = wrapLines(ctx, guide.statTrigger, contentW - 36);
  ctx.fillText(statLines[0] || guide.statTrigger, pad + 18, y + 58);

  ctx.font = '500 15px Inter, -apple-system, sans-serif';
  ctx.fillStyle = '#64748b';
  const disclaimer = isFr
    ? 'Référence éducative seulement — vérifier selon les protocoles locaux.'
    : 'Educational reference only — verify with local hospital protocols.';
  ctx.fillText(`${guide.referenceNote}  ·  ${disclaimer}`, pad, height - 48);

  const link = document.createElement('a');
  link.download = `radreppilot-${guide.id}-${language}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
