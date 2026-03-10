import { useDatabase } from "@/context/database";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/lib/db/schema";
import { desc, isNotNull, sum } from "drizzle-orm";
import { SessionData } from "@/components/stats/last-week";
import { isSameDay, startOfToday } from "date-fns";
import { getAllSevenDaysToNow } from "@/lib/functions";

export function useLastSevenDaysQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db
      .select({
        date: schema.sessions.date,
        totalDuration: sum(schema.sessions.duration),
      })
      .from(schema.sessions)
      .where(isNotNull(schema.sessions.duration))
      .groupBy(schema.sessions.date)
      .orderBy(desc(schema.sessions.date))
      .limit(7),
  );

  if (!data) return [];

  return data as unknown as SessionData[];
}

export function useLastSevenDaysData() {
  const today = startOfToday();
  const allData = getAllSevenDaysToNow(today);
  const data = useLastSevenDaysQuery();

  const d = allData.map((date) => ({ date, totalDuration: 0 }) as SessionData);
  const d2 = d.map((day) => {
    for (const item of data) {
      if (isSameDay(new Date(item.date), new Date(day.date))) {
        return item;
      }
      return day;
    }
  });
  console.log({ d2: d2.toReversed() });
  return d2.toReversed() as SessionData[];
}
