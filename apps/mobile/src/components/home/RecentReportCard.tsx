import { Image as ImageIcon, MapPin } from "lucide-react-native";
import React from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export type ReportStatus = "submitted" | "investigating" | "resolved";

export interface RecentReportCardProps {
  id?: string;
  trackingId: string;
  category: string;
  summary: string;
  location: string;
  status?: ReportStatus;
  evidenceCount?: number;
  timeAgo: string;
  homeGrid?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const RecentReportCard: React.FC<RecentReportCardProps> = ({
  trackingId,
  category,
  summary,
  location,
  status = "investigating",
  evidenceCount = 0,
  timeAgo,
  homeGrid = false,
  onPress,
  style,
}) => {
  const statusConfig = {
    submitted: {
      color: colors.warmOrange,
      bg: "rgba(240, 120, 60, 0.1)",
      label: "Submitted",
    },
    investigating: {
      color: colors.primaryViolet,
      bg: "rgba(81, 67, 154, 0.1)",
      label: "Investigating",
    },
    resolved: {
      color: "#16A34A",
      bg: "rgba(22, 163, 74, 0.1)",
      label: "Resolved",
    },
  }[status];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Report ${trackingId}: ${category}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        homeGrid && styles.homeGridCard,
        pressed && styles.pressed,
        style,
      ]}
    >
      <View
        style={[
          styles.header,
          homeGrid && styles.homeGridHeader,
          homeGrid && { backgroundColor: statusConfig.bg },
        ]}
      >
        <Text style={[styles.statusText, { color: statusConfig.color }]}>
          {statusConfig.label}
        </Text>
      </View>

      <View style={homeGrid && styles.homeGridContent}>
        <Text style={styles.categoryText}>{category}</Text>

        <Text style={styles.summary} numberOfLines={2}>
          {summary}
        </Text>

        <View style={styles.locationRow}>
          <MapPin size={13} color={colors.secondaryText} />
          <Text style={styles.locationText} numberOfLines={1}>
            {location}
          </Text>
        </View>

        <View style={styles.footerRow}>
          <View style={styles.evidenceBadge}>
            <ImageIcon size={13} color={colors.secondaryText} />
            <Text style={styles.evidenceText}>{evidenceCount}</Text>
          </View>
          <Text style={styles.timeText}>{timeAgo}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  homeGridCard: {
    flex: 1,
    minWidth: 0,
    minHeight: 208,
    padding: 0,
    marginBottom: 0,
    overflow: "hidden",
  },
  pressed: {
    backgroundColor: "#F8FAFC",
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.md,
  },
  homeGridHeader: {
    width: "100%",
    borderRadius: 0,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  homeGridContent: {
    flex: 1,
    padding: spacing.md,
  },
  categoryText: {
    fontFamily: fontFamilies.bold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.primaryViolet,
    marginBottom: spacing.xs,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.3,
    fontWeight: 600,
  },
  summary: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.primaryText,
    marginBottom: spacing.md,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  locationText: {
    flex: 1,
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    color: colors.secondaryText,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeText: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    color: colors.secondaryText,
  },
  evidenceBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  evidenceText: {
    fontFamily: fontFamilies.medium,
    fontSize: 11,
    color: colors.secondaryText,
  },
});

export default RecentReportCard;
