import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";
import DayStats from "./day-stats";
import { Session } from "@/lib/db/schema";
import { getTime } from "date-fns";

const sessions: Session[] = [
  {
    date: "2025-12-21",
    duration: 60 * 60 + 60 * 20,
    id: "djsbdfjsd-efsdgds-dsgsdg-asdfsd",
    startTime: getTime(new Date("2025-12-21 15:00:00")),
    endTime: getTime(new Date("2025-12-21 16:20:00")),
  },
  {
    date: "2025-12-20",
    duration: 60 * 20,
    id: "djsbdfjsd-efsdgds-dfsdfsd-asdfsd",
    startTime: getTime(new Date("2025-12-21 15:00:00")),
    endTime: getTime(new Date("2025-12-21 15:20:00")),
  },
  {
    date: "2025-12-19",
    duration: 0,
    id: "sdsfd-efsdgds-dfsdfsd-asdfsd",
    startTime: getTime(new Date("2025-12-21 15:00:00")),
    endTime: getTime(new Date("2025-12-21 15:20:00")),
  },
];

export default function LastSevenDays() {
  return (
    <View style={{ marginTop: 40 }}>
      <MyText style={styles.sectionTitle}>Last 7 days</MyText>
      <View style={{ gap: 8 }}>
        {sessions.map((session) => (
          <DayStats key={session.id} stats={session} />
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
