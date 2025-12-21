import {
  constructNow,
  DateArg,
  differenceInMilliseconds,
  Duration,
  hoursToMilliseconds,
  minutesToMilliseconds,
  secondsToMilliseconds,
} from "date-fns";

export const getTimeDiff = (start: DateArg<Date>, end: DateArg<Date>) => {
  const msDifference = Math.abs(differenceInMilliseconds(end, start));
  const dateWithoutTimezoneDiff = constructNow(msDifference);
  return dateWithoutTimezoneDiff;
};

export const getFormatedDuration = (
  duration: Duration,
  delimiter: "h" | ":" = ":",
  withSeconds: boolean = true,
) => {
  return `${zeroPad(duration.hours || 0)}${delimiter === "h" ? "h" : ":"}${zeroPad(duration.minutes || 0)}${delimiter === "h" ? "m" : withSeconds ? ":" : ""}${withSeconds ? zeroPad(duration.seconds || 0) : ""}`;
};

export const addTimeFromDuration = (time: number, duration: Duration) => {
  const milli = secondsToMilliseconds(time);
  const dur =
    hoursToMilliseconds(duration.hours || 0) +
    minutesToMilliseconds(duration.minutes || 0) +
    secondsToMilliseconds(duration.seconds || 0);
  return milli + dur;
};

export const getProgress = (total: number, partial: number) => {
  const percent = (partial * 100) / total;
  return Math.round(percent);
};

export const getFormattedProgress = (total: number, partial: number) => {
  const percent = getProgress(total, partial);
  return `${percent}%`;
};

export const zeroPad = (num: number) => String(num).padStart(2, "0");
