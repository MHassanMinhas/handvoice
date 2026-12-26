/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LiveTranslationScreen } from './components/LiveTranslationScreen';
import { MicrophonePermissionDialog } from './components/MicrophonePermissionDialog';
import {
  createSampleClinicTranscript,
  formatTimeHHMM,
} from './data/signDictionary';
import { usePreferences } from './hooks/usePreferences';
import { useSpeechSession } from './hooks/useSpeechSession';
import {
  MAX_BUFFER_SENTENCES,
  SPOKEN_LANGUAGES,
  type AppScreen,
  type TranscriptEntry,
} from './types';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [permissionModalOpen, setPermissionModalOpen] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [entries, setEntries] = useState<TranscriptEntry[]>([]);

  const {
    prefs,
    cycleSignLang,
    cycleSpokenLang,
    cycleTextSize,
    increaseTextSize,
    decreaseTextSize,
  } = usePreferences();

  const appendSentence = useCallback((rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    setEntries((prev) => {
      const next: TranscriptEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        timestamp: formatTimeHHMM(),
      };
      const updated = [...prev, next];
      if (updated.length > MAX_BUFFER_SENTENCES) {
        return updated.slice(updated.length - MAX_BUFFER_SENTENCES);
      }
      return updated;
    });
  }, []);

  const speech = useSpeechSession({
    bcp47: SPOKEN_LANGUAGES[prefs.spokenIdx].bcp47,
    onFinalSentence: appendSentence,
  });

  const handleStartClick = useCallback(() => {
    speech.setMicPermission('idle');
    setPermissionModalOpen(true);
  }, [speech]);

  const handleAllowMicrophone = useCallback(async () => {
    const result = await speech.requestMicPermission();
    if (result === 'granted') {
      setPermissionModalOpen(false);
      setPracticeMode(false);
      setEntries([]);
      setScreen('live');
      speech.startListening();
    }
  }, [speech]);

  const handleNotNow = useCallback(() => {
    speech.setMicPermission('denied');
  }, [speech]);

  const handleRetryPermission = useCallback(async () => {
    const result = await speech.requestMicPermission();
    if (result === 'granted') {
      setPermissionModalOpen(false);
      setPracticeMode(false);
      setEntries([]);
      setScreen('live');
      speech.startListening();
    }
  }, [speech]);

  const handleReturnHome = useCallback(() => {
    setPermissionModalOpen(false);
    speech.setMicPermission('idle');
  }, [speech]);

  const handlePracticeMode = useCallback(() => {
    setPermissionModalOpen(false);
    setPracticeMode(true);
    setEntries(createSampleClinicTranscript());
    setScreen('live');
  }, []);

  const handleToggleListening = useCallback(() => {
    if (speech.isListening) {
      speech.stopRecognition();
    } else {
      speech.startListening();
    }
  }, [speech]);

  const handleEndSession = useCallback(() => {
    speech.stopAll();
    setEntries([]);
    setPracticeMode(false);
    setScreen('home');
  }, [speech]);

  return (
    <>
      {screen === 'home' ? (
        <>
          <HomeScreen
            prefs={prefs}
            onCycleSignLang={cycleSignLang}
            onCycleSpokenLang={cycleSpokenLang}
            onCycleTextSize={cycleTextSize}
            onStartClick={handleStartClick}
            dimmed={permissionModalOpen}
          />
          <MicrophonePermissionDialog
            open={permissionModalOpen}
            permissionState={speech.micPermission}
            onAllow={handleAllowMicrophone}
            onNotNow={handleNotNow}
            onRetry={handleRetryPermission}
            onReturnHome={handleReturnHome}
            onPracticeMode={handlePracticeMode}
          />
        </>
      ) : (
        <LiveTranslationScreen
          prefs={prefs}
          entries={entries}
          interimText={speech.interimText}
          isListening={speech.isListening}
          isMicStreamActive={speech.isMicStreamActive}
          speechError={speech.speechError}
          practiceMode={practiceMode}
          onAddPhrase={appendSentence}
          onIncreaseTextSize={increaseTextSize}
          onDecreaseTextSize={decreaseTextSize}
          onToggleListening={handleToggleListening}
          onEndSession={handleEndSession}
        />
      )}
    </>
  );
}
