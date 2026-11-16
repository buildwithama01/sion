import React from "react";
import { StyleSheet } from "react-native";
import { screen1Svg } from "../../assets/illustrations/svgs";
import ScreenContainer from "../../components/common/ScreenContainer";
import OnboardingSlide from "../../components/onboarding/OnboardingSlide";
import { colors } from "../../constants/colors";

export interface OnboardingScreenOneProps {
  onContinue?: () => void;
  onSkip?: () => void;
}

export const OnboardingScreenOne: React.FC<OnboardingScreenOneProps> = ({
  onContinue,
  onSkip,
}) => {
  return (
    <ScreenContainer
      backgroundColor={colors.primaryViolet}
      statusBarStyle="light"
      withSafeArea
      style={styles.screen}
    >
      <OnboardingSlide
        illustrationSvg={screen1Svg}
        backgroundColor={colors.primaryViolet}
        heading={"SEE SOMETHING?\nREPORT IT."}
        description="Report emergencies and suspicious activities quickly, helping keep your community safe."
        activePageIndex={0}
        totalPages={3}
        nextLabel="Next"
        buttonVariant="primary"
        buttonContrast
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

export default OnboardingScreenOne;
