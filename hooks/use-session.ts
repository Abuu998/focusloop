import { useDatabase } from "@/context/database";
import * as schema from "@/lib/db/schema";
import {
  constructNow,
  format,
  getTime,
  startOfToday,
  differenceInSeconds,
} from "date-fns";
import { eq, isNotNull } from "drizzle-orm";
import { useState } from "react";

export function useSession() {
  const [isLoading, setIsLoading] = useState(false);
  const { db } = useDatabase();

  const getActiveSession = async () => {
    setIsLoading(true);
    const session = await db.query.settings.findFirst({
      where: isNotNull(schema.settings.activeSessionId),
    });

    if (!session) {
      setIsLoading(false);
      return null;
    }

    setIsLoading(false);
    return { sessionId: session.activeSessionId };
  };

  const startSession = async () => {
    setIsLoading(true);
    const existingSession = await getActiveSession();

    if (existingSession) {
      setIsLoading(false);
      return false;
    }

    await db.transaction(async (tx) => {
      const [session] = await tx
        .insert(schema.sessions)
        .values({
          startTime: getTime(constructNow(new Date())),
          date: format(startOfToday(), "yyyy-MM-dd"),
        })
        .returning({ id: schema.sessions.id });

      await tx.update(schema.settings).set({ activeSessionId: session.id });
    });

    setIsLoading(false);
    return true;
  };

  const endSession = async () => {
    setIsLoading(true);
    const currentActiveSession = await getActiveSession();

    if (!currentActiveSession) {
      setIsLoading(false);
      return false;
    }

    const session = await db.query.sessions.findFirst({
      where: eq(schema.sessions.id, currentActiveSession.sessionId as string),
    });

    if (!session) {
      setIsLoading(false);
      return false;
    }

    await db.transaction(async (tx) => {
      const endTime = getTime(constructNow(new Date()));
      const duration = differenceInSeconds(endTime, session.startTime);

      await tx
        .update(schema.sessions)
        .set({ endTime, duration })
        .where(eq(schema.sessions.id, session.id));
      await tx.update(schema.settings).set({ activeSessionId: null });
    });

    setIsLoading(false);
    return true;
  };

  const getSessionsTotalTimeTodayInSeconds = async () => {
    const sessions = await db.query.sessions.findMany({
      where: eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd")),
    });

    const totalSessionsDuration = sessions
      .filter((session) => session.endTime === null)
      .reduce((acc, session) => {
        return acc + (session.duration ?? 0);
      }, 0);

    return totalSessionsDuration;
  };

  const getDailyGoalMinutes = async () => {
    setIsLoading(true);
    const settings = await db.query.settings.findFirst();

    if (!settings) {
      setIsLoading(false);
      return null;
    }

    setIsLoading(false);
    return true;
  };

  const setDailyGoalMinutes = async (duration: number = 120) => {
    setIsLoading(true);
    const settings = await db.query.settings.findFirst();

    if (!settings) {
      await db.insert(schema.settings).values({ dailyGoalMinutes: duration });
      setIsLoading(false);
      return true;
    }

    await db.update(schema.settings).set({ dailyGoalMinutes: duration });

    setIsLoading(false);
    return true;
  };

  return {
    isLoading,
    getActiveSession,
    startSession,
    endSession,
    getDailyGoalMinutes,
    setDailyGoalMinutes,
    getSessionsTotalTimeTodayInSeconds,
  };
}
