import { StyleSheet, View } from "react-native";
import { MyText } from "./defaults";
import { theme } from "@/constants/theme";
import { size } from "@/constants/sizes";
import { useActiveSessionQuery } from "@/hooks/queries/use-session";
import { Duration, intervalToDuration, secondsToMilliseconds } from "date-fns";
import { addTimeFromDuration, getFormatedDuration } from "@/lib/utils";

type Props = {
  totalTime: number;
  runningTime: Duration;
};

export function TodaySessionsTotal({ totalTime, runningTime }: Props) {
  const activeSession = useActiveSessionQuery();
  const totalT = intervalToDuration({
    start: 0,
    end: secondsToMilliseconds(totalTime),
  });

  return (
    <View style={styles.container}>
      <View>
        {activeSession ? (
          <MyText style={[styles.text, styles.hours]}>
            {getFormatedDuration(
              intervalToDuration({
                start: 0,
                end: addTimeFromDuration(totalTime, runningTime),
              }),
            )}
          </MyText>
        ) : (
          <MyText style={[styles.text, styles.hours]}>
            {getFormatedDuration(totalT)}
          </MyText>
        )}
      </View>
      <MyText style={[styles.text, styles.desc]}>studied today</MyText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  text: {
    textAlign: "center",
  },
  hours: {
    fontSize: size.text.x4l,
    fontWeight: "bold",
    color: theme.textPrimary,
  },
  desc: {
    color: theme.textMuted,
  },
});
