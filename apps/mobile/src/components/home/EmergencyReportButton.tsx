import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { AlertTriangle, ArrowRight } from 'lucide-react-native';
import { colors } from '../../constants/colors';
import { fontFamilies, urbanistFontFamily } from '../../constants/typography';
import { borderRadius, spacing } from '../../constants/spacing';

export interface EmergencyReportButtonProps {
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const EmergencyReportButton: React.FC<EmergencyReportButtonProps> = ({
  onPress,
  style,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Report Emergency"
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        style,
      ]}
    >
      {/* Background geometric accents */}
      <View style={styles.accentCircleTop} />
      <View style={styles.accentCircleBottom} />

      <View style={styles.contentRow}>
        <View style={styles.iconContainer}>
          <AlertTriangle size={26} color={colors.surface} />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Report Emergency</Text>
          <Text style={styles.subtitle}>
            Tap for instant alert broadcast to community & responders
          </Text>
        </View>

        <View style={styles.arrowCircle}>
          <ArrowRight size={18} color={colors.surface} />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.coral,
    borderRadius: borderRadius.xl,
    padding: spacing.md + 2,
    overflow: 'hidden',
    position: 'relative',
  },
  pressed: {
    opacity: 0.92,
  },
  accentCircleTop: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  accentCircleBottom: {
    position: 'absolute',
    bottom: -30,
    right: 40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(240, 120, 60, 0.25)',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.surface,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 16,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 5,
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
});

export default EmergencyReportButton;

