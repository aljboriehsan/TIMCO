import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Cairo (variable weight) bundled in public/fonts, so rendering needs no network.
// @remotion/google-fonts fetches from fonts.gstatic.com, which fails in the
// cloud render browser behind the TLS proxy.
export const fontFamily = 'Cairo';
loadFont({family: fontFamily, url: staticFile('fonts/Cairo-Variable.ttf'), weight: '200 1000', format: 'truetype'});

export const C = {
  blue: '#1F5C8B',
  green: '#4FA75A',
  ink: '#1B2430',
  inkSoft: '#586474',
  line: '#E4E9EC',
  paper: '#F6F8F9',
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Scene boundaries (seconds), placed in the pauses between voice-over sentences.
// Voice-over (audio/brand-intro.wav): s1 1.20–5.25 · s2 6.10–10.77 · s3 11.62–19.00
// (ACM 15.87, ISISPHARMA 16.89, Noreva 18.26) · s4 19.86–24.90 · s5 25.75–31.15 · s6 32.00–35.22
export const BOUNDS = [0, 5.8, 11.3, 19.5, 25.4, 31.7, 38.36];
export const TRANSITION = 16; // frames
export const TOTAL_FRAMES = Math.round(BOUNDS[BOUNDS.length - 1] * FPS);
