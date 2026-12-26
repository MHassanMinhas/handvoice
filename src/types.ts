export type AppScreen = 'home' | 'live';

export type SignLangIdx = 0 | 1; // 0 = ASL, 1 = PSL
export type SpokenLangIdx = 0 | 1 | 2; // 0 = English, 1 = Urdu, 2 = English + Urdu
export type TextSizeIdx = 0 | 1 | 2; // 0 = Standard, 1 = Large, 2 = Extra Large

export interface SignBridgePrefs {
  signIdx: SignLangIdx;
  spokenIdx: SpokenLangIdx;
  sizeIdx: TextSizeIdx;
}

export interface TranscriptEntry {
  id: string;
  text: string;
  timestamp: string; // HH:MM
}

export interface SignCue {
  key: string;
  label: string;
  badge: string;
  image?: string;
  icon: string;
  altAsl: string;
  altPsl: string;
  cueAsl: string;
  cuePsl: string;
  handshape: string;
  aliases: string[];
}

export type MicPermissionState = 'idle' | 'requesting' | 'granted' | 'denied' | 'unavailable';

export const SIGN_LANGUAGES: readonly { full: string; short: string; code: 'asl' | 'psl' }[] = [
  { full: 'American Sign Language (ASL)', short: 'ASL', code: 'asl' },
  { full: 'Pakistani Sign Language (PSL)', short: 'PSL', code: 'psl' },
];

export const SPOKEN_LANGUAGES: readonly { label: string; bcp47: string }[] = [
  { label: 'English', bcp47: 'en-US' },
  { label: 'Urdu', bcp47: 'ur-PK' },
  { label: 'English + Urdu', bcp47: 'en-US' },
];

export const TEXT_SIZES: readonly { full: string; short: string; className: string }[] = [
  { full: 'Standard (Times Serif)', short: 'Standard', className: 'text-transcript-lg' },
  { full: 'Large (Times Serif)', short: 'Large', className: 'text-display-lg-mobile' },
  { full: 'Extra Large (Times Serif)', short: 'Extra Large', className: 'text-display-lg' },
];

export const MAX_BUFFER_SENTENCES = 20;
