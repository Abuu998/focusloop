import { constructNow, DateArg, getTime } from "date-fns";
import { useEffect, useState } from "react";

export function useTimer({
  startTime = new Date(),
}: {
  startTime?: DateArg<Date>;
}) {
  const [runningTime, setRunningTime] = useState(
    getTime(constructNow(startTime)),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = getTime(constructNow(startTime));
      setRunningTime(now);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { runningTime };
}
