import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import GoogleSignInButton from "../../components/common/GoogleSignInButton";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface LoginScreenProps {
  onLogin?: (credentials: { email: string; password: string }) => void;
  onGoogleSignIn?: () => void;
  onForgotPassword?: () => void;
  onNavigateToSignUp?: () => void;
  onBack?: () => void;
  isLoading?: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onGoogleSignIn,
  onForgotPassword,
  onNavigateToSignUp,
  isLoading = false,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    if (onLogin) {
      onLogin({
        email: email.trim() || "demo@sion.app",
        password: password || "password123",
      });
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
        {/* Header Section: Left-aligned, Google Sans, short description */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Enter your details to continue.</Text>
        </View>

        {/* Input Form without labels, filled #E83F5D icons, Urbanist font */}
        <View style={styles.formContainer}>
          <AppInput
            placeholder="Your Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            leftIcon={
              <MaterialCommunityIcons name="email" size={24} color="#E83F5D" />
            }
          />

          <AppInput
            placeholder="Your Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            leftIcon={<FontAwesome name="lock" size={24} color="#E83F5D" />}
          />

          {/* Forgot Password Link - increased font size & Urbanist */}
          <View style={styles.forgotPasswordWrapper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Forgot Password"
              onPress={onForgotPassword}
              hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </Pressable>
          </View>

          {/* Primary Action Button: Increased curve and height */}
          <AppButton
            label="Sign In"
            variant="primary"
            size="lg"
            loading={isLoading}
            onPress={handleSignIn}
            style={styles.actionButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Sign In with SvgUri and curved border */}
          <GoogleSignInButton
            onPress={onGoogleSignIn}
            label="Continue with Google"
            style={styles.googleButton}
          />

          {/* Navigation text brought directly below the button */}
          <View style={styles.switchAuthRow}>
            <Text style={styles.switchAuthText}>
              Don&apos;t have an account?{" "}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Sign Up"
              onPress={onNavigateToSignUp}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.switchAuthLink}>Sign Up</Text>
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
  },
  headerSection: {
    alignItems: "flex-start",
    marginBottom: spacing.xl + 4,
  },
  title: {
    fontFamily: fontFamilies.bold, // Google Sans Bold
    fontSize: 34, // Increased font size
    lineHeight: 42,
    color: colors.primaryText,
    textAlign: "left",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: urbanistFontFamily, // Urbanist font
    fontSize: 16,
    lineHeight: 22,
    color: colors.secondaryText,
    textAlign: "left",
    marginTop: spacing.xs + 2,
  },
  formContainer: {
    flexGrow: 1,
    justifyContent: "center",
    width: "100%",
  },
  forgotPasswordWrapper: {
    alignItems: "flex-end",
    marginBottom: spacing.lg,
    marginTop: -spacing.xs,
  },
  forgotPasswordText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 15, // Increased font size
    color: colors.coral,
  },
  actionButton: {
    borderRadius: 30, // Increased border radius
    minHeight: 56,
    marginBottom: spacing.md,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 13,
    color: colors.secondaryText,
    marginHorizontal: spacing.md,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  googleButton: {
    borderRadius: 30, // Increased border radius
    minHeight: 56,
  },
  switchAuthRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.xl,
    paddingVertical: spacing.xs,
  },
  switchAuthText: {
    fontFamily: urbanistFontFamily,
    fontSize: 16, // Increased font size
    color: colors.secondaryText,
  },
  switchAuthLink: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 16, // Increased font size
    color: colors.primaryViolet,
  },
});

export default LoginScreen;
