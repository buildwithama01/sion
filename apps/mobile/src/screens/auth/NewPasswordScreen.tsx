import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { CheckCircle2 } from "lucide-react-native";
import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface NewPasswordScreenProps {
  onSuccess?: () => void;
  onNavigateToLogin?: () => void;
  onBack?: () => void;
  isLoading?: boolean;
}

export const NewPasswordScreen: React.FC<NewPasswordScreenProps> = ({
  onSuccess,
  onNavigateToLogin,
  onBack,
  isLoading = false,
}) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = () => {
    setError("");

    if (!password) {
      setError("Please enter a new password");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    if (onSuccess) {
      onSuccess();
    } else if (onNavigateToLogin) {
      onNavigateToLogin();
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
          <Text style={styles.title}>New Password</Text>
          <Text style={styles.subtitle}>
            Create a strong new password for your account.
          </Text>
        </View>

        {/* Input Form with filled #E83F5D lock icons, Urbanist font */}
        <View style={styles.formContainer}>
          <AppInput
            placeholder="New Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (error) setError("");
            }}
            secureTextEntry
            autoCapitalize="none"
            leftIcon={<FontAwesome name="lock" size={24} color="#E83F5D" />}
          />

          <AppInput
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (error) setError("");
            }}
            secureTextEntry
            autoCapitalize="none"
            leftIcon={<FontAwesome name="lock" size={24} color="#E83F5D" />}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <AppButton
            label="Reset Password"
            variant="primary"
            size="lg"
            loading={isLoading}
            onPress={handleSubmit}
            style={styles.submitButton}
          />
        </View>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={handleSuccessClose}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.successIconCircle}>
              <CheckCircle2 size={40} color="#16A34A" />
            </View>
            <Text style={styles.modalTitle}>Password Changed!</Text>
            <Text style={styles.modalSubtitle}>
              Your password has been successfully updated. You can now log in with your new credentials.
            </Text>
            <AppButton
              label="Back to Login"
              variant="primary"
              size="lg"
              onPress={handleSuccessClose}
              style={styles.modalButton}
            />
          </View>
        </View>
      </Modal>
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
  errorText: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.coral,
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  submitButton: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    borderRadius: 30,
    minHeight: 56,
  },

  /* Modal */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 15, 25, 0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  modalCard: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.xl,
    alignItems: "center",
  },
  successIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(22, 163, 74, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    color: colors.primaryText,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  modalSubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.secondaryText,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
  modalButton: {
    width: "100%",
    borderRadius: 30,
    minHeight: 54,
  },
});

export default NewPasswordScreen;

