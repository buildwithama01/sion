import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  useWindowDimensions,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import { colors } from '../../constants/colors';
import { fontFamilies, urbanistFontFamily } from '../../constants/typography';
import { spacing } from '../../constants/spacing';
import OnboardingPagination from './OnboardingPagination';
import AppButton, { ButtonVariant } from '../common/AppButton';

export interface OnboardingSlideProps {
  illustrationSvg?: string;
  backgroundColor?: string;
  heading: string;
  description: string;
  activePageIndex: number;
  totalPages?: number;
  nextLabel?: string;
  buttonVariant?: ButtonVariant;
  buttonContrast?: boolean;
  showSkip?: boolean;
  onNext?: () => void;
  onSkip?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  illustrationSvg,
  backgroundColor = colors.primaryViolet,
  heading,
  description,
  activePageIndex,
  totalPages = 3,
  nextLabel = 'Next',
  buttonVariant = 'primary',
  buttonContrast = false,
  showSkip = true,
  onNext,
  onSkip,
  style,
}) => {
  const { height } = useWindowDimensions();

  // Responsive illustration height
  const illustrationHeight = Math.round(height * 0.42);

  // Dynamic pagination colors depending on background
  const isContrastBg =
    backgroundColor === colors.coral || backgroundColor === colors.warmOrange;
  const resolvedActivePaginationColor = isContrastBg
    ? colors.surface
    : colors.coral;
  const resolvedInactivePaginationColor = isContrastBg
    ? 'rgba(255, 255, 255, 0.45)'
    : 'rgba(255, 255, 255, 0.35)';

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      {/* 1. Top Bar: SKIP text on the top right corner */}
      <View style={styles.topBar}>
        {showSkip ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            onPress={onSkip}
            hitSlop={{ top: 12, bottom: 12, left: 20, right: 20 }}
            style={({ pressed }) => [
              styles.skipButton,
              pressed && styles.skipPressed,
            ]}
          >
            <Text style={styles.skipText}>SKIP</Text>
          </Pressable>
        ) : (
          <View style={styles.topSpacer} />
        )}
      </View>

      {/* 2. Illustration: No overlay blending */}
      <View
        style={[
          styles.illustrationContainer,
          {
            height: illustrationHeight,
          },
        ]}
      >
        {illustrationSvg ? (
          <SvgXml xml={illustrationSvg} width="100%" height="100%" />
        ) : null}
      </View>

      {/* 3. Content Section: Heading on left with line breaks, description */}
      <View style={styles.textSection}>
        <Text style={styles.heading}>
          {heading}
        </Text>
        <Text style={styles.description}>
          {description}
        </Text>
      </View>

      {/* 4. Bottom Row: Pagination on left, button on right taking 70% with high curve */}
      <View style={styles.bottomBar}>
        <View style={styles.paginationContainer}>
          <OnboardingPagination
            totalPages={totalPages}
            currentPage={activePageIndex}
            activeColor={resolvedActivePaginationColor}
            inactiveColor={resolvedInactivePaginationColor}
          />
        </View>

        <View style={styles.buttonWrapper}>
          <AppButton
            label={nextLabel}
            variant={buttonVariant}
            contrast={buttonContrast}
            size="lg"
            onPress={onNext}
            style={styles.curvedButton}
            textStyle={styles.buttonText}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    height: 48,
  },
  topSpacer: {
    height: 32,
  },
  skipButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  skipPressed: {
    opacity: 0.6,
  },
  skipText: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 1.2,
  },
  illustrationContainer: {
    width: '100%',
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSection: {
    paddingHorizontal: spacing.xl,
    alignItems: 'flex-start',
    width: '100%',
  },
  heading: {
    fontFamily: fontFamilies.bold,
    fontSize: 28,
    lineHeight: 36,
    color: colors.surface,
    textAlign: 'left',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  description: {
    fontFamily: urbanistFontFamily,
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 23,
    color: 'rgba(255, 255, 255, 0.88)',
    textAlign: 'left',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    width: '100%',
  },
  paginationContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  buttonWrapper: {
    width: '70%',
  },
  curvedButton: {
    width: '100%',
    borderRadius: 34,
    minHeight: 56,
  },
  buttonText: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 17,
    letterSpacing: 0.5,
  },
});

export default OnboardingSlide;
