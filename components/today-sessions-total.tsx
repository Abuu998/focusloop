import { StyleSheet, View } from "react-native";
import { MyText } from "./defaults";
import { theme } from "@/constants/theme";
import { size } from "@/constants/sizes";
import { useActiveSessionQuery } from "@/hooks/queries/use-session";
import { format, secondsToHours } from "date-fns";

type Props = {
  totalTime: number;
  runningTime: number;
};

export function TodaySessionsTotal({ totalTime, runningTime }: Props) {
  const activeSession = useActiveSessionQuery();

  return (
    <View style={styles.container}>
      <View>
        {activeSession ? (
          <MyText style={[styles.text, styles.hours]}>
            {format(runningTime, "HH:mm:ss")}
          </MyText>
        ) : (
          <MyText style={[styles.text, styles.hours]}>
            {format(secondsToHours(totalTime), "HH:mm:ss")}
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
