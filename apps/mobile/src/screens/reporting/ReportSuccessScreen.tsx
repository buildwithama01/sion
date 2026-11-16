import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/common/AppButton";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface ReportSuccessScreenProps {
  referenceNumber: string;
  category: string;
  onDone: () => void;
}

export const ReportSuccessScreen: React.FC<ReportSuccessScreenProps> = ({
  referenceNumber,
  category,
  onDone,
}) => (
  <ScreenContainer
    backgroundColor={colors.background}
    statusBarStyle="dark"
    withSafeArea
  >
    <View style={styles.content}>
      <Image
        source={require("../../assets/illustrations/upload-success.svg")}
        contentFit="contain"
        accessibilityLabel="Report submitted successfully"
        style={styles.illustration}
      />
      <Text style={styles.title}>Thank you for speaking up.</Text>
      <Text style={styles.description}>
        Your {category.toLowerCase()} report has been submitted. It will be
        reviewed and updates will be shared as they become available.
      </Text>
      <View style={styles.referenceBox}>
        <Text style={styles.referenceLabel}>REFERENCE NUMBER</Text>
        <Text selectable style={styles.referenceNumber}>
          {referenceNumber}
        </Text>
      </View>
      <AppButton label="Done" onPress={onDone} style={styles.doneButton} />
    </View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  illustration: {
    width: "100%",
    maxWidth: 340,
    height: 240,
    marginBottom: spacing.lg,
  },

  title: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 27,
    lineHeight: 34,
    textAlign: "center",
  },
  description: {
    maxWidth: 360,
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: spacing.sm,
  },
  referenceBox: {
    width: "100%",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: spacing.md,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  referenceLabel: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  referenceNumber: {
    color: colors.primaryViolet,
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    marginTop: spacing.xs,
  },
  doneButton: {
    marginTop: spacing.xs,
  },
});

export default ReportSuccessScreen;
