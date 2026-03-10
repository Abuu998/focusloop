import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";
import { DayStats } from "./day-stats";
import { useLastSevenDaysData } from "@/hooks/queries/stats";

export type SessionData = { date: string; totalDuration: number };

export function LastSevenDays() {
  const sessions = useLastSevenDaysData();

  return (
    <View style={{ marginTop: 40 }}>
      <MyText style={styles.sectionTitle}>Last 7 days</MyText>
      <View style={{ gap: 8 }}>
        {sessions.map((session) => (
          <DayStats key={session.date} stats={session} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "semibold",
    marginTop: 20,
    marginBottom: 20,
    color: theme.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  text: {},
  textToday: {
    fontSize: 23,
  },
  yesterday: {
    marginTop: 18,
  },
  textYesterday: {
    fontSize: 18,
    color: theme.textMuted,
  },
});
