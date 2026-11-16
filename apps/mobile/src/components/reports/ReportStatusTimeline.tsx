import React from 'react';
import { StyleSheet, View, Text, ViewStyle, StyleProp } from 'react-native';
import { Check, Clock, ShieldAlert } from 'lucide-react-native';
import { colors } from '../../constants/colors';
import { urbanistFontFamily } from '../../constants/typography';
import { spacing } from '../../constants/spacing';
import { ReportStatus } from '../home/RecentReportCard';

export interface TimelineStep {
  id: ReportStatus;
  title: string;
  description: string;
  timestamp?: string;
}

export interface ReportStatusTimelineProps {
  currentStatus: ReportStatus;
  style?: StyleProp<ViewStyle>;
}

const STEPS: TimelineStep[] = [
  {
    id: 'submitted',
    title: 'Report Submitted',
    description: 'Incident received and logged into dispatch system.',
  },
  {
    id: 'investigating',
    title: 'Under Investigation',
    description: 'Local responders and verified monitors dispatched.',
  },
  {
    id: 'resolved',
    title: 'Incident Resolved',
    description: 'Situation stabilized and confirmed by response team.',
  },
];

export const ReportStatusTimeline: React.FC<ReportStatusTimelineProps> = ({
  currentStatus,
  style,
}) => {
  const statusOrder: ReportStatus[] = ['submitted', 'investigating', 'resolved'];
  const currentIndex = statusOrder.indexOf(currentStatus);

  return (
    <View style={[styles.container, style]}>
      {STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isUpcoming = index > currentIndex;

        return (
          <View key={step.id} style={styles.stepRow}>
            {/* Left Timeline Indicator */}
            <View style={styles.indicatorColumn}>
              <View
                style={[
                  styles.node,
                  isCompleted && styles.nodeCompleted,
                  isCurrent && styles.nodeCurrent,
                  isUpcoming && styles.nodeUpcoming,
                ]}
              >
                {isCompleted ? (
                  <Check size={14} color="#FFFFFF" strokeWidth={3} />
                ) : isCurrent ? (
                  <Clock size={14} color="#FFFFFF" />
                ) : (
                  <View style={styles.nodeInnerDot} />
                )}
              </View>

              {index < STEPS.length - 1 && (
                <View
                  style={[
                    styles.connector,
                    index < currentIndex && styles.connectorCompleted,
                  ]}
                />
              )}
            </View>

            {/* Right Text Column */}
            <View style={styles.contentColumn}>
              <Text
                style={[
                  styles.stepTitle,
                  isCurrent && styles.stepTitleCurrent,
                  isUpcoming && styles.stepTitleUpcoming,
                ]}
              >
                {step.title}
              </Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    minHeight: 64,
  },
  indicatorColumn: {
    alignItems: 'center',
    width: 32,
    marginRight: spacing.sm,
  },
  node: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.border,
  },
  nodeCompleted: {
    backgroundColor: '#16A34A',
  },
  nodeCurrent: {
    backgroundColor: colors.primaryViolet,
    borderWidth: 2,
    borderColor: '#E83F5D',
  },
  nodeUpcoming: {
    backgroundColor: '#E2E8F0',
  },
  nodeInnerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },
  connector: {
    flex: 1,
    width: 2,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },
  connectorCompleted: {
    backgroundColor: '#16A34A',
  },
  contentColumn: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  stepTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 15,
    color: colors.primaryText,
    marginBottom: 2,
  },
  stepTitleCurrent: {
    color: colors.primaryViolet,
  },
  stepTitleUpcoming: {
    color: colors.secondaryText,
    fontWeight: '500',
  },
  stepDescription: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: colors.secondaryText,
  },
});

export default ReportStatusTimeline;

