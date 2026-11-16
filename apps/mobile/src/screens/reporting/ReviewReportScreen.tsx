import { Image, MapPin, ShieldCheck } from "lucide-react-native";
import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface ReviewReportScreenProps {
  visible: boolean;
  category: string;
  headline: string;
  description: string;
  location: string;
  evidenceCount: number;
  isAnonymous: boolean;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ReviewReportScreen: React.FC<ReviewReportScreenProps> = ({
  visible,
  category,
  headline,
  description,
  location,
  evidenceCount,
  isAnonymous,
  loading = false,
  onCancel,
  onConfirm,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="slide"
    onRequestClose={onCancel}
  >
    <View style={styles.overlay}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close report review"
        onPress={onCancel}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Review Report</Text>
          <Text style={styles.subtitle}>
            Check the details before submitting your report.
          </Text>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Category</Text>
            <Text style={styles.value}>{category}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Headline</Text>
            <Text style={styles.value}>
              {headline.trim() || `${category} reported`}
            </Text>
          </View>
          <View style={styles.descriptionBlock}>
            <Text style={styles.label}>Description</Text>
            <Text style={styles.value}>
              {description.trim() || "No additional description provided."}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <View style={styles.labelWithIcon}>
              <MapPin size={15} color={colors.secondaryText} />
              <Text style={styles.label}>Location</Text>
            </View>
            <Text style={[styles.value, styles.rightValue]}>{location}</Text>
          </View>
          <View style={styles.detailRow}>
            <View style={styles.labelWithIcon}>
              <Image size={15} color={colors.secondaryText} />
              <Text style={styles.label}>Evidence</Text>
            </View>
            <Text style={styles.value}>
              {evidenceCount} {evidenceCount === 1 ? "item" : "items"}
            </Text>
          </View>
          <View style={[styles.detailRow, styles.lastDetailRow]}>
            <View style={styles.labelWithIcon}>
              <ShieldCheck size={15} color={colors.secondaryText} />
              <Text style={styles.label}>Identity</Text>
            </View>
            <Text style={styles.value}>
              {isAnonymous ? "Anonymous" : "Included with report"}
            </Text>
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <AppButton
            label="Confirm & Submit"
            onPress={onConfirm}
            loading={loading}
            disabled={loading}
            size="lg"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back and edit report"
            onPress={onCancel}
            disabled={loading}
            style={styles.editButton}
          >
            <Text style={styles.editText}>Back to edit</Text>
          </Pressable>
        </View>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(20, 43, 69, 0.48)",
  },
  sheet: {
    maxHeight: "88%",
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  handle: {
    alignSelf: "center",
    width: 42,
    height: 5,
    borderRadius: borderRadius.full,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  scroll: {
    flexShrink: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    lineHeight: 30,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  descriptionBlock: {
    paddingVertical: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    gap: spacing.xs,
  },
  labelWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  label: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    fontWeight: "600",
  },
  value: {
    flexShrink: 1,
    color: colors.primaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
  },
  rightValue: {
    maxWidth: "66%",
  },
  lastDetailRow: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  actions: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  editButton: {
    alignSelf: "center",
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  editText: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    fontWeight: "700",
  },
});

export default ReviewReportScreen;
