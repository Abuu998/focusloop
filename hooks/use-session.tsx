import { initializeDB } from "@/lib/db/db";
import * as schema from "@/lib/db/schema";
import {
  constructNow,
  format,
  getTime,
  startOfToday,
  differenceInSeconds,
} from "date-fns";
import { eq, isNotNull } from "drizzle-orm";

type UseSessionProps = {
  db: ReturnType<typeof initializeDB>["db"];
};

export function useSession({ db }: UseSessionProps) {
  const getActiveSession = async () => {
    const session = await db.query.settings.findFirst({
      where: isNotNull(schema.settings.activeSessionId),
    });

    if (!session) return null;

    return { sessionId: session.activeSessionId };
  };

  const startSession = async () => {
    const existingSession = await getActiveSession();

    if (existingSession) {
      return false;
    }

    const dateKey = format(startOfToday(), "yyyy-MM-dd");

    const [session] = await db
      .insert(schema.sessions)
      .values({
        startTime: getTime(constructNow(new Date())),
        date: dateKey,
      })
      .returning({ id: schema.sessions.id })
      .execute();

    await db
      .update(schema.settings)
      .set({ activeSessionId: session.id })
      .execute();
    return true;
  };

  const endSession = async () => {
    const currentActiveSession = await getActiveSession();

    if (!currentActiveSession) {
      return false;
    }

    const session = await db.query.sessions.findFirst({
      where: eq(schema.sessions.id, currentActiveSession.sessionId as string),
    });

    if (!session) {
      return false;
    }

    const endTime = getTime(constructNow(new Date()));
    const duration = differenceInSeconds(endTime, session.startTime);

    await db
      .update(schema.sessions)
      .set({ endTime, duration })
      .where(eq(schema.sessions.id, session.id))
      .execute();
    await db.update(schema.settings).set({ activeSessionId: null }).execute();
    return true;
  };

  return {
    getActiveSession,
    startSession,
    endSession,
  };
}
