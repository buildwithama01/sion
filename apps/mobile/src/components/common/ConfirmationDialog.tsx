import { CheckCircle2 } from "lucide-react-native";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";
import AppButton from "./AppButton";

export interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  cancelLabel?: string;
  onCancel?: () => void;
  icon?: React.ReactNode;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel,
  onConfirm,
  cancelLabel,
  onCancel,
  icon,
}) => {
  const handleClose = onCancel ?? onConfirm;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.backdrop}>
        {onCancel ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dismiss dialog"
            onPress={onCancel}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        <View accessibilityRole="alert" style={styles.dialog}>
          <View style={styles.iconBubble}>
            {icon ?? <CheckCircle2 size={28} color={colors.primaryViolet} />}
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            {cancelLabel && onCancel ? (
              <Pressable
                accessibilityRole="button"
                onPress={onCancel}
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.cancelButtonPressed,
                ]}
              >
                <Text style={styles.cancelText}>{cancelLabel}</Text>
              </Pressable>
            ) : null}
            <AppButton label={confirmLabel} onPress={onConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
    backgroundColor: "rgba(20, 43, 69, 0.48)",
  },
  dialog: {
    width: "100%",
    maxWidth: 420,
    alignItems: "center",
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconBubble: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.full,
    backgroundColor: "rgba(81, 67, 154, 0.1)",
    marginBottom: spacing.md,
  },
  title: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    lineHeight: 26,
    textAlign: "center",
  },
  message: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: spacing.sm,
  },
  actions: {
    width: "100%",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  cancelButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 30,
    backgroundColor: "#F1F5F9",
  },
  cancelButtonPressed: {
    backgroundColor: "#E2E8F0",
  },
  cancelText: {
    color: colors.primaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    fontWeight: "700",
  },
});

export default ConfirmationDialog;
