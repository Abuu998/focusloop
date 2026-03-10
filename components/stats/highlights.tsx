import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { MyText } from "../defaults";

export function Highlights() {
  return (
    <View style={{ marginTop: 40 }}>
      <MyText style={styles.sectionTitle}>HighLigths</MyText>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "semibold",
    marginTop: 20,
    marginBottom: 20,
    color: theme.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  text: {},
  textToday: {
    fontSize: 23,
  },
  yesterday: {
    marginTop: 18,
  },
  textYesterday: {
    fontSize: 18,
    color: theme.textMuted,
  },
});
