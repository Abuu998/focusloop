import { MyView } from "@/components/defaults";
import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import TimerDisplay from "@/components/timer-display";
import { CircularProgressBar } from "@/components/ui/progress-bar";
import { TextButton } from "@/components/ui/button";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useDatabase } from "@/context/database";
import { isNotNull } from "drizzle-orm";
import * as schema from "@/lib/db/schema";
import TodaySessions from "@/components/number-of-sessions";

export default function Index() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(
    db.query.settings.findFirst({
      where: isNotNull(schema.settings.activeSessionId),
    }),
  );

  return (
    <MyView style={styles.container}>
      <View style={styles.welcomeSec}>
        <View style={styles.welcome}>
          <TimerDisplay />

          <View style={{ marginTop: 50 }}>
            <CircularProgressBar />
          </View>

          <View style={{ marginTop: 50 }}>
            {!data?.activeSessionId ? (
              <TextButton>Start Focus</TextButton>
            ) : (
              <TextButton backgroundColor={theme.danger}>Stop</TextButton>
            )}
          </View>

          <View style={{ marginTop: 80 }}>
            <TodaySessions />
          </View>
        </View>
      </View>
    </MyView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeSec: {
    paddingBlock: 20,
    borderBottomStartRadius: 25,
    borderBottomEndRadius: 25,
    backgroundColor: theme.background,
  },
  welcome: {
    // paddingBlock: 20,
    paddingTop: 30,
    marginInline: 20,
    // borderWidth: 1,
    // borderColor: theme.border,
  },
});
