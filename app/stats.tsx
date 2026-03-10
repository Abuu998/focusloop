import { MyText, MyView } from "@/components/defaults";
import { theme } from "@/constants/theme";
import { StyleSheet, ScrollView } from "react-native";
import { LineSeparator } from "@/components/ui/separator";
import { TodayVsYesterday } from "@/components/stats/today-vs-yesterday";
import { LastSevenDays } from "@/components/stats/last-week";
import { Highlights } from "@/components/stats/highlights";

export default function Stats() {
  return (
    <MyView style={styles.container}>
      <ScrollView style={styles.wrapper}>
        <MyText style={styles.screenTitle}>Stats</MyText>
        <LineSeparator />
        <TodayVsYesterday />
        <LastSevenDays />
        <Highlights />
      </ScrollView>
    </MyView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  wrapper: {
    margin: 20,
    paddingBlock: 20,
    borderRadius: 8,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: theme.textPrimary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "semibold",
    marginTop: 20,
    marginBottom: 10,
    color: theme.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
