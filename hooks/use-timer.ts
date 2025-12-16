import { Duration, getTime, intervalToDuration } from "date-fns";
import { useEffect, useState } from "react";

export function useTimer(startTime: number) {
  const [runningTime, setRunningTime] = useState<Duration>(
    intervalToDuration({
      start: 0,
      end: getTime(new Date()) - getTime(new Date(startTime)),
    }),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = intervalToDuration({
        start: 0,
        end: getTime(new Date()) - getTime(new Date(startTime)),
      });
      setRunningTime(now);
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  return runningTime;
}
