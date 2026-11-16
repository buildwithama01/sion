import React from "react";
import { StyleProp, StyleSheet, Text, Pressable, View, ViewStyle } from "react-native";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

export interface IncidentCategoryCardProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  color?: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export const IncidentCategoryCard: React.FC<IncidentCategoryCardProps> = ({
  label,
  icon,
  color = colors.primaryViolet,
  style,
  onPress,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Report ${label}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: `${color}24` }]}>
        {icon}
      </View>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    minWidth: 0,
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.75,
  },
  iconWrapper: {
    width: 68,
    height: 68,
    borderRadius: borderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: colors.primaryText,
    fontFamily: fontFamilies.semiBold,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },
});

export default IncidentCategoryCard;
