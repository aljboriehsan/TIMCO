import {Easing, interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Progress 0..1 of an entrance that starts at global second `at` and lasts `dur` seconds.
export const prog = (t: number, at: number, dur = 0.6, ease = Easing.bezier(0.16, 1, 0.3, 1)) =>
  interpolate(t, [at, at + dur], [0, 1], {...clamp, easing: ease});

// Fade + rise + scale entrance as a style object.
export const pop = (t: number, at: number, opts: {dur?: number; y?: number; x?: number; s?: number} = {}) => {
  const {dur = 0.6, y = 40, x = 0, s = 0.9} = opts;
  const p = prog(t, at, dur);
  const back = prog(t, at, dur, Easing.bezier(0.34, 1.56, 0.64, 1));
  return {
    opacity: p,
    translate: `${(1 - p) * x}px ${(1 - p) * y}px`,
    scale: String(s + (1 - s) * back),
  };
};

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
