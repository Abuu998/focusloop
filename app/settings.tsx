import { MyText, MyView } from "@/components/defaults";
import { LineSeparator } from "@/components/ui/separator";
import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { DailyGoal } from "@/components/settings/daily-goal";
import { ResetAllData } from "@/components/settings/reset-all-data";

export default function Profile() {
  return (
    <MyView style={styles.container}>
      <View style={styles.wrapper}>
        <MyText style={styles.screenTitle}>Settings</MyText>
        <LineSeparator />
        {/* TODO: Change slider to counter to ease of use and not to make many database calls */}
        <DailyGoal />
        <ResetAllData />
      </View>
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
  },
});
