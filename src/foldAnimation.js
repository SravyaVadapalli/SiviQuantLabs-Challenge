import { pivots } from './boxBuilder.js';
import { ANIMATION, FOLD } from './parser.js';
import { setAnimationCallback } from './scene.js';

// Internal state
let activeTargets = {};

// Helper: normalize angle to [-PI, PI]
function normalizeAngle(a) {
  a = ((a + Math.PI) % (2 * Math.PI)) - Math.PI;
  return a < -Math.PI ? a + 2 * Math.PI : a;
}

// Move current angle toward target by maxStep (radians), respecting shortest path
function moveTowardAngle(current, target, maxStep) {
  let delta = normalizeAngle(target - current);
  if (Math.abs(delta) <= maxStep) return target;
  return current + Math.sign(delta) * maxStep;
}

// Axis mapping: which rotation axis to use per panel
const AXIS = {
  LEFT: 'z',
  RIGHT: 'z',
  BACK: 'z',
  TOP: 'x',
  BOTTOM: 'x',
  FRONT: 'y'
};

// Start folding: set active targets for available pivots
export function foldBox() {
  activeTargets = {};
  Object.keys(pivots).forEach((k) => {
    // Use fold targets from parser.FOLD when available
    const target = (FOLD && FOLD[k]) || 0;
    const axis = AXIS[k] || 'z';
    activeTargets[k] = { target, axis };
  });
}

// Reset animation and pivot rotations
export function resetAnimation() {
  activeTargets = {};
  Object.keys(pivots).forEach((k) => {
    const p = pivots[k];
    if (p) p.rotation.set(0, 0, 0);
  });
}

// animate(delta): advance pivot rotations toward targets using ANIMATION.SPEED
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

// Register animation with the scene so the main loop calls animate(delta)
setAnimationCallback((dt) => animate(dt));
