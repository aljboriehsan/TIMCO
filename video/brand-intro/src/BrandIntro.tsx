import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Background} from './components';
import {BOUNDS, FPS, TRANSITION} from './theme';
import {Hook} from './scenes/Hook';
import {LogoReveal} from './scenes/LogoReveal';
import {Brands} from './scenes/Brands';
import {Package} from './scenes/Package';
import {Cta} from './scenes/Cta';
import {Close} from './scenes/Close';

const SCENES = [Hook, LogoReveal, Brands, Package, Cta, Close];

// Each scene ends at its boundary; every scene except the last is extended by
// half a transition on each side so the cross-fades are centred on the boundary.
const frames = BOUNDS.map((b) => Math.round(b * FPS));
const n = SCENES.length;
const durations = SCENES.map((_, i) => {
  const d = frames[i + 1] - frames[i];
  return d + (i > 0 ? TRANSITION / 2 : 0) + (i < n - 1 ? TRANSITION / 2 : 0);
});
const offsets = SCENES.map((_, i) => (i === 0 ? 0 : (frames[i] - TRANSITION / 2) / FPS));

export const BrandIntro: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <TransitionSeries>
      {SCENES.map((Scene, i) => (
        <React.Fragment key={i}>
          {i > 0 && <TransitionSeries.Transition presentation={fade({shouldFadeOutExitingScene: true})} timing={linearTiming({durationInFrames: TRANSITION})} />}
          <TransitionSeries.Sequence durationInFrames={durations[i]}>
            <Scene offset={offsets[i]} />
          </TransitionSeries.Sequence>
        </React.Fragment>
      ))}
    </TransitionSeries>
    <Audio src={staticFile('audio/brand-intro.wav')} />
  </AbsoluteFill>
);
