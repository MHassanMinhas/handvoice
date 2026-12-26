import { useCallback, useEffect, useState } from 'react';
import type { SignBridgePrefs, SignLangIdx, SpokenLangIdx, TextSizeIdx } from '../types';

const STORAGE_KEY = 'signbridge_prefs';

const DEFAULT_PREFS: SignBridgePrefs = {
  signIdx: 0,
  spokenIdx: 0,
  sizeIdx: 0,
};

function readInitialPrefs(): SignBridgePrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SignBridgePrefs>;
    return {
      signIdx: parsed.signIdx === 1 ? 1 : 0,
      spokenIdx:
        parsed.spokenIdx === 1 || parsed.spokenIdx === 2
          ? (parsed.spokenIdx as SpokenLangIdx)
          : 0,
      sizeIdx:
        parsed.sizeIdx === 1 || parsed.sizeIdx === 2
          ? (parsed.sizeIdx as TextSizeIdx)
          : 0,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function usePreferences() {
  const [prefs, setPrefs] = useState<SignBridgePrefs>(readInitialPrefs);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [prefs]);

  const cycleSignLang = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      signIdx: (((prev.signIdx + 1) % 2) as SignLangIdx),
    }));
  }, []);

  const cycleSpokenLang = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      spokenIdx: (((prev.spokenIdx + 1) % 3) as SpokenLangIdx),
    }));
  }, []);

  const cycleTextSize = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      sizeIdx: (((prev.sizeIdx + 1) % 3) as TextSizeIdx),
    }));
  }, []);

  const increaseTextSize = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      sizeIdx: (prev.sizeIdx < 2 ? prev.sizeIdx + 1 : 2) as TextSizeIdx,
    }));
  }, []);

  const decreaseTextSize = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      sizeIdx: (prev.sizeIdx > 0 ? prev.sizeIdx - 1 : 0) as TextSizeIdx,
    }));
  }, []);

  return {
    prefs,
    cycleSignLang,
    cycleSpokenLang,
    cycleTextSize,
    increaseTextSize,
    decreaseTextSize,
  };
}
