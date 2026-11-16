import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface ForgotPasswordScreenProps {
  onSubmitEmail?: (email: string) => void;
  onNavigateToLogin?: () => void;
  onBack?: () => void;
  isLoading?: boolean;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onSubmitEmail,
  onNavigateToLogin,
  onBack,
  isLoading = false,
}) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = () => {
    setEmailError("");

    const targetEmail = email.trim() || "demo@sion.app";
    if (onSubmitEmail) {
      onSubmitEmail(targetEmail);
    }
  };

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      withSafeArea
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your email address to receive a verification code.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <AppInput
            placeholder="Your Email"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (emailError) setEmailError("");
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={emailError}
            leftIcon={
              <MaterialCommunityIcons name="email" size={24} color="#E83F5D" />
            }
          />

          <AppButton
            label="Send Code"
            variant="primary"
            size="lg"
            loading={isLoading}
            onPress={handleSubmit}
            style={styles.submitButton}
          />

          {/* Back to Login link */}
          <View style={styles.loginRow}>
            <Text style={styles.loginPrompt}>Remember your password? </Text>
            <Pressable
              accessibilityRole="button"
              onPress={onNavigateToLogin || onBack}
              hitSlop={{ top: 8, bottom: 8, left: 10, right: 10 }}
            >
              <Text style={styles.loginLink}>Log in</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: "flex-start",
  },
  headerSection: {
    alignItems: "flex-start",
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: fontFamilies.bold,
    fontSize: 34,
    lineHeight: 42,
    color: colors.primaryText,
    textAlign: "left",
  },
  subtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 16,
    lineHeight: 22,
    color: colors.secondaryText,
    textAlign: "left",
    marginTop: spacing.xs + 2,
  },
  formContainer: {
    width: "100%",
    marginTop: spacing.sm,
  },
  submitButton: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    borderRadius: 30,
    minHeight: 56,
  },
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xs,
  },
  loginPrompt: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
  },
  loginLink: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.primaryViolet,
  },
});

export default ForgotPasswordScreen;
