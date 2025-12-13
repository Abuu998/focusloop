import { MyText, MyView } from "@/components/defaults";
import { size } from "@/constants/sizes";
import { theme } from "@/constants/theme";
import { StyleSheet, View, Text } from "react-native";
import { format, startOfToday } from "date-fns";

export default function Index() {
  return (
    <MyView style={styles.container}>
      <View style={styles.welcomeSec}>
        <View style={styles.welcome}>
          <MyText
            style={{
              color: "white",
              fontSize: size.text.xl,
              fontWeight: "bold",
            }}
          >
            Welcome back, 👋🏽
          </MyText>
          <MyText style={{ color: theme.text }}>abu@abu.com</MyText>
          <MyText
            style={{
              color: "white",
              fontSize: size.text.base,
              marginTop: 20,
            }}
          >
            Today: {format(startOfToday(), "dd MMM yyyy")}
          </MyText>
        </View>
      </View>
      <View style={[styles.welcome]}>{/*{ Dont Know }*/}</View>
      <Text style={{ margin: 20, color: theme.text }}>
        Well This is frustrating!!!
      </Text>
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
    backgroundColor: theme.primary,
  },
  welcome: {
    // paddingBlock: 20,
    paddingTop: 30,
    marginInline: 20,
    // borderWidth: 1,
    // borderColor: theme.border,
  },
});
