import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  ViewStyle,
  StyleProp,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../constants/colors';

export interface ScreenContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  statusBarStyle?: 'light' | 'dark' | 'auto';
  statusBarHidden?: boolean;
  scrollable?: boolean;
  withSafeArea?: boolean;
  edges?: Edge[];
  /** Set true when this screen has text inputs and needs KAV above SafeArea */
  keyboardAvoiding?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  contentContainerStyle,
  backgroundColor = colors.background,
  statusBarStyle = 'dark',
  statusBarHidden = false,
  scrollable = false,
  withSafeArea = true,
  edges = ['top', 'bottom', 'left', 'right'],
  keyboardAvoiding = false,
}) => {
  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
  };

  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.staticContent, style]}>{children}</View>
  );

  const inner = withSafeArea ? (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      {content}
    </SafeAreaView>
  ) : (
    content
  );

  return (
    <View style={containerStyle}>
      <StatusBar style={statusBarStyle} hidden={statusBarHidden} />
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.safeArea}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {inner}
        </KeyboardAvoidingView>
      ) : (
        inner
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  staticContent: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default ScreenContainer;

