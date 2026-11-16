import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Image,
} from 'react-native';
import { ArrowLeft, Play, Download, Share2 } from 'lucide-react-native';
import { colors } from '../../constants/colors';
import { urbanistFontFamily, fontFamilies } from '../../constants/typography';
import { spacing, borderRadius } from '../../constants/spacing';
import ScreenContainer from '../../components/common/ScreenContainer';
import { EvidenceItem } from '../../components/reports/EvidenceThumbnail';

export interface EvidenceViewerScreenProps {
  item?: EvidenceItem;
  reportTrackingId?: string;
  onBack?: () => void;
}

const DEFAULT_ITEM: EvidenceItem = {
  id: 'ev-1',
  type: 'video',
  title: 'Traffic Slowdown Scene',
  duration: '0:32',
  fileSize: '18.6 MB',
};

export const EvidenceViewerScreen: React.FC<EvidenceViewerScreenProps> = ({
  item = DEFAULT_ITEM,
  reportTrackingId = '#SN-8492',
  onBack,
}) => {
  const isVideo = item.type === 'video';

  return (
    <ScreenContainer
      backgroundColor="#090D16"
      statusBarStyle="light"
      edges={['top', 'bottom', 'left', 'right']}
      style={styles.screen}
    >
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack}
          style={styles.topBtn}
        >
          <ArrowLeft size={22} color="#FFFFFF" />
        </Pressable>

        <View style={styles.topInfo}>
          <Text style={styles.topType}>{isVideo ? 'VIDEO EVIDENCE' : 'PHOTO EVIDENCE'}</Text>
          <Text style={styles.topTracking}>{reportTrackingId}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share"
          style={styles.topBtn}
        >
          <Share2 size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Main Canvas */}
      <View style={styles.canvas}>
        {item.uri ? (
          <Image source={{ uri: item.uri }} style={styles.image} resizeMode="contain" />
        ) : isVideo ? (
          <View style={styles.videoPlaceholder}>
            <View style={styles.playCircle}>
              <Play size={36} color="#FFFFFF" style={{ marginLeft: 4 }} />
            </View>
            <Text style={styles.durationBadge}>{item.duration || '0:30'}</Text>
          </View>
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.photoPlaceholderText}>Photo Preview</Text>
          </View>
        )}
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.title}>{item.title || 'Evidence Asset'}</Text>
        {item.fileSize && (
          <Text style={styles.meta}>File size: {item.fileSize}</Text>
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  topBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topInfo: {
    alignItems: 'center',
  },
  topType: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 11,
    color: colors.coral,
    letterSpacing: 0.8,
  },
  topTracking: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: '#FFFFFF',
    marginTop: 2,
  },
  canvas: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  videoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  durationBadge: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  photoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoPlaceholderText: {
    fontFamily: urbanistFontFamily,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  title: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 17,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  meta: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: '#94A3B8',
  },
});

export default EvidenceViewerScreen;

