import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "./schema";

export const initializeDB = () => {
  const expoDB = openDatabaseSync("database.db", {
    enableChangeListener: true,
  });
  const db = drizzle(expoDB, { schema });
  return { expo: expoDB, db };
};
