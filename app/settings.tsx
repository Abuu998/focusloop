import { MyText, MyView } from "@/components/defaults";
import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  return (
    <MyView style={styles.container}>
      <SafeAreaView>
        <View style={styles.welcome}>
          <MyText style={{ color: theme.textPrimary }}>Settings.</MyText>
        </View>
      </SafeAreaView>
    </MyView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcome: {
    margin: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
  },
});
