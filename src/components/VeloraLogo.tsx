import React from 'react';

interface VeloraLogoProps {
  compact?: boolean;
  showTagline?: boolean;
}

export const VeloraLogo: React.FC<VeloraLogoProps> = ({
  compact = false,
  showTagline = true,
}) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C7A66A]/45 bg-gradient-to-br from-[#FFF9F0] via-[#F8F1E6] to-[#F1D7C5]/70 shadow-sm dark:from-[#2E2934] dark:via-[#221F27] dark:to-[#29262D]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6 text-[#C7A66A]"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="14"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          {/* 4-point compass star */}
          <path
            d="M18 4.5L20.4 15.6L31.5 18L20.4 20.4L18 31.5L15.6 20.4L4.5 18L15.6 15.6L18 4.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Diagonal minor points */}
          <path
            d="M18 11.5L19.4 16.6L24.5 18L19.4 19.4L18 24.5L16.6 19.4L11.5 18L16.6 16.6L18 11.5Z"
            fill="currentColor"
          />
          <circle cx="18" cy="18" r="1.6" fill="#FFF9F0" />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0">
          <div className="font-display text-xl font-semibold tracking-[0.2em] text-[var(--text-primary)] leading-none">
            VELORA
          </div>
          {showTagline && (
            <p className="mt-1 text-[11px] italic tracking-wide text-[var(--text-muted)]">
              Find your own light.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
