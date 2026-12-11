import { useCallback, useEffect, useMemo, useState } from 'react';

const COLS = 13;
const ROWS = 38;
const TOTAL = COLS * ROWS;
const GITHUB_USERNAME = 'ashb155';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

function createFallbackDays(seedOffset: number): ContributionDay[] {
  return Array.from({ length: TOTAL }, (_, idx) => {
    const col = Math.floor(idx / ROWS);
    const row = idx % ROWS;
    const val = Math.sin((row * 1.7 + col * 3.1 + seedOffset) * 12.9898) * 43758.5453;
    const frac = val - Math.floor(val);
    let level = 0;
    if (frac > 0.87) level = 4;
    else if (frac > 0.7) level = 3;
    else if (frac > 0.5) level = 2;
    else if (frac > 0.3) level = 1;
    return { date: '', count: level, level };
  });
}

function mapRealDays(contributions: ContributionDay[], offset: number): ContributionDay[] {
  if (contributions.length === 0) return createFallbackDays(offset);
  return Array.from({ length: TOTAL }, (_, idx) => {
    const sourceIdx = (idx + offset) % contributions.length;
    return contributions[sourceIdx];
  });
}

function RailGrid({
  side,
  days,
  waveTick,
}: {
  side: 'left' | 'right';
  days: ContributionDay[];
  waveTick: number;
}) {
  const [pulseOrigin, setPulseOrigin] = useState<{ col: number; row: number } | null>(null);

  const handleCellEnter = useCallback((idx: number) => {
    const col = Math.floor(idx / ROWS);
    const row = idx % ROWS;
    setPulseOrigin({ col, row });
  }, []);

  return (
    <div
      className={`gh-rail gh-rail-${side}`}
      onMouseLeave={() => setPulseOrigin(null)}
      aria-hidden="true"
    >
      {days.map((day, idx) => {
        const col = Math.floor(idx / ROWS);
        const row = idx % ROWS;
        const dist =
          pulseOrigin !== null
            ? Math.hypot(col - pulseOrigin.col, row - pulseOrigin.row)
            : Infinity;
        const isBurst = dist <= 1.6;
        const waveVal = Math.sin(row * 0.25 + col * 0.45 - waveTick * 0.36);
        const isShimmer = day.level > 0 && waveVal > 0.72;

        const label = day.date
          ? `${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`
          : undefined;

        return (
          <span
            key={idx}
            title={label}
            onMouseEnter={() => handleCellEnter(idx)}
            className={[
              'gh-cell',
              `level-${day.level}`,
              isShimmer ? 'is-shimmer' : '',
              isBurst ? 'is-burst' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        );
      })}
    </div>
  );
}

export function GithubSideRails() {
  const [contributions, setContributions] = useState<ContributionDay[] | null>(null);
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { contributions?: ContributionDay[] } | null) => {
        if (data?.contributions && Array.isArray(data.contributions)) {
          setContributions(data.contributions);
        }
      })
      .catch(() => {
        // Silently fall back to procedural pattern if offline or blocked
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setWaveTick((t) => t + 1);
    }, 280);

    return () => window.clearInterval(timer);
  }, []);

  const leftDays = useMemo(
    () => (contributions ? mapRealDays(contributions, 0) : createFallbackDays(1)),
    [contributions],
  );

  const rightDays = useMemo(
    () =>
      contributions
        ? mapRealDays(contributions, Math.floor(contributions.length / 2))
        : createFallbackDays(23),
    [contributions],
  );

  return (
    <>
      <RailGrid side="left" days={leftDays} waveTick={waveTick} />
      <RailGrid side="right" days={rightDays} waveTick={waveTick} />
    </>
  );
}
