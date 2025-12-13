import { useEffect, useReducer, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { CircularProgressBar } from "./ui/progress-bar";
import { Card } from "./card";
import { usePedometer } from "@/hooks/use-pedometer";
// import { set } from "date-fns";

export interface State {
  steps: number;
  totalSteps: number;
  progress: number;
}

export interface Action {
  type: "INCREMENT" | "RESET" | "CREATE_STEPS_GOAL";
  payload?: number;
}

const initialState: State = {
  steps: 0,
  totalSteps: 10_000,
  progress: 0,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        steps: action.payload ? action.payload : state.steps + 1,
        progress: Math.round((state.steps * 100) / state.totalSteps),
      };
    case "RESET":
      return { ...state, steps: 0, progress: 0 };
    case "CREATE_STEPS_GOAL":
      return { ...state, totalSteps: action.payload as number };
    default:
      return state;
  }
};

export function StepsCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [steps, setSteps] = useState(0);
  const pedometerData = usePedometer();

  useEffect(() => {
    if (pedometerData.isAvailable) {
      dispatch({ type: "INCREMENT" });
      setSteps(pedometerData.steps);
    }
  }, [pedometerData.steps, pedometerData.isAvailable]);

  return (
    <Card>
      <CircularProgressBar
        state={{
          steps: pedometerData.steps,
          totalSteps: state.totalSteps,
          progress: Math.round((pedometerData.steps * 100) / state.totalSteps),
        }}
      />
      <View style={{ marginTop: 20 }}>
        <Text
          style={{
            color: "white",
            fontSize: 40,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          {steps}%
        </Text>
        <Text
          style={{
            color: "grey",
            fontSize: 18,
            textAlign: "center",
          }}
        >
          of {state.totalSteps.toLocaleString(undefined)}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
