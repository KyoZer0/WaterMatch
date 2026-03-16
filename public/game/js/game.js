/* eslint-disable @typescript-eslint/no-unused-vars */

function canPour(fi, ti) {
  const s = G.tubes[fi];
  const d = G.tubes[ti];
  if (fi === ti || !s.length || d.length >= CAP) return false;
  return d.length === 0 || d[d.length - 1] === s[s.length - 1];
}

function doPour(fi, ti) {
  G.busy = true;
  const s = G.tubes[fi];
  const d = G.tubes[ti];
  const color = s[s.length - 1];
  const avail = CAP - d.length;
  let run = 0;

  for (let k = s.length - 1; k >= 0 && s[k] === color; k--) run++;

  const count = Math.min(run, avail);
  G.moves++;
  document.getElementById('movesNum').textContent = G.moves;

  const wraps = document.querySelectorAll('.cup-wrap');
  const fromEl = wraps[fi];
  const toEl = wraps[ti];
  const goRight = fromEl.getBoundingClientRect().left < toEl.getBoundingClientRect().left;

  fromEl.classList.remove('lifted');

  const animName = `pour_${goRight ? 'r' : 'l'}_${Date.now()}`;
  const tiltDir = goRight ? 34 : -34;
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes ${animName}{
      0%  {transform:translateY(-22px) rotate(0deg);}
      28% {transform:translateY(-30px) rotate(${tiltDir}deg);}
      64% {transform:translateY(-30px) rotate(${tiltDir}deg);}
      88% {transform:translateY(-22px) rotate(${tiltDir * 0.12}deg);}
      100%{transform:translateY(0) rotate(0deg);}
    }`;
  document.head.appendChild(styleEl);
  fromEl.style.animation = `${animName} 0.52s cubic-bezier(.4,0,.2,1) forwards`;

  sfxPour(count);
  startPourFX(fromEl, toEl, color, count, null);
  setTimeout(() => {
    sfxSplash();
  }, (520 * 0.88) | 0);

  setTimeout(() => {
    for (let k = 0; k < count; k++) d.push(s.pop());
    G.sel = null;
    G.busy = false;
    fromEl.style.animation = '';
    styleEl.remove();
    const justCompleted = isTubeComplete(d);
    renderBoard();
    if (justCompleted) sfxComplete();
    if (isSolved(G.tubes)) setTimeout(showWin, 320);
  }, 520);
}

function onTap(i) {
  if (G.busy) return;
  getAC();
  if (G.sel === null) {
    if (!G.tubes[i].length) return;
    if (isTubeComplete(G.tubes[i])) return;
    G.sel = i;
    sfxSelect();
    renderBoard();
    return;
  }
  if (G.sel === i) {
    G.sel = null;
    sfxDeselect();
    renderBoard();
    return;
  }
  if (canPour(G.sel, i)) {
    doPour(G.sel, i);
    return;
  }
  sfxInvalid();
  G.sel = null;
  renderBoard();
  const wraps = document.querySelectorAll('.cup-wrap');
  wraps[i].classList.add('shake');
  setTimeout(() => wraps[i].classList.remove('shake'), 340);
}

function calcStars() {
  const nc = G.tubes.filter((tube) => tube.length > 0).length;
  const par = nc * 4 + 2;
  return G.moves <= par ? 3 : G.moves <= par * 1.55 ? 2 : 1;
}

function showWin() {
  const stars = calcStars();
  G.best[G.level] = Math.max(stars, G.best[G.level] || 0);
  if (G.level >= G.unlocked && G.level < TOTAL_LEVELS) G.unlocked = G.level + 1;
  document.getElementById('winLvlNum').textContent = G.level;
  document.getElementById('winMovesNum').textContent = G.moves;
  document.getElementById('winStarsEl').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  openOvl('ovl-win');
  spawnConfetti();
  sfxWin();
}
