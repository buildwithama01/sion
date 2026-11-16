import { Star, Trash2 } from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

export interface ContactCardProps {
  name: string;
  phone: string;
  isPrimary: boolean;
  onSetPrimary: () => void;
  onRemove: () => void;
}

const ContactCard: React.FC<ContactCardProps> = ({
  name,
  phone,
  isPrimary,
  onSetPrimary,
  onRemove,
}) => (
  <View style={styles.card}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isPrimary
          ? `${name}, primary contact`
          : `Set ${name} as primary contact`
      }
      onPress={onSetPrimary}
      style={styles.contact}
    >
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.phone}>{phone}</Text>
    </Pressable>
    <View style={styles.actions}>
      <Star
        size={18}
        color={isPrimary ? colors.warmOrange : colors.secondaryText}
        fill={isPrimary ? colors.warmOrange : "transparent"}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${name}`}
        onPress={onRemove}
        hitSlop={8}
      >
        <Trash2 size={18} color={colors.coral} />
      </Pressable>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  contact: {
    flex: 1,
    justifyContent: "center",
    minHeight: 76,
  },
  name: {
    color: colors.primaryText,
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
  },
  phone: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 13,
    marginTop: spacing.xxs,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginLeft: spacing.md,
  },
});

export default ContactCard;
