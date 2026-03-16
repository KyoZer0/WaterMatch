/* eslint-disable @typescript-eslint/no-unused-vars */

const C = {
  coral: { m: '#E07A60', l: '#F0A48C', d: '#B05840' },
  sage: { m: '#6EA882', l: '#90C8A0', d: '#4A8860' },
  sky: { m: '#6898C0', l: '#8DBCE0', d: '#4470A0' },
  mauve: { m: '#9E78B0', l: '#BEA0CC', d: '#7A5490' },
  sand: { m: '#C0956A', l: '#D8B88E', d: '#986840' },
  rose: { m: '#CC7890', l: '#E89CB0', d: '#A85070' },
  mint: { m: '#5AAFA0', l: '#7ECEC0', d: '#3A8878' },
  dusk: { m: '#7880B8', l: '#98A0D0', d: '#5460A0' },
};

const CKEYS = Object.keys(C);
const CAP = 4;
const TOTAL_LEVELS = 30;

const G = {
  level: 1,
  tubes: [],
  sel: null,
  moves: 0,
  busy: false,
  unlocked: 1,
  best: {},
};
