import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";
import IncidentCategoryCard from "./IncidentCategoryCard";

export interface QuickActionItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

export interface QuickActionsGridProps {
  style?: StyleProp<ViewStyle>;
  onCategoryPress?: (category: string) => void;
}

export const defaultQuickActions: QuickActionItem[] = [
  {
    id: "security",
    label: "Security",
    icon: (
      <MaterialCommunityIcons
        name="security"
        size={32}
        color={colors.primaryViolet}
      />
    ),
    color: colors.primaryViolet,
  },
  {
    id: "fire",
    label: "Fire",
    icon: <AntDesign name="fire" size={32} color={colors.coral} />,
    color: colors.coral,
  },
  {
    id: "medical",
    label: "Medical",
    icon: (
      <FontAwesome6 name="heart-pulse" size={32} color={colors.warmOrange} />
    ),
    color: colors.warmOrange,
  },
  {
    id: "hazard",
    label: "Road",
    icon: <FontAwesome5 name="road" size={32} color={colors.primaryViolet} />,
    color: colors.primaryViolet,
  },
];

export const QuickActionsGrid: React.FC<QuickActionsGridProps> = ({
  style,
  onCategoryPress,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Quick Report</Text>
      </View>

      <View style={styles.grid}>
        {defaultQuickActions.map((action) => (
          <IncidentCategoryCard
            key={action.id}
            id={action.id}
            label={action.label}
            icon={action.icon}
            color={action.color}
            onPress={() => onCategoryPress?.(action.label)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: spacing.sm + 2,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.primaryText,
    letterSpacing: 0.2,
  },
  grid: {
    flexDirection: "row",
    gap: spacing.sm,
    width: "100%",
  },
});

export default QuickActionsGrid;
