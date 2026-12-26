import React, { useEffect } from 'react';
import type { MicPermissionState } from '../types';

interface MicrophonePermissionDialogProps {
  open: boolean;
  permissionState: MicPermissionState;
  onAllow: () => void;
  onNotNow: () => void;
  onRetry: () => void;
  onReturnHome: () => void;
  onPracticeMode: () => void;
}

export const MicrophonePermissionDialog: React.FC<MicrophonePermissionDialogProps> = ({
  open,
  permissionState,
  onAllow,
  onNotNow,
  onRetry,
  onReturnHome,
  onPracticeMode,
}) => {
  const isDenied = permissionState === 'denied' || permissionState === 'unavailable';
  const isRequesting = permissionState === 'requesting';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onReturnHome();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onReturnHome]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="perm-dialog-title"
      aria-describedby="perm-dialog-desc"
      className="fixed inset-0 z-50 bg-scrim/50 flex items-center justify-center px-page-margin py-section backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onReturnHome();
        }
      }}
    >
      <div className="w-full max-w-[390px] rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant shadow-lg p-gutter-xl flex flex-col gap-gutter-lg">
        {/* Dialog Header & Icon */}
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-200 ${
              isDenied
                ? 'bg-error-container text-on-error-container'
                : 'bg-primary-tint text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[32px] ${
                isDenied ? '' : 'material-symbols-filled'
              }`}
              aria-hidden="true"
            >
              {isDenied ? 'mic_off' : 'mic'}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="perm-dialog-title"
              className="font-headline text-headline-md text-on-surface text-balance"
            >
              {isDenied ? 'Microphone Required' : 'Allow Microphone Access?'}
            </h2>
            <p
              id="perm-dialog-desc"
              className="font-body text-body-md text-on-surface-variant text-pretty"
            >
              SignBridge listens to nearby speech through your microphone to show real-time text
              and sign language visuals.
            </p>
          </div>
        </div>

        {/* Default State: Privacy & Control Assurances */}
        {!isDenied && (
          <div className="rounded-md bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0"
                aria-hidden="true"
              >
                stop_circle
              </span>
              <p className="font-body text-body-md text-on-surface">
                Listening stops immediately when you press End.
              </p>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0"
                aria-hidden="true"
              >
                shield_lock
              </span>
              <p className="font-body text-body-md text-on-surface">
                Conversations are not saved permanently by default.
              </p>
            </div>
          </div>
        )}

        {/* Denied / Unavailable State Notice */}
        {isDenied && (
          <div className="rounded-md bg-error-container text-on-error-container p-gutter-lg flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[20px] mt-0.5 shrink-0"
              aria-hidden="true"
            >
              error
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg">
                {permissionState === 'unavailable'
                  ? 'Microphone Unavailable'
                  : 'Microphone Access Denied'}
              </span>
              <p className="font-body text-body-md">
                {permissionState === 'unavailable'
                  ? 'No accessible microphone was detected in this browser. You can try again or continue with sample clinic captions.'
                  : 'Live speech translation requires microphone permission. You can enable it anytime in your device settings.'}
              </p>
            </div>
          </div>
        )}

        {/* Default Actions */}
        {!isDenied && (
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              disabled={isRequesting}
              onClick={onAllow}
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary shadow-sm hover:bg-primary-container active:scale-[0.98] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-[transform,background-color] duration-120 ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">
                {isRequesting ? 'Requesting Access...' : 'Allow Microphone'}
              </span>
            </button>

            <button
              id="deny-btn"
              type="button"
              onClick={onNotNow}
              className="w-full inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-transparent text-on-surface-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Not Now</span>
            </button>
          </div>
        )}

        {/* Denied State Actions */}
        {isDenied && (
          <div className="flex flex-col gap-gutter-sm">
            <button
              id="retry-perm-btn"
              type="button"
              onClick={onRetry}
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary shadow-sm hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Try Again</span>
            </button>

            <button
              type="button"
              onClick={onReturnHome}
              className="w-full inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Return to Home</span>
            </button>

            <button
              type="button"
              onClick={onPracticeMode}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-xs rounded-full bg-transparent text-primary hover:bg-primary-tint/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-120 ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-md">Continue with Sample Captions</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
