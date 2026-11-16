import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import OTPVerificationScreen from '../screens/auth/OTPVerificationScreen';
import NewPasswordScreen from '../screens/auth/NewPasswordScreen';

export type AuthScreenType =
  | 'login'
  | 'signup'
  | 'forgot_password'
  | 'otp_verification'
  | 'new_password';

export interface AuthNavigatorProps {
  initialScreen?: AuthScreenType;
  onAuthSuccess?: () => void;
  onBack?: () => void;
}

export const AuthNavigator: React.FC<AuthNavigatorProps> = ({
  initialScreen = 'login',
  onAuthSuccess,
  onBack,
}) => {
  const [currentScreen, setCurrentScreen] = useState<AuthScreenType>(initialScreen);
  const [resetEmail, setResetEmail] = useState('');

  const handleForgotPasswordSubmit = (email: string) => {
    setResetEmail(email);
    setCurrentScreen('otp_verification');
  };

  const handleOTPVerifySuccess = () => {
    setCurrentScreen('new_password');
  };

  const handleNewPasswordSuccess = () => {
    setCurrentScreen('login');
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'login' && (
        <LoginScreen
          onLogin={() => onAuthSuccess?.()}
          onGoogleSignIn={() => onAuthSuccess?.()}
          onNavigateToSignUp={() => setCurrentScreen('signup')}
          onForgotPassword={() => setCurrentScreen('forgot_password')}
          onBack={onBack}
        />
      )}

      {currentScreen === 'signup' && (
        <SignUpScreen
          onSignUp={() => onAuthSuccess?.()}
          onGoogleSignUp={() => onAuthSuccess?.()}
          onNavigateToLogin={() => setCurrentScreen('login')}
          onBack={() => setCurrentScreen('login')}
        />
      )}

      {currentScreen === 'forgot_password' && (
        <ForgotPasswordScreen
          onSubmitEmail={handleForgotPasswordSubmit}
          onNavigateToLogin={() => setCurrentScreen('login')}
          onBack={() => setCurrentScreen('login')}
        />
      )}

      {currentScreen === 'otp_verification' && (
        <OTPVerificationScreen
          email={resetEmail || 'your email'}
          onVerifySuccess={handleOTPVerifySuccess}
          onBack={() => setCurrentScreen('forgot_password')}
        />
      )}

      {currentScreen === 'new_password' && (
        <NewPasswordScreen
          onSuccess={handleNewPasswordSuccess}
          onNavigateToLogin={() => setCurrentScreen('login')}
          onBack={() => setCurrentScreen('otp_verification')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AuthNavigator;
