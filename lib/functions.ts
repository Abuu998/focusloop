import { format, subDays } from "date-fns";

export function getAllSevenDaysToNow(today: Date) {
  let numberOfDays = 6;
  const days = [];

  while (numberOfDays >= 0) {
    const day = subDays(today, numberOfDays);
    days.push(format(day, "yyyy-MM-dd"));
    numberOfDays--;
  }

  return days;
}
