import React from "react";
import { StyleSheet } from "react-native";
import { screen2Svg } from "../../assets/illustrations/svgs";
import ScreenContainer from "../../components/common/ScreenContainer";
import OnboardingSlide from "../../components/onboarding/OnboardingSlide";
import { colors } from "../../constants/colors";

export interface OnboardingScreenTwoProps {
  onContinue?: () => void;
  onSkip?: () => void;
}

export const OnboardingScreenTwo: React.FC<OnboardingScreenTwoProps> = ({
  onContinue,
  onSkip,
}) => {
  return (
    <ScreenContainer
      backgroundColor={colors.coral}
      statusBarStyle="light"
      withSafeArea
      style={styles.screen}
    >
      <OnboardingSlide
        illustrationSvg={screen2Svg}
        backgroundColor={colors.coral}
        heading={"YOUR IDENTITY.\nYOUR CHOICE."}
        description="Choose to report anonymously. Your identity stays private while important information reaches the right people."
        activePageIndex={1}
        totalPages={3}
        nextLabel="Next"
        buttonVariant="primary"
        showSkip
        onNext={onContinue}
        onSkip={onSkip}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});

export default OnboardingScreenTwo;
