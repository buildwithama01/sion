import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { SvgXml } from "react-native-svg";
import { googleLogoSvg } from "../../assets/icons/googleLogoSvg";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { urbanistFontFamily } from "../../constants/typography";

export interface GoogleSignInButtonProps {
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  label?: string;
  style?: StyleProp<ViewStyle>;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onPress,
  loading = false,
  disabled = false,
  label = "Continue with Google",
  style,
}) => {
  const isInteractive = !disabled && !loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !isInteractive }}
      onPress={isInteractive ? onPress : undefined}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.primaryText} />
      ) : (
        <View style={styles.content}>
          <View style={styles.googleIconWrapper}>
            <SvgXml xml={googleLogoSvg} width={24} height={24} />
          </View>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    minHeight: 56,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 30, // Increased border radius showing more curve
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  googleIconWrapper: {
    marginRight: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 16, // Increased font size
    color: colors.primaryText,
    letterSpacing: 0.2,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    backgroundColor: "#F8FAFC",
    borderColor: "#CBD5E1",
  },
});

export default GoogleSignInButton;
