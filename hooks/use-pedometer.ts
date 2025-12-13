import { useEffect, useState } from "react";
import { Pedometer } from "expo-sensors";
import { endOfToday, startOfToday } from "date-fns";
import { Platform } from "react-native";

function useCheckPedometerAvailability() {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    const checkAvailability = async () => {
      const isAvailable = await Pedometer.isAvailableAsync();
      setIsAvailable(isAvailable);
    };
    checkAvailability();
  }, []);

  return isAvailable;
}

function useCheckPedometerPermissions() {
  const [isGranted, setIsGranted] = useState(false);

  useEffect(() => {
    const checkPermissions = async () => {
      const status = await Pedometer.getPermissionsAsync();

      if (status.status === "granted") {
        setIsGranted(true);
      } else if (status.status === "denied") {
        setIsGranted(false);
      } else {
        const requestStatus = await Pedometer.requestPermissionsAsync();
        if (requestStatus.status === "granted") {
          setIsGranted(true);
        }
      }
    };
    checkPermissions();
  }, []);

  return isGranted;
}

export function usePedometer() {
  const isPedometerAvailable = useCheckPedometerAvailability();
  const isPedometerPermissionsGranted = useCheckPedometerPermissions();
  const [steps, setSteps] = useState(0);

  const subscribe = async () => {
    if (isPedometerAvailable && isPedometerPermissionsGranted) {
      // if (isPedometerAvailable) {
      const end = endOfToday();
      const start = startOfToday();

      if (Platform.OS === "ios") {
        const pastStepCountResult = await Pedometer.getStepCountAsync(
          start,
          end,
        );
        if (pastStepCountResult) {
          setSteps(pastStepCountResult.steps);
        }
      }

      return Pedometer.watchStepCount((result) => {
        setSteps(result.steps);
      });
    }
  };

  useEffect(() => {
    let subscription: Pedometer.Subscription | undefined = undefined;

    subscribe().then((sub) => {
      subscription = sub;
    });

    return () => subscription && subscription.remove();
  }, [steps]);

  return { isAvailable: isPedometerAvailable, steps };
}
