import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

interface SettingsToggleProps {
  label: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

const SettingsToggle: React.FC<SettingsToggleProps> = ({
  label,
  description,
  value,
  onValueChange,
}) => (
  <View style={styles.row}>
    <View style={styles.copy}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: "#CBD5E1", true: colors.primaryViolet }}
      thumbColor={colors.surface}
      accessibilityLabel={label}
    />
  </View>
);

const styles = StyleSheet.create({
  row: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  copy: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  label: {
    color: colors.primaryText,
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
  },
  description: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 17,
    marginTop: spacing.xxs,
  },
});

export default SettingsToggle;
