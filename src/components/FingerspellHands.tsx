import React from 'react';

type FingerState = 'up' | 'spread' | 'half' | 'curled' | 'down';
type ThumbState = 'out' | 'across' | 'up' | 'tucked' | 'side' | 'pinch';

interface HandSpec {
  index: FingerState;
  middle: FingerState;
  ring: FingerState;
  pinky: FingerState;
  thumb: ThumbState;
  rotate?: number;
  crossIM?: boolean;
  arrow?: 'z' | 'j';
  note: string;
}

const DEFAULT_HAND: HandSpec = {
  index: 'up',
  middle: 'up',
  ring: 'up',
  pinky: 'up',
  thumb: 'out',
  note: 'Open hand',
};

export const HAND_ALPHABET: Record<string, HandSpec> = {
  A: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'side', note: 'Fist, thumb beside' },
  B: { index: 'up', middle: 'up', ring: 'up', pinky: 'up', thumb: 'across', note: '4 fingers up, thumb in' },
  C: { index: 'half', middle: 'half', ring: 'half', pinky: 'half', thumb: 'out', note: 'Curved C shape' },
  D: { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'pinch', note: 'Index up, others touch thumb' },
  E: { index: 'half', middle: 'half', ring: 'half', pinky: 'half', thumb: 'across', note: 'Curled tips over thumb' },
  F: { index: 'curled', middle: 'up', ring: 'up', pinky: 'up', thumb: 'pinch', note: 'Index & thumb circle, 3 up' },
  G: { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'side', rotate: -80, note: 'Index sideways' },
  H: { index: 'up', middle: 'up', ring: 'curled', pinky: 'curled', thumb: 'across', rotate: -80, note: '2 fingers sideways' },
  I: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'up', thumb: 'across', note: 'Pinky finger up' },
  J: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'up', thumb: 'across', arrow: 'j', note: 'Pinky draws J' },
  K: { index: 'spread', middle: 'spread', ring: 'curled', pinky: 'curled', thumb: 'up', note: 'V up, thumb between' },
  L: { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'out', note: 'Index & thumb form L' },
  M: { index: 'half', middle: 'half', ring: 'half', pinky: 'curled', thumb: 'tucked', note: '3 fingers over thumb' },
  N: { index: 'half', middle: 'half', ring: 'curled', pinky: 'curled', thumb: 'tucked', note: '2 fingers over thumb' },
  O: { index: 'half', middle: 'half', ring: 'half', pinky: 'half', thumb: 'pinch', note: 'Fingers touch thumb in O' },
  P: { index: 'up', middle: 'half', ring: 'curled', pinky: 'curled', thumb: 'up', rotate: 120, note: 'K pointing down' },
  Q: { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'side', rotate: 155, note: 'Index & thumb down' },
  R: { index: 'up', middle: 'up', ring: 'curled', pinky: 'curled', thumb: 'across', crossIM: true, note: 'Index & middle crossed' },
  S: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'across', note: 'Fist, thumb across' },
  T: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'tucked', note: 'Thumb tucked under index' },
  U: { index: 'up', middle: 'up', ring: 'curled', pinky: 'curled', thumb: 'across', note: '2 fingers together up' },
  V: { index: 'spread', middle: 'spread', ring: 'curled', pinky: 'curled', thumb: 'across', note: '2 fingers spread in V' },
  W: { index: 'spread', middle: 'spread', ring: 'spread', pinky: 'curled', thumb: 'across', note: '3 fingers up in W' },
  X: { index: 'half', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'across', note: 'Hooked index finger' },
  Y: { index: 'curled', middle: 'curled', ring: 'curled', pinky: 'up', thumb: 'out', note: 'Thumb & pinky out' },
  Z: { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'across', arrow: 'z', note: 'Index draws Z' },
  '0': { index: 'half', middle: 'half', ring: 'half', pinky: 'half', thumb: 'pinch', note: 'Closed O shape' },
  '1': { index: 'up', middle: 'curled', ring: 'curled', pinky: 'curled', thumb: 'across', note: 'One finger up' },
  '2': { index: 'spread', middle: 'spread', ring: 'curled', pinky: 'curled', thumb: 'across', note: 'Two fingers up' },
  '3': { index: 'spread', middle: 'spread', ring: 'curled', pinky: 'curled', thumb: 'out', note: 'Thumb, index & middle' },
  '4': { index: 'spread', middle: 'spread', ring: 'spread', pinky: 'spread', thumb: 'across', note: 'Four fingers up' },
  '5': { index: 'spread', middle: 'spread', ring: 'spread', pinky: 'spread', thumb: 'out', note: 'Open five hand' },
  '6': { index: 'spread', middle: 'spread', ring: 'spread', pinky: 'curled', thumb: 'pinch', note: 'Pinky touches thumb' },
  '7': { index: 'spread', middle: 'spread', ring: 'curled', pinky: 'spread', thumb: 'pinch', note: 'Ring touches thumb' },
  '8': { index: 'spread', middle: 'curled', ring: 'spread', pinky: 'spread', thumb: 'pinch', note: 'Middle touches thumb' },
  '9': { index: 'curled', middle: 'spread', ring: 'spread', pinky: 'spread', thumb: 'pinch', note: 'Index touches thumb' },
};

const INK = '#0B1C30';
const SKIN = '#F2B88B';
const TEAL = '#005C55';

interface FingerGeom {
  x: number;
  width: number;
  upHeight: number;
  spreadAngle: number;
}

const FINGERS: Record<'index' | 'middle' | 'ring' | 'pinky', FingerGeom> = {
  index: { x: 29, width: 10, upHeight: 33, spreadAngle: -11 },
  middle: { x: 40, width: 10.5, upHeight: 37, spreadAngle: -2 },
  ring: { x: 51.5, width: 10, upHeight: 34, spreadAngle: 8 },
  pinky: { x: 62.5, width: 8.5, upHeight: 27, spreadAngle: 17 },
};

function renderFinger(
  id: 'index' | 'middle' | 'ring' | 'pinky',
  state: FingerState,
  crossIM?: boolean
) {
  const f = FINGERS[id];
  const baseY = 50;

  if (state === 'curled') {
    return (
      <rect
        key={id}
        x={f.x}
        y={baseY - 7}
        width={f.width}
        height={17}
        rx={f.width / 2}
        fill={SKIN}
        stroke={INK}
        strokeWidth={2.4}
      />
    );
  }

  if (state === 'half') {
    return (
      <g key={id}>
        <rect
          x={f.x}
          y={baseY - 21}
          width={f.width}
          height={26}
          rx={f.width / 2}
          fill={SKIN}
          stroke={INK}
          strokeWidth={2.4}
        />
        <path
          d={`M ${f.x + 2} ${baseY - 12} Q ${f.x + f.width / 2} ${baseY - 16} ${f.x + f.width - 2} ${baseY - 12}`}
          fill="none"
          stroke={INK}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    );
  }

  let angle = state === 'spread' ? f.spreadAngle : 0;
  if (crossIM && id === 'index') angle = 10;
  if (crossIM && id === 'middle') angle = -10;

  return (
    <g
      key={id}
      transform={`rotate(${angle} ${f.x + f.width / 2} ${baseY})`}
    >
      <rect
        x={f.x}
        y={baseY - f.upHeight}
        width={f.width}
        height={f.upHeight + 6}
        rx={f.width / 2}
        fill={SKIN}
        stroke={INK}
        strokeWidth={2.4}
      />
      <line
        x1={f.x + 2.5}
        y1={baseY - f.upHeight * 0.45}
        x2={f.x + f.width - 2.5}
        y2={baseY - f.upHeight * 0.45}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinecap="round"
        opacity={0.45}
      />
    </g>
  );
}

function renderThumb(state: ThumbState) {
  switch (state) {
    case 'out':
      return (
        <g transform="rotate(-48 31 64)">
          <rect x={18} y={39} width={11.5} height={30} rx={5.8} fill={SKIN} stroke={INK} strokeWidth={2.4} />
        </g>
      );
    case 'side':
      return (
        <rect x={20} y={40} width={11} height={27} rx={5.5} fill={SKIN} stroke={INK} strokeWidth={2.4} />
      );
    case 'up':
      return (
        <rect x={36} y={34} width={10.5} height={26} rx={5.2} fill={SKIN} stroke={INK} strokeWidth={2.4} />
      );
    case 'pinch':
      return (
        <g transform="rotate(24 27 58)">
          <rect x={21} y={43} width={10.5} height={24} rx={5.2} fill={SKIN} stroke={INK} strokeWidth={2.4} />
        </g>
      );
    case 'tucked':
      return (
        <rect x={32} y={49} width={22} height={10} rx={5} fill={SKIN} stroke={INK} strokeWidth={2.2} />
      );
    case 'across':
    default:
      return (
        <rect x={29} y={50} width={30} height={11} rx={5.5} fill={SKIN} stroke={INK} strokeWidth={2.4} />
      );
  }
}

interface FingerspellHandCardProps {
  letter: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  highlight?: boolean;
}

const SIZE_CLASSES: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'w-9 h-9',
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
};

export const FingerspellHandCard: React.FC<FingerspellHandCardProps> = ({
  letter,
  size = 'md',
  showLabel = true,
  highlight = false,
}) => {
  const ch = letter.toUpperCase();
  const spec = HAND_ALPHABET[ch] ?? DEFAULT_HAND;
  const rotate = spec.rotate ?? 0;

  return (
    <div
      className={`inline-flex flex-col items-center justify-center rounded-md bg-surface-container-low shrink-0 p-1 ${
        highlight ? 'border-2 border-primary shadow-sm' : 'border border-outline-variant/70'
      }`}
      title={`${ch}: ${spec.note}`}
    >
      <svg
        viewBox="0 0 100 100"
        className={SIZE_CLASSES[size]}
        role="img"
        aria-label={`Hand sign for letter ${ch}`}
      >
        <g transform={`rotate(${rotate} 50 56)`}>
          {/* Wrist */}
          <rect
            x={35}
            y={74}
            width={30}
            height={22}
            rx={6}
            fill={SKIN}
            stroke={INK}
            strokeWidth={2.4}
          />
          {/* Fingers behind palm when curled/up */}
          {renderFinger('index', spec.index, spec.crossIM)}
          {renderFinger('middle', spec.middle, spec.crossIM)}
          {renderFinger('ring', spec.ring, spec.crossIM)}
          {renderFinger('pinky', spec.pinky, spec.crossIM)}
          {/* Palm */}
          <rect
            x={28}
            y={46}
            width={44}
            height={36}
            rx={14}
            fill={SKIN}
            stroke={INK}
            strokeWidth={2.4}
          />
          {/* Subtle palm crease */}
          <path
            d="M 38 66 Q 50 61 62 67"
            fill="none"
            stroke={INK}
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={0.35}
          />
          {/* Thumb */}
          {renderThumb(spec.thumb)}
        </g>

        {/* Motion arrows for J and Z */}
        {spec.arrow === 'z' && (
          <path
            d="M 60 16 L 82 16 L 62 33 L 84 33"
            fill="none"
            stroke={TEAL}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {spec.arrow === 'j' && (
          <path
            d="M 80 18 L 80 38 Q 80 49 69 49"
            fill="none"
            stroke={TEAL}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        )}
      </svg>
      {showLabel && (
        <span className="font-mono text-[11px] font-bold leading-none text-on-surface mt-0.5">
          {ch}
        </span>
      )}
    </div>
  );
};

interface FingerspellWordStripProps {
  word: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  maxLetters?: number;
  highlightIndex?: number;
}

export const FingerspellWordStrip: React.FC<FingerspellWordStripProps> = ({
  word,
  size = 'sm',
  maxLetters = 10,
  highlightIndex,
}) => {
  const letters = word
    .toUpperCase()
    .split('')
    .filter((ch) => Boolean(HAND_ALPHABET[ch]))
    .slice(0, maxLetters);

  if (letters.length === 0) {
    return (
      <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-primary-tint text-on-primary-tint font-label text-label-sm">
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          sign_language
        </span>
        <span>{word}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1.5 flex-wrap">
      {letters.map((ch, idx) => (
        <FingerspellHandCard
          key={`${ch}-${idx}`}
          letter={ch}
          size={size}
          showLabel
          highlight={highlightIndex === idx}
        />
      ))}
    </div>
  );
};
