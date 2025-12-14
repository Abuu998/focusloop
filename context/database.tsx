import { useState, createContext, useContext } from "react";
import { initializeDB } from "@/lib/db/db";

interface DBContext {
  db: ReturnType<typeof initializeDB>["db"];
}

const DatabaseContext = createContext<DBContext>({} as DBContext);

const { db: database } = initializeDB();

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const [db] = useState(database);

  return (
    <DatabaseContext.Provider value={{ db }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);

  if (!context) {
    throw new Error("useDatabase must be used within a DatabaseProvider");
  }

  return context;
}
