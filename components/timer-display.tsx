import { theme } from "@/constants/theme";
import { View, StyleSheet } from "react-native";
import { MyText } from "./defaults";
import { size } from "@/constants/sizes";
import { format, startOfToday } from "date-fns";
import { TodaySessionsTotal } from "./today-sessions-total";

export default function TimerDisplay() {
  return (
    <View style={styles.container}>
      <MyText style={styles.dayLabel}>TODAY</MyText>
      <MyText style={styles.day}>
        {format(startOfToday(), "dd MMMM yyyy")}
      </MyText>
      <TodaySessionsTotal />
    </View>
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
