import { View, StyleSheet } from "react-native";
import { MyText } from "../defaults";
import { theme } from "@/constants/theme";
import Slider from "@react-native-community/slider";
import { useSession } from "@/hooks/use-session";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useDatabase } from "@/context/database";
import { useEffect } from "react";

export function DailyGoal() {
  const { db } = useDatabase();
  const { data } = useLiveQuery(db.query.settings.findFirst());
  const { isLoading, setDailyGoalMinutes } = useSession();

  useEffect(() => {
    if (!data?.dailyGoalMinutes) {
      setDailyGoalMinutes();
    }
  }, [data?.dailyGoalMinutes]);

  return (
    <View style={styles.container}>
      <MyText style={styles.sectionTitle}>Daily Goal:</MyText>
      <MyText style={styles.sectionValue}>
        [ {data?.dailyGoalMinutes} ] minutes
      </MyText>
      <Slider
        style={{ width: "auto", height: 25, zIndex: 100 }}
        minimumValue={40}
        maximumValue={240}
        value={data?.dailyGoalMinutes}
        disabled={isLoading}
        minimumTrackTintColor={theme.accent}
        maximumTrackTintColor={theme.accent}
        thumbTintColor={theme.success}
        step={10}
        StepMarker={StepMarker}
        onSlidingComplete={(value) => setDailyGoalMinutes(value)}
      />
    </View>
  );
}

function StepMarker() {
  return <View style={styles.stepMarker} />;
}

const styles = StyleSheet.create({
  container: {
    // padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "semibold",
    marginTop: 20,
    marginBottom: 10,
    color: theme.textMuted,
  },
  sectionValue: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: theme.textPrimary,
  },
  stepMarker: {
    position: "absolute",
    top: 13,
    zIndex: 0,
    width: 5,
    height: 5,
    borderRadius: 100,
    backgroundColor: theme.textMuted,
    opacity: 0.6,
  },
});
