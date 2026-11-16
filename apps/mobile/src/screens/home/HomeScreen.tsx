import { Bell, MapPin, User as UserIcon } from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ScreenContainer from "../../components/common/ScreenContainer";
import EmergencyReportButton from "../../components/home/EmergencyReportButton";
import QuickActionsGrid from "../../components/home/QuickActionsGrid";
import RecentAlertCard from "../../components/home/RecentAlertCard";
import RecentReportCard from "../../components/home/RecentReportCard";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface HomeScreenProps {
  userName?: string;
  locationName?: string;
  onEmergencyPress?: () => void;
  onViewAllAlerts?: () => void;
  onViewAllReports?: () => void;
  onAlertPress?: (alertId: string) => void;
  onReportPress?: (reportId: string) => void;
  onProfilePress?: () => void;
  onNotificationsPress?: () => void;
  /** Navigate to upload report, optionally with a pre-selected category */
  onUploadReport?: (category?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userName = "Citizen",
  locationName = "Victoria Island, Lagos",
  onEmergencyPress,
  onViewAllAlerts,
  onViewAllReports,
  onAlertPress,
  onReportPress,
  onProfilePress,
  onNotificationsPress,
  onUploadReport,
}) => {
  const [hasUnreadAlerts] = useState(true);

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      withSafeArea
      edges={["top", "left", "right"]}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Top Navigation & Profile Bar */}
      <View style={styles.topBar}>
        <View style={styles.headerActionsRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Profile"
            onPress={onProfilePress}
            style={({ pressed }) => [
              styles.avatarButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <UserIcon size={24} color={colors.surface} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            onPress={onNotificationsPress}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <Bell size={20} color={colors.primaryText} />
            {hasUnreadAlerts && <View style={styles.notificationDot} />}
          </Pressable>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>{userName}</Text>
          <View style={styles.locationPill}>
            <MapPin size={12} color={colors.primaryViolet} />
            <Text style={styles.locationText}>{locationName}</Text>
          </View>
        </View>
      </View>

      {/* Main Container */}
      <View style={styles.content}>
        {/* Hero: Emergency Dispatch Button */}
        <EmergencyReportButton
          onPress={onUploadReport ? () => onUploadReport() : onEmergencyPress}
        />

        {/* Quick Actions Grid */}
        <QuickActionsGrid
          onCategoryPress={(category) => onUploadReport?.(category)}
        />

        {/* Urgent Alerts Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Alerts</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={onViewAllAlerts}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
            style={styles.viewAllButton}
          >
            <Text style={styles.viewAllText}>View more</Text>
          </Pressable>
        </View>

        <RecentAlertCard
          id="alert-1"
          title="Armed incident reported near Commercial Avenue"
          location="Commercial Ave & 4th Street"
          timeAgo="6 mins ago"
          severity="critical"
          onPress={() => onAlertPress?.("alert-1")}
        />

        <RecentAlertCard
          id="alert-2"
          title="Downed power line causing heavy traffic backup"
          location="Ring Road Overpass"
          timeAgo="24 mins ago"
          severity="warning"
          onPress={() => onAlertPress?.("alert-2")}
        />

        {/* Recent Community Reports Section */}
        <View style={[styles.sectionHeader, { marginTop: spacing.lg }]}>
          <Text style={styles.sectionTitle}>Recent Reports</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onViewAllReports}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
            style={styles.viewAllButton}
          >
            <Text style={styles.viewAllText}>View more</Text>
          </Pressable>
        </View>

        <View style={styles.reportGrid}>
          <RecentReportCard
            id="rep-1"
            trackingId="#SN-8492"
            category="Road Hazard"
            summary="Large open pothole causing vehicle tire damage near bus terminal"
            location="Civic Bus Station"
            status="investigating"
            evidenceCount={2}
            timeAgo="42m ago"
            homeGrid
            onPress={() => onReportPress?.("rep-1")}
          />

          <RecentReportCard
            id="rep-2"
            trackingId="#SN-8430"
            category="Public Safety"
            summary="Broken streetlight cluster fixed after community alert"
            location="Ahmadu Bello Way"
            status="resolved"
            evidenceCount={1}
            timeAgo="3h ago"
            homeGrid
            onPress={() => onReportPress?.("rep-2")}
          />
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
    flexDirection: "column",
    alignItems: "stretch",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userInfo: {
    marginTop: spacing.md,
  },

  userName: {
    fontFamily: fontFamilies.bold,
    fontSize: 26,
    lineHeight: 28,
    color: colors.primaryText,
  },
  locationPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontFamily: urbanistFontFamily,
    fontSize: 16,
    color: colors.primaryViolet,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  iconButtonPressed: {
    opacity: 0.8,
  },
  notificationDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.coral,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  avatarButton: {
    width: 58,
    height: 58,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primaryViolet,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  reportGrid: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.primaryText,
    letterSpacing: 0.2,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  viewAllText: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 13,
    color: colors.primaryViolet,
  },
});

export default HomeScreen;
