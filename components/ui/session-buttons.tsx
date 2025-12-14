import { TextButton } from "./button";
import { useSession } from "@/hooks/use-session";
import { theme } from "@/constants/theme";

export function StartSessionButton() {
  const { startSession } = useSession();

  return <TextButton onPress={startSession}>Start Focus</TextButton>;
}

export function StopSessionButton() {
  const { endSession } = useSession();

  return (
    <TextButton onPress={endSession} backgroundColor={theme.danger}>
      Stop
    </TextButton>
  );
}
