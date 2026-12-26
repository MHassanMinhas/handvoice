import { useCallback, useEffect, useRef, useState } from 'react';
import type { MicPermissionState } from '../types';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  [index: number]: SpeechRecognitionResultLike;
}

interface SpeechRecognitionEventLike extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEventLike extends Event {
  readonly error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: ((this: SpeechRecognitionLike, ev: Event) => void) | null;
  onend: ((this: SpeechRecognitionLike, ev: Event) => void) | null;
  onresult: ((this: SpeechRecognitionLike, ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((this: SpeechRecognitionLike, ev: SpeechRecognitionErrorEventLike) => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

interface UseSpeechSessionOptions {
  bcp47: string;
  onFinalSentence: (sentence: string) => void;
}

export function useSpeechSession({ bcp47, onFinalSentence }: UseSpeechSessionOptions) {
  const [micPermission, setMicPermission] = useState<MicPermissionState>('idle');
  const [isListening, setIsListening] = useState(false);
  const [isMicStreamActive, setIsMicStreamActive] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);

  const speechSupported = Boolean(getSpeechRecognitionCtor());
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const shouldKeepListeningRef = useRef(false);
  const onFinalSentenceRef = useRef(onFinalSentence);
  const bcp47Ref = useRef(bcp47);

  onFinalSentenceRef.current = onFinalSentence;
  bcp47Ref.current = bcp47;

  const stopTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsMicStreamActive(false);
  }, []);

  const stopRecognition = useCallback(() => {
    shouldKeepListeningRef.current = false;
    if (recognitionRef.current) {
      const instance = recognitionRef.current;
      recognitionRef.current = null;
      instance.onend = null;
      instance.onerror = null;
      instance.onresult = null;
      try {
        instance.abort();
      } catch {
        // Ignore already-stopped recognition
      }
    }
    setIsListening(false);
    setInterimText('');
  }, []);

  const stopAll = useCallback(() => {
    stopRecognition();
    stopTracks();
    setSpeechError(null);
  }, [stopRecognition, stopTracks]);

  const requestMicPermission = useCallback(async (): Promise<MicPermissionState> => {
    setSpeechError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicPermission('unavailable');
      return 'unavailable';
    }

    setMicPermission('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Replace any previous stream cleanly
      stopTracks();
      streamRef.current = stream;
      setIsMicStreamActive(true);
      setMicPermission('granted');
      return 'granted';
    } catch {
      setIsMicStreamActive(false);
      setMicPermission('denied');
      return 'denied';
    }
  }, [stopTracks]);

  const startListening = useCallback(() => {
    setSpeechError(null);
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeechError('Live speech recognition is unavailable in this browser. You can type phrases below.');
      setIsListening(false);
      return;
    }

    // Tear down any previous instance first
    stopRecognition();

    const recognition = new Ctor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = bcp47Ref.current;
    shouldKeepListeningRef.current = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let currentInterim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result[0]?.transcript?.trim() ?? '';
        if (!transcript) continue;
        if (result.isFinal) {
          onFinalSentenceRef.current(transcript);
        } else {
          currentInterim += (currentInterim ? ' ' : '') + transcript;
        }
      }
      setInterimText(currentInterim);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        shouldKeepListeningRef.current = false;
        setMicPermission('denied');
        setSpeechError('Microphone permission was blocked. Please enable it in browser settings.');
        setIsListening(false);
      } else if (event.error === 'no-speech' || event.error === 'aborted') {
        // Benign silence/abort event
      } else {
        setSpeechError(`Speech recognition paused (${event.error}).`);
      }
    };

    recognition.onend = () => {
      setInterimText('');
      if (shouldKeepListeningRef.current && recognitionRef.current === recognition) {
        try {
          recognition.lang = bcp47Ref.current;
          recognition.start();
        } catch {
          setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }, [stopRecognition]);

  // Update active recognition language if user changes preference mid-session
  useEffect(() => {
    if (recognitionRef.current && shouldKeepListeningRef.current) {
      recognitionRef.current.lang = bcp47;
    }
  }, [bcp47]);

  // Guarantee cleanup on unmount so mic hardware turns off immediately
  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  return {
    micPermission,
    setMicPermission,
    isListening,
    isMicStreamActive,
    interimText,
    speechError,
    speechSupported,
    requestMicPermission,
    startListening,
    stopAll,
    stopRecognition,
  };
}
