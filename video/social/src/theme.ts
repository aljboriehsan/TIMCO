import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are bundled in public/fonts so rendering needs no network.
export const fontFamily = 'Cairo';
export const latin = 'Inter';
loadFont({family: fontFamily, url: staticFile('fonts/Cairo-Variable.ttf'), weight: '200 1000', format: 'truetype'});
loadFont({family: latin, url: staticFile('fonts/Inter-Variable.ttf'), weight: '100 900', format: 'truetype'});

export const C = {
  blue: '#1F5C8B',
  blueDeep: '#123B5C',
  green: '#4FA75A',
  ink: '#1B2430',
  inkSoft: '#586474',
  line: '#E4E9EC',
  paper: '#F6F8F9',
  whatsapp: '#25D366',
};

export const FPS = 30;
export const REEL = {width: 1080, height: 1920};
export const POST = {width: 1080, height: 1350};

export const WHATSAPP = '0774 699 0111';
export const HANDLE = '@timcoiq';

export const price = (n: number) => n.toLocaleString('en-US');
