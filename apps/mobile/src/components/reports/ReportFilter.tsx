import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { colors } from '../../constants/colors';
import { urbanistFontFamily } from '../../constants/typography';
import { spacing } from '../../constants/spacing';

export type ReportFilterOption = 'all' | 'submitted' | 'investigating' | 'resolved';

export interface ReportFilterProps {
  selectedFilter: ReportFilterOption;
  onSelectFilter: (filter: ReportFilterOption) => void;
  counts?: Partial<Record<ReportFilterOption, number>>;
  style?: StyleProp<ViewStyle>;
}

const FILTER_ITEMS: { id: ReportFilterOption; label: string }[] = [
  { id: 'all', label: 'All Reports' },
  { id: 'investigating', label: 'Investigating' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'resolved', label: 'Resolved' },
];

export const ReportFilter: React.FC<ReportFilterProps> = ({
  selectedFilter,
  onSelectFilter,
  counts,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {FILTER_ITEMS.map((item) => {
          const isSelected = selectedFilter === item.id;
          const count = counts?.[item.id];

          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`Filter by ${item.label}`}
              onPress={() => onSelectFilter(item.id)}
              style={({ pressed }) => [
                styles.chip,
                isSelected && styles.chipSelected,
                pressed && styles.chipPressed,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}
              >
                {item.label}
              </Text>
              {count !== undefined && count > 0 && (
                <View
                  style={[
                    styles.countBadge,
                    isSelected && styles.countBadgeSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.countText,
                      isSelected && styles.countTextSelected,
                    ]}
                  >
                    {count}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  scrollContent: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    gap: 6,
  },
  chipSelected: {
    backgroundColor: colors.primaryViolet,
    borderColor: colors.primaryViolet,
  },
  chipPressed: {
    opacity: 0.85,
  },
  chipText: {
    fontFamily: urbanistFontFamily,
    fontWeight: '600',
    fontSize: 14,
    color: colors.secondaryText,
  },
  chipTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  countBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 12,
  },
  countBadgeSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  countText: {
    fontFamily: urbanistFontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: colors.secondaryText,
  },
  countTextSelected: {
    color: colors.surface,
  },
});

export default ReportFilter;

