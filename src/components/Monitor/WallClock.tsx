'use client';
import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
};

/** Hour and date as one string, so it only changes when the minute does. */
const readClock = () => {
  const now = new Date();
  const time = now.toLocaleTimeString('es-CL', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const date = now.toLocaleDateString('es-CL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  // The weekday comes lowercase; only its first letter is raised.
  return `${time}|${date.charAt(0).toUpperCase()}${date.slice(1)}`;
};

/**
 * The time, as the tile that closes every wall (see `withClock`). Sized to the
 * cell, by whichever of its sides is the tighter, so it reads the same as a
 * preview, enlarged, and across a whole row. Empty on the server, whose
 * time need not match the browser's.
 */
export function WallClock() {
  const clock = useSyncExternalStore(subscribe, readClock, () => '');
  const [time, date] = clock.split('|');
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-neutral-950 text-white"
      style={{ containerType: 'size' }}
    >
      {!!clock && (
        <>
          <span
            className="leading-none font-semibold tabular-nums"
            style={{ fontSize: 'min(34cqh, 30cqw)' }}
          >
            {time}
          </span>
          <span
            className="mt-[4cqh] text-white/60"
            style={{ fontSize: 'min(10cqh, 6cqw)' }}
          >
            {date}
          </span>
        </>
      )}
    </div>
  );
}
