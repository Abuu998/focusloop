import { constructNow, getTime } from "date-fns";
import { useEffect, useState } from "react";

export function useTimer() {
  const [runningTime, setRunningTime] = useState(
    getTime(constructNow(new Date())),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = getTime(constructNow(new Date()));
      setRunningTime(now);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { runningTime };
}
