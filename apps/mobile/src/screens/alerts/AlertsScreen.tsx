import Octicons from "@expo/vector-icons/Octicons";
import { Search, X } from "lucide-react-native";
import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import ScreenContainer from "../../components/common/ScreenContainer";
import RecentAlertCard from "../../components/home/RecentAlertCard";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";
import { AlertData, DEFAULT_ALERT } from "./AlertDetailsScreen";

export const INITIAL_ALERTS: AlertData[] = [
  DEFAULT_ALERT,
  {
    id: "alert-2",
    title: "Downed power line causing heavy traffic backup",
    severity: "warning",
    category: "Infrastructure Hazard",
    location: "Ring Road Overpass, Victoria Island",
    radius: "Within 800m radius",
    timeAgo: "24 mins ago",
    date: "Nov 12, 2026 • 11:04 AM",
    status: "active",
    description:
      "High-voltage transmission cable severed near the Ring Road overpass abutment. Power utility emergency crews are on site. Multiple lanes blocked.",
    sourceAgency:
      "State Electricity Distribution Company & Federal Road Safety",
    safetyInstructions: [
      "Do not approach within 30 meters of any sagging or downed cables.",
      "Treat all wires and surrounding guardrails as energized and hazardous.",
      "Follow traffic diverters to avoid heavy congestion.",
    ],
    updates: [
      {
        id: "up-2-1",
        time: "11:15 AM",
        headline: "Power isolation confirmed",
        details:
          "Sector substation has de-energized line #08. Line crew clearing debris.",
      },
      {
        id: "up-2-2",
        time: "11:04 AM",
        headline: "First alert dispatched",
        details: "Traffic police establishing directional diversion.",
      },
    ],
    emergencyNumbers: [
      { label: "Power Utility Emergency Line", number: "0800-POWER-HELP" },
    ],
  },
  {
    id: "alert-3",
    title: "Flash flooding advisory for low-lying coastal roads",
    severity: "info",
    category: "Weather & Flood",
    location: "Ozumba Mbadiwe & Ahmadu Bello Way",
    radius: "Lowland drainage basin",
    timeAgo: "1h ago",
    date: "Nov 12, 2026 • 10:15 AM",
    status: "active",
    description:
      "Heavy seasonal rainfall combined with high tide has created slow drainage runoff along waterfront roads. Small vehicle drivers advised to exercise caution.",
    sourceAgency: "Hydrological Services Agency & Emergency Management",
    safetyInstructions: [
      "Do not attempt to drive through flooded roads where water depth is unknown.",
      "Maintain extra braking distance on wet asphalt.",
      "Report blocked storm drainage culverts via the SION app.",
    ],
    updates: [
      {
        id: "up-3-1",
        time: "10:15 AM",
        headline: "Advisory issued",
        details: "Pumping stations operating at full capacity.",
      },
    ],
  },
];

export interface AlertsScreenProps {
  onSelectAlert?: (alert: AlertData) => void;
}

export const AlertsScreen: React.FC<AlertsScreenProps> = ({
  onSelectAlert,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<
    "all" | "critical" | "warning" | "info"
  >("all");

  const filteredAlerts = useMemo(() => {
    return INITIAL_ALERTS.filter((alert) => {
      if (selectedSeverity !== "all" && alert.severity !== selectedSeverity) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          alert.title.toLowerCase().includes(q) ||
          alert.location.toLowerCase().includes(q) ||
          alert.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedSeverity]);

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      scrollable
      edges={["top", "left", "right"]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Alerts</Text>
        <Text style={styles.subtitle}>
          Official civic broadcasts, high-priority threats & safety updates
        </Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#E83F5D" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search alerts by keyword or location..."
          placeholderTextColor="rgba(100, 116, 139, 0.65)"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setSearchQuery("")}
            style={styles.clearButton}
          >
            <X size={18} color="#E83F5D" />
          </Pressable>
        )}
      </View>

      {/* Severity Filter Pills */}
      <View style={styles.filterRow}>
        {(
          [
            { key: "all", label: "All" },
            { key: "critical", label: "Critical" },
            { key: "warning", label: "Warning" },
            { key: "info", label: "Advisory" },
          ] as const
        ).map((filter) => {
          const isActive = selectedSeverity === filter.key;
          return (
            <Pressable
              key={filter.key}
              accessibilityRole="button"
              onPress={() => setSelectedSeverity(filter.key)}
              style={[styles.filterPill, isActive && styles.filterPillActive]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  isActive && styles.filterPillTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Alerts List */}
      <View style={styles.listSection}>
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <RecentAlertCard
              key={alert.id}
              id={alert.id}
              title={alert.title}
              location={alert.location}
              timeAgo={alert.timeAgo}
              severity={alert.severity}
              onPress={() => onSelectAlert?.(alert)}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Octicons name="alert-fill" size={40} color="#E83F5D" />
            </View>
            <Text style={styles.emptyTitle}>No matching alerts</Text>
            <Text style={styles.emptySubtitle}>
              No emergency broadcasts match your search or filter selection.
            </Text>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    color: colors.primaryText,
    paddingVertical: spacing.sm,
  },
  clearButton: {
    padding: spacing.xs,
  },
  filterRow: {
    flexDirection: "row",
    gap: spacing.xs + 2,
    marginBottom: spacing.md,
    paddingVertical: 2,
  },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  filterPillActive: {
    backgroundColor: colors.primaryViolet,
    borderColor: colors.primaryViolet,
  },
  filterPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 13,
    color: colors.secondaryText,
  },
  filterPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  listSection: {
    gap: spacing.xs,
  },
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
    backgroundColor: "rgba(232, 63, 93, 0.08)",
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

export default AlertsScreen;
