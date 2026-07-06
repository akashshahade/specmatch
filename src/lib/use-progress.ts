"use client";

import * as React from "react";

/**
 * Deterministic timed progress 0→100 over `duration` ms while `active`.
 * Drives the simulated extraction / comparison playback. No network.
 */
export function useProgress(active: boolean, duration: number, onDone?: () => void) {
  const [progress, setProgress] = React.useState(0);
  const onDoneRef = React.useRef(onDone);
  onDoneRef.current = onDone;

  React.useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }
    let raf = 0;
    let done = false;
    const start = performance.now();
    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!done) {
        done = true;
        onDoneRef.current?.();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, duration]);

  return progress;
}
