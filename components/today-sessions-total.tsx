import { StyleSheet, View } from "react-native";
import { MyText } from "./defaults";
import { format, startOfToday } from "date-fns";
import { theme } from "@/constants/theme";
import { size } from "@/constants/sizes";

export function TodaySessionsTotal() {
  return (
    <View style={styles.container}>
      <MyText style={[styles.text, styles.hours]}>
        {format(startOfToday(), "HH:mm:ss")}
      </MyText>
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
