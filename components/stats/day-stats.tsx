import { Session } from "@/lib/db/schema";
import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";
import { MyBar } from "./bar";
import { useSettingsQuery } from "@/hooks/queries/use-session";
import {
  constructNow,
  secondsToMinutes,
  format,
  intervalToDuration,
  secondsToMilliseconds,
} from "date-fns";
import { getFormatedDuration } from "@/lib/utils";

type DayStatsProps = React.ComponentProps<typeof View> & {
  stats: Session;
};

export default function DayStats({ stats }: DayStatsProps) {
  const settings = useSettingsQuery();
  const percent = Math.round(
    ((secondsToMinutes(stats.duration as number) * 100) /
      settings?.dailyGoalMinutes!) as number,
  );
  const day = format(new Date(stats.date), "EEEE");
  const duration = intervalToDuration({
    start: 0,
    end: secondsToMilliseconds(stats.duration as number),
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
