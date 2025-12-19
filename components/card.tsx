import { theme } from "@/constants/theme";
import { View, StyleSheet } from "react-native";

interface CardProps extends React.ComponentProps<typeof View> {}

export function Card({ style, ...props }: CardProps) {
  return <View style={[styles.card, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    // marginInline: 20,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 20,
    backgroundColor: theme.surfaceSecondary,
  },
});
