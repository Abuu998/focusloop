import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";

type MyBarProps = React.ComponentProps<typeof View> & {
  percent: number;
};

export function MyBar({ percent, style }: MyBarProps) {
  return (
    <View style={styles.barWrapper}>
      <View style={[styles.barProgress, style, { width: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  barWrapper: {
    height: 30,
    flex: 1,
    // borderWidth: 0.2,
    // borderColor: theme.textSecondary,
    backgroundColor: theme.surfaceSecondary,
  },
  barProgress: {
    height: 30,
    backgroundColor: theme.accent,
  },
});
