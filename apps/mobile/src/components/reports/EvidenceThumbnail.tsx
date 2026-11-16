import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { Image as ImageIcon, Video, Play, X } from 'lucide-react-native';
import { colors } from '../../constants/colors';
import { urbanistFontFamily } from '../../constants/typography';
import { borderRadius, spacing } from '../../constants/spacing';

export type EvidenceType = 'image' | 'video';

export interface EvidenceItem {
  id: string;
  type: EvidenceType;
  uri?: string;
  title?: string;
  duration?: string; // for video, e.g. "0:45"
  fileSize?: string;
}

export interface EvidenceThumbnailProps {
  item: EvidenceItem;
  onPress?: () => void;
  onRemove?: () => void;
  size?: 'sm' | 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
}

export const EvidenceThumbnail: React.FC<EvidenceThumbnailProps> = ({
  item,
  onPress,
  onRemove,
  size = 'md',
  style,
}) => {
  const dimensionMap = {
    sm: { width: 72, height: 72, iconSize: 18 },
    md: { width: 104, height: 104, iconSize: 22 },
    lg: { width: 140, height: 140, iconSize: 26 },
  }[size];

  const isVideo = item.type === 'video';

  return (
    <View style={[styles.wrapper, { width: dimensionMap.width }, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${isVideo ? 'video' : 'photo'} evidence`}
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          {
            width: dimensionMap.width,
            height: dimensionMap.height,
          },
          pressed && styles.pressed,
        ]}
      >
        {item.uri ? (
          <Image
            source={{ uri: item.uri }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.placeholder,
              {
                backgroundColor: isVideo
                  ? 'rgba(232, 63, 93, 0.08)'
                  : 'rgba(81, 67, 154, 0.08)',
              },
            ]}
          >
            {isVideo ? (
              <Video size={dimensionMap.iconSize} color="#E83F5D" />
            ) : (
              <ImageIcon size={dimensionMap.iconSize} color="#51439A" />
            )}
          </View>
        )}

        {/* Video Play Indicator Badge */}
        {isVideo && (
          <View style={styles.playOverlay}>
            <View style={styles.playButton}>
              <Play size={14} color="#FFFFFF" />
            </View>
            {item.duration && (
              <View style={styles.durationPill}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            )}
          </View>
        )}

        {/* Type Badge Top Left */}
        <View style={styles.typeBadge}>
          {isVideo ? (
            <Video size={10} color="#FFFFFF" />
          ) : (
            <ImageIcon size={10} color="#FFFFFF" />
          )}
          <Text style={styles.typeText}>{isVideo ? 'VIDEO' : 'PHOTO'}</Text>
        </View>
      </Pressable>

      {/* Remove Button if editable */}
      {onRemove && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Remove evidence"
          onPress={onRemove}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.removeButton}
        >
          <X size={12} color="#FFFFFF" />
        </Pressable>
      )}

      {item.title && (
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(232, 63, 93, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  durationPill: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  durationText: {
    fontFamily: urbanistFontFamily,
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  typeBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(20, 43, 69, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeText: {
    fontFamily: urbanistFontFamily,
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  title: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 4,
  },
});

export default EvidenceThumbnail;

