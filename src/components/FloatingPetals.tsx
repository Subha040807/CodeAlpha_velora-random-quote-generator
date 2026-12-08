import React from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  rotateStart: string;
  opacity: number;
  color: string;
  kind: 'petal' | 'leaf';
}

const GLOBAL_PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 13, duration: '18s', delay: '-2s', drift: '32px', rotateStart: '12deg', opacity: 0.42, color: '#D9A5A5', kind: 'petal' },
  { id: 2, left: '14%', size: 10, duration: '23s', delay: '-11s', drift: '-24px', rotateStart: '-28deg', opacity: 0.36, color: '#C9BBD8', kind: 'petal' },
  { id: 3, left: '23%', size: 14, duration: '21s', delay: '-6s', drift: '26px', rotateStart: '35deg', opacity: 0.34, color: '#F1D7C5', kind: 'petal' },
  { id: 4, left: '31%', size: 11, duration: '25s', delay: '-16s', drift: '-20px', rotateStart: '-14deg', opacity: 0.32, color: '#AAB89A', kind: 'leaf' },
  { id: 5, left: '40%', size: 12, duration: '19s', delay: '-4s', drift: '22px', rotateStart: '22deg', opacity: 0.38, color: '#FFF9F0', kind: 'petal' },
  { id: 6, left: '48%', size: 15, duration: '24s', delay: '-13s', drift: '-30px', rotateStart: '-36deg', opacity: 0.36, color: '#D9A5A5', kind: 'petal' },
  { id: 7, left: '57%', size: 10, duration: '20s', delay: '-8s', drift: '24px', rotateStart: '18deg', opacity: 0.35, color: '#C9BBD8', kind: 'petal' },
  { id: 8, left: '66%', size: 13, duration: '22s', delay: '-18s', drift: '-26px', rotateStart: '40deg', opacity: 0.32, color: '#AAB89A', kind: 'leaf' },
  { id: 9, left: '74%', size: 12, duration: '17s', delay: '-3s', drift: '28px', rotateStart: '-20deg', opacity: 0.4, color: '#F1D7C5', kind: 'petal' },
  { id: 10, left: '83%', size: 14, duration: '26s', delay: '-14s', drift: '-22px', rotateStart: '25deg', opacity: 0.34, color: '#FFF9F0', kind: 'petal' },
  { id: 11, left: '91%', size: 11, duration: '19s', delay: '-9s', drift: '-25px', rotateStart: '-32deg', opacity: 0.38, color: '#D9A5A5', kind: 'petal' },
  { id: 12, left: '96%', size: 12, duration: '22s', delay: '-1s', drift: '-18px', rotateStart: '15deg', opacity: 0.32, color: '#C9BBD8', kind: 'leaf' },
];

const HERO_PETALS = GLOBAL_PETALS.slice(0, 6);

export const FloatingPetals: React.FC<{
  subtle?: boolean;
  variant?: 'global' | 'hero';
}> = ({ subtle = false, variant = 'hero' }) => {
  const items = variant === 'global' ? GLOBAL_PETALS : HERO_PETALS;

  return (
    <div
      className={
        variant === 'global'
          ? 'pointer-events-none fixed inset-0 z-0 overflow-hidden'
          : 'pointer-events-none absolute inset-0 overflow-hidden'
      }
      aria-hidden="true"
    >
      {items.map((petal) => {
        const effectiveOpacity = subtle ? petal.opacity * 0.85 : petal.opacity;
        return (
          <div
            key={`${variant}-${petal.id}`}
            className="velora-petal"
            style={
              {
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size}px`,
                '--petal-duration': petal.duration,
                '--petal-delay': petal.delay,
                '--petal-drift': petal.drift,
                '--petal-rot-start': petal.rotateStart,
                '--petal-opacity': String(effectiveOpacity),
              } as React.CSSProperties
            }
          >
            {petal.kind === 'petal' ? (
              <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                <path
                  d="M12 2.5C16.8 6.2 19 11.4 16.6 17C14.8 21 10.6 22 8.4 19.6C5.4 16.2 6.6 8.2 12 2.5Z"
                  fill={petal.color}
                  fillOpacity="0.88"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                <path
                  d="M19.5 4.5C13 4.5 7.5 8.5 5 15.5C4.5 16.8 4.4 18.2 4.5 19.5C5.8 19.6 7.2 19.5 8.5 19C15.5 16.5 19.5 11 19.5 4.5Z"
                  fill={petal.color}
                  fillOpacity="0.8"
                />
                <path
                  d="M6.5 17.5L15 9"
                  stroke="#FFF9F0"
                  strokeOpacity="0.45"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
};
