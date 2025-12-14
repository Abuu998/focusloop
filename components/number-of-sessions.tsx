import { useDatabase } from "@/context/database";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/lib/db/schema";
import { format, startOfToday } from "date-fns";
import { count, eq } from "drizzle-orm";
import { MyText, MyView } from "./defaults";
import { View, StyleSheet, Text } from "react-native";
import { theme } from "@/constants/theme";

export default function TodaySessions() {
  const { db } = useDatabase();
  const { data: sessions } = useLiveQuery(
    db
      .select({ value: count() })
      .from(schema.sessions)
      .where(eq(schema.sessions.date, format(startOfToday(), "yyyy-MM-dd"))),
  );

  return (
    <MyView style={styles.container}>
      <View style={styles.data}>
        <MyText style={styles.dataText}>
          {sessions[0]
            ? `${sessions[0].value} ${sessions[0].value > 1 ? "Sessions" : "Session"} Today`
            : "No Data"}
        </MyText>
      </View>
      <View style={[styles.data]}>
        <MyText style={[styles.dataText, { flexDirection: "row" }]}>
          <Text style={{ marginRight: 10 }}>🔥</Text> <Text>0 Days</Text>
        </MyText>
      </View>
    </MyView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  data: {
    gap: 10,
  },
  dataText: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.textMuted,
  },
});
