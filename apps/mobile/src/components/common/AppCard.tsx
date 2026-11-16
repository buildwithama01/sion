import React from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  ViewStyle,
  StyleProp,
  GestureResponderEvent,
} from 'react-native';
import { colors } from '../../constants/colors';
import { borderRadius as defaultBorderRadius, spacing } from '../../constants/spacing';

export interface AppCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  padding?: number;
  borderRadius?: number;
  bordered?: boolean;
  borderColor?: string;
  elevated?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  testID?: string;
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  style,
  backgroundColor = colors.surface,
  padding = spacing.md,
  borderRadius = defaultBorderRadius.lg,
  bordered = true,
  borderColor = colors.border,
  elevated = false,
  onPress,
  testID,
}) => {
  const cardStyle: ViewStyle = {
    backgroundColor,
    padding,
    borderRadius,
    borderColor: bordered ? borderColor : 'transparent',
    borderWidth: bordered ? 1 : 0,
  };

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        style={({ pressed }) => [
          styles.base,
          cardStyle,
          elevated && styles.elevated,
          pressed && styles.pressed,
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      style={[styles.base, cardStyle, elevated && styles.elevated, style]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
    overflow: 'hidden',
  },
  elevated: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  pressed: {
    opacity: 0.92,
  },
});

export default AppCard;

