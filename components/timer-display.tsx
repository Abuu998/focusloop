import { theme } from "@/constants/theme";
import { View, StyleSheet } from "react-native";
import { MyText } from "./defaults";
import { size } from "@/constants/sizes";
import { format, getTime, startOfToday } from "date-fns";
import { TodaySessionsTotal } from "./today-sessions-total";
import { CircularProgressBar } from "./ui/progress-bar";
import { useTimer } from "@/hooks/use-timer";

export default function TimerDisplay() {
  const startTime = getTime(new Date("2025-12-14 20:00"));
  const endTime = getTime(new Date("2025-12-14 13:25"));
  const { runningTime } = useTimer();

  return (
    <>
      <View style={styles.container}>
        <MyText style={styles.dayLabel}>TODAY</MyText>
        <MyText style={styles.day}>
          {format(startOfToday(), "dd MMMM yyyy")}
        </MyText>
        <TodaySessionsTotal
          startTime={startTime}
          endTime={endTime}
          runningTime={runningTime}
        />
      </View>
      <View style={{ marginTop: 50 }}>
        <CircularProgressBar />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.surface,
    padding: 20,
    borderRadius: 10,
    shadowColor: theme.surfaceSecondary,
    elevation: 5,
    gap: 10,
  },
  dayLabel: {
    color: theme.textPrimary,
    fontSize: size.text.xl,
    fontWeight: "bold",
    textAlign: "center",
  },
  day: {
    color: theme.textPrimary,
    // fontSize: size.text.xl,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Monospace",
  },
});
