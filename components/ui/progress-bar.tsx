import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from "react-native-reanimated";
import { useEffect } from "react";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
type CircularProgressBarProps = {
  progress: number;
  radius?: number | undefined;
  strokeWidth?: number | undefined;
  backgroundColor?: string | undefined;
  duration?: number | undefined;
};

export function CircularProgressBar({
  progress = 0.45,
  radius = 100,
  strokeWidth = 10,
  backgroundColor = "#E0E0E0",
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
          stroke={progress / 100 >= 0.5 ? "green" : "red"}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="round"
          transform={`rotate(-90 ${radius} ${radius})`} // Start from top
        />
      </Svg>
      <View style={styles.textContainer}>
        <View>
          <Text style={{ color: "white", fontSize: 55, fontWeight: "bold" }}>
            {`${progress.toLocaleString(undefined)}`}
          </Text>
          <Text style={{ color: "grey", fontSize: 16, textAlign: "center" }}>
            Steps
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
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
});
