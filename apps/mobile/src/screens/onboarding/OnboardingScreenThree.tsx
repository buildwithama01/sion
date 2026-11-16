import React from "react";
import { StyleSheet } from "react-native";
import { screen3Svg } from "../../assets/illustrations/svgs";
import ScreenContainer from "../../components/common/ScreenContainer";
import OnboardingSlide from "../../components/onboarding/OnboardingSlide";
import { colors } from "../../constants/colors";

export interface OnboardingScreenThreeProps {
  onGetStarted?: () => void;
}

export const OnboardingScreenThree: React.FC<OnboardingScreenThreeProps> = ({
  onGetStarted,
}) => {
  return (
    <ScreenContainer
      backgroundColor={colors.warmOrange}
      statusBarStyle="light"
      withSafeArea
      style={styles.screen}
    >
      <OnboardingSlide
        illustrationSvg={screen3Svg}
        backgroundColor={colors.warmOrange}
        heading={"STAY INFORMED.\nSTAY SAFE."}
        description="Receive important safety updates and alerts that help you make informed decisions and protect your community."
        activePageIndex={2}
        totalPages={3}
        nextLabel="Next"
        buttonVariant="primary"
        showSkip={false}
        onNext={onGetStarted}
        onSkip={onGetStarted}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});

export default OnboardingScreenThree;
