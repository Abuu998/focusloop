import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";
import { MyBar } from "./bar";
import { useSettingsQuery } from "@/hooks/queries/use-session";
import {
  secondsToMinutes,
  format,
  intervalToDuration,
  secondsToMilliseconds,
} from "date-fns";
import { getFormatedDuration } from "@/lib/utils";
import { SessionData } from "./last-week";

type DayStatsProps = React.ComponentProps<typeof View> & {
  stats: SessionData;
};

export function DayStats({ stats }: DayStatsProps) {
  const settings = useSettingsQuery();
  const percent = Math.round(
    ((secondsToMinutes(stats.totalDuration) * 100) /
      settings?.dailyGoalMinutes!) as number,
  );
  const day = format(new Date(stats.date), "EEE");
  const duration = intervalToDuration({
    start: 0,
    end: secondsToMilliseconds(stats.totalDuration),
  });
  return (
    <View style={styles.card}>
      <MyText style={{ width: "18%" }}>{day}</MyText>
      <MyText style={{ width: "18%" }}>
        {getFormatedDuration(duration, "h", false)}
      </MyText>
      <MyBar percent={percent} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
});
