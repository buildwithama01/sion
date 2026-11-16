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

export interface SignUpScreenProps {
  onSignUp?: (data: { name: string; email: string; password: string }) => void;
  onGoogleSignUp?: () => void;
  onNavigateToLogin?: () => void;
  onBack?: () => void;
  isLoading?: boolean;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onSignUp,
  onGoogleSignUp,
  onNavigateToLogin,
  isLoading = false,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleCreateAccount = () => {
    if (onSignUp) {
      onSignUp({
        name: name.trim() || "Jane Doe",
        email: email.trim() || "jane@sion.app",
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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to get started.</Text>
        </View>

        {/* Form Fields without labels, filled #E83F5D icons, Urbanist font */}
        <View style={styles.formContainer}>
          <AppInput
            placeholder="Your Name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            leftIcon={<FontAwesome name="user" size={24} color="#E83F5D" />}
          />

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

          <AppInput
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            autoCapitalize="none"
            leftIcon={<FontAwesome name="lock" size={24} color="#E83F5D" />}
          />

          {/* Primary Action Button: Increased curve and height */}
          <AppButton
            label="Sign Up"
            variant="primary"
            size="lg"
            loading={isLoading}
            onPress={handleCreateAccount}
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
            onPress={onGoogleSignUp}
            label="Continue with Google"
            style={styles.googleButton}
          />

          {/* Navigation text brought directly below the button */}
          <View style={styles.switchAuthRow}>
            <Text style={styles.switchAuthText}>Already have an account? </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Sign In"
              onPress={onNavigateToLogin}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.switchAuthLink}>Sign In</Text>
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
    marginBottom: spacing.xl,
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
  actionButton: {
    borderRadius: 30, // Increased border radius
    minHeight: 56,
    marginTop: spacing.xs,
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

export default SignUpScreen;
