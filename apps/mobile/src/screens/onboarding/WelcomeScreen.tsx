import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  useWindowDimensions,
} from 'react-native';
import { colors } from '../../constants/colors';
import { fontFamilies } from '../../constants/typography';
import { spacing } from '../../constants/spacing';
import ScreenContainer from '../../components/common/ScreenContainer';
import SionLogo from '../../components/common/SionLogo';
import AppButton from '../../components/common/AppButton';

export interface WelcomeScreenProps {
  onRegister?: () => void;
  onLogin?: () => void;
  onTermsPress?: () => void;
  onPrivacyPress?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onRegister,
  onLogin,
  onTermsPress,
  onPrivacyPress,
}) => {
  const { width, height } = useWindowDimensions();
  const isCompact = height < 720;

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      withSafeArea
      style={styles.screen}
    >
      {/* Subtle modern editorial background geometry */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={[
            styles.bgCircleTopRight,
            {
              width: width * 0.7,
              height: width * 0.7,
              borderRadius: (width * 0.7) / 2,
            },
          ]}
        />
        <View
          style={[
            styles.bgDiamondBottomLeft,
            {
              width: width * 0.5,
              height: width * 0.5,
            },
          ]}
        />
      </View>

      <View style={styles.contentContainer}>
        {/* Brand Section */}
        <View style={styles.brandSection}>
          <SionLogo
            variant="full"
            size={isCompact ? 'md' : 'lg'}
            color={colors.primaryViolet}
            accentColor={colors.coral}
            showTagline
            tagline="See Something. Say Something."
            taglineColor={colors.secondaryText}
          />
        </View>

        {/* Action Buttons Section */}
        <View style={styles.actionsSection}>
          {/* Primary Button: Royal Violet */}
          <AppButton
            label="Get Started"
            variant="primary"
            size="lg"
            onPress={onRegister}
          />

          {/* Secondary Button: Vivid Coral */}
          <AppButton
            label="I already have an account"
            variant="secondary"
            size="lg"
            onPress={onLogin}
          />

          {/* Legal / Privacy note */}
          <Text style={styles.legalNotice}>
            By proceeding, you agree to our{' '}
            <Text style={styles.legalLink} onPress={onTermsPress}>
              Terms of Service
            </Text>{' '}
            and{' '}
            <Text style={styles.legalLink} onPress={onPrivacyPress}>
              Privacy Policy
            </Text>
            .
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandSection: {
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  
  actionsSection: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  legalNotice: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.secondaryText,
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  legalLink: {
    fontFamily: fontFamilies.semiBold,
    color: colors.primaryViolet,
  },
  /* Editorial background motifs */
  bgCircleTopRight: {
    position: 'absolute',
    top: -80,
    right: -80,
    backgroundColor: 'rgba(81, 67, 154, 0.05)',
  },
  bgDiamondBottomLeft: {
    position: 'absolute',
    bottom: -60,
    left: -60,
    borderRadius: 24,
    backgroundColor: 'rgba(232, 63, 93, 0.04)',
    transform: [{ rotate: '30deg' }],
  },
});

export default WelcomeScreen;

