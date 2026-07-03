import { pivots } from './boxBuilder.js';
import { ANIMATION, FOLD } from './parser.js';
import { setAnimationCallback } from './scene.js';


let activeTargets = {};

function normalizeAngle(a) {
  a = ((a + Math.PI) % (2 * Math.PI)) - Math.PI;
  return a < -Math.PI ? a + 2 * Math.PI : a;
}

function moveTowardAngle(current, target, maxStep) {
  let delta = normalizeAngle(target - current);
  if (Math.abs(delta) <= maxStep) return target;
  return current + Math.sign(delta) * maxStep;
}

const AXIS = {
  LEFT: 'z',
  RIGHT: 'z',
  BACK: 'z',
  TOP: 'x',
  BOTTOM: 'x',
  FRONT: 'y'
};

export function foldBox() {
  activeTargets = {};
  Object.keys(pivots).forEach((k) => {
    const target = (FOLD && FOLD[k]) || 0;
    const axis = AXIS[k] || 'z';
    activeTargets[k] = { target, axis };
  });
}

export function resetAnimation() {
  activeTargets = {};
  Object.keys(pivots).forEach((k) => {
    const p = pivots[k];
    if (p) p.rotation.set(0, 0, 0);
  });
}

export function animate(delta) {
  if (!delta || typeof delta !== 'number') return;

  const speed = ANIMATION && ANIMATION.SPEED ? ANIMATION.SPEED : 1;
  const maxStep = speed * delta;

  Object.keys(activeTargets).forEach((name) => {
    const pivot = pivots[name];
    if (!pivot) return;

    const { target, axis } = activeTargets[name];
    const current = pivot.rotation[axis] || 0;
    const next = moveTowardAngle(current, target, maxStep);
    pivot.rotation[axis] = next;
  });
}

setAnimationCallback((dt) => animate(dt));
