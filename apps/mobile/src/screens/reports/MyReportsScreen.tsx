import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';
import {
  Search,
  X,
  Plus,
  Upload,
  FileText,
  SlidersHorizontal,
} from 'lucide-react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import RecentReportCard from '../../components/home/RecentReportCard';
import ReportFilter, { ReportFilterOption } from '../../components/reports/ReportFilter';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';
import { fontFamilies, urbanistFontFamily } from '../../constants/typography';

export interface ReportItemData {
  id: string;
  trackingId: string;
  category: string;
  summary: string;
  location: string;
  status: 'submitted' | 'investigating' | 'resolved';
  evidenceCount: number;
  hasVideo?: boolean;
  timeAgo: string;
  date?: string;
  description?: string;
  evidenceItems?: {
    id: string;
    type: 'image' | 'video';
    uri?: string;
    title?: string;
    duration?: string;
    fileSize?: string;
  }[];
}

export const INITIAL_REPORTS: ReportItemData[] = [
  {
    id: 'rep-1',
    trackingId: '#SN-8492',
    category: 'Road Hazard',
    summary: 'Large open pothole causing vehicle tire damage near bus terminal',
    location: 'Civic Bus Station, Victoria Island',
    status: 'investigating',
    evidenceCount: 3,
    hasVideo: true,
    timeAgo: '42m ago',
    date: 'Nov 12, 2026 • 10:45 AM',
    description:
      'A deep cave-in pothole on the right turning lane directly before the bus terminal entrance. Multiple vehicles have suffered popped tires. No warning markers present.',
    evidenceItems: [
      {
        id: 'ev-1',
        type: 'image',
        title: 'Pothole depth overview',
      },
      {
        id: 'ev-2',
        type: 'image',
        title: 'Damaged car tire',
      },
      {
        id: 'ev-3',
        type: 'video',
        title: 'Traffic slowing down',
        duration: '0:32',
      },
    ],
  },
  {
    id: 'rep-2',
    trackingId: '#SN-8430',
    category: 'Public Safety',
    summary: 'Broken streetlight cluster fixed after community alert',
    location: 'Ahmadu Bello Way, Block 5',
    status: 'resolved',
    evidenceCount: 1,
    hasVideo: false,
    timeAgo: '3h ago',
    date: 'Nov 12, 2026 • 08:15 AM',
    description:
      'Five continuous streetlights were non-functional for three nights, creating a dark accident-prone blind spot. Public works dispatched repair crew and restored illumination.',
    evidenceItems: [
      {
        id: 'ev-4',
        type: 'image',
        title: 'Restored lights at night',
      },
    ],
  },
  {
    id: 'rep-3',
    trackingId: '#SN-8319',
    category: 'Security Concern',
    summary: 'Suspicious vehicle idling with obscured license plates',
    location: 'Adetokunbo Ademola St',
    status: 'submitted',
    evidenceCount: 2,
    hasVideo: true,
    timeAgo: 'Yesterday',
    date: 'Nov 11, 2026 • 09:20 PM',
    description:
      'Unmarked black SUV parked without lights outside commercial bank driveway for over 45 minutes during evening hours. Reported for patrol verification.',
    evidenceItems: [
      {
        id: 'ev-5',
        type: 'image',
        title: 'Vehicle rear view',
      },
      {
        id: 'ev-6',
        type: 'video',
        title: 'Vehicle departure clip',
        duration: '0:18',
      },
    ],
  },
  {
    id: 'rep-4',
    trackingId: '#SN-8204',
    category: 'Fire Hazard',
    summary: 'Transformer sparking intermittently with electrical smoke',
    location: 'Ozumba Mbadiwe Ave',
    status: 'investigating',
    evidenceCount: 2,
    hasVideo: true,
    timeAgo: '2 days ago',
    date: 'Nov 10, 2026 • 04:30 PM',
    description:
      'Distribution transformer emitting loud popping sounds, sparks, and localized smoke near pedestrian crossing. Fire station and power utility alerted.',
    evidenceItems: [
      {
        id: 'ev-7',
        type: 'image',
        title: 'Transformer pole base',
      },
      {
        id: 'ev-8',
        type: 'video',
        title: 'Sparking event recording',
        duration: '0:22',
      },
    ],
  },
];

export interface MyReportsScreenProps {
  onSelectReport?: (report: ReportItemData) => void;
  onUploadReport?: () => void;
}

export const MyReportsScreen: React.FC<MyReportsScreenProps> = ({
  onSelectReport,
  onUploadReport,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<ReportFilterOption>('all');

  // Filter and search logic
  const filteredReports = useMemo(() => {
    return INITIAL_REPORTS.filter((report) => {
      // Status filter
      if (selectedFilter !== 'all' && report.status !== selectedFilter) {
        return false;
      }

      // Search query filter (matches trackingId, category, summary, or location)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTracking = report.trackingId.toLowerCase().includes(query);
        const matchesCategory = report.category.toLowerCase().includes(query);
        const matchesSummary = report.summary.toLowerCase().includes(query);
        const matchesLocation = report.location.toLowerCase().includes(query);

        return matchesTracking || matchesCategory || matchesSummary || matchesLocation;
      }

      return true;
    });
  }, [searchQuery, selectedFilter]);

  // Compute status counts for filter badges
  const filterCounts = useMemo(() => {
    return {
      all: INITIAL_REPORTS.length,
      investigating: INITIAL_REPORTS.filter((r) => r.status === 'investigating').length,
      submitted: INITIAL_REPORTS.filter((r) => r.status === 'submitted').length,
      resolved: INITIAL_REPORTS.filter((r) => r.status === 'resolved').length,
    };
  }, []);

  return (
    <View style={styles.root}>
      <ScreenContainer
        backgroundColor={colors.background}
        scrollable
        edges={['top', 'left', 'right']}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Reports</Text>
          <Text style={styles.subtitle}>
            Track, filter, and review all civic incidents you have submitted
          </Text>
        </View>

        {/* Search Bar - using unfilled #E83F5D outline Lucide icon */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#E83F5D" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by ID, keyword, location..."
            placeholderTextColor="rgba(100, 116, 139, 0.65)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={styles.clearButton}
            >
              <X size={18} color="#E83F5D" />
            </Pressable>
          )}
        </View>

        {/* Filter Chips */}
        <ReportFilter
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          counts={filterCounts}
        />

        {/* Reports List */}
        <View style={styles.listSection}>
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <RecentReportCard
                key={report.id}
                trackingId={report.trackingId}
                category={report.category}
                summary={report.summary}
                location={report.location}
                status={report.status}
                evidenceCount={report.evidenceCount}
                timeAgo={report.timeAgo}
                onPress={() => onSelectReport?.(report)}
              />
            ))
          ) : (
            /* Empty Search/Filter Result */
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <FileText size={36} color="#E83F5D" />
              </View>
              <Text style={styles.emptyTitle}>No reports found</Text>
              <Text style={styles.emptySubtitle}>
                No incident reports match your search criteria. Try a different
                keyword or status filter.
              </Text>
            </View>
          )}
        </View>
      </ScreenContainer>

      {/* Floating Upload Report Button at bottom side */}
      <View style={styles.fabContainer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Upload a new report"
          onPress={onUploadReport}
          style={({ pressed }) => [
            styles.fab,
            pressed && styles.fabPressed,
          ]}
        >
          <Upload size={22} color="#FFFFFF" strokeWidth={2.4} style={styles.fabIcon} />
          <Text style={styles.fabText}>Upload Report</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 100, // Space for bottom FAB
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    color: colors.primaryText,
    fontFamily: fontFamilies.bold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    color: colors.primaryText,
    paddingVertical: spacing.sm,
  },
  clearButton: {
    padding: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listSection: {
    marginTop: spacing.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(232, 63, 93, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.secondaryText,
    textAlign: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    right: 20,
  },
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.coral, // #E83F5D
    borderRadius: 32,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    elevation: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    gap: spacing.xs + 2,
  },
  fabPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  fabIcon: {
    marginRight: 2,
  },
  fabText: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 15,
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});

export default MyReportsScreen;
