import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_SIGN_SEQUENCE,
  extractSignSequence,
} from '../data/signDictionary';
import {
  MAX_BUFFER_SENTENCES,
  SIGN_LANGUAGES,
  TEXT_SIZES,
  type SignBridgePrefs,
  type SignCue,
  type TranscriptEntry,
} from '../types';
import {
  FingerspellHandCard,
  FingerspellWordStrip,
} from './FingerspellHands';

interface LiveTranslationScreenProps {
  prefs: SignBridgePrefs;
  entries: TranscriptEntry[];
  interimText: string;
  isListening: boolean;
  isMicStreamActive: boolean;
  speechError: string | null;
  practiceMode: boolean;
  onAddPhrase: (phrase: string) => void;
  onIncreaseTextSize: () => void;
  onDecreaseTextSize: () => void;
  onToggleListening: () => void;
  onEndSession: () => void;
}

export const LiveTranslationScreen: React.FC<LiveTranslationScreenProps> = ({
  prefs,
  entries,
  interimText,
  isListening,
  isMicStreamActive,
  speechError,
  practiceMode,
  onAddPhrase,
  onIncreaseTextSize,
  onDecreaseTextSize,
  onToggleListening,
  onEndSession,
}) => {
  const activeSignLang = SIGN_LANGUAGES[prefs.signIdx];
  const isPsl = activeSignLang.code === 'psl';
  const currentScaleClass = TEXT_SIZES[prefs.sizeIdx].className;

  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [activeSignIdx, setActiveSignIdx] = useState(0);
  const [isAutoStepping, setIsAutoStepping] = useState(false);
  const [showInlineImages, setShowInlineImages] = useState(true);
  const [phraseInput, setPhraseInput] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const latestCardRef = useRef<HTMLElement | null>(null);

  const latestEntry = entries.length > 0 ? entries[entries.length - 1] : null;
  const trimmedInterim = interimText.trim();

  const focusedEntry = useMemo(() => {
    if (trimmedInterim) return null; // Live speech takes priority in visual stage
    if (selectedEntryId) {
      const match = entries.find((entry) => entry.id === selectedEntryId);
      if (match) return match;
    }
    return latestEntry;
  }, [entries, latestEntry, selectedEntryId, trimmedInterim]);

  const activeSentenceText = trimmedInterim || focusedEntry?.text || '';

  const signSequence: SignCue[] = useMemo(() => {
    if (!activeSentenceText) {
      return DEFAULT_SIGN_SEQUENCE;
    }
    return extractSignSequence(activeSentenceText);
  }, [activeSentenceText]);

  const currentSentenceSigns: SignCue[] = useMemo(() => {
    const text = trimmedInterim || latestEntry?.text || '';
    if (!text) return [];
    return extractSignSequence(text);
  }, [trimmedInterim, latestEntry]);

  // Follow live spoken word in real time when streaming interim speech
  useEffect(() => {
    if (trimmedInterim) {
      setIsAutoStepping(false);
      setActiveSignIdx(Math.max(0, signSequence.length - 1));
    }
  }, [trimmedInterim, signSequence.length]);

  // Reset active chip index when switching between recorded sentences
  useEffect(() => {
    if (!trimmedInterim) {
      setActiveSignIdx(0);
      setIsAutoStepping(false);
    }
  }, [focusedEntry?.id, trimmedInterim]);

  // Snap focus back to newest finalized sentence when it arrives
  useEffect(() => {
    if (latestEntry) {
      setSelectedEntryId(latestEntry.id);
      latestCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [latestEntry?.id]);

  // Auto-step sign sequence playback
  useEffect(() => {
    if (!isAutoStepping || signSequence.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSignIdx((prev) => {
        if (prev + 1 >= signSequence.length) {
          setIsAutoStepping(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isAutoStepping, signSequence.length]);

  const safeIdx = Math.min(activeSignIdx, Math.max(0, signSequence.length - 1));
  const activeSign = signSequence[safeIdx] ?? DEFAULT_SIGN_SEQUENCE[0];
  const previousEntries = entries.length > 1 ? entries.slice(0, -1) : [];

  const isFingerspell = activeSign.key.startsWith('spell_');
  const showCharacterImage = Boolean(activeSign.image && !failedImages[activeSign.key]);

  const handleImageError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleSubmitPhrase = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = phraseInput.trim();
    if (!trimmed) return;
    onAddPhrase(trimmed);
    setPhraseInput('');
  };

  const handleSelectSentenceSign = (entryId: string, signIdx: number) => {
    setSelectedEntryId(entryId);
    setIsAutoStepping(false);
    setActiveSignIdx(signIdx);
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col">
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg lg:px-10 lg:py-6">
        {/* Top Status Bar: Listening Indicator, Mic Status, Buffer Counter */}
        <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <button
              type="button"
              onClick={practiceMode ? undefined : onToggleListening}
              aria-label={isListening ? 'Pause speech recognition' : 'Resume speech recognition'}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border min-h-[32px] transition-colors duration-120 ${
                practiceMode
                  ? 'bg-primary-tint text-on-primary-tint border-outline-variant cursor-default'
                  : isListening
                  ? 'bg-primary-tint text-on-primary-tint border-outline-variant cursor-pointer hover:bg-surface-variant'
                  : 'bg-surface-container text-on-surface border-outline-variant cursor-pointer hover:bg-surface-container-high'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isListening
                    ? 'bg-primary animate-listening-dot'
                    : practiceMode
                    ? 'bg-primary'
                    : 'bg-outline'
                }`}
                aria-hidden="true"
              />
              <span className="font-label text-label-sm whitespace-nowrap">
                {practiceMode ? 'Sample Mode' : isListening ? 'Listening' : 'Paused'}
              </span>
            </button>

            <span
              role="status"
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full min-h-[32px] ${
                isMicStreamActive
                  ? 'bg-secondary-tint text-on-secondary-tint'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                {isMicStreamActive ? 'mic' : 'mic_off'}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">
                {isMicStreamActive ? 'Mic Active' : 'Mic Off'}
              </span>
            </span>
          </div>

          <span
            role="status"
            aria-label={`Conversation buffer count ${entries.length} of ${MAX_BUFFER_SENTENCES}`}
            className="inline-flex items-center justify-center min-w-[24px] h-8 px-gutter-md rounded-full bg-surface-container text-on-surface shrink-0"
          >
            <span className="font-label text-label-sm tabular-nums whitespace-nowrap">
              {entries.length} / {MAX_BUFFER_SENTENCES}
            </span>
          </span>
        </header>

        {/* Browser error banner */}
        {speechError && (
          <div
            role="alert"
            className="rounded-md bg-error-container text-on-error-container px-gutter-lg py-gutter-md flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              info
            </span>
            <p className="font-body text-body-md">{speechError}</p>
          </div>
        )}

        {/* Main Content: Sign Visual Stage + Live Captions with Inline Sign Images */}
        <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12 lg:items-start gap-gutter-lg lg:gap-8">
          {/* Dedicated Sign Language Visual Stage */}
          <section
            aria-label="Sign language visual translation"
            className="w-full lg:col-span-5 lg:sticky lg:top-6 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col min-w-0">
                <h2 className="font-title text-title-md text-on-surface">Sign Language Visual</h2>
                <p
                  id="sign-lang-label"
                  className="font-label text-label-sm text-on-surface-variant truncate"
                >
                  {activeSignLang.full}
                </p>
              </div>
              <span
                id="sign-word-badge"
                className="font-label text-label-md px-gutter-md py-gutter-xs rounded-full bg-primary-tint text-on-primary-tint whitespace-nowrap shrink-0"
              >
                {activeSign.badge}
              </span>
            </header>

            {/* Large Sign Illustration OR Full Fingerspelling Hand Sequence */}
            <div className="rounded-md bg-surface-container-low p-gutter-md min-h-[224px] lg:min-h-[268px] flex flex-col items-center justify-center gap-gutter-sm">
              {showCharacterImage ? (
                <img
                  id="sign-visual-img"
                  src={activeSign.image}
                  alt={isPsl ? activeSign.altPsl : activeSign.altAsl}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activeSign.key)}
                  className="w-44 h-44 lg:w-56 lg:h-56 object-contain rounded-md"
                />
              ) : isFingerspell ? (
                <div className="w-full flex flex-col items-center justify-center gap-gutter-sm py-2">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Fingerspell Hand Signs
                  </span>
                  <FingerspellWordStrip word={activeSign.badge} size="sm" maxLetters={12} />
                </div>
              ) : (
                <div className="w-full flex flex-col items-center justify-center gap-gutter-sm py-2">
                  <FingerspellWordStrip word={activeSign.label} size="sm" maxLetters={10} />
                </div>
              )}

              <p
                id="sign-cue-text"
                className="font-body text-body-md text-on-surface-variant text-center text-pretty max-w-[320px]"
              >
                {isPsl ? activeSign.cuePsl : activeSign.cueAsl}
              </p>
            </div>

            {/* Synchronized Word-by-Word Sign Selector */}
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div
                className="flex items-center gap-gutter-xs flex-wrap"
                role="group"
                aria-label="Sentence sign sequence"
              >
                {signSequence.map((item, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={`${item.key}-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsAutoStepping(false);
                        setActiveSignIdx(idx);
                      }}
                      className={`px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm cursor-pointer transition-colors duration-120 whitespace-nowrap ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {signSequence.length > 1 && (
                <button
                  type="button"
                  onClick={() => setIsAutoStepping((prev) => !prev)}
                  aria-label={isAutoStepping ? 'Pause sign sequence' : 'Step through signs'}
                  className="inline-flex items-center gap-1 px-gutter-md min-h-[36px] rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label text-label-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {isAutoStepping ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{isAutoStepping ? 'Pause' : 'Play'}</span>
                </button>
              )}
            </div>
          </section>

          {/* Real-Time Recognized Speech Transcript WITH Inline Sign Images */}
          <section
            aria-label="Live speech transcript"
            className="flex-1 lg:col-span-7 flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs flex-wrap">
              <span className="font-label text-label-md text-on-surface-variant">
                Live Captions &amp; Sign Images
              </span>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setShowInlineImages((prev) => !prev)}
                  aria-pressed={showInlineImages}
                  className={`inline-flex items-center gap-1 min-h-[36px] px-gutter-md rounded-sm border font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
                    showInlineImages
                      ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    sign_language
                  </span>
                  <span>{showInlineImages ? 'Signs On' : 'Text Only'}</span>
                </button>
                <button
                  id="font-dec-btn"
                  type="button"
                  onClick={onDecreaseTextSize}
                  disabled={prefs.sizeIdx === 0}
                  aria-label="Decrease text size"
                  className="min-w-[40px] min-h-[36px] px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container-low disabled:opacity-45 cursor-pointer transition-colors"
                >
                  A-
                </button>
                <button
                  id="font-inc-btn"
                  type="button"
                  onClick={onIncreaseTextSize}
                  disabled={prefs.sizeIdx === 2}
                  aria-label="Increase text size"
                  className="min-w-[40px] min-h-[36px] px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container-low disabled:opacity-45 cursor-pointer transition-colors"
                >
                  A+
                </button>
              </div>
            </div>

            {/* Rolling 20-Sentence Buffer */}
            <div className="flex flex-col gap-gutter-sm max-h-[58vh] lg:max-h-[62vh] overflow-y-auto pr-0.5">
              {previousEntries.map((entry) => {
                const isSelected = focusedEntry?.id === entry.id && entry.id !== latestEntry?.id;
                const entrySigns = showInlineImages ? extractSignSequence(entry.text, 6) : [];

                return (
                  <div
                    key={entry.id}
                    onClick={() => setSelectedEntryId(entry.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedEntryId(entry.id);
                      }
                    }}
                    className={`w-full text-left rounded-md p-gutter-md flex flex-col gap-gutter-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary-tint/80 text-on-surface border border-primary/50'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Previous
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {entry.timestamp}
                      </span>
                    </div>

                    <p className="font-transcript text-transcript-md text-on-surface-variant">
                      {entry.text}
                    </p>

                    {showInlineImages && entrySigns.length > 0 && (
                      <div
                        className="flex items-center gap-2 overflow-x-auto pb-0.5"
                        aria-label={`Sign images for: ${entry.text}`}
                      >
                        {entrySigns.map((sign, idx) => (
                          <InlineSignTile
                            key={`${entry.id}-${sign.key}-${idx}`}
                            sign={sign}
                            isPsl={isPsl}
                            compact
                            active={isSelected && idx === safeIdx}
                            imageFailed={Boolean(failedImages[sign.key])}
                            onImageError={() => handleImageError(sign.key)}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectSentenceSign(entry.id, idx);
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Current / Newest Sentence (Highlighted at Bottom) with Live Sign Images */}
              <article
                ref={latestCardRef}
                aria-live="polite"
                onClick={() => {
                  if (latestEntry && !trimmedInterim) setSelectedEntryId(latestEntry.id);
                }}
                className="w-full rounded-md bg-surface-container-lowest text-on-surface border-2 border-primary shadow-sm p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-primary">
                    {trimmedInterim ? 'Speaking Now' : 'Current Sentence'}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    Now
                  </span>
                </div>

                {trimmedInterim ? (
                  <p
                    id="current-sentence"
                    className={`font-transcript ${currentScaleClass} text-on-surface`}
                  >
                    {trimmedInterim}
                  </p>
                ) : latestEntry ? (
                  <p
                    id="current-sentence"
                    className={`font-transcript ${currentScaleClass} text-on-surface`}
                  >
                    {latestEntry.text}
                  </p>
                ) : (
                  <p
                    id="current-sentence"
                    className="font-transcript text-transcript-md text-on-surface-variant italic"
                  >
                    Listening... speak clearly or type a phrase below to see live sign images.
                  </p>
                )}

                {/* Inline Sign Language Images for EVERY word being spoken / recorded */}
                {showInlineImages && currentSentenceSigns.length > 0 && (
                  <div
                    className="flex items-stretch gap-2.5 flex-wrap pt-gutter-sm border-t border-outline-variant/50"
                    aria-label="Live sign language images for current sentence"
                  >
                    {currentSentenceSigns.map((sign, idx) => {
                      const isCurrentFocus =
                        (Boolean(trimmedInterim) || focusedEntry?.id === latestEntry?.id) &&
                        idx === safeIdx;
                      return (
                        <InlineSignTile
                          key={`curr-${sign.key}-${idx}`}
                          sign={sign}
                          isPsl={isPsl}
                          active={isCurrentFocus}
                          imageFailed={Boolean(failedImages[sign.key])}
                          onImageError={() => handleImageError(sign.key)}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (latestEntry && !trimmedInterim) {
                              setSelectedEntryId(latestEntry.id);
                            }
                            setIsAutoStepping(false);
                            setActiveSignIdx(idx);
                          }}
                        />
                      );
                    })}
                  </div>
                )}
              </article>
            </div>

            {/* Phrase Input for Typing Back or Testing */}
            <form
              onSubmit={handleSubmitPhrase}
              className="flex items-center gap-gutter-sm pt-gutter-xs"
            >
              <label htmlFor="manual-phrase-input" className="sr-only">
                Type a phrase to show captions and sign language images
              </label>
              <input
                id="manual-phrase-input"
                type="text"
                value={phraseInput}
                onChange={(e) => setPhraseInput(e.target.value)}
                placeholder="Type a phrase to sign (e.g., Thank you, please wait for water)"
                className="flex-1 min-h-[44px] rounded-full bg-surface-container-lowest border border-outline-variant px-gutter-lg font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
              <button
                type="submit"
                disabled={!phraseInput.trim()}
                aria-label="Add phrase to captions and signs"
                className="min-w-[44px] min-h-[44px] px-gutter-lg rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container disabled:opacity-45 cursor-pointer transition-colors shrink-0 inline-flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_upward
                </span>
              </button>
            </form>
          </section>
        </main>

        {/* Bottom Anchored End Session Button */}
        <footer className="pt-gutter-xs">
          <button
            id="end-session-btn"
            type="button"
            onClick={onEndSession}
            className="w-full lg:max-w-[320px] lg:ml-auto lg:flex inline-flex items-center justify-center gap-gutter-sm min-h-[56px] px-gutter-xl py-gutter-md rounded-full bg-error text-on-error shadow-sm hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error transition-[transform,opacity] duration-120 ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              stop_circle
            </span>
            <span className="font-label text-label-lg">End</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

interface InlineSignTileProps {
  sign: SignCue;
  isPsl: boolean;
  active: boolean;
  compact?: boolean;
  imageFailed: boolean;
  onImageError: () => void;
  onClick: (e: React.MouseEvent) => void;
}

const InlineSignTile: React.FC<InlineSignTileProps> = ({
  sign,
  isPsl,
  active,
  compact = false,
  imageFailed,
  onImageError,
  onClick,
}) => {
  const hasPhoto = Boolean(sign.image && !imageFailed);
  const firstLetter = sign.badge.replace(/[^A-Z0-9]/g, '').charAt(0) || 'A';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex flex-col items-center rounded-md p-1.5 transition-all duration-120 cursor-pointer shrink-0 ${
        compact ? 'min-w-[62px]' : 'min-w-[84px]'
      } ${
        active
          ? 'bg-primary-tint border-2 border-primary shadow-sm'
          : 'bg-surface-container-low border border-outline-variant/70 hover:bg-surface-container'
      }`}
      aria-label={`Show sign for ${sign.label}`}
    >
      {hasPhoto ? (
        <img
          src={sign.image}
          alt={isPsl ? sign.altPsl : sign.altAsl}
          referrerPolicy="no-referrer"
          onError={onImageError}
          className={`rounded-sm object-contain bg-surface-container-low ${
            compact ? 'w-12 h-12' : 'w-[68px] h-[68px]'
          }`}
        />
      ) : (
        <div
          className={`flex items-center justify-center ${
            compact ? 'w-12 h-12' : 'w-[68px] h-[68px]'
          }`}
        >
          <FingerspellHandCard
            letter={firstLetter}
            size={compact ? 'xs' : 'sm'}
            showLabel={false}
          />
        </div>
      )}
      <span
        className={`font-label font-semibold text-on-surface mt-1 leading-tight text-center truncate ${
          compact ? 'text-[11px] max-w-[58px]' : 'text-[12px] max-w-[78px]'
        }`}
      >
        {sign.label}
      </span>
    </button>
  );
};
