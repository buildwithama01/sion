import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  ActivityIndicator,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import { useFonts } from 'expo-font';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';
import { fontAssets } from '../../constants/typography';
import ScreenContainer from '../../components/common/ScreenContainer';
import SionLogo from '../../components/common/SionLogo';

export interface SplashScreenProps {
  onFinish?: () => void;
  autoProceedDelayMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  autoProceedDelayMs = 2400,
}) => {
  const { width, height } = useWindowDimensions();
  const [fontsLoaded] = useFonts(fontAssets);

  useEffect(() => {
    if (!onFinish) return;
    const timer = setTimeout(() => {
      onFinish();
    }, autoProceedDelayMs);
    return () => clearTimeout(timer);
  }, [onFinish, autoProceedDelayMs]);

  // Responsive sizing adjustments
  const isCompact = height < 700;
  const logoSize = isCompact ? 'md' : 'lg';
  const backgroundAuraSize = Math.min(width, height) * 0.9;

  return (
    <Pressable
      style={styles.screen}
      onPress={() => onFinish?.()}
      accessibilityRole="button"
      accessibilityLabel="Tap to continue"
    >
      <ScreenContainer
        backgroundColor={colors.primaryViolet}
        statusBarStyle="light"
        withSafeArea
        style={styles.screen}
      >
      {/* Background Decorative Shapes: subtle, editorial vector accents */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* Subtle radial geometric aura */}
        <View
          style={[
            styles.decorativeAuraOuter,
            {
              width: backgroundAuraSize,
              height: backgroundAuraSize,
              top: (height - backgroundAuraSize) / 2 - 20,
              left: (width - backgroundAuraSize) / 2,
            },
          ]}
        >
          <View style={styles.decorativeAuraInner} />
        </View>

        {/* Subtle accent geometry in upper right corner */}
        <View style={styles.cornerAccentTopRight} />

        {/* Subtle accent geometry in lower left corner */}
        <View style={styles.cornerAccentBottomLeft} />
      </View>

      {/* Main Content Layout */}
      <View style={styles.contentContainer}>
        {/* Top spacer to balance layout */}
        <View style={styles.topSpacer} />

        {/* Centered SION Logo with Tagline */}
        <View style={styles.centerSection}>
          <SionLogo
            variant="full"
            size={logoSize}
            color={colors.surface}
            accentColor={colors.coral}
            showTagline
            tagline="See Something. Say Something."
            taglineColor="rgba(255, 255, 255, 0.9)"
          />
        </View>

        {/* Bottom Section: Small Loading Indicator */}
        <View style={styles.bottomSection}>
          <ActivityIndicator
            size="small"
            color="rgba(255, 255, 255, 0.85)"
            animating
          />
        </View>
      </View>
    </ScreenContainer>
  </Pressable>
);
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  topSpacer: {
    flex: 1,
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  bottomSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: spacing.lg,
  },
  /* Editorial Vector Accents */
  decorativeAuraOuter: {
    position: 'absolute',
    borderRadius: 9999,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  decorativeAuraInner: {
    width: '70%',
    height: '70%',
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(232, 63, 93, 0.08)',
    transform: [{ rotate: '45deg' }],
  },
  cornerAccentTopRight: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(240, 120, 60, 0.06)',
    transform: [{ rotate: '25deg' }],
  },
  cornerAccentBottomLeft: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(232, 63, 93, 0.05)',
    transform: [{ rotate: '-15deg' }],
  },
});

export default SplashScreen;
