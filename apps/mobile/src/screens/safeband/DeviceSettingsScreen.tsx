import {
  ArrowLeft,
  Cpu,
  Download,
  Info,
  RotateCw,
  Trash2,
} from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface DeviceSettingsScreenProps {
  onBack?: () => void;
  onUnpair?: () => void;
}

export const DeviceSettingsScreen: React.FC<DeviceSettingsScreenProps> = ({
  onBack,
  onUnpair,
}) => {
  const [vibrationIntensity, setVibrationIntensity] = useState<
    "Low" | "Medium" | "High" | "Max"
  >("High");
  const [buttonHaptic, setButtonHaptic] = useState(true);
  const [raiseToWake, setRaiseToWake] = useState(true);
  const [powerSaving, setPowerSaving] = useState(false);
  const [fallSensitivity, setFallSensitivity] = useState<"Normal" | "High">(
    "Normal",
  );
  const [continuousHR, setContinuousHR] = useState(true);
  const [dialog, setDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    action: "dismiss" | "reboot" | "unpair";
  } | null>(null);

  const handleCheckUpdate = () => {
    setDialog({
      title: "Firmware Up to Date",
      message:
        "Your SafeBand Pro is running the latest certified firmware (v2.4.1).",
      confirmLabel: "Done",
      action: "dismiss",
    });
  };

  const handleReboot = () => {
    setDialog({
      title: "Restart SafeBand?",
      message:
        "The band will briefly disconnect and reconnect in about 10 seconds.",
      confirmLabel: "Restart",
      cancelLabel: "Cancel",
      action: "reboot",
    });
  };

  const handleUnpair = () => {
    setDialog({
      title: "Unpair SafeBand?",
      message:
        "This band will no longer send SOS alerts to SION after it is disconnected.",
      confirmLabel: "Unpair Device",
      cancelLabel: "Cancel",
      action: "unpair",
    });
  };

  const handleDialogConfirm = () => {
    const action = dialog?.action;
    if (action === "reboot") {
      setDialog({
        title: "Restart Command Sent",
        message: "SafeBand Pro will reconnect when the restart is complete.",
        confirmLabel: "Done",
        action: "dismiss",
      });
      return;
    }
    setDialog(null);
    if (action === "unpair") {
      onUnpair?.();
      onBack?.();
    }
  };

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      edges={["top", "left", "right"]}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.backButton}
        >
          <ArrowLeft size={22} color={colors.primaryText} />
        </Pressable>

        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Device Settings</Text>
        </View>

        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Hardware Specifications Card */}
        <View style={styles.cardGroup}>
          <View style={styles.cardHeader}>
            <Cpu size={18} color="#E83F5D" />
            <Text style={styles.cardHeaderTitle}>Hardware Specifications</Text>
          </View>

          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Model Name</Text>
            <Text style={styles.specValue}>SION SafeBand Pro</Text>
          </View>

          <View style={styles.specDivider} />

          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Serial Number</Text>
            <Text style={styles.specValue}>SN-SB-2026-9021</Text>
          </View>

          <View style={styles.specDivider} />

          <View style={styles.specRow}>
            <Text style={styles.specLabel}>Firmware Version</Text>
            <Text style={styles.specValue}>v2.4.1 (Stable)</Text>
          </View>

          <View style={styles.specDivider} />

          <View style={styles.specRow}>
            <Text style={styles.specLabel}>BLE MAC ID</Text>
            <Text style={styles.specValue}>D4:36:39:B2:81:4A</Text>
          </View>
        </View>

        {/* Haptics & Vibration */}
        <Text style={styles.sectionTitle}>Haptics & Vibration</Text>
        <View style={styles.cardGroup}>
          <View style={styles.settingItemRow}>
            <View style={styles.settingTextGroup}>
              <Text style={styles.settingLabel}>Vibration Strength</Text>
              <Text style={styles.settingDesc}>
                Controls tactile alert intensity for emergency notices
              </Text>
            </View>
          </View>

          <View style={styles.intensityPillsRow}>
            {(["Low", "Medium", "High", "Max"] as const).map((level) => {
              const isActive = vibrationIntensity === level;
              return (
                <Pressable
                  key={level}
                  accessibilityRole="button"
                  onPress={() => setVibrationIntensity(level)}
                  style={[
                    styles.intensityPill,
                    isActive && styles.intensityPillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.intensityPillText,
                      isActive && styles.intensityPillTextActive,
                    ]}
                  >
                    {level}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.specDivider} />

          <View style={styles.switchRow}>
            <View style={styles.settingTextGroup}>
              <Text style={styles.settingLabel}>Button Press Haptic Click</Text>
              <Text style={styles.settingDesc}>
                Physical vibration feedback when tapping band buttons
              </Text>
            </View>
            <Switch
              value={buttonHaptic}
              onValueChange={setButtonHaptic}
              trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
              thumbColor={buttonHaptic ? colors.surface : "#94A3B8"}
            />
          </View>
        </View>

        {/* Display & Sensors */}
        <Text style={styles.sectionTitle}>Display & Sensors</Text>
        <View style={styles.cardGroup}>
          <View style={styles.switchRow}>
            <View style={styles.settingTextGroup}>
              <Text style={styles.settingLabel}>Raise to Wake Screen</Text>
              <Text style={styles.settingDesc}>
                Illuminates OLED time display upon wrist raise
              </Text>
            </View>
            <Switch
              value={raiseToWake}
              onValueChange={setRaiseToWake}
              trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
              thumbColor={raiseToWake ? colors.surface : "#94A3B8"}
            />
          </View>

          <View style={styles.specDivider} />

          <View style={styles.switchRow}>
            <View style={styles.settingTextGroup}>
              <Text style={styles.settingLabel}>
                Continuous Heart Rate Monitoring
              </Text>
              <Text style={styles.settingDesc}>
                Samples pulse frequency every 5 seconds
              </Text>
            </View>
            <Switch
              value={continuousHR}
              onValueChange={setContinuousHR}
              trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
              thumbColor={continuousHR ? colors.surface : "#94A3B8"}
            />
          </View>

          <View style={styles.specDivider} />

          <View style={styles.switchRow}>
            <View style={styles.settingTextGroup}>
              <Text style={styles.settingLabel}>Battery Power Saver</Text>
              <Text style={styles.settingDesc}>
                Limits background telemetry to extend battery up to 7 days
              </Text>
            </View>
            <Switch
              value={powerSaving}
              onValueChange={setPowerSaving}
              trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
              thumbColor={powerSaving ? colors.surface : "#94A3B8"}
            />
          </View>
        </View>

        {/* Maintenance & Danger Zone */}
        <Text style={styles.sectionTitle}>Device Maintenance</Text>
        <View style={styles.cardGroup}>
          <Pressable
            accessibilityRole="button"
            onPress={handleCheckUpdate}
            style={({ pressed }) => [
              styles.actionRow,
              styles.actionRowBorder,
              pressed && styles.actionRowPressed,
            ]}
          >
            <Download size={18} color={colors.primaryViolet} />
            <Text style={styles.actionRowText}>Check for Firmware Updates</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleReboot}
            style={({ pressed }) => [
              styles.actionRow,
              styles.actionRowBorder,
              pressed && styles.actionRowPressed,
            ]}
          >
            <RotateCw size={18} color={colors.primaryViolet} />
            <Text style={styles.actionRowText}>Restart SafeBand Pro</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleUnpair}
            style={({ pressed }) => [
              styles.actionRow,
              pressed && styles.actionRowPressed,
            ]}
          >
            <Trash2 size={18} color={colors.coral} />
            <Text style={[styles.actionRowText, { color: colors.coral }]}>
              Unpair & Forget SafeBand
            </Text>
          </Pressable>
        </View>
      </View>
      <ConfirmationDialog
        visible={dialog !== null}
        title={dialog?.title ?? ""}
        message={dialog?.message ?? ""}
        confirmLabel={dialog?.confirmLabel ?? "Done"}
        cancelLabel={dialog?.cancelLabel}
        onCancel={dialog?.cancelLabel ? () => setDialog(null) : undefined}
        onConfirm={handleDialogConfirm}
        icon={<Info size={26} color={colors.primaryViolet} />}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl + 20,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitleWrap: {
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    color: colors.primaryText,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    marginLeft: 4,
  },
  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: "hidden",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    marginBottom: spacing.xs,
  },
  cardHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryText,
  },
  specRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  specDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#F1F5F9",
  },
  specLabel: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
  },
  specValue: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryText,
  },
  settingItemRow: {
    paddingVertical: spacing.xs,
  },
  settingTextGroup: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingLabel: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryText,
  },
  settingDesc: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },
  intensityPillsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  intensityPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  intensityPillActive: {
    backgroundColor: colors.primaryViolet,
    borderColor: colors.primaryViolet,
  },
  intensityPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.secondaryText,
  },
  intensityPillTextActive: {
    color: "#FFFFFF",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 12,
  },
  actionRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#F1F5F9",
  },
  actionRowPressed: {
    opacity: 0.8,
  },
  actionRowText: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryText,
  },
});

export default DeviceSettingsScreen;
