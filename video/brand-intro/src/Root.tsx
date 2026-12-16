import React from 'react';
import {Composition} from 'remotion';
import {BrandIntro} from './BrandIntro';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="BrandIntro" component={BrandIntro} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
