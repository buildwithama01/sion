import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../../constants/colors';
import { spacing, borderRadius } from '../../constants/spacing';

export interface OnboardingPaginationProps {
  totalPages: number;
  currentPage: number; // 0-indexed
  activeColor?: string;
  inactiveColor?: string;
  style?: StyleProp<ViewStyle>;
}

export const OnboardingPagination: React.FC<OnboardingPaginationProps> = ({
  totalPages = 3,
  currentPage = 0,
  activeColor = colors.coral,
  inactiveColor = 'rgba(255, 255, 255, 0.35)',
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {Array.from({ length: totalPages }).map((_, index) => {
        const isActive = index === currentPage;
        return (
          <View
            key={`page-indicator-${index}`}
            style={[
              styles.dot,
              {
                width: isActive ? 24 : 8,
                backgroundColor: isActive ? activeColor : inactiveColor,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    height: 8,
    borderRadius: borderRadius.full,
  },
});

export default OnboardingPagination;

