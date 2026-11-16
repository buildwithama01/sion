import { MapPin } from "lucide-react-native";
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
import { fontFamilies } from "../../constants/typography";

export type AlertSeverity = "critical" | "warning" | "info";

export interface RecentAlertCardProps {
  id: string;
  title: string;
  location: string;
  timeAgo: string;
  severity?: AlertSeverity;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const RecentAlertCard: React.FC<RecentAlertCardProps> = ({
  title,
  location,
  timeAgo,
  severity = "critical",
  onPress,
  style,
}) => {
  const severityColors = {
    critical: {
      color: colors.coral,
      label: "CRITICAL",
    },
    warning: {
      color: colors.warmOrange,
      label: "WARNING",
    },
    info: {
      color: colors.primaryViolet,
      label: "UPDATE",
    },
  }[severity];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Alert: ${title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      <View
        style={[
          styles.severityBadge,
          { backgroundColor: severityColors.color },
        ]}
      >
        <Text style={styles.severityText}>{severityColors.label}</Text>
      </View>

      <View style={styles.topRow}>
        <Text style={styles.metaText}>{timeAgo}</Text>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <MapPin size={13} color={colors.secondaryText} />
          <Text style={styles.metaText} numberOfLines={1}>
            {location}
          </Text>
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
    overflow: "hidden",
    marginBottom: spacing.sm,
  },
  pressed: {
    backgroundColor: "#F8FAFC",
  },
  topRow: {
    minHeight: 18,
    alignItems: "flex-end",
    marginBottom: spacing.xs + 2,
  },
  severityBadge: {
    position: "absolute",
    top: 0,
    left: 0,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderTopLeftRadius: borderRadius.lg,
    borderBottomRightRadius: borderRadius.md,
    zIndex: 1,
  },
  severityText: {
    fontFamily: fontFamilies.bold,
    fontSize: 10,
    letterSpacing: 0.5,
    color: colors.surface,
    lineHeight: 14,
  },
  title: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    lineHeight: 21,
    color: colors.primaryText,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    color: colors.secondaryText,
  },
});

export default RecentAlertCard;
