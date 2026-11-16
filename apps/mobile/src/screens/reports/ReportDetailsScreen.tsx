import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  ArrowLeft,
  Clock,
  MapPin,
  Play,
  PlusCircle,
  Share2,
  X,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import ScreenContainer from "../../components/common/ScreenContainer";
import EvidenceThumbnail, {
  EvidenceItem,
} from "../../components/reports/EvidenceThumbnail";
import ReportStatusTimeline from "../../components/reports/ReportStatusTimeline";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";
import { ReportItemData } from "./MyReportsScreen";

export interface ReportDetailsScreenProps {
  report?: ReportItemData;
  onBack?: () => void;
  onAddEvidence?: (reportId: string) => void;
  onShareReport?: (reportId: string) => void;
}

const DEFAULT_REPORT: ReportItemData = {
  id: "rep-1",
  trackingId: "#SN-8492",
  category: "Road Hazard",
  summary: "Large open pothole causing vehicle tire damage near bus terminal",
  location: "Civic Bus Station, Victoria Island, Lagos",
  status: "investigating",
  evidenceCount: 3,
  timeAgo: "42m ago",
  date: "Nov 12, 2026 • 10:45 AM",
  description:
    "A deep cave-in pothole on the right turning lane directly before the bus terminal entrance. Multiple vehicles have suffered popped tires. No warning markers present.",
  evidenceItems: [
    {
      id: "ev-1",
      type: "image",
      title: "Pothole Depth Overview",
      fileSize: "2.4 MB",
    },
    {
      id: "ev-2",
      type: "image",
      title: "Damaged Car Rim",
      fileSize: "3.1 MB",
    },
    {
      id: "ev-3",
      type: "video",
      title: "Traffic Slowdown Video",
      duration: "0:32",
      fileSize: "18.6 MB",
    },
  ],
};

export const ReportDetailsScreen: React.FC<ReportDetailsScreenProps> = ({
  report = DEFAULT_REPORT,
  onBack,
  onAddEvidence,
  onShareReport,
}) => {
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(
    null,
  );

  const statusConfig = {
    submitted: {
      color: colors.warmOrange,
      bg: "rgba(240, 120, 60, 0.1)",
      label: "Submitted",
    },
    investigating: {
      color: colors.primaryViolet,
      bg: "rgba(81, 67, 154, 0.1)",
      label: "Under Investigation",
    },
    resolved: {
      color: "#16A34A",
      bg: "rgba(22, 163, 74, 0.1)",
      label: "Resolved",
    },
  }[report.status];

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      edges={["top", "left", "right", "bottom"]}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.backButton}
        >
          <ArrowLeft size={22} color={colors.primaryText} />
        </Pressable>

        <View style={styles.topTrackingWrapper}>
          <Text style={styles.trackingIdText}>{report.trackingId}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share report"
          onPress={() => onShareReport?.(report.id)}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.iconButton}
        >
          <Share2 size={20} color={colors.primaryText} />
        </Pressable>
      </View>

      {/* Hero Incident Card */}
      <View style={styles.heroCard}>
        <View style={styles.categoryRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{report.category}</Text>
          </View>
          <View
            style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}
          >
            <Text
              style={[styles.statusBadgeText, { color: statusConfig.color }]}
            >
              {statusConfig.label}
            </Text>
          </View>
        </View>

        <Text style={styles.incidentHeadline}>{report.summary}</Text>

        {/* Location & Time Info with outline #E83F5D icons */}
        <View style={styles.metaContainer}>
          <View style={styles.metaRow}>
            <MapPin size={16} color="#E83F5D" style={styles.metaIcon} />
            <Text style={styles.metaText}>{report.location}</Text>
          </View>
          <View style={styles.metaRow}>
            <Clock size={16} color="#E83F5D" style={styles.metaIcon} />
            <Text style={styles.metaText}>{report.date || report.timeAgo}</Text>
          </View>
        </View>
      </View>

      {/* Evidence Section (Pictures & Videos) */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleGroup}>
            <Text style={styles.sectionTitle}>Attached Evidence</Text>
            <View style={styles.evidenceCounter}>
              <Text style={styles.evidenceCounterText}>
                {report.evidenceItems?.length || 0}
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => onAddEvidence?.(report.id)}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
            style={styles.addEvidenceLink}
          >
            <PlusCircle size={16} color="#E83F5D" />
            <Text style={styles.addEvidenceLinkText}>Add more</Text>
          </Pressable>
        </View>

        {report.evidenceItems && report.evidenceItems.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.evidenceScroll}
          >
            {report.evidenceItems.map((item) => (
              <EvidenceThumbnail
                key={item.id}
                item={item}
                size="md"
                onPress={() => setSelectedEvidence(item)}
              />
            ))}
          </ScrollView>
        ) : (
          <View style={styles.noEvidenceBox}>
            <Text style={styles.noEvidenceText}>
              No media attached to this report.
            </Text>
          </View>
        )}
      </View>

      {/* Status Progress Timeline */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Incident Resolution Timeline</Text>
        <View style={styles.timelineCard}>
          <ReportStatusTimeline currentStatus={report.status} />
        </View>
      </View>

      {/* Full Incident Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detailed Description</Text>
        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionText}>
            {report.description || report.summary}
          </Text>
        </View>
      </View>

      {/* Official Response Notes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Response Unit Dispatch</Text>
        <View style={styles.dispatchCard}>
          <View style={styles.dispatchHeader}>
            <MaterialIcons name="crisis-alert" size={24} color="#E83F5D" />
            <Text style={styles.dispatchTitle}>Public Works Patrol</Text>
          </View>
          <Text style={styles.dispatchNotes}>
            Field assessment ongoing. Local barricade placed to prevent traffic
            mishaps while repair crew arrives with asphalt patch supplies.
          </Text>
        </View>
      </View>

      {/* Bottom Action Button */}
      <View style={styles.bottomActions}>
        <AppButton
          label="Add More Evidence"
          variant="secondary"
          size="lg"
          onPress={() => onAddEvidence?.(report.id)}
          style={styles.evidenceButton}
        />
      </View>

      {/* Evidence Viewer Modal */}
      <Modal
        visible={!!selectedEvidence}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedEvidence(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderInfo}>
                <Text style={styles.modalType}>
                  {selectedEvidence?.type === "video"
                    ? "VIDEO RECORDING"
                    : "PHOTO EVIDENCE"}
                </Text>
                <Text style={styles.modalTitle}>{selectedEvidence?.title}</Text>
              </View>
              <Pressable
                onPress={() => setSelectedEvidence(null)}
                style={styles.modalCloseButton}
              >
                <X size={20} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* Simulated Media Player / Canvas */}
            <View style={styles.mediaContainer}>
              {selectedEvidence?.type === "video" ? (
                <View style={styles.videoPlayerCanvas}>
                  <View style={styles.largePlayButton}>
                    <Play size={32} color="#FFFFFF" />
                  </View>
                  <Text style={styles.videoDurationLabel}>
                    Duration: {selectedEvidence.duration}
                  </Text>
                </View>
              ) : (
                <View style={styles.imageCanvas}>
                  <Text style={styles.imageCanvasText}>
                    High-Resolution Photo Preview
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.modalFooter}>
              <Text style={styles.modalFooterText}>
                Uploaded with report {report.trackingId}
              </Text>
              <Pressable
                onPress={() => setSelectedEvidence(null)}
                style={styles.modalDoneButton}
              >
                <Text style={styles.modalDoneText}>Close</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  topTrackingWrapper: {
    alignItems: "center",
  },
  trackingIdText: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    color: colors.primaryText,
    letterSpacing: 0.5,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    backgroundColor: "rgba(232, 63, 93, 0.08)",
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 16,
  },
  categoryBadgeText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.coral,
    letterSpacing: 0.3,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 16,
  },
  statusBadgeText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
  },
  incidentHeadline: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primaryText,
    marginBottom: spacing.md,
    letterSpacing: -0.3,
  },
  metaContainer: {
    gap: spacing.xs + 2,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: spacing.md,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaIcon: {
    marginRight: spacing.sm,
  },
  metaText: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
    flex: 1,
  },
  section: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  sectionTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.primaryText,
    letterSpacing: -0.2,
  },
  evidenceCounter: {
    backgroundColor: colors.primaryViolet,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  evidenceCounterText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 11,
    color: "#FFFFFF",
  },
  addEvidenceLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  addEvidenceLinkText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 13,
    color: colors.coral,
  },
  evidenceScroll: {
    paddingVertical: spacing.xs,
  },
  noEvidenceBox: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  noEvidenceText: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
  },
  timelineCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginTop: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  descriptionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginTop: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  descriptionText: {
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.primaryText,
  },
  dispatchCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginTop: spacing.xs,
    borderWidth: 1.5,
    borderColor: "rgba(81, 67, 154, 0.2)",
  },
  dispatchHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: spacing.xs,
  },
  dispatchTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 15,
    color: colors.primaryViolet,
  },
  dispatchNotes: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondaryText,
  },
  bottomActions: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  evidenceButton: {
    borderRadius: 30,
    minHeight: 56,
  },
  /* Modal Styles */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 15, 25, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: "#1E293B",
    borderRadius: 24,
    width: "100%",
    maxWidth: 420,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  modalHeaderInfo: {
    flex: 1,
  },
  modalType: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 11,
    color: colors.coral,
    letterSpacing: 0.5,
  },
  modalTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 16,
    color: "#FFFFFF",
    marginTop: 2,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#334155",
    alignItems: "center",
    justifyContent: "center",
  },
  mediaContainer: {
    width: "100%",
    height: 240,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  videoPlayerCanvas: {
    alignItems: "center",
    justifyContent: "center",
  },
  largePlayButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.coral,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 4,
    marginBottom: spacing.sm,
  },
  videoDurationLabel: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.7)",
  },
  imageCanvas: {
    alignItems: "center",
    justifyContent: "center",
  },
  imageCanvasText: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.6)",
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: "#334155",
  },
  modalFooterText: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: "#94A3B8",
  },
  modalDoneButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primaryViolet,
    borderRadius: 16,
  },
  modalDoneText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 13,
    color: "#FFFFFF",
  },
});

export default ReportDetailsScreen;
