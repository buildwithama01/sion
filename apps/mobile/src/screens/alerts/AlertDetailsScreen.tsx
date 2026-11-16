import Octicons from "@expo/vector-icons/Octicons";
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  MapPin,
  Radio,
  Share2,
} from "lucide-react-native";
import React from "react";
import {
  Alert,
  Linking,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export type AlertSeverity = "critical" | "warning" | "info";

export interface AlertTimelineItem {
  id: string;
  time: string;
  headline: string;
  details: string;
}

export interface AlertData {
  id: string;
  title: string;
  severity: AlertSeverity;
  category: string;
  location: string;
  radius?: string;
  timeAgo: string;
  date: string;
  status: "active" | "contained" | "resolved";
  description: string;
  sourceAgency: string;
  safetyInstructions: string[];
  updates: AlertTimelineItem[];
  emergencyNumbers?: { label: string; number: string }[];
}

export interface AlertDetailsScreenProps {
  alert?: AlertData;
  onBack?: () => void;
}

export const DEFAULT_ALERT: AlertData = {
  id: "alert-1",
  title: "Armed incident reported near Commercial Avenue",
  severity: "critical",
  category: "Security Threat",
  location: "Commercial Ave & 4th Street, Victoria Island",
  radius: "Within 1.2 km radius",
  timeAgo: "6 mins ago",
  date: "Nov 12, 2026 • 11:28 AM",
  status: "active",
  description:
    "Security forces and rapid emergency response teams have cordoned off the intersection of Commercial Ave and 4th Street following reported armed activity. Civilians are urged to shelter in place or divert away from the perimeter.",
  sourceAgency: "State Police Command & Emergency Rescue Service",
  safetyInstructions: [
    "Avoid traveling toward Commercial Ave and adjacent access roads.",
    "If currently within the vicinity, seek immediate shelter indoors and stay away from exterior windows.",
    "Keep phone lines and bandwidth clear for emergency dispatches.",
    "Report any suspicious persons or unattended items via the SION reporting tool or emergency hotlines.",
  ],
  updates: [
    {
      id: "up-1",
      time: "11:42 AM",
      headline: "Tactical units establish inner perimeter",
      details:
        "Law enforcement has secured secondary exit corridors. Ambulance dispatch standing by at Outer Ring junction.",
    },
    {
      id: "up-2",
      time: "11:34 AM",
      headline: "Traffic diversions active on Ring Road",
      details:
        "Traffic management officials are re-routing approaching vehicles toward Ahmadu Bello Way.",
    },
    {
      id: "up-3",
      time: "11:28 AM",
      headline: "Initial verified community broadcast",
      details:
        "High-priority alert triggered following multiple corroborated citizen reports.",
    },
  ],
  emergencyNumbers: [
    { label: "Police Rapid Response", number: "112" },
    { label: "State Ambulance Command", number: "767" },
  ],
};

export const AlertDetailsScreen: React.FC<AlertDetailsScreenProps> = ({
  alert = DEFAULT_ALERT,
  onBack,
}) => {
  const severityConfig = {
    critical: {
      color: colors.coral,
      bg: "rgba(232, 63, 93, 0.1)",
      label: "CRITICAL ALERT",
      border: "rgba(232, 63, 93, 0.25)",
    },
    warning: {
      color: colors.warmOrange,
      bg: "rgba(240, 120, 60, 0.1)",
      label: "HIGH WARNING",
      border: "rgba(240, 120, 60, 0.25)",
    },
    info: {
      color: colors.primaryViolet,
      bg: "rgba(81, 67, 154, 0.1)",
      label: "PUBLIC ADVISORY",
      border: "rgba(81, 67, 154, 0.25)",
    },
  }[alert.severity];

  const handleShare = async () => {
    try {
      await Share.share({
        title: alert.title,
        message: `[SION ALERT] ${severityConfig.label}: ${alert.title}\nLocation: ${alert.location}\nStatus: ${alert.status.toUpperCase()}\nStay informed and safe.`,
      });
    } catch {
      // ignore
    }
  };

  const handleCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert(
        "Unable to dial",
        `Please dial ${phoneNumber} directly from your phone.`,
      );
    });
  };

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      edges={["top", "left", "right", "bottom"]}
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

        <View style={styles.topTitleWrapper}>
          <Text style={styles.topHeaderTitle}>Alert Details</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share alert"
          onPress={handleShare}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.iconButton}
        >
          <Share2 size={20} color={colors.primaryText} />
        </Pressable>
      </View>

      <View style={styles.content}>
        {/* Hero Card */}
        <View style={[styles.heroCard, { borderColor: severityConfig.border }]}>
          {/* Top Badges */}
          <View style={styles.badgeRow}>
            <View
              style={[
                styles.severityBadge,
                { backgroundColor: severityConfig.color },
              ]}
            >
              <Radio size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
              <Text style={styles.severityBadgeText}>
                {severityConfig.label}
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor:
                      alert.status === "active"
                        ? colors.coral
                        : alert.status === "contained"
                          ? colors.warmOrange
                          : "#16A34A",
                  },
                ]}
              />
              <Text style={styles.statusBadgeText}>
                {alert.status.toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.heroTitle}>{alert.title}</Text>

          {/* Location & Time Info */}
          <View style={styles.metaBox}>
            <View style={styles.metaRow}>
              <MapPin size={17} color="#E83F5D" style={styles.metaIcon} />
              <View style={styles.metaTextWrapper}>
                <Text style={styles.metaMainText}>{alert.location}</Text>
                {alert.radius && (
                  <Text style={styles.metaSubText}>{alert.radius}</Text>
                )}
              </View>
            </View>

            <View style={styles.metaRow}>
              <Clock size={17} color="#E83F5D" style={styles.metaIcon} />
              <Text style={styles.metaMainText}>{alert.date}</Text>
            </View>
          </View>

          {/* Source Agency Attribution */}
          <View style={styles.agencyRow}>
            <Octicons name="verified" size={16} color={colors.primaryViolet} />
            <Text style={styles.agencyText}>
              Verified by {alert.sourceAgency}
            </Text>
          </View>
        </View>

        {/* Incident Summary Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeaderTitle}>Situation Overview</Text>
          <Text style={styles.bodyText}>{alert.description}</Text>
        </View>

        {/* Safety Directives Card */}
        <View style={[styles.sectionCard, styles.safetyCard]}>
          <View style={styles.safetyHeaderRow}>
            <View style={styles.safetyIconBubble}>
              <AlertTriangle size={20} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.safetyTitle}>Recommended Safety Actions</Text>
              <Text style={styles.safetySubtitle}>
                Follow these protective directives immediately
              </Text>
            </View>
          </View>

          <View style={styles.instructionList}>
            {alert.safetyInstructions.map((instruction, index) => (
              <View key={index} style={styles.instructionRow}>
                <View style={styles.instructionNumberBadge}>
                  <Text style={styles.instructionNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Live Updates Timeline */}
        <View style={styles.sectionCard}>
          <View style={styles.timelineHeaderRow}>
            <Text style={styles.sectionHeaderTitle}>
              Live Response Timeline
            </Text>
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          <View style={styles.timelineContainer}>
            {alert.updates.map((update, index) => {
              const isLast = index === alert.updates.length - 1;
              return (
                <View key={update.id} style={styles.timelineItemRow}>
                  {/* Left Line & Node */}
                  <View style={styles.timelineTrack}>
                    <View
                      style={[
                        styles.timelineNode,
                        index === 0 && styles.timelineNodeFirst,
                      ]}
                    />
                    {!isLast && <View style={styles.timelineLine} />}
                  </View>

                  {/* Right Content */}
                  <View
                    style={[
                      styles.timelineBody,
                      !isLast && { paddingBottom: spacing.lg },
                    ]}
                  >
                    <Text style={styles.timelineTime}>{update.time}</Text>
                    <Text style={styles.timelineHeadline}>
                      {update.headline}
                    </Text>
                    <Text style={styles.timelineDetails}>{update.details}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl,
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
  topTitleWrapper: {
    alignItems: "center",
  },
  topHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    color: colors.primaryText,
    letterSpacing: 0.3,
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

  /* Hero Card */
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
    borderWidth: 1.5,
    marginBottom: spacing.md,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  severityBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: 14,
  },
  severityBadgeText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 11,
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: 14,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusBadgeText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 11,
    color: colors.primaryText,
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primaryText,
    marginBottom: spacing.md,
    letterSpacing: -0.3,
  },
  metaBox: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  metaIcon: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  metaTextWrapper: {
    flex: 1,
  },
  metaMainText: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.primaryText,
    lineHeight: 20,
    fontWeight: "600",
  },
  metaSubText: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },
  agencyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(81, 67, 154, 0.06)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  agencyText: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    fontWeight: "600",
    color: colors.primaryViolet,
  },

  /* Sections */
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  sectionHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.xs + 2,
    letterSpacing: -0.2,
  },
  sectionSubTitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.secondaryText,
    marginBottom: spacing.md,
  },
  bodyText: {
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 23,
    color: colors.secondaryText,
  },

  /* Safety Directives Card */
  safetyCard: {
    backgroundColor: "#FFF8F8",
    borderColor: "rgba(232, 63, 93, 0.25)",
  },
  safetyHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  safetyIconBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.coral,
    alignItems: "center",
    justifyContent: "center",
  },
  safetyTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    color: colors.primaryText,
  },
  safetySubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },
  instructionList: {
    gap: spacing.sm,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm + 2,
  },
  instructionNumberBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(232, 63, 93, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  instructionNumberText: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    fontWeight: "800",
    color: colors.coral,
  },
  instructionText: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 21,
    color: colors.primaryText,
  },

  /* Timeline */
  timelineHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  liveIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(232, 63, 93, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.coral,
  },
  liveText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 10,
    color: colors.coral,
    letterSpacing: 0.5,
  },
  timelineContainer: {
    paddingLeft: spacing.xs,
  },
  timelineItemRow: {
    flexDirection: "row",
  },
  timelineTrack: {
    alignItems: "center",
    width: 20,
    marginRight: spacing.md,
  },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#94A3B8",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    marginTop: 3,
  },
  timelineNodeFirst: {
    backgroundColor: colors.coral,
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: "#E2E8F0",
    marginVertical: 4,
  },
  timelineBody: {
    flex: 1,
  },
  timelineTime: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.coral,
    marginBottom: 2,
  },
  timelineHeadline: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: colors.primaryText,
    marginBottom: 4,
  },
  timelineDetails: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondaryText,
  },

  /* Hotlines */
  hotlineGrid: {
    gap: spacing.sm,
  },
  hotlineButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  hotlineButtonPressed: {
    backgroundColor: "#EFF6FF",
    borderColor: colors.primaryViolet,
  },
  hotlineIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primaryViolet,
    alignItems: "center",
    justifyContent: "center",
  },
  hotlineLabel: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    fontWeight: "600",
  },
  hotlineNumber: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    color: colors.primaryText,
    marginTop: 2,
  },
});

export default AlertDetailsScreen;
