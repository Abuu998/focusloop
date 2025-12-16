import { MyView } from "@/components/defaults";
import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import TimerDisplay from "@/components/timer-display";
import { TextButton } from "@/components/ui/button";
import TodaySessions from "@/components/number-of-sessions";
import { useActiveSessionQuery } from "@/hooks/queries/use-session";
import { useSession } from "@/hooks/use-session";

export default function Index() {
  const activeSession = useActiveSessionQuery();
  const { startSession, endSession, isLoading } = useSession();

  return (
    <MyView style={styles.container}>
      <View style={styles.welcomeSec}>
        <View style={styles.welcome}>
          <TimerDisplay />
          <View style={{ marginTop: 50 }}>
            {!activeSession ? (
              <TextButton onPress={startSession}>
                {isLoading ? "Starting" : "Start"} Focus
              </TextButton>
            ) : (
              <TextButton onPress={endSession} backgroundColor={theme.danger}>
                {isLoading ? "Stopping" : "Stop"}
              </TextButton>
            )}
          </View>

          <View style={{ marginTop: 80 }}>
            <TodaySessions />
          </View>
        </View>
      </View>
    </MyView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeSec: {
    paddingBlock: 20,
    borderBottomStartRadius: 25,
    borderBottomEndRadius: 25,
    backgroundColor: theme.background,
  },
  welcome: {
    // paddingBlock: 20,
    paddingTop: 30,
    marginInline: 20,
    // borderWidth: 1,
    // borderColor: theme.border,
  },
});
