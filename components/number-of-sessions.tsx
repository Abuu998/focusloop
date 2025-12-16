import { MyText, MyView } from "./defaults";
import { View, StyleSheet, Text } from "react-native";
import { theme } from "@/constants/theme";
import {
  useGetNumberOfSessionsTodayQuery,
  useGetSessionWithMostTimeTodayQuery,
} from "@/hooks/queries/use-session";
import { secondsToMinutes } from "date-fns";

export default function TodaySessions() {
  const sessionsToday = useGetNumberOfSessionsTodayQuery();
  const topSessionToday = useGetSessionWithMostTimeTodayQuery();

  return (
    <MyView style={styles.container}>
      <View style={styles.data}>
        <MyText style={styles.dataText}>
          {`${sessionsToday} ${sessionsToday > 1 ? "Sessions" : "Session"} Today`}
        </MyText>
      </View>
      <View style={[styles.data]}>
        <MyText style={[styles.dataText, { flexDirection: "row" }]}>
          <Text style={{ marginRight: 40 }}>🔥</Text>{" "}
          <Text>
            Record Session:{" "}
            {secondsToMinutes((topSessionToday?.duration as number) || 0)} min
          </Text>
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
