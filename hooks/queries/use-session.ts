import { useDatabase } from "@/context/database";
import { and, count, desc, eq, isNotNull, isNull } from "drizzle-orm";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/lib/db/schema";
import { format, startOfToday, startOfYesterday } from "date-fns";
import { Session } from "@/lib/db/schema";

export function useActiveSessionQuery(): Session | null {
  const { db } = useDatabase();
  const { data: session } = useLiveQuery(
    db.query.sessions.findFirst({
      where: isNull(schema.sessions.endTime),
    }),
  );

  return session ? session : null;
}

export function useSettingsQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(db.query.settings.findFirst());

  if (!data) return null;

  return data;
}

export function useSessionQuery(sessionId: string): Session | null {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findFirst({
      where: eq(schema.sessions.id, sessionId),
    }),
  );

  if (!data) return null;
  return data;
}

export function useTotalSessionsTimeQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findMany({
      where: isNotNull(schema.sessions.endTime),
    }),
  );
  return data.reduce(
    (totalTime, session) => totalTime + (session.duration || 0),
    0,
  );
}

export function useTotalSessionsTimeTodayQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findMany({
      where: and(
        isNotNull(schema.sessions.endTime),
        eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd")),
      ),
    }),
  );

  return data.reduce(
    (totalTime, session) => totalTime + (session.duration || 0),
    0,
  );
}

export function useTotalTimeYesterdayQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findMany({
      where: and(
        isNotNull(schema.sessions.endTime),
        eq(schema.sessions.date, format(startOfYesterday(), "yyyy-MM-dd")),
      ),
    }),
  );
  return data.reduce(
    (totalTime, session) => totalTime + (session.duration || 0),
    0,
  );
}

export function useGetNumberOfSessionsTodayQuery() {
  const { db } = useDatabase();
  const { data: sessions } = useLiveQuery(
    db
      .select({ value: count() })
      .from(schema.sessions)
      .where(eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd"))),
  );

  return sessions[0]?.value;
}

export function useGetSessionWithMostTimeQuery(): Session {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findMany({
      where: isNotNull(schema.sessions.endTime),
      orderBy: desc(schema.sessions.duration),
    }),
  );
  return data[0];
}

export function useGetSessionWithMostTimeTodayQuery(): Session {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findMany({
      where: and(
        isNotNull(schema.sessions.endTime),
        eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd")),
      ),
      orderBy: desc(schema.sessions.duration),
    }),
  );
  return data[0];
}

export function useGetStreak() {
  const { db } = useDatabase();
  const { data: sessions } = useLiveQuery(
    db
      .select({ value: count() })
      .from(schema.sessions)
      .where(eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd")))
      .groupBy(schema.sessions.date),
  );

  return sessions[0]?.value;
}
