import {
  ArrowLeft,
  Bluetooth,
  ChevronRight,
  Heart,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Sliders,
  Thermometer,
  Users,
  Watch,
} from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface SafeBandOverviewScreenProps {
  onBack?: () => void;
  onNavigateToPair?: () => void;
  onNavigateToDeviceSettings?: () => void;
  onNavigateToSOSSettings?: () => void;
  onNavigateToEmergencyContacts?: () => void;
}

export const SafeBandOverviewScreen: React.FC<SafeBandOverviewScreenProps> = ({
  onBack,
  onNavigateToPair,
  onNavigateToDeviceSettings,
  onNavigateToSOSSettings,
  onNavigateToEmergencyContacts,
}) => {
  const isConnected = true;
  const [heartRate, setHeartRate] = useState(72);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncComplete, setSyncComplete] = useState(false);

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setHeartRate(Math.floor(70 + Math.random() * 8));
      setSyncComplete(true);
    }, 1200);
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
          <Text style={styles.headerTitle}>SafeBand Overview</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sync SafeBand"
          onPress={handleManualSync}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.iconButton}
        >
          <RefreshCw
            size={18}
            color={colors.primaryViolet}
            style={isSyncing ? styles.rotatingIcon : undefined}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        {/* Device Hero Card */}
        <View style={styles.deviceHeroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.bandIconBubble}>
              <Watch size={32} color="#FFFFFF" strokeWidth={2} />
            </View>

            <View style={styles.deviceTitleGroup}>
              <View style={styles.nameAndBadge}>
                <Text style={styles.deviceName}>SION SafeBand Pro</Text>
              </View>
              <Text style={styles.deviceId}>ID: #SB-9021 • BLE Connected</Text>
            </View>

            <View style={styles.statusPill}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: isConnected ? "#16A34A" : colors.coral },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: isConnected ? "#16A34A" : colors.coral },
                ]}
              >
                {isConnected ? "ONLINE" : "OFFLINE"}
              </Text>
            </View>
          </View>
        </View>

        {/* Live Vitals & Sensor Grid */}
        <Text style={styles.sectionTitle}>Sensors </Text>
        <View style={styles.vitalsGrid}>
          {/* Heart Rate */}
          <View style={styles.vitalCard}>
            <View style={styles.vitalHeader}>
              <Heart size={24} color="#E83F5D" />
              <Text style={styles.vitalLabel}>Heart Rate</Text>
            </View>
            <Text style={styles.vitalValue}>
              {heartRate} <Text style={styles.vitalUnit}>BPM</Text>
            </Text>
          </View>

          {/* Fall Detection */}
          <View style={styles.vitalCard}>
            <View style={styles.vitalHeader}>
              <ShieldAlert size={24} color="#51439A" />
              <Text style={styles.vitalLabel}>Fall Detection</Text>
            </View>
            <Text style={styles.vitalValue}>Armed</Text>
          </View>

          {/* GPS Positioning */}
          <View style={styles.vitalCard}>
            <View style={styles.vitalHeader}>
              <MapPin size={24} color="#F0783C" />
              <Text style={styles.vitalLabel}>GPS SOS Link</Text>
            </View>
            <Text style={styles.vitalValue}>Locked</Text>
          </View>

          {/* Skin Temp */}
          <View style={styles.vitalCard}>
            <View style={styles.vitalHeader}>
              <Thermometer size={24} color="#16A34A" />
              <Text style={styles.vitalLabel}>Temperature</Text>
            </View>
            <Text style={styles.vitalValue}>
              36.6 <Text style={styles.vitalUnit}>°C</Text>
            </Text>
          </View>
        </View>

        {/* Configuration Hub List */}
        <Text style={styles.sectionTitle}>SafeBand Configuration</Text>
        <View style={styles.menuCardGroup}>
          {/* SOS Settings */}
          <Pressable
            accessibilityRole="button"
            onPress={onNavigateToSOSSettings}
            style={({ pressed }) => [
              styles.menuRow,
              styles.menuRowBorder,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View style={styles.menuIconWrapper}>
              <ShieldAlert size={20} color="#E83F5D" />
            </View>
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuTitle}>SOS Settings</Text>
              <Text style={styles.menuSubtitle}>
                Trigger mode, siren, countdown & silent panic
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </Pressable>

          {/* Emergency Contacts */}
          <Pressable
            accessibilityRole="button"
            onPress={onNavigateToEmergencyContacts}
            style={({ pressed }) => [
              styles.menuRow,
              styles.menuRowBorder,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View style={styles.menuIconWrapper}>
              <Users size={20} color="#E83F5D" />
            </View>
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuTitle}>Emergency Contacts</Text>
              <Text style={styles.menuSubtitle}>
                3 contacts notified on band emergency alert
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </Pressable>

          {/* Device Settings */}
          <Pressable
            accessibilityRole="button"
            onPress={onNavigateToDeviceSettings}
            style={({ pressed }) => [
              styles.menuRow,
              styles.menuRowBorder,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View style={styles.menuIconWrapper}>
              <Sliders size={20} color="#E83F5D" />
            </View>
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuTitle}>Device Settings</Text>
              <Text style={styles.menuSubtitle}>
                Haptics, display, firmware & fall sensitivity
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </Pressable>

          {/* Pair / Switch Device */}
          <Pressable
            accessibilityRole="button"
            onPress={onNavigateToPair}
            style={({ pressed }) => [
              styles.menuRow,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View style={styles.menuIconWrapper}>
              <Bluetooth size={20} color="#E83F5D" />
            </View>
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuTitle}>Pair / Switch SafeBand</Text>
              <Text style={styles.menuSubtitle}>
                Connect another wearable or scan for BLE devices
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </Pressable>
        </View>
      </View>
      <ConfirmationDialog
        visible={syncComplete}
        title="SafeBand Synced"
        message="Sensor readings have been refreshed."
        confirmLabel="Done"
        onConfirm={() => setSyncComplete(false)}
        icon={<RefreshCw size={26} color={colors.primaryViolet} />}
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
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  rotatingIcon: {
    transform: [{ rotate: "45deg" }],
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },

  /* Device Hero Card */
  deviceHeroCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  bandIconBubble: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primaryViolet,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  deviceTitleGroup: {
    flex: 1,
  },
  nameAndBadge: {
    flexDirection: "row",
    alignItems: "center",
  },
  deviceName: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
    letterSpacing: -0.2,
  },
  deviceId: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 2,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(22, 163, 74, 0.08)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  statusText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 10,
    letterSpacing: 0.5,
  },
  /* Sections */
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
    marginLeft: 4,
  },
  vitalsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  vitalCard: {
    flexBasis: "48%",
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  vitalHeader: {
    minHeight: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  vitalLabel: {
    flexShrink: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.secondaryText,
  },
  vitalValue: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    color: colors.primaryText,
    marginTop: 2,
  },
  vitalUnit: {
    fontSize: 13,
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    color: colors.secondaryText,
  },

  /* Menu */
  menuCardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: "hidden",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#F1F5F9",
  },
  menuRowPressed: {
    backgroundColor: "#F8FAFC",
  },
  menuIconWrapper: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  menuTextGroup: {
    flex: 1,
    marginRight: spacing.sm,
  },
  menuTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 15,
    color: colors.primaryText,
  },
  menuSubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },
});

export default SafeBandOverviewScreen;
