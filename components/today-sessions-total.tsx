import { StyleSheet, View } from "react-native";
import { MyText } from "./defaults";
import { theme } from "@/constants/theme";
import { size } from "@/constants/sizes";
import { useDatabase } from "@/context/database";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { isNotNull } from "drizzle-orm";
import * as schema from "@/lib/db/schema";
import { getFormattedTimeDiff } from "@/lib/utils";

type Props = {
  startTime: number;
  endTime: number;
  runningTime: number;
};

export function TodaySessionsTotal({ startTime, endTime, runningTime }: Props) {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.settings.findFirst({
      where: isNotNull(schema.settings.activeSessionId),
    }),
  );

  return (
    <View style={styles.container}>
      <View>
        {!data?.activeSessionId ? (
          <MyText style={[styles.text, styles.hours]}>
            {getFormattedTimeDiff(startTime, runningTime)}
          </MyText>
        ) : (
          <MyText style={[styles.text, styles.hours]}>
            {getFormattedTimeDiff(startTime, endTime)}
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
