import { StyleSheet, Pressable } from "react-native";
import { MyText } from "@/components/defaults";
import { size } from "@/constants/sizes";
import { theme } from "@/constants/theme";

type TextButtonProps = React.ComponentProps<typeof Pressable> & {
  children: React.ComponentProps<typeof MyText>["children"];
  textStyle?: React.ComponentProps<typeof MyText>["style"];
  backgroundColor?: string;
};

export function TextButton({
  children,
  textStyle,
  backgroundColor,
  ...props
}: TextButtonProps) {
  return (
    <Pressable
      style={[
        styles.button,
        { backgroundColor: backgroundColor || theme.accent },
      ]}
      {...props}
    >
      <MyText style={[styles.text, textStyle]}>{children}</MyText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.accent,
    paddingBlock: 12,
    paddingInline: 20,
    borderRadius: 10,
    alignSelf: "center",
  },
  text: {
    color: theme.textPrimary,
    fontSize: size.text.lg,
    fontWeight: "semibold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 2,
  },
});
