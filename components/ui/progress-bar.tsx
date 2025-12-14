import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from "react-native-reanimated";
import { useEffect } from "react";
import { size } from "@/constants/sizes";
import { theme } from "@/constants/theme";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
type CircularProgressBarProps = {
  progress?: number;
  radius?: number | undefined;
  strokeWidth?: number | undefined;
  backgroundColor?: string | undefined;
  duration?: number | undefined;
};

export function CircularProgressBar({
  progress = 67,
  radius = 80,
  strokeWidth = 10,
  backgroundColor = theme.textMuted,
  duration = 1000, // Animation duration in ms
}: CircularProgressBarProps) {
  const circumference = 2 * Math.PI * radius;
  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withTiming(progress / 100, {
      duration,
    });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference * (1 - animatedProgress.value);
    return {
      strokeDashoffset,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={radius * 2} height={radius * 2}>
        {/* Background Circle */}
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress Circle */}
        <AnimatedCircle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={theme.accent}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="round"
          transform={`rotate(-90 ${radius} ${radius})`} // Start from top
        />
      </Svg>
      <View style={styles.textContainer}>
        <View>
          <Text style={styles.progressText}>
            {`${progress.toLocaleString(undefined)}%`}
          </Text>
          <Text style={{ color: theme.textMuted, textAlign: "center" }}>
            of goal
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  progressText: {
    color: theme.textPrimary,
    fontSize: size.text.x3l,
    fontWeight: "bold",
  },
});
