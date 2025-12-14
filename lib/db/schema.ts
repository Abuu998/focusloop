import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import uuid from "react-native-uuid";

export const sessions = sqliteTable("sessions", {
  id: text("id")
    .primaryKey()
    .$default(() => uuid.v4()),
  startTime: integer("start_time", { mode: "number" }).notNull(),
  endTime: integer("end_time", { mode: "number" }),
  date: text("date").notNull(),
  duration: integer("duration"),
});

export const settings = sqliteTable("settings", {
  id: text("id")
    .primaryKey()
    .$default(() => uuid.v4()),
  dailyGoalMinutes: integer("daily_goal_minutes").notNull(),
  activeSessionId: text("active_session_id"),
});

export type Session = typeof sessions.$inferSelect;
export type Settings = typeof settings.$inferSelect;
export type SessionInsert = typeof sessions.$inferInsert;
export type SettingsInsert = typeof settings.$inferInsert;
