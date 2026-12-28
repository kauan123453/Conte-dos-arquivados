export interface SlideItem {
  title: string;
  tag: string;
  bullets: string[];
  highlight: string;
  speakerNotes: string;
}

export interface SlideDeckData {
  deckTitle: string;
  subtitle: string;
  slides: SlideItem[];
}

export type SlideThemeKey = 'indigo' | 'emerald' | 'amber' | 'rose';

const THEME_HEX: Record<SlideThemeKey, { primary: string; secondary: string; soft: string }> = {
  indigo: { primary: '#1e3a8a', secondary: '#4f46e5', soft: '#eef2ff' },
  emerald: { primary: '#064e3b', secondary: '#059669', soft: '#ecfdf5' },
  amber: { primary: '#78350f', secondary: '#d97706', soft: '#fffbeb' },
  rose: { primary: '#881337', secondary: '#e11d48', soft: '#fff1f2' },
};

function escHtml(input: string): string {
  return String(input || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadSlideDeckHtml(deck: SlideDeckData, theme: SlideThemeKey) {
  const palette = THEME_HEX[theme] || THEME_HEX.indigo;
  const slidesHtml = deck.slides
    .map(
      (s, i) => `
      <section class="slide">
        <div class="bar"></div>
        <div class="meta"><span>${escHtml(s.tag)}</span><span>Slide ${i + 1} / ${deck.slides.length}</span></div>
        <h2>${escHtml(s.title)}</h2>
        <ul>
          ${s.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}
        </ul>
        ${s.highlight ? `<div class="highlight">${escHtml(s.highlight)}</div>` : ''}
        ${s.speakerNotes ? `<div class="notes"><strong>Roteiro de fala:</strong> ${escHtml(s.speakerNotes)}</div>` : ''}
      </section>`,
    )
    .join('\n');

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${escHtml(deck.deckTitle)} — Slides</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #0f172a; }
    .slide {
      width: 100%;
      max-width: 960px;
      min-height: 540px;
      margin: 28px auto;
      background: #ffffff;
      border-radius: 18px;
      padding: 40px 48px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.35);
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      page-break-after: always;
    }
    .bar { position: absolute; top: 0; left: 0; right: 0; height: 8px; background: linear-gradient(90deg, ${palette.primary}, ${palette.secondary}); }
    .meta { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; color: ${palette.secondary}; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 18px; }
    h2 { font-size: 32px; line-height: 1.2; margin: 0 0 22px; color: ${palette.primary}; }
    ul { margin: 0 0 20px; padding-left: 24px; font-size: 20px; line-height: 1.55; flex: 1; }
    li { margin-bottom: 10px; }
    .highlight { background: ${palette.soft}; border-left: 5px solid ${palette.secondary}; padding: 14px 18px; border-radius: 8px; font-size: 16px; font-weight: 600; color: ${palette.primary}; margin-bottom: 14px; }
    .notes { font-size: 13px; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 10px; }
    .header-print { text-align: center; color: #e2e8f0; padding: 20px; }
    @media print {
      body { background: #fff; }
      .header-print { display: none; }
      .slide { margin: 0; box-shadow: none; border-radius: 0; width: 100%; max-width: none; min-height: 100vh; }
    }
  </style>
</head>
<body>
  <div class="header-print">
    <strong>${escHtml(deck.deckTitle)}</strong> — ${escHtml(deck.subtitle)} · Dica: use Ctrl+P / Imprimir para salvar como PDF.
  </div>
  ${slidesHtml}
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = deck.deckTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  a.href = url;
  a.download = `slides-${slug || 'acervo-bncc'}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
