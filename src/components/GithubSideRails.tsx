import { useCallback, useEffect, useMemo, useState } from 'react';

const COLS = 13;
const ROWS = 38;
const TOTAL = COLS * ROWS;
const MOBILE_COLS = 52;
const MOBILE_ROWS = 7;
const MOBILE_TOTAL = MOBILE_COLS * MOBILE_ROWS;
const GITHUB_USERNAME = 'ashb155';

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

let cachedPromise: Promise<ContributionDay[] | null> | null = null;

function fetchContributionsOnce(): Promise<ContributionDay[] | null> {
  if (!cachedPromise) {
    cachedPromise = fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { contributions?: ContributionDay[] } | null) =>
        data?.contributions && Array.isArray(data.contributions) ? data.contributions : null,
      )
      .catch(() => null);
  }
  return cachedPromise;
}

function useGithubContributions() {
  const [contributions, setContributions] = useState<ContributionDay[] | null>(null);
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    let active = true;
    fetchContributionsOnce().then((data) => {
      if (active && data) setContributions(data);
    });
    return () => {
      active = false;
    };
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

  return { contributions, waveTick };
}

function createFallbackDays(count: number, rows: number, seedOffset: number): ContributionDay[] {
  return Array.from({ length: count }, (_, idx) => {
    const col = Math.floor(idx / rows);
    const row = idx % rows;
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

function mapRealDays(
  contributions: ContributionDay[],
  total: number,
  rows: number,
  offset: number,
): ContributionDay[] {
  if (contributions.length === 0) return createFallbackDays(total, rows, offset);
  return Array.from({ length: total }, (_, idx) => {
    const sourceIdx = (idx + offset) % contributions.length;
    return contributions[sourceIdx];
  });
}

function mapRecentWeeksRightToLeft(contributions: ContributionDay[]): ContributionDay[] {
  if (contributions.length === 0) return createFallbackDays(MOBILE_TOTAL, MOBILE_ROWS, 9);

  const recent = contributions.slice(-MOBILE_TOTAL);
  const weeks: ContributionDay[][] = [];
  for (let i = recent.length; i > 0; i -= MOBILE_ROWS) {
    const start = Math.max(0, i - MOBILE_ROWS);
    const slice = recent.slice(start, i);
    while (slice.length < MOBILE_ROWS) {
      slice.unshift({ date: '', count: 0, level: 0 });
    }
    weeks.push(slice);
  }

  return weeks.flat().slice(0, MOBILE_TOTAL);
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
  const { contributions, waveTick } = useGithubContributions();

  const leftDays = useMemo(
    () => (contributions ? mapRealDays(contributions, TOTAL, ROWS, 0) : createFallbackDays(TOTAL, ROWS, 1)),
    [contributions],
  );

  const rightDays = useMemo(
    () =>
      contributions
        ? mapRealDays(contributions, TOTAL, ROWS, Math.floor(contributions.length / 2))
        : createFallbackDays(TOTAL, ROWS, 23),
    [contributions],
  );

  return (
    <>
      <RailGrid side="left" days={leftDays} waveTick={waveTick} />
      <RailGrid side="right" days={rightDays} waveTick={waveTick} />
    </>
  );
}

export function GithubMobileStrip() {
  const { contributions, waveTick } = useGithubContributions();
  const [pulseOrigin, setPulseOrigin] = useState<{ col: number; row: number } | null>(null);

  const days = useMemo(
    () =>
      contributions
        ? mapRecentWeeksRightToLeft(contributions)
        : createFallbackDays(MOBILE_TOTAL, MOBILE_ROWS, 9),
    [contributions],
  );

  const handleCellTapOrHover = useCallback((idx: number) => {
    const col = Math.floor(idx / MOBILE_ROWS);
    const row = idx % MOBILE_ROWS;
    setPulseOrigin({ col, row });
  }, []);

  return (
    <div className="gh-mobile-section" aria-hidden="true">
      <div
        className="gh-mobile-grid"
        onMouseLeave={() => setPulseOrigin(null)}
      >
        {days.map((day, idx) => {
          const col = Math.floor(idx / MOBILE_ROWS);
          const row = idx % MOBILE_ROWS;
          const dist =
            pulseOrigin !== null
              ? Math.hypot(col - pulseOrigin.col, row - pulseOrigin.row)
              : Infinity;
          const isBurst = dist <= 1.6;
          const waveVal = Math.sin(row * 0.45 - col * 0.35 + waveTick * 0.38);
          const isShimmer = day.level > 0 && waveVal > 0.72;

          return (
            <span
              key={idx}
              onMouseEnter={() => handleCellTapOrHover(idx)}
              onClick={() => handleCellTapOrHover(idx)}
              className={[
                'gh-cell',
                'gh-mobile-cell',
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
    </div>
  );
}
