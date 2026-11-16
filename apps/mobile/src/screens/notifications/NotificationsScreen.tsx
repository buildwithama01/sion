import {
  ArrowLeft,
  BellOff,
  CheckCheck,
  ChevronRight,
} from "lucide-react-native";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export type NotificationCategory = "all" | "alerts" | "reports" | "system";

export interface NotificationItem {
  id: string;
  type: "alert" | "report" | "system";
  title: string;
  body: string;
  timeAgo: string;
  date: string;
  isRead: boolean;
  referenceId?: string;
  targetId?: string; // alert id or report id
  severity?: "critical" | "warning" | "info";
}

export interface NotificationsScreenProps {
  onBack?: () => void;
  onSelectAlert?: (alertId: string) => void;
  onSelectReport?: (reportId: string) => void;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    type: "alert",
    severity: "critical",
    title: "Critical Safety Broadcast",
    body: "Armed incident reported near Commercial Avenue. Civilians urged to avoid perimeter or shelter in place.",
    timeAgo: "6m ago",
    date: "Nov 12, 11:28 AM",
    isRead: false,
    referenceId: "#AL-9104",
    targetId: "alert-1",
  },
  {
    id: "notif-2",
    type: "report",
    title: "Report Status Update",
    body: 'Your incident report #SN-8492 ("Road Hazard at Civic Bus Station") has been assigned to Unit #04 Public Works.',
    timeAgo: "42m ago",
    date: "Nov 12, 10:52 AM",
    isRead: false,
    referenceId: "#SN-8492",
    targetId: "rep-1",
  },
  {
    id: "notif-3",
    type: "alert",
    severity: "warning",
    title: "Traffic & Infrastructure Advisory",
    body: "Downed power line causing heavy backup on Ring Road Overpass. Diversions in place.",
    timeAgo: "2h ago",
    date: "Nov 12, 09:24 AM",
    isRead: true,
    referenceId: "#AL-8991",
    targetId: "alert-2",
  },
  {
    id: "notif-4",
    type: "report",
    title: "Report Resolved",
    body: 'Incident report #SN-8430 ("Broken Streetlight Cluster") has been successfully inspected and resolved.',
    timeAgo: "3h ago",
    date: "Nov 12, 08:30 AM",
    isRead: true,
    referenceId: "#SN-8430",
    targetId: "rep-2",
  },
  {
    id: "notif-5",
    type: "system",
    title: "Emergency Contacts Verified",
    body: "Your local district dispatch channels are active. Emergency hotline 112 is responsive in your area.",
    timeAgo: "Yesterday",
    date: "Nov 11, 04:15 PM",
    isRead: true,
  },
];

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onBack,
  onSelectAlert,
  onSelectReport,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [selectedFilter, setSelectedFilter] =
    useState<NotificationCategory>("all");

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications],
  );

  const filteredNotifications = useMemo(() => {
    if (selectedFilter === "all") return notifications;
    if (selectedFilter === "alerts")
      return notifications.filter((n) => n.type === "alert");
    if (selectedFilter === "reports")
      return notifications.filter((n) => n.type === "report");
    if (selectedFilter === "system")
      return notifications.filter((n) => n.type === "system");
    return notifications;
  }, [notifications, selectedFilter]);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleNotificationPress = (item: NotificationItem) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n)),
    );

    if (item.type === "alert" && item.targetId) {
      onSelectAlert?.(item.targetId);
    } else if (item.type === "report" && item.targetId) {
      onSelectReport?.(item.targetId);
    }
  };

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      edges={["top", "left", "right", "bottom"]}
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

        <View style={styles.headerTitleContainer}>
          <Text style={styles.screenHeaderTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadCounter}>
              <Text style={styles.unreadCounterText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        {unreadCount > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Mark all as read"
            onPress={handleMarkAllRead}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.markReadButton}
          >
            <CheckCheck size={18} color={colors.primaryViolet} />
          </Pressable>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {(
            [
              { key: "all", label: "All" },
              { key: "alerts", label: "Alerts" },
              { key: "reports", label: "Reports" },
              { key: "system", label: "System" },
            ] as const
          ).map((tab) => {
            const isActive = selectedFilter === tab.key;
            return (
              <Pressable
                key={tab.key}
                accessibilityRole="button"
                onPress={() => setSelectedFilter(tab.key)}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Notifications List */}
      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <BellOff size={36} color={colors.secondaryText} />
            </View>
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptySubtitle}>
              You are all caught up! Emergency alerts and report updates will
              appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          return (
            <Pressable
              accessibilityRole="button"
              onPress={() => handleNotificationPress(item)}
              style={({ pressed }) => [
                styles.notificationCard,
                !item.isRead && styles.notificationCardUnread,
                pressed && styles.notificationCardPressed,
              ]}
            >
              {/* Body Content */}
              <View style={styles.cardBody}>
                <View style={styles.cardHeaderRow}>
                  {!item.isRead && <View style={styles.unreadDot} />}
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardTime}>{item.timeAgo}</Text>
                </View>

                <Text style={styles.cardText} numberOfLines={2}>
                  {item.body}
                </Text>

                {item.referenceId && (
                  <View style={styles.referenceRow}>
                    <Text style={styles.referenceIdText}>
                      {item.referenceId}
                    </Text>
                    {item.targetId && (
                      <View style={styles.viewLinkRow}>
                        <Text style={styles.viewLinkText}>View details</Text>
                        <ChevronRight size={13} color={colors.primaryViolet} />
                      </View>
                    )}
                  </View>
                )}
              </View>
            </Pressable>
          );
        }}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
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
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  screenHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    color: colors.primaryText,
  },
  unreadCounter: {
    backgroundColor: colors.coral,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  unreadCounterText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 11,
    color: "#FFFFFF",
  },
  markReadButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: "rgba(81, 67, 154, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },

  /* Filter Bar */
  filterBar: {
    marginTop: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingVertical: spacing.xs,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingVertical: 4,
  },
  filterChip: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primaryViolet,
    borderColor: colors.primaryViolet,
  },
  filterChipText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 13,
    color: colors.secondaryText,
  },
  filterChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  /* List */
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  notificationCard: {
    flexDirection: "column",
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    position: "relative",
    overflow: "hidden",
  },
  notificationCardUnread: {
    backgroundColor: "#FFFFFF",
    borderColor: "rgba(81, 67, 154, 0.25)",
  },
  notificationCardPressed: {
    backgroundColor: "#F8FAFC",
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.coral,
    marginRight: spacing.xs,
  },
  cardBody: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  cardTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: colors.primaryText,
    flex: 1,
    marginRight: spacing.xs,
  },
  cardTime: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
  },
  cardText: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: colors.secondaryText,
    marginBottom: 6,
  },
  referenceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  referenceIdText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.primaryViolet,
  },
  viewLinkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  viewLinkText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.primaryViolet,
  },

  /* Empty State */
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.secondaryText,
    textAlign: "center",
  },
});

export default NotificationsScreen;
