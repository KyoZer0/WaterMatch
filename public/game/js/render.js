/* eslint-disable @typescript-eslint/no-unused-vars */

function cupSVG(contents, width, height, selected, idx = 0) {
  const PL = 10;
  const PR = 10;
  const PT = 14;
  const PB = 22;
  const iW = width - PL - PR;
  const iH = height - PT - PB;
  const segH = iH / CAP;
  const bR = iW * 0.45;
  const wT = 5;
  const clipId = `cl_${idx}_${width}`;
  let liq = '';

  for (let i = 0; i < contents.length; i++) {
    const col = C[contents[i]];
    const yTop = PT + (CAP - 1 - i) * segH;
    const isT = i === contents.length - 1;
    const isB = i === 0;
    const yF = isT ? yTop + 1.5 : yTop;
    const hF = segH - (isT ? 1.5 : 0) + (isB ? 8 : 0);
    const rx = isB ? 6 : 0;
    liq += `<rect x="${PL + 1}" y="${yF}" width="${iW - 2}" height="${hF}" fill="${col.m}" rx="${rx}"/>`;
    liq += `<rect x="${PL + wT + 2}" y="${isT ? yTop + 4 : yTop + 1}" width="3" height="${segH - (isT ? 6 : 2) + (isB ? 6 : 0)}" fill="${col.l}" opacity="0.40" rx="1.5"/>`;
    liq += `<rect x="${width - PR - wT - 5}" y="${isT ? yTop + 4 : yTop + 1}" width="3" height="${segH - (isT ? 6 : 2) + (isB ? 6 : 0)}" fill="${col.d}" opacity="0.18" rx="1.5"/>`;
    if (isT && contents.length > 0) {
      liq += `<ellipse cx="${width / 2}" cy="${yTop + 1.5}" rx="${(iW - 4) / 2}" ry="5.5" fill="${col.l}"/>`;
      liq += `<ellipse cx="${width / 2}" cy="${yTop + 4.5}" rx="${(iW - 8) / 2}" ry="2.5" fill="${col.d}" opacity="0.13"/>`;
    }
    if (!isT && i < contents.length - 1) liq += `<line x1="${PL + 2}" y1="${yTop}" x2="${width - PR - 2}" y2="${yTop}" stroke="${col.d}" stroke-width="1.1" opacity="0.28"/>`;
  }

  const gx1 = PL;
  const gx2 = width - PR;
  const gy1 = PT - 5;
  const gy2 = height - PB;
  const gPath = `M ${gx1},${gy1} L ${gx1},${gy2 - bR * 0.65} Q ${width / 2},${gy2 + 9} ${gx2},${gy2 - bR * 0.65} L ${gx2},${gy1}`;
  const iPath = `M ${gx1 + wT},${gy1} L ${gx1 + wT},${gy2 - bR * 0.55} Q ${width / 2},${gy2 + 1} ${gx2 - wT},${gy2 - bR * 0.55} L ${gx2 - wT},${gy1}`;
  const sc = selected ? 'rgba(176,108,82,0.90)' : 'rgba(170,152,140,0.60)';
  const sw = selected ? 2.5 : 1.5;
  const wFL = selected ? 'rgba(200,148,120,0.32)' : 'rgba(255,255,255,0.62)';
  const wFR = selected ? 'rgba(160,108,80,0.18)' : 'rgba(200,182,170,0.34)';
  const glareD = `M ${gx1 + wT} ${gy1 + 2} L ${gx1 + wT + 10} ${gy1 + 2} L ${gx1 + wT + 4} ${gy1 + 24} L ${gx1 + wT} ${gy1 + 24} Z`;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" class="cup-svg" style="overflow:visible;display:block">
    <defs>
      <clipPath id="${clipId}"><path d="${gPath} Z"/></clipPath>
      <linearGradient id="gl${idx}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="white" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="white" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#${clipId})">${liq}</g>
    <rect x="${gx1}" y="${gy1}" width="${wT}" height="${gy2 - bR * 0.65 - gy1}" fill="${wFL}" rx="2"/>
    <rect x="${gx2 - wT}" y="${gy1}" width="${wT}" height="${gy2 - bR * 0.65 - gy1}" fill="${wFR}" rx="2"/>
    <path d="${gPath} Z" fill="none" stroke="${sc}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="${iPath} Z" fill="none" stroke="rgba(200,182,170,0.20)" stroke-width="0.8"/>
    <rect x="${gx1 + 1}" y="${gy1 - 1}" width="${iW - 2}" height="3.5" rx="1.8" fill="rgba(255,255,255,0.80)"/>
    <path d="${glareD}" fill="url(#gl${idx})" clip-path="url(#${clipId})"/>
    <rect x="${gx1 + wT + 1}" y="${gy1 + 5}" width="2.5" height="${gy2 - bR * 0.65 - gy1 - 18}" rx="1.2" fill="rgba(255,255,255,0.46)"/>
  </svg>`;
}

function renderBoard() {
  const el = document.getElementById('board');
  el.innerHTML = '';
  const n = G.tubes.length;
  const width = n > 10 ? 42 : n > 8 ? 48 : n > 6 ? 54 : 62;
  const height = (width * 2.6) | 0;

  G.tubes.forEach((tube, i) => {
    const wrap = document.createElement('div');
    const isLifted = G.sel === i;
    const isComplete = isTubeComplete(tube);
    wrap.className = `cup-wrap${isLifted ? ' lifted' : ''}${isComplete ? ' complete' : ''}`;
    wrap.innerHTML = cupSVG(tube, width, height, isLifted, i);
    wrap.addEventListener('click', () => onTap(i));
    el.appendChild(wrap);
  });
}

function renderMenuPreview() {
  const el = document.getElementById('menuPreview');
  el.innerHTML = '';
  const mixed = [
    ['coral', 'sage', 'sky', 'coral'],
    ['mauve', 'sand', 'mauve', 'sky'],
    ['sage', 'coral', 'sand', 'mauve'],
  ];

  mixed.forEach((contents, si) => {
    const d = document.createElement('div');
    d.className = 'preview-cup';
    d.innerHTML = cupSVG(contents, 56, 146, false, si + 20);
    el.appendChild(d);
  });
}

function renderLevels() {
  const g = document.getElementById('levelsGrid');
  g.innerHTML = '';

  for (let i = 1; i <= TOTAL_LEVELS; i++) {
    const btn = document.createElement('button');
    const locked = i > G.unlocked;
    const stars = G.best[i] || 0;
    btn.className = `lvl-btn${locked ? ' locked' : stars ? ' done' : ''}`;
    btn.innerHTML = locked
      ? '<span style="font-size:12px">🔒</span>'
      : `<span>${i}</span>${stars ? `<div class="lvl-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>` : ''}`;
    if (!locked) btn.onclick = () => startLevel(i);
    g.appendChild(btn);
  }
}
