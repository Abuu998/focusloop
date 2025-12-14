import {
  addMinutes,
  DateArg,
  differenceInMilliseconds,
  format,
  getTime,
} from "date-fns";

export const getFormattedTimeDiff = (
  start: DateArg<Date>,
  end: DateArg<Date>,
) => {
  const msDifference = Math.abs(differenceInMilliseconds(end, start));
  const helperDate = new Date(msDifference);
  const dateWithoutTimezoneDiff = getTime(
    addMinutes(helperDate, helperDate.getTimezoneOffset()),
  );
  return format(dateWithoutTimezoneDiff, "HH:mm:ss");
};
