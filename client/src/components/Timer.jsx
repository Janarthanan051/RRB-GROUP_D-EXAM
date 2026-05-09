import { useEffect, useRef, useState } from "react";

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function Timer({ durationMinutes, active, onExpire }) {
  const [remaining, setRemaining] = useState(() => durationMinutes * 60);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setRemaining(durationMinutes * 60);
  }, [durationMinutes]);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          onExpireRef.current?.();
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [active]);

  return <span className="timer-pill">{formatTime(remaining)}</span>;
}
