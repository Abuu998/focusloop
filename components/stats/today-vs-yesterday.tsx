import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";
import {
  useActiveSessionQuery,
  useTotalSessionsTimeTodayQuery,
  useTotalTimeYesterdayQuery,
} from "@/hooks/queries/use-session";
import { useTimer } from "@/hooks/use-timer";
import { addTimeFromDuration, getFormatedDuration } from "@/lib/utils";
import {
  intervalToDuration,
  millisecondsToMinutes,
  secondsToMilliseconds,
} from "date-fns";
import { Ionicons } from "@expo/vector-icons";

export function TodayVsYesterday() {
  const totalTimeSessions = useTotalSessionsTimeTodayQuery();
  const totalYesterday = useTotalTimeYesterdayQuery();
  const activeSession = useActiveSessionQuery();
  const duration = useTimer(activeSession?.startTime as number);

  const yesterDayTotalInMilli = secondsToMilliseconds(totalYesterday);
  const totalDuration = activeSession
    ? intervalToDuration({
        start: 0,
        end: addTimeFromDuration(totalTimeSessions, duration),
      })
    : intervalToDuration({
        start: 0,
        end: secondsToMilliseconds(totalTimeSessions),
      });

  const diffFromToday = Math.abs(
    addTimeFromDuration(0, totalDuration) - yesterDayTotalInMilli,
  );
  const minDiff =
    addTimeFromDuration(totalTimeSessions, duration) > yesterDayTotalInMilli
      ? "greater"
      : addTimeFromDuration(totalTimeSessions, duration) ===
          yesterDayTotalInMilli
        ? "equal"
        : "less";

  return (
    <>
      <MyText style={styles.sectionTitle}>Today</MyText>
      <View>
        {activeSession ? (
          <MyText style={[styles.text, styles.textToday]}>
            {getFormatedDuration(totalDuration)}
          </MyText>
        ) : (
          <MyText style={[styles.text, styles.textToday]}>
            {getFormatedDuration(totalDuration)}
          </MyText>
        )}
      </View>
      <View style={styles.yesterday}>
        <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
          <MyText style={styles.textYesterday}>Yesterday:</MyText>
          <MyText style={styles.textYesterday}>
            {getFormatedDuration(
              intervalToDuration({
                start: 0,
                end: yesterDayTotalInMilli,
              }),
            )}
          </MyText>
          <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
            <Ionicons
              name={
                minDiff === "greater"
                  ? "trending-up-outline"
                  : minDiff === "less"
                    ? "trending-down-outline"
                    : "reorder-two-outline"
              }
              color={
                minDiff === "greater"
                  ? theme.success
                  : minDiff === "less"
                    ? theme.danger
                    : theme.textSecondary
              }
              size={18}
            />
            <MyText style={styles.textYesterday}>
              {minDiff === "greater" ? "+" : minDiff === "less" ? "-" : ""}
              {millisecondsToMinutes(diffFromToday)}m
            </MyText>
          </View>
        </View>
      </View>
    </>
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
