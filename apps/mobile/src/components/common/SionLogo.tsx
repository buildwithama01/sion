import React from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../constants/colors';
import { fontFamilies } from '../../constants/typography';
import { spacing } from '../../constants/spacing';

export interface SionLogoProps {
  variant?: 'full' | 'mark' | 'text';
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  accentColor?: string;
  showTagline?: boolean;
  tagline?: string;
  taglineColor?: string;
  style?: StyleProp<ViewStyle>;
}

export const SionLogo: React.FC<SionLogoProps> = ({
  variant = 'full',
  size = 'lg',
  color = colors.surface,
  accentColor = colors.coral,
  showTagline = true,
  tagline = 'See Something. Say Something.',
  taglineColor,
  style,
}) => {
  const sizeMap = {
    sm: {
      markSize: 36,
      innerMarkSize: 14,
      dotSize: 6,
      borderWidth: 2.5,
      textSize: 22,
      letterSpacing: 3,
      taglineSize: 11,
      taglineSpacing: 1.2,
      gap: spacing.xs,
    },
    md: {
      markSize: 52,
      innerMarkSize: 22,
      dotSize: 9,
      borderWidth: 3.5,
      textSize: 32,
      letterSpacing: 4.5,
      taglineSize: 13,
      taglineSpacing: 1.5,
      gap: spacing.sm,
    },
    lg: {
      markSize: 72,
      innerMarkSize: 32,
      dotSize: 14,
      borderWidth: 4,
      textSize: 44,
      letterSpacing: 6,
      taglineSize: 15,
      taglineSpacing: 2,
      gap: spacing.md,
    },
  }[size];

  const renderMark = () => {
    return (
      <View
        style={[
          styles.markWrapper,
          {
            width: sizeMap.markSize,
            height: sizeMap.markSize,
          },
        ]}
      >
        {/* Outer sharp geometric diamond shield */}
        <View
          style={[
            styles.outerDiamond,
            {
              width: sizeMap.markSize * 0.85,
              height: sizeMap.markSize * 0.85,
              borderColor: color,
              borderWidth: sizeMap.borderWidth,
            },
          ]}
        >
          {/* Inner accent diamond aperture - editorial cel-shaded motif */}
          <View
            style={[
              styles.innerDiamond,
              {
                width: sizeMap.innerMarkSize,
                height: sizeMap.innerMarkSize,
                backgroundColor: accentColor,
              },
            ]}
          />
        </View>

        {/* Central pupil beacon dot */}
        <View
          style={[
            styles.beaconDot,
            {
              width: sizeMap.dotSize,
              height: sizeMap.dotSize,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    );
  };

  const renderWordmark = () => {
    const textStyle: TextStyle = {
      color,
      fontSize: sizeMap.textSize,
      letterSpacing: sizeMap.letterSpacing,
      fontFamily: fontFamilies.black,
      textAlign: 'center',
    };

    return <Text style={textStyle}>SION</Text>;
  };

  const renderTagline = () => {
    if (!showTagline || !tagline) return null;

    const resolvedTaglineColor = taglineColor || (color === colors.surface ? 'rgba(255, 255, 255, 0.85)' : colors.secondaryText);

    return (
      <Text
        style={[
          styles.tagline,
          {
            color: resolvedTaglineColor,
            fontSize: sizeMap.taglineSize,
            letterSpacing: sizeMap.taglineSpacing,
            fontFamily: fontFamilies.medium,
            marginTop: sizeMap.gap,
          },
        ]}
      >
        {tagline}
      </Text>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {variant !== 'text' && renderMark()}
      {variant !== 'mark' && (
        <View style={variant === 'full' ? { marginTop: sizeMap.gap * 1.5, alignItems: 'center' } : { alignItems: 'center' }}>
          {renderWordmark()}
          {renderTagline()}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerDiamond: {
    transform: [{ rotate: '45deg' }],
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerDiamond: {
    transform: [{ rotate: '45deg' }],
    borderRadius: 3,
  },
  beaconDot: {
    position: 'absolute',
    borderRadius: 999,
  },
  tagline: {
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});

export default SionLogo;

