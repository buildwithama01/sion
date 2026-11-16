import {
  ArrowLeft,
  Bluetooth,
  Check,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Signal,
  Watch,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface DiscoveredBand {
  id: string;
  name: string;
  signalStrength: "Strong" | "Good" | "Fair";
  batteryEstimate: string;
}

export interface PairSafeBandScreenProps {
  onBack?: () => void;
  onPairSuccess?: (band: DiscoveredBand) => void;
}

export const PairSafeBandScreen: React.FC<PairSafeBandScreenProps> = ({
  onBack,
  onPairSuccess,
}) => {
  const [pairingDeviceId, setPairingDeviceId] = useState<string | null>(null);
  const [pairedDeviceId, setPairedDeviceId] = useState<string | null>(null);
  const [connectedBand, setConnectedBand] = useState<DiscoveredBand | null>(
    null,
  );
  const [pulseAnim] = useState(() => new Animated.Value(1));
  const [pulseOpacity] = useState(() => new Animated.Value(0.6));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.timing(pulseAnim, {
          toValue: 1.8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseOpacity, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim, pulseOpacity]);

  const discoveredBands: DiscoveredBand[] = [
    {
      id: "sb-9021",
      name: "SION SafeBand Pro - #9021",
      signalStrength: "Strong",
      batteryEstimate: "88%",
    },
    {
      id: "sb-1084",
      name: "SION SafeBand - #1084",
      signalStrength: "Good",
      batteryEstimate: "65%",
    },
  ];

  const handlePair = (band: DiscoveredBand) => {
    setPairingDeviceId(band.id);
    setTimeout(() => {
      setPairingDeviceId(null);
      setPairedDeviceId(band.id);
      setTimeout(() => {
        setConnectedBand(band);
      }, 500);
    }, 1800);
  };

  const handleRefreshScan = () => {
    setPairedDeviceId(null);
    setPairingDeviceId(null);
  };

  return (
    <>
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
            <Text style={styles.headerTitle}>Pair SafeBand</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh scan"
            onPress={handleRefreshScan}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.iconButton}
          >
            <RefreshCw size={18} color={colors.primaryViolet} />
          </Pressable>
        </View>

        <View style={styles.content}>
          {/* Animated BLE Radar Card */}
          <View style={styles.radarCard}>
            <View style={styles.radarGraphicContainer}>
              {/* Outer animated pulse ring */}
              <Animated.View
                style={[
                  styles.radarPulseRing,
                  {
                    transform: [{ scale: pulseAnim }],
                    opacity: pulseOpacity,
                  },
                ]}
              />
              {/* Static outer ring */}
              <View style={styles.radarStaticRing} />
              {/* Center Wearable Node */}
              <View style={styles.radarCenterCircle}>
                <Watch size={34} color="#FFFFFF" strokeWidth={2.2} />
              </View>
            </View>

            <Text style={styles.radarTitle}>
              Searching for Nearby SafeBands
            </Text>
            <Text style={styles.radarSubtitle}>
              Scanning Bluetooth Low Energy frequencies. Ensure your SafeBand is
              powered on and held near this phone.
            </Text>
          </View>

          {/* Discovered Devices List */}
          <Text style={styles.sectionTitle}>Discovered Devices</Text>
          <View style={styles.deviceListGroup}>
            {discoveredBands.map((band, idx) => {
              const isPairing = pairingDeviceId === band.id;
              const isPaired = pairedDeviceId === band.id;
              const isLast = idx === discoveredBands.length - 1;

              return (
                <View
                  key={band.id}
                  style={[
                    styles.deviceItemRow,
                    !isLast && styles.deviceItemBorder,
                  ]}
                >
                  <View style={styles.deviceIconWrapper}>
                    <Bluetooth size={22} color={colors.primaryViolet} />
                  </View>

                  <View style={styles.deviceInfo}>
                    <Text style={styles.deviceItemName}>{band.name}</Text>
                    <View style={styles.deviceMetaRow}>
                      <Signal size={12} color="#16A34A" />
                      <Text style={styles.deviceItemMeta}>
                        Signal: {band.signalStrength} • Battery:{" "}
                        {band.batteryEstimate}
                      </Text>
                    </View>
                  </View>

                  {/* Action button / pairing indicator */}
                  {isPaired ? (
                    <View style={styles.pairedPill}>
                      <Check size={14} color="#16A34A" strokeWidth={3} />
                      <Text style={styles.pairedPillText}>Paired</Text>
                    </View>
                  ) : (
                    <Pressable
                      accessibilityRole="button"
                      disabled={isPairing}
                      onPress={() => handlePair(band)}
                      style={({ pressed }) => [
                        styles.connectBtn,
                        pressed && styles.connectBtnPressed,
                      ]}
                    >
                      {isPairing ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <Text style={styles.connectBtnText}>Pair Now</Text>
                      )}
                    </Pressable>
                  )}
                </View>
              );
            })}
          </View>

          {/* Pairing Instructions Card */}
          <View style={styles.instructionCard}>
            <View style={styles.instructionHeader}>
              <HelpCircle size={18} color={colors.primaryViolet} />
              <Text style={styles.instructionHeaderTitle}>
                How to put SafeBand in Pairing Mode
              </Text>
            </View>

            <View style={styles.stepItem}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>
                Turn on Bluetooth and Location on your mobile device.
              </Text>
            </View>

            <View style={styles.stepItem}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>
                Press and hold the SafeBand side SOS button for 3 seconds until
                the blue indicator light pulses.
              </Text>
            </View>

            <View style={styles.stepItem}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>
                Keep the band within 1 meter of your phone until pairing is
                confirmed.
              </Text>
            </View>
          </View>
        </View>
      </ScreenContainer>
      <ConfirmationDialog
        visible={connectedBand !== null}
        title="SafeBand Connected"
        message={
          connectedBand
            ? `${connectedBand.name} is linked to your SION profile and ready for SOS alerts.`
            : ""
        }
        confirmLabel="Go to Overview"
        onConfirm={() => {
          const band = connectedBand;
          setConnectedBand(null);
          if (band) {
            if (onPairSuccess) onPairSuccess(band);
            else onBack?.();
          }
        }}
        icon={<CheckCircle2 size={28} color="#16A34A" />}
      />
    </>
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
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },

  /* Radar Card */
  radarCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  radarGraphicContainer: {
    width: 140,
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
    position: "relative",
  },
  radarPulseRing: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2.5,
    borderColor: colors.primaryViolet,
    backgroundColor: "rgba(81, 67, 154, 0.08)",
  },
  radarStaticRing: {
    position: "absolute",
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 1.5,
    borderColor: "rgba(81, 67, 154, 0.25)",
  },
  radarCenterCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primaryViolet,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primaryViolet,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  radarTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
    textAlign: "center",
    marginBottom: 4,
  },
  radarSubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondaryText,
    textAlign: "center",
    paddingHorizontal: spacing.sm,
  },

  /* Discovered List */
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  deviceListGroup: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: "hidden",
    marginBottom: spacing.lg,
  },
  deviceItemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  deviceItemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#F1F5F9",
  },
  deviceIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(81, 67, 154, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  deviceInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  deviceItemName: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: colors.primaryText,
  },
  deviceMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  deviceItemMeta: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
  },
  connectBtn: {
    backgroundColor: colors.primaryViolet,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
    borderRadius: 18,
    minWidth: 84,
    alignItems: "center",
    justifyContent: "center",
  },
  connectBtnPressed: {
    opacity: 0.88,
  },
  connectBtnText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 13,
    color: "#FFFFFF",
  },
  pairedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(22, 163, 74, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  pairedPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: "#16A34A",
  },

  /* Instructions */
  instructionCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
  },
  instructionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: spacing.md,
  },
  instructionHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryViolet,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: spacing.sm,
  },
  stepNumberBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(81, 67, 154, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  stepNumberText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 11,
    color: colors.primaryViolet,
  },
  stepText: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondaryText,
  },
});

export default PairSafeBandScreen;
