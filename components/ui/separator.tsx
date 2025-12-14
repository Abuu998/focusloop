import { theme } from "@/constants/theme";
import { View } from "react-native";

export function LineSeparator() {
  return (
    <View style={{ height: 1, backgroundColor: theme.surfaceSecondary }} />
  );
}
