import { colors } from "./colors";

export const theme = {
  background: colors.gray950,
  surface: colors.gray900,
  surfaceSecondary: colors.gray850,
  border: colors.gray850,

  textPrimary: colors.gray100,
  textSecondary: colors.gray400,
  textMuted: colors.gray500,

  accent: colors.blue500,

  success: colors.green500,
  danger: colors.red500,
} as const;
