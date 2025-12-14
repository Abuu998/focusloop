import { View, Text, StyleSheet } from "react-native";
import { theme } from "@/constants/theme";
import { size } from "@/constants/sizes";

type MyViewProps = React.ComponentProps<typeof View>;
type MyTextProps = React.ComponentProps<typeof Text>;

export function MyView({ style, ...props }: MyViewProps) {
  return <View style={[styles.view, style]} {...props} />;
}

export function MyText({ style, ...props }: MyTextProps) {
  return <Text style={[styles.text, style]} {...props} />;
}

const styles = StyleSheet.create({
  view: {
    backgroundColor: theme.background,
  },
  text: {
    color: theme.textPrimary,
    fontSize: size.text.base,
  },
});
