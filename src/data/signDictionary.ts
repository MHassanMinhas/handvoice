import type { SignCue, TranscriptEntry } from '../types';

export const SIGN_DICTIONARY: SignCue[] = [
  {
    key: 'hello',
    label: 'Hello',
    badge: 'HELLO',
    image: '/src/assets/images/sign_hello_1798313812659.jpg',
    icon: 'waving_hand',
    altAsl: 'ASL sign illustration for Hello',
    altPsl: 'PSL sign illustration for Salam / Hello',
    cueAsl: 'Open hand at forehead, moving outward',
    cuePsl: 'Open right hand raised near forehead, gentle outward salute',
    handshape: 'Flat open palm (B-hand)',
    aliases: ['hello', 'hi', 'hey', 'greetings', 'welcome', 'salam', 'assalam', 'ہیلو', 'سلام'],
  },
  {
    key: 'where',
    label: 'Where',
    badge: 'WHERE',
    image: '/src/assets/images/sign_where_1798313815133.jpg',
    icon: 'help',
    altAsl: 'ASL sign illustration for Where',
    altPsl: 'PSL sign illustration for Where',
    cueAsl: 'Index finger raised, gentle side-to-side motion',
    cuePsl: 'Index finger upright at shoulder, swaying slightly left and right',
    handshape: 'Pointed index finger (1-hand)',
    aliases: ['where', 'location', 'place', 'kahan', 'کہاں'],
  },
  {
    key: 'help',
    label: 'Help',
    badge: 'HELP',
    image: '/src/assets/images/sign_help_1798313814141.jpg',
    icon: 'support',
    altAsl: 'ASL sign illustration for Help',
    altPsl: 'PSL sign illustration for Help',
    cueAsl: 'Closed fist resting on open palm, lifting upward',
    cuePsl: 'Supporting flat palm lifts closed fist upward together',
    handshape: 'Thumbs-up fist on flat palm',
    aliases: ['help', 'assist', 'support', 'aid', 'madad', 'مدد'],
  },
  {
    key: 'thank_you',
    label: 'Thank You',
    badge: 'THANK YOU',
    image: '/src/assets/images/sign_thank_you_1798313814788.jpg',
    icon: 'volunteer_activism',
    altAsl: 'ASL sign illustration for Thank You',
    altPsl: 'PSL sign illustration for Shukriya / Thank You',
    cueAsl: 'Flat fingertips touch chin, moving forward and down',
    cuePsl: 'Open hand from chin moving politely outward toward listener',
    handshape: 'Flat open hand (B-hand)',
    aliases: ['thank', 'thanks', 'thankyou', 'appreciate', 'shukriya', 'شکریہ'],
  },
  {
    key: 'please',
    label: 'Please',
    badge: 'PLEASE',
    image: '/src/assets/images/sign_please_1798313814933.jpg',
    icon: 'front_hand',
    altAsl: 'ASL sign illustration for Please',
    altPsl: 'PSL sign illustration for Please',
    cueAsl: 'Open flat palm on chest, moving in a gentle circle',
    cuePsl: 'Right palm over chest moving smoothly in a polite circle',
    handshape: 'Flat open palm on chest',
    aliases: ['please', 'kindly', 'meherbani', 'برائے'],
  },
  {
    key: 'yes',
    label: 'Yes',
    badge: 'YES',
    image: '/src/assets/images/sign_yes_1798313815018.jpg',
    icon: 'thumb_up',
    altAsl: 'ASL sign illustration for Yes',
    altPsl: 'PSL sign illustration for Yes',
    cueAsl: 'Closed fist nods up and down at shoulder height',
    cuePsl: 'Closed hand moves smoothly forward and down like a head nod',
    handshape: 'Closed fist (S-hand)',
    aliases: ['yes', 'yeah', 'yep', 'okay', 'ok', 'sure', 'correct', 'ji', 'haan', 'جی', 'ہاں'],
  },
  {
    key: 'no',
    label: 'No',
    badge: 'NO',
    image: '/src/assets/images/sign_no_1798314147358.jpg',
    icon: 'block',
    altAsl: 'ASL sign illustration for No',
    altPsl: 'PSL sign illustration for Nahin / No',
    cueAsl: 'Index and middle fingers snap shut gently onto thumb',
    cuePsl: 'Open palm turns side-to-side gently with subtle head shake',
    handshape: 'Pinching fingers to thumb',
    aliases: ['no', 'not', 'never', 'stop', 'nahin', 'nope', 'نہیں'],
  },
  {
    key: 'good',
    label: 'Good',
    badge: 'GOOD',
    image: '/src/assets/images/sign_good_1798314147730.jpg',
    icon: 'thumb_up',
    altAsl: 'ASL sign illustration for Good',
    altPsl: 'PSL sign illustration for Good / Behtar',
    cueAsl: 'Flat fingers touch chin, lower into opposite open palm',
    cuePsl: 'Flat hand lowers from chin smoothly into open palm',
    handshape: 'Flat hand to open palm',
    aliases: ['good', 'great', 'fine', 'well', 'morning', 'nice', 'acha', 'اچھا'],
  },
  {
    key: 'doctor',
    label: 'Doctor',
    badge: 'DOCTOR',
    image: '/src/assets/images/sign_doctor_1798314148470.jpg',
    icon: 'stethoscope',
    altAsl: 'ASL sign illustration for Doctor',
    altPsl: 'PSL sign illustration for Doctor',
    cueAsl: 'Tap fingertips gently twice on the inside of opposite wrist',
    cuePsl: 'Two fingers tap softly against opposite wrist pulse point',
    handshape: 'Curved fingers at wrist',
    aliases: ['doctor', 'nurse', 'clinic', 'hospital', 'checkup', 'check', 'medicine', 'ڈاکٹر'],
  },
  {
    key: 'water',
    label: 'Water',
    badge: 'WATER',
    image: '/src/assets/images/sign_water_1798314150442.jpg',
    icon: 'water_drop',
    altAsl: 'ASL sign illustration for Water',
    altPsl: 'PSL sign illustration for Pani / Water',
    cueAsl: 'Three fingers form W shape, tap gently near chin twice',
    cuePsl: 'Three fingers up tap softly near chin twice',
    handshape: 'W-handshape near chin',
    aliases: ['water', 'drink', 'thirsty', 'pani', 'پانی'],
  },
  {
    key: 'wait',
    label: 'Wait',
    badge: 'WAIT',
    image: '/src/assets/images/sign_wait_1798314148596.jpg',
    icon: 'schedule',
    altAsl: 'ASL sign illustration for Wait',
    altPsl: 'PSL sign illustration for Wait / Intezaar',
    cueAsl: 'Both open palms face up slightly forward, wiggling fingers gently',
    cuePsl: 'Flat palms raised facing upward forward, calm pause',
    handshape: 'Open relaxed palms',
    aliases: ['wait', 'moment', 'minute', 'hold', 'pause', 'seat', 'sit', 'intezaar', 'انتظار'],
  },
  {
    key: 'sorry',
    label: 'Sorry',
    badge: 'SORRY',
    image: '/src/assets/images/sign_sorry_1798314148846.jpg',
    icon: 'sentiment_satisfied',
    altAsl: 'ASL sign illustration for Sorry',
    altPsl: 'PSL sign illustration for Sorry / Maafi',
    cueAsl: 'Closed fist rubs gently in a circle over center of chest',
    cuePsl: 'Closed hand circles softly over chest with sincere expression',
    handshape: 'Closed fist (A-hand) on chest',
    aliases: ['sorry', 'apologize', 'excuse', 'pardon', 'maafi', 'معافی'],
  },
];

export const SIGN_BY_KEY: Record<string, SignCue> = SIGN_DICTIONARY.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<string, SignCue>
);

export const DEFAULT_SIGN_SEQUENCE: SignCue[] = [
  SIGN_BY_KEY.hello,
  SIGN_BY_KEY.where,
  SIGN_BY_KEY.help,
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'is', 'am', 'are', 'be', 'do', 'does',
  'i', 'me', 'my', 'you', 'your', 'we', 'our', 'it', 'its', 'can', 'will', 'would', 'have', 'has', 'had',
]);

export function formatTimeHHMM(date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function makeFingerspellCue(token: string, rawWord: string): SignCue {
  const cleanWord = token.toUpperCase();
  const display = rawWord.charAt(0).toUpperCase() + rawWord.slice(1).toLowerCase();
  return {
    key: `spell_${token.toLowerCase()}`,
    label: display,
    badge: cleanWord,
    icon: 'sign_language',
    altAsl: `Fingerspell hand signs for ${cleanWord}`,
    altPsl: `Fingerspell hand signs for ${cleanWord}`,
    cueAsl: `Fingerspell "${cleanWord}" letter by letter at chest height, keeping palm forward`,
    cuePsl: `Fingerspell "${cleanWord}" steadily using clear letter shapes`,
    handshape: 'Fingerspelling sequence',
    aliases: [],
  };
}

/**
 * Extracts an ordered sign sequence for a spoken/recorded sentence.
 * Every meaningful word becomes either an illustrated sign card (from the 12 core illustrations)
 * or a letter-by-letter fingerspelling sign cue so the user always sees visuals alongside the text.
 */
export function extractSignSequence(sentence: string, maxItems = 8): SignCue[] {
  if (!sentence.trim()) {
    return DEFAULT_SIGN_SEQUENCE;
  }

  const rawTokens = sentence
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (rawTokens.length === 0) {
    return DEFAULT_SIGN_SEQUENCE;
  }

  const result: SignCue[] = [];
  const seenKeys = new Set<string>();

  for (const raw of rawTokens) {
    const token = raw.toLowerCase();

    // Check dictionary first even for short words like "hi", "ok", "no"
    let matchedCue: SignCue | null = null;
    for (const cue of SIGN_DICTIONARY) {
      if (cue.aliases.includes(token)) {
        matchedCue = cue;
        break;
      }
    }

    if (matchedCue) {
      if (!seenKeys.has(matchedCue.key)) {
        seenKeys.add(matchedCue.key);
        result.push(matchedCue);
      }
    } else if (!STOP_WORDS.has(token) && token.length >= 2) {
      const spellKey = `spell_${token}`;
      if (!seenKeys.has(spellKey)) {
        seenKeys.add(spellKey);
        result.push(makeFingerspellCue(token, raw));
      }
    }

    if (result.length >= maxItems) break;
  }

  // Fallback if sentence consisted entirely of stop words (e.g. "I am")
  if (result.length === 0) {
    const fallback = rawTokens[0];
    return [makeFingerspellCue(fallback.toLowerCase(), fallback)];
  }

  return result;
}

export function createSampleClinicTranscript(): TranscriptEntry[] {
  const now = formatTimeHHMM();
  return [
    {
      id: 'sample-1',
      text: 'Good morning, welcome to the clinic.',
      timestamp: now,
    },
    {
      id: 'sample-2',
      text: 'Please wait a moment for the doctor.',
      timestamp: now,
    },
    {
      id: 'sample-3',
      text: 'Hello, where can I help you check in?',
      timestamp: now,
    },
  ];
}
