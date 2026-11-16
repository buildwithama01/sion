import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";
import AppHeader from "../common/AppHeader";
import ScreenContainer from "../common/ScreenContainer";

interface ProfileSettingsLayoutProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  children: React.ReactNode;
}

const ProfileSettingsLayout: React.FC<ProfileSettingsLayoutProps> = ({
  title,
  subtitle,
  onBack,
  children,
}) => (
  <ScreenContainer
    backgroundColor={colors.background}
    scrollable
    edges={["top", "left", "right"]}
    contentContainerStyle={styles.content}
  >
    <AppHeader title={title} showBack onBack={onBack} />
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    <View style={styles.body}>{children}</View>
  </ScreenContainer>
);

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
});

export default ProfileSettingsLayout;
