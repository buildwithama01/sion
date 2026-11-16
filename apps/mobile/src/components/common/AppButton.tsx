import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { urbanistFontFamily } from "../../constants/typography";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

export interface AppButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  contrast?: boolean; // When button colour clashes with screen background, uses contrasting white surface treatment
  onPress?: (event: GestureResponderEvent) => void;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  variant = "primary",
  size = "lg",
  loading = false,
  disabled = false,
  contrast = false,
  onPress,
  fullWidth = true,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  testID,
}) => {
  const isInteractive = !disabled && !loading;

  // Determine base colors according to variant and contrast surface treatment
  const brandColor =
    variant === "primary" ? colors.primaryViolet : colors.coral;

  // Normal vs Contrasting white surface treatment
  let backgroundColor: string;
  let textColor: string;

  if (contrast) {
    // Contrasting white surface treatment: white background, brand colour text/spinner
    backgroundColor = colors.surface;
    textColor = brandColor;
  } else {
    // Standard: brand colour background, white text
    backgroundColor = brandColor;
    textColor = colors.surface;
  }

  // Size configurations
  const sizeStyles = {
    sm: {
      paddingVertical: spacing.xs + 2,
      paddingHorizontal: spacing.md,
      minHeight: 38,
      fontSize: 13,
      borderRadius: 30,
    },
    md: {
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.lg,
      minHeight: 48,
      fontSize: 15,
      borderRadius: 30,
    },
    lg: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      minHeight: 56,
      fontSize: 16,
      borderRadius: 30,
    },
  }[size];

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !isInteractive }}
      onPress={isInteractive ? onPress : undefined}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          minHeight: sizeStyles.minHeight,
          borderRadius: sizeStyles.borderRadius,
          width: fullWidth ? "100%" : "auto",
          opacity: disabled ? 0.5 : pressed ? 0.88 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={textColor}
          style={styles.spinner}
        />
      ) : (
        <>
          {leftIcon}
          <Text
            style={[
              styles.text,
              {
                color: textColor,
                fontSize: sizeStyles.fontSize,
                marginHorizontal: leftIcon || rightIcon ? spacing.xs : 0,
              },
              textStyle,
            ]}
          >
            {label}
          </Text>
          {rightIcon}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    marginVertical: 2,
  },
  text: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.3,
  },
});

export default AppButton;
