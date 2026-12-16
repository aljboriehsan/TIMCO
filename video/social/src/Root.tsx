import React from 'react';
import {Composition, Still} from 'remotion';
import {FPS, POST, REEL} from './theme';
import {PRODUCT_POSTS} from './posts/product-data';
import {StagePost} from './posts/StagePost';
import {SplitPost} from './posts/SplitPost';
import {BrandPost, OrderPost, Pkg220, Pkg440} from './posts/Identity';
import {R1Routine} from './reels/R1Routine';
import {R2Spotlight} from './reels/R2Spotlight';
import {R3Guide} from './reels/R3Guide';
import {R4Night} from './reels/R4Night';
import {R5Sun} from './reels/R5Sun';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="R1-Routine-220" component={R1Routine} durationInFrames={16 * FPS} fps={FPS} {...REEL} />
    <Composition id="R2-Spotlight-201" component={R2Spotlight} durationInFrames={15 * FPS} fps={FPS} {...REEL} />
    <Composition id="R3-Skin-Guide" component={R3Guide} durationInFrames={15 * FPS} fps={FPS} {...REEL} />
    <Composition id="R4-Night-401" component={R4Night} durationInFrames={15 * FPS} fps={FPS} {...REEL} />
    <Composition id="R5-Sun-211" component={R5Sun} durationInFrames={15 * FPS} fps={FPS} {...REEL} />
    {PRODUCT_POSTS.map(({id}) => (
      <Still key={id} id={`Stage-${id}`} component={StagePost} defaultProps={{id}} {...POST} />
    ))}
    {PRODUCT_POSTS.map(({id}) => (
      <Still key={`s${id}`} id={`Split-${id}`} component={SplitPost} defaultProps={{id}} {...POST} />
    ))}
    <Still id="P-Package-220" component={Pkg220} {...POST} />
    <Still id="P-Package-440" component={Pkg440} {...POST} />
    <Still id="P-Brand" component={BrandPost} {...POST} />
    <Still id="P-Order" component={OrderPost} {...POST} />
  </>
);
