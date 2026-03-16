/* eslint-disable @typescript-eslint/no-unused-vars */

let AC = null;

function getAC() {
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume();
  return AC;
}

function sfxSelect() {
  const ac = getAC();
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.connect(g);
  g.connect(ac.destination);
  o.type = 'sine';
  o.frequency.setValueAtTime(600, ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(820, ac.currentTime + 0.08);
  g.gain.setValueAtTime(0.15, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.12);
  o.start();
  o.stop(ac.currentTime + 0.13);
}

function sfxDeselect() {
  const ac = getAC();
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.connect(g);
  g.connect(ac.destination);
  o.type = 'sine';
  o.frequency.setValueAtTime(500, ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(340, ac.currentTime + 0.1);
  g.gain.setValueAtTime(0.1, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.12);
  o.start();
  o.stop(ac.currentTime + 0.13);
}

function sfxPour(count) {
  const ac = getAC();
  const base = 300 + Math.random() * 80;

  for (let k = 0; k < count; k++) {
    const t = ac.currentTime + k * 0.075;
    const o = ac.createOscillator();
    const g = ac.createGain();
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = base * (1 - k * 0.03);
    f.Q.value = 9;
    o.connect(f);
    f.connect(g);
    g.connect(ac.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(base * (1 - k * 0.03), t);
    o.frequency.exponentialRampToValueAtTime(base * 0.65 * (1 - k * 0.03), t + 0.07);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.2, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.start(t);
    o.stop(t + 0.11);
  }
}

function sfxSplash() {
  const ac = getAC();
  const buf = ac.createBuffer(1, ac.sampleRate * 0.055, ac.sampleRate);
  const d = buf.getChannelData(0);

  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  const src = ac.createBufferSource();
  const g = ac.createGain();
  const f = ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = 1400;
  f.Q.value = 1.2;
  src.buffer = buf;
  src.connect(f);
  f.connect(g);
  g.connect(ac.destination);
  g.gain.setValueAtTime(0.09, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.06);
  src.start();
  src.stop(ac.currentTime + 0.07);
}

function sfxInvalid() {
  const ac = getAC();
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.connect(g);
  g.connect(ac.destination);
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(130, ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(95, ac.currentTime + 0.16);
  g.gain.setValueAtTime(0.1, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
  o.start();
  o.stop(ac.currentTime + 0.19);
}

function sfxComplete() {
  const ac = getAC();
  [0, 4, 7, 12].forEach((s, i) => {
    const f = 660 * Math.pow(2, s / 12);
    const t = ac.currentTime + i * 0.09;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    o.start(t);
    o.stop(t + 0.35);
  });
}

function sfxWin() {
  const ac = getAC();
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
    const t = ac.currentTime + i * 0.11;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.13, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.start(t);
    o.stop(t + 0.52);
  });
}
