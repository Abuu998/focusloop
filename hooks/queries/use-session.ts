import { useDatabase } from "@/context/database";
import { eq, isNotNull } from "drizzle-orm";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/lib/db/schema";

export function useActiveSessionQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.settings.findFirst({
      where: isNotNull(schema.settings.activeSessionId),
    }),
  );

  if (!data) return null;

  return data.activeSessionId;
}

export function useSettingsQuery() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(db.query.settings.findFirst());

  if (!data) return null;

  return data;
}

export function useSessionQuery({ id }: { id: string }) {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.sessions.findFirst({
      where: eq(schema.sessions.id, id),
    }),
  );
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
