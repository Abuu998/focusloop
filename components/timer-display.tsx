import { theme } from "@/constants/theme";
import { View, StyleSheet } from "react-native";
import { MyText } from "./defaults";
import { size } from "@/constants/sizes";
import { format, startOfToday } from "date-fns";
import { TodaySessionsTotal } from "./today-sessions-total";
import { CircularProgressBar } from "./ui/progress-bar";
import { useTimer } from "@/hooks/use-timer";
import {
  useActiveSessionQuery,
  useSessionQuery,
  useSettingsQuery,
  useTotalSessionsTimeQuery,
} from "@/hooks/queries/use-session";

export default function TimerDisplay() {
  const totalTimeSessions = useTotalSessionsTimeQuery();
  const activeSession = useActiveSessionQuery();
  const settings = useSettingsQuery();
  const session = useSessionQuery({
    id: activeSession ? activeSession : "",
  });
  const { runningTime } = useTimer({
    startTime: session?.startTime,
  });

  return (
    <>
      <View style={styles.container}>
        <MyText style={styles.dayLabel}>TODAY</MyText>
        <MyText style={styles.day}>
          {format(startOfToday(), "dd MMMM yyyy")}
        </MyText>
        <TodaySessionsTotal
          totalTime={totalTimeSessions}
          runningTime={activeSession ? runningTime : 0}
        />
      </View>
      <View style={{ marginTop: 50 }}>
        <CircularProgressBar
          goal={settings?.dailyGoalMinutes as number}
          totalTime={
            activeSession
              ? totalTimeSessions + runningTime / 1000
              : totalTimeSessions
          }
        />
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
