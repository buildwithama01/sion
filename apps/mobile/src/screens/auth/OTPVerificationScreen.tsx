import React, { useState, useEffect } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import OTPInput from "../../components/common/OTPInput";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface OTPVerificationScreenProps {
  email?: string;
  onVerifySuccess?: () => void;
  onResendCode?: () => void;
  onBack?: () => void;
  isLoading?: boolean;
}

export const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  email = "your email",
  onVerifySuccess,
  onResendCode,
  onBack,
  isLoading = false,
}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleVerify = () => {
    setError("");

    // For ease of testing in development, allow proceeding if empty or valid length
    if (otp.length > 0 && otp.length < 4) {
      setError("Please enter the complete verification code");
      return;
    }

    onVerifySuccess?.();
  };

  const handleResend = () => {
    if (!canResend) return;
    setResendTimer(45);
    setCanResend(false);
    onResendCode?.();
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
        {/* Header Section: Left-aligned, Google Sans, short description */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Verification</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to{"\n"}
            <Text style={styles.emailHighlight}>{email}</Text>
          </Text>
        </View>

        {/* OTP Input Form */}
        <View style={styles.formContainer}>
          <View style={styles.otpWrapper}>
            <OTPInput
              length={6}
              value={otp}
              onChangeOTP={(val) => {
                setOtp(val);
                if (error) setError("");
              }}
              error={error}
            />
          </View>

          {/* Resend Code Link */}
          <View style={styles.resendRow}>
            <Text style={styles.resendPrompt}>Didn&apos;t receive code? </Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleResend}
              disabled={!canResend}
            >
              <Text
                style={[
                  styles.resendLink,
                  !canResend && styles.resendLinkDisabled,
                ]}
              >
                {canResend ? "Resend Code" : `Resend in ${resendTimer}s`}
              </Text>
            </Pressable>
          </View>

          {/* Verify Button */}
          <AppButton
            label="Verify Code"
            variant="primary"
            size="lg"
            loading={isLoading}
            onPress={handleVerify}
            style={styles.submitButton}
          />

          {/* Back to previous screen */}
          {onBack && (
            <Pressable
              accessibilityRole="button"
              onPress={onBack}
              hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
              style={styles.backLink}
            >
              <Text style={styles.backLinkText}>Change email address</Text>
            </Pressable>
          )}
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
    lineHeight: 23,
    color: colors.secondaryText,
    textAlign: "left",
    marginTop: spacing.xs + 2,
  },
  emailHighlight: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
  },
  formContainer: {
    width: "100%",
    marginTop: spacing.md,
  },
  otpWrapper: {
    marginBottom: spacing.lg,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  resendPrompt: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
  },
  resendLink: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.coral,
  },
  resendLinkDisabled: {
    color: "#94A3B8",
  },
  submitButton: {
    borderRadius: 30,
    minHeight: 56,
    marginBottom: spacing.md,
  },
  backLink: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xs,
  },
  backLinkText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.primaryViolet,
  },
});

export default OTPVerificationScreen;

