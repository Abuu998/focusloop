import { theme } from "@/constants/theme";
import { TextButton } from "../ui/button";
import { View, StyleSheet, Alert } from "react-native";
import { MyText } from "../defaults";

export function ResetAllData() {
  const confirmReset = () => {
    Alert.alert(
      "Confirmation",
      "Are you sure you want to reset all data? This is a non reversible action.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        { text: "Reset", onPress: () => console.log("OK Pressed") },
      ],
      {
        cancelable: true,
      },
    );
  };

  return (
    <>
      <View style={styles.container}>
        <MyText style={styles.sectionTitle}>Danger Zone:</MyText>
        <TextButton
          style={styles.resetAllButton}
          backgroundColor={theme.danger}
          textStyle={styles.resetAllButtonText}
          onPress={confirmReset}
        >
          Reset All Data
        </TextButton>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "semibold",
    marginTop: 20,
    marginBottom: 10,
    color: theme.danger,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  resetAllButton: {
    alignSelf: "flex-start",
  },
  resetAllButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: theme.textPrimary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: theme.danger,
  },
});
