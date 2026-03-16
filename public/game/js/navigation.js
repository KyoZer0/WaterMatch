/* eslint-disable @typescript-eslint/no-unused-vars */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((screen) => screen.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function gotoMenu() {
  closeAll();
  showScreen('screen-menu');
  renderMenuPreview();
}

function gotoLevels() {
  closeAll();
  showScreen('screen-levels');
  renderLevels();
}

function openOvl(id) {
  document.getElementById(id).classList.add('show');
}

function closeOvl(id) {
  document.getElementById(id).classList.remove('show');
}

function closeAll() {
  document.querySelectorAll('.overlay').forEach((overlay) => overlay.classList.remove('show'));
}

function startLevel(n) {
  closeAll();
  if (pourAnim) {
    cancelAnimationFrame(pourAnim);
    pourAnim = null;
  }
  ctx.clearRect(0, 0, pourCanvas.width, pourCanvas.height);
  pourParticles = [];
  G.level = n;
  G.moves = 0;
  G.sel = null;
  G.busy = false;
  G.tubes = makeLevel(n);
  document.getElementById('gameLevelLbl').textContent = `Level ${n}`;
  document.getElementById('movesNum').textContent = '0';
  showScreen('screen-game');
  requestAnimationFrame(() => {
    resizeCanvas();
    renderBoard();
  });
}

function restartLevel() {
  startLevel(G.level);
}

function nextLevel() {
  closeAll();
  if (G.level < TOTAL_LEVELS) startLevel(G.level + 1);
  else gotoLevels();
}
