import { ShieldCheck } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ProfileSettingsLayout from "../../components/profile/ProfileSettingsLayout";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

interface AboutScreenProps {
  onBack: () => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ onBack }) => (
  <ProfileSettingsLayout
    title="About SION"
    subtitle="Community safety through timely, trusted information."
    onBack={onBack}
  >
    <View style={styles.brand}>
      <View style={styles.icon}>
        <ShieldCheck size={30} color={colors.surface} />
      </View>
      <Text style={styles.name}>SION</Text>
      <Text style={styles.version}>Civic Emergency App · Version 1.0.0</Text>
    </View>
    <View style={styles.info}>
      <Text style={styles.heading}>Our purpose</Text>
      <Text style={styles.description}>
        SION helps people share local safety reports and receive relevant
        community alerts, helping information reach the right people sooner.
      </Text>
    </View>
  </ProfileSettingsLayout>
);

const styles = StyleSheet.create({
  brand: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  icon: {
    width: 68,
    height: 68,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primaryViolet,
  },
  name: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    marginTop: spacing.md,
  },
  version: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  info: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heading: {
    color: colors.primaryText,
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
  },
  description: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 13,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
});

export default AboutScreen;
