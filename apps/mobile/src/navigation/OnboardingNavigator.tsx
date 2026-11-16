import { useFonts } from "expo-font";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { fontAssets } from "../constants/typography";
import OnboardingScreenOne from "../screens/onboarding/OnboardingScreenOne";
import OnboardingScreenThree from "../screens/onboarding/OnboardingScreenThree";
import OnboardingScreenTwo from "../screens/onboarding/OnboardingScreenTwo";
import PermissionsScreen from "../screens/onboarding/PermissionsScreen";
import SplashScreen from "../screens/onboarding/SplashScreen";
import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";

export type OnboardingStep =
  | "splash"
  | "onboarding_1"
  | "onboarding_2"
  | "onboarding_3"
  | "auth_login"
  | "auth_signup"
  | "permissions"
  | "home";

export interface OnboardingNavigatorProps {
  initialStep?: OnboardingStep;
  onComplete?: () => void;
}

export const OnboardingNavigator: React.FC<OnboardingNavigatorProps> = ({
  initialStep = "splash",
  onComplete,
}) => {
  const [fontsLoaded] = useFonts(fontAssets);
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(initialStep);
  const [permissionsVisible, setPermissionsVisible] = useState(false);

  const handleSplashFinish = () => {
    setCurrentStep("onboarding_1");
  };

  const handleSlideOneContinue = () => {
    setCurrentStep("onboarding_2");
  };

  const handleSlideTwoContinue = () => {
    setCurrentStep("onboarding_3");
  };

  /** After onboarding screen 3, take user directly to sign up */
  const handleSlideThreeGetStarted = () => {
    setCurrentStep("auth_signup");
  };

  /** Skip also takes user directly to sign up */
  const handleSkipToSignUp = () => {
    setCurrentStep("auth_signup");
  };

  const handleAuthSuccess = () => {
    setCurrentStep("home");
    setPermissionsVisible(true);
  };

  const handleLogout = () => {
    setCurrentStep("auth_login");
  };

  const handlePermissionsDone = () => {
    setPermissionsVisible(false);
    setCurrentStep("home");
  };

  return (
    <View style={styles.container}>
      {currentStep === "splash" && (
        <SplashScreen onFinish={handleSplashFinish} />
      )}

      {currentStep === "onboarding_1" && (
        <OnboardingScreenOne
          onContinue={handleSlideOneContinue}
          onSkip={handleSkipToSignUp}
        />
      )}

      {currentStep === "onboarding_2" && (
        <OnboardingScreenTwo
          onContinue={handleSlideTwoContinue}
          onSkip={handleSkipToSignUp}
        />
      )}

      {currentStep === "onboarding_3" && (
        <OnboardingScreenThree onGetStarted={handleSlideThreeGetStarted} />
      )}

      {currentStep === "auth_login" && (
        <AuthNavigator
          initialScreen="login"
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {currentStep === "auth_signup" && (
        <AuthNavigator
          initialScreen="signup"
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {(currentStep === "home" || currentStep === "permissions") && (
        <MainTabNavigator onLogout={handleLogout} />
      )}

      {(permissionsVisible || currentStep === "permissions") && (
        <View style={styles.permissionsOverlay}>
          <PermissionsScreen
            onAllowAll={handlePermissionsDone}
            onSkip={handlePermissionsDone}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  permissionsOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
    elevation: 10,
  },
});

export default OnboardingNavigator;
