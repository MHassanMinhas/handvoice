import React, { useState } from 'react';
import {
  SIGN_LANGUAGES,
  SPOKEN_LANGUAGES,
  TEXT_SIZES,
  type SignBridgePrefs,
} from '../types';

interface HomeScreenProps {
  prefs: SignBridgePrefs;
  onCycleSignLang: () => void;
  onCycleSpokenLang: () => void;
  onCycleTextSize: () => void;
  onStartClick: () => void;
  dimmed?: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  prefs,
  onCycleSignLang,
  onCycleSpokenLang,
  onCycleTextSize,
  onStartClick,
  dimmed = false,
}) => {
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [desktopSettingsOpen, setDesktopSettingsOpen] = useState(true);

  const activeSign = SIGN_LANGUAGES[prefs.signIdx];
  const activeSpoken = SPOKEN_LANGUAGES[prefs.spokenIdx];
  const activeSize = TEXT_SIZES[prefs.sizeIdx];

  const handleToggleSettings = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setDesktopSettingsOpen((prev) => !prev);
    } else {
      setMobileSettingsOpen((prev) => !prev);
    }
  };

  return (
    <div
      aria-hidden={dimmed ? 'true' : undefined}
      className={`min-h-screen w-full bg-surface text-on-surface flex flex-col justify-between transition-opacity duration-200 ${
        dimmed ? 'opacity-40 pointer-events-none select-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col justify-between px-page-margin py-section gap-section lg:px-10 lg:py-8">
        {/* Top Bar: App Identity & Settings Trigger */}
        <header className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div
              className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[22px]">sign_language</span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-lg text-on-surface whitespace-nowrap">
                SignBridge
              </span>
              <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                Live Speech to Sign
              </span>
            </div>
          </div>

          <button
            id="settings-toggle-btn"
            type="button"
            onClick={handleToggleSettings}
            aria-label="Toggle translation settings"
            aria-expanded={mobileSettingsOpen || desktopSettingsOpen}
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              tune
            </span>
          </button>
        </header>

        {/* Responsive Main Layout: Centered on mobile, balanced 2-zone on desktop */}
        <main
          className={`flex-1 flex flex-col ${
            desktopSettingsOpen ? 'lg:grid lg:grid-cols-12' : 'lg:flex lg:items-center'
          } lg:items-center gap-section lg:gap-12 py-gutter-lg`}
        >
          {/* Center Focal Point: Logo, Purpose, and Large Start Button */}
          <div
            className={`flex-1 flex flex-col items-center justify-center text-center gap-section ${
              desktopSettingsOpen ? 'lg:col-span-7 lg:items-start lg:text-left' : 'lg:items-center lg:text-center'
            }`}
          >
            <div
              className="w-24 h-24 rounded-xl bg-primary-tint text-primary flex items-center justify-center border border-outline-variant shadow-sm"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[48px]">hearing</span>
            </div>

            <div
              className={`flex flex-col items-center gap-gutter-sm max-w-[320px] lg:max-w-[460px] ${
                desktopSettingsOpen ? 'lg:items-start' : 'lg:items-center'
              }`}
            >
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Real-Time Sign Translator
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Tap Start to translate live speech.
              </p>
            </div>

            {/* Large Accessible Start Action */}
            <div
              className={`w-full max-w-[360px] flex flex-col items-center gap-gutter-md pt-gutter-sm ${
                desktopSettingsOpen ? 'lg:items-start' : 'lg:items-center'
              }`}
            >
              <button
                id="start-translation-btn"
                type="button"
                onClick={onStartClick}
                className="w-full inline-flex items-center justify-center gap-gutter-md min-h-[64px] px-gutter-xl py-gutter-lg rounded-full bg-primary text-on-primary shadow-md hover:bg-primary-container active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-[transform,background-color] duration-120 ease-state-change cursor-pointer"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-[26px]"
                  aria-hidden="true"
                >
                  mic
                </span>
                <span className="font-headline text-headline-md">Start</span>
              </button>

              <p
                className={`font-label text-label-md text-on-surface-variant text-center ${
                  desktopSettingsOpen ? 'lg:text-left' : 'lg:text-center'
                }`}
              >
                Audio stays on-device and clears when you end.
              </p>
            </div>
          </div>

          {/* Desktop Quick Preferences Panel (toggleable via tune button on lg+) */}
          {desktopSettingsOpen && (
            <aside className="hidden lg:flex lg:col-span-5 flex-col gap-gutter-sm">
              <div className="flex items-center justify-between px-gutter-xs pb-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Preferences</span>
                <span className="font-label text-label-sm text-primary">Tap to cycle</span>
              </div>

              <PreferenceCard
                label="Sign Language"
                value={activeSign.full}
                icon="swap_horiz"
                onClick={onCycleSignLang}
              />
              <PreferenceCard
                label="Spoken Language"
                value={activeSpoken.label}
                icon="swap_horiz"
                onClick={onCycleSpokenLang}
              />
              <PreferenceCard
                label="Caption Text Size"
                value={activeSize.full}
                icon="format_size"
                onClick={onCycleTextSize}
              />
            </aside>
          )}
        </main>

        {/* Bottom Quick Preferences Summary & Expandable Settings (Mobile & Tablet) */}
        <footer className="flex flex-col gap-gutter-md lg:hidden">
          {mobileSettingsOpen && (
            <div id="settings-panel" className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between px-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Preferences
                </span>
                <span className="font-label text-label-sm text-primary">Tap to cycle</span>
              </div>

              <PreferenceCard
                id="pref-sign-lang"
                label="Sign Language"
                value={activeSign.full}
                icon="swap_horiz"
                onClick={onCycleSignLang}
              />
              <PreferenceCard
                id="pref-spoken-lang"
                label="Spoken Language"
                value={activeSpoken.label}
                icon="swap_horiz"
                onClick={onCycleSpokenLang}
              />
              <PreferenceCard
                id="pref-text-size"
                label="Caption Text Size"
                value={activeSize.full}
                icon="format_size"
                onClick={onCycleTextSize}
              />
            </div>
          )}

          <button
            id="quick-summary-btn"
            type="button"
            onClick={() => setMobileSettingsOpen((prev) => !prev)}
            aria-expanded={mobileSettingsOpen}
            className="w-full rounded-md bg-surface-container-low text-on-surface px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer min-h-[48px]"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span
                className="material-symbols-outlined text-primary text-[18px] shrink-0"
                aria-hidden="true"
              >
                translate
              </span>
              <span className="font-label text-label-md text-on-surface truncate">
                {activeSign.short} • {activeSpoken.label} • {activeSize.short} Text
              </span>
            </div>
            <span
              className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0"
              aria-hidden="true"
            >
              {mobileSettingsOpen ? 'expand_more' : 'expand_less'}
            </span>
          </button>
        </footer>

        {/* Subtle desktop active summary strip */}
        <div className="hidden lg:flex items-center justify-between pt-gutter-sm border-t border-outline-variant/60 text-on-surface-variant">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-primary text-[18px]"
              aria-hidden="true"
            >
              translate
            </span>
            <span className="font-label text-label-md text-on-surface">
              {activeSign.short} · {activeSpoken.label} · {activeSize.short} Text
            </span>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            Rolling 20-sentence caption buffer · Clears on End
          </span>
        </div>
      </div>
    </div>
  );
};

interface PreferenceCardProps {
  id?: string;
  label: string;
  value: string;
  icon: string;
  onClick: () => void;
}

const PreferenceCard: React.FC<PreferenceCardProps> = ({
  id,
  label,
  value,
  icon,
  onClick,
}) => (
  <button
    id={id}
    type="button"
    onClick={onClick}
    className="w-full text-left rounded-md bg-surface-container-lowest text-on-surface border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer min-h-[68px]"
  >
    <div className="flex flex-col gap-gutter-xs min-w-0">
      <span className="font-label text-label-md text-on-surface-variant">{label}</span>
      <span className="font-title text-title-md text-on-surface truncate">{value}</span>
    </div>
    <span
      className="material-symbols-outlined text-on-surface-variant text-[20px] shrink-0"
      aria-hidden="true"
    >
      {icon}
    </span>
  </button>
);
