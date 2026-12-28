export interface MindMapBranchData {
  title: string;
  summary: string;
  color: string;
  items: string[];
}

export interface MindMapData {
  centralTitle: string;
  subtitle: string;
  branches: MindMapBranchData[];
}

const PALETTE_MAP: Record<string, { main: string; soft: string; border: string; text: string }> = {
  blue: { main: '#1d4ed8', soft: '#eff6ff', border: '#93c5fd', text: '#1e3a8a' },
  emerald: { main: '#047857', soft: '#ecfdf5', border: '#6ee7b7', text: '#064e3b' },
  amber: { main: '#b45309', soft: '#fffbeb', border: '#fcd34d', text: '#78350f' },
  rose: { main: '#be123c', soft: '#fff1f2', border: '#fda4af', text: '#881337' },
  indigo: { main: '#4338ca', soft: '#eef2ff', border: '#a5b4fc', text: '#312e81' },
  violet: { main: '#6d28d9', soft: '#f5f3ff', border: '#c4b5fd', text: '#4c1d95' },
};

const PALETTE_KEYS = Object.keys(PALETTE_MAP);

export function getBranchPalette(colorName: string, index: number) {
  const normalized = (colorName || '').toLowerCase().trim();
  if (PALETTE_MAP[normalized]) return PALETTE_MAP[normalized];
  return PALETTE_MAP[PALETTE_KEYS[index % PALETTE_KEYS.length]];
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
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

export function renderMindMapToDataUrl(data: MindMapData): string {
  const width = 1600;
  const height = 1040;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Fundo suave quadriculado editorial
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < width; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 0; gy < height; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  // Barra de topo colorida
  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, '#2563eb');
  grad.addColorStop(0.5, '#4f46e5');
  grad.addColorStop(1, '#059669');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, 10);

  // Cabeçalho
  ctx.fillStyle = '#64748b';
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ACERVO BNCC · MAPA MENTAL DE ESTUDOS', 48, 52);

  const cx = width / 2;
  const cy = height / 2 + 12;

  const branches = data.branches.slice(0, 6);
  const leftCount = Math.ceil(branches.length / 2);
  const leftBranches = branches.slice(0, leftCount);
  const rightBranches = branches.slice(leftCount);

  const cardW = 430;
  const cardPadX = 24;
  const marginX = 52;

  const layoutColumn = (list: MindMapBranchData[], isLeft: boolean) => {
    const usableTop = 100;
    const usableBottom = height - 76;
    const gap = 28;
    const cardH = Math.min(
      250,
      (usableBottom - usableTop - gap * Math.max(0, list.length - 1)) /
        Math.max(1, list.length),
    );
    const totalH = list.length * cardH + Math.max(0, list.length - 1) * gap;
    const startY = usableTop + (usableBottom - usableTop - totalH) / 2;
    const x = isLeft ? marginX : width - marginX - cardW;

    return list.map((branch, idx) => ({
      branch,
      x,
      y: startY + idx * (cardH + gap),
      w: cardW,
      h: cardH,
      anchorX: isLeft ? x + cardW : x,
      anchorY: startY + idx * (cardH + gap) + cardH / 2,
    }));
  };

  const leftCards = layoutColumn(leftBranches, true);
  const rightCards = layoutColumn(rightBranches, false);
  const allCards = [...leftCards, ...rightCards];

  // Conectores curvos do centro para cada ramo
  allCards.forEach((card, idx) => {
    const pal = getBranchPalette(card.branch.color, idx);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const cpX = (cx + card.anchorX) / 2;
    ctx.bezierCurveTo(cpX, cy, cpX, card.anchorY, card.anchorX, card.anchorY);
    ctx.strokeStyle = pal.main;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Ponto no conector
    ctx.beginPath();
    ctx.arc(card.anchorX, card.anchorY, 6, 0, Math.PI * 2);
    ctx.fillStyle = pal.main;
    ctx.fill();
  });

  // Cartões de ramos
  allCards.forEach((card, idx) => {
    const pal = getBranchPalette(card.branch.color, idx);
    // Sombra suave
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    drawRoundedRect(ctx, card.x, card.y, card.w, card.h, 20);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, card.x, card.y, card.w, card.h, 20);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Faixa superior do cartão
    drawRoundedRect(ctx, card.x, card.y, card.w, 54, 20);
    ctx.fillStyle = pal.soft;
    ctx.fill();
    ctx.fillRect(card.x + 1, card.y + 34, card.w - 2, 20);

    // Barra vertical esquerda
    ctx.fillStyle = pal.main;
    ctx.fillRect(card.x, card.y + 18, 6, card.h - 36);

    // Título do ramo
    ctx.fillStyle = pal.text;
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    const titleLines = wrapText(ctx, card.branch.title, card.w - cardPadX * 2, 1);
    ctx.fillText(titleLines[0] || card.branch.title, card.x + cardPadX, card.y + 35);

    // Subtópicos
    let textY = card.y + 82;
    ctx.fillStyle = '#1e293b';
    ctx.font = '500 17px system-ui, -apple-system, sans-serif';
    const maxItems = Math.min(4, card.branch.items.length);
    for (let i = 0; i < maxItems; i++) {
      const item = card.branch.items[i];
      if (textY > card.y + card.h - 22) break;
      const lines = wrapText(ctx, `• ${item}`, card.w - cardPadX * 2, 2);
      for (const ln of lines) {
        if (textY > card.y + card.h - 18) break;
        ctx.fillText(ln, card.x + cardPadX, textY);
        textY += 23;
      }
      textY += 7;
    }
  });

  // Nó central
  const centerW = 360;
  const centerH = 190;
  const centerX = cx - centerW / 2;
  const centerY = cy - centerH / 2;

  ctx.save();
  ctx.shadowColor = 'rgba(30, 58, 138, 0.28)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  const centerGrad = ctx.createLinearGradient(centerX, centerY, centerX + centerW, centerY + centerH);
  centerGrad.addColorStop(0, '#1e3a8a');
  centerGrad.addColorStop(1, '#4338ca');
  drawRoundedRect(ctx, centerX, centerY, centerW, centerH, 28);
  ctx.fillStyle = centerGrad;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, centerX + 6, centerY + 6, centerW - 12, centerH - 12, 24);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 28px system-ui, -apple-system, sans-serif';
  const mainLines = wrapText(ctx, data.centralTitle, centerW - 48, 2);
  let mainY = cy - (mainLines.length === 2 ? 22 : 6);
  for (const ln of mainLines) {
    ctx.fillText(ln, cx, mainY);
    mainY += 34;
  }

  ctx.fillStyle = '#dbeafe';
  ctx.font = '500 16px system-ui, -apple-system, sans-serif';
  const subLines = wrapText(ctx, data.subtitle || 'Resumo visual BNCC', centerW - 56, 2);
  let subY = mainY + 14;
  for (const ln of subLines) {
    ctx.fillText(ln, cx, subY);
    subY += 22;
  }

  // Rodapé
  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 15px system-ui, -apple-system, sans-serif';
  ctx.fillText('Gerado no Estúdio IA · Acervo BNCC — revise com seu professor e material didático', width - 48, height - 28);

  return canvas.toDataURL('image/png');
}
