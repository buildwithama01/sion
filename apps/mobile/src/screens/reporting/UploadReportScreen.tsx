import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  EyeOff,
  MapPin,
  Upload,
  Video,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import ScreenContainer from "../../components/common/ScreenContainer";
import EvidenceThumbnail, {
  EvidenceItem,
} from "../../components/reports/EvidenceThumbnail";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";
import ReviewReportScreen from "./ReviewReportScreen";

export interface UploadReportScreenProps {
  onBack?: () => void;
  onSubmitSuccess?: (newReportData: SubmittedReportData) => void;
  /** Optional pre-selected category passed from HomeScreen quick actions */
  initialCategory?: string;
}

export interface SubmittedReportData {
  id: string;
  trackingId: string;
  category: string;
  summary: string;
  location: string;
  status: "submitted";
  evidenceCount: number;
  hasVideo: boolean;
  timeAgo: string;
  date: string;
  description: string;
  evidenceItems: EvidenceItem[];
  isAnonymous: boolean;
}

interface CategoryOption {
  label: string;
  icon: React.ReactNode;
}

const CATEGORIES: CategoryOption[] = [
  {
    label: "Road Hazard",
    icon: <Ionicons name="warning" size={22} color={colors.warmOrange} />,
  },
  {
    label: "Security",
    icon: <Ionicons name="shield" size={22} color={colors.primaryViolet} />,
  },
  {
    label: "Fire Alert",
    icon: <Ionicons name="flame" size={22} color={colors.coral} />,
  },
  {
    label: "Medical",
    icon: <Ionicons name="medkit" size={22} color={colors.coral} />,
  },
  {
    label: "Public Safety",
    icon: (
      <Ionicons
        name="shield-checkmark"
        size={22}
        color={colors.primaryViolet}
      />
    ),
  },
  {
    label: "Infrastructure",
    icon: <Ionicons name="construct" size={22} color={colors.warmOrange} />,
  },
];

export const UploadReportScreen: React.FC<UploadReportScreenProps> = ({
  onBack,
  onSubmitSuccess,
  initialCategory,
}) => {
  const defaultCategory =
    initialCategory && CATEGORIES.some((c) => c.label === initialCategory)
      ? initialCategory
      : CATEGORIES[0].label;

  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [headline, setHeadline] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(
    "Civic Bus Station, Victoria Island",
  );
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviewVisible, setReviewVisible] = useState(false);
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>([]);

  // Sync category if initialCategory changes (e.g. navigated back and re-opened)
  useEffect(() => {
    if (
      initialCategory &&
      CATEGORIES.some((c) => c.label === initialCategory)
    ) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const selectedCategoryObj = CATEGORIES.find(
    (c) => c.label === selectedCategory,
  )!;

  /* ─── Gallery Pickers ─── */
  const handleAddPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 0.85,
    });

    if (!result.canceled) {
      const newItems: EvidenceItem[] = result.assets.map((asset, idx) => ({
        id: `photo-${Date.now()}-${idx}`,
        type: "image",
        uri: asset.uri,
        title: `Photo ${
          evidenceList.filter((e) => e.type === "image").length + idx + 1
        }`,
        fileSize: asset.fileSize
          ? `${(asset.fileSize / (1024 * 1024)).toFixed(1)} MB`
          : undefined,
      }));
      setEvidenceList((prev) => [...prev, ...newItems]);
    }
  };

  const handleAddVideo = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const newItems: EvidenceItem[] = result.assets.map((asset, idx) => ({
        id: `video-${Date.now()}-${idx}`,
        type: "video",
        uri: asset.uri,
        title: `Video ${
          evidenceList.filter((e) => e.type === "video").length + idx + 1
        }`,
        duration: asset.duration
          ? `${Math.floor(asset.duration / 60)}:${String(
              Math.floor(asset.duration % 60),
            ).padStart(2, "0")}`
          : "0:00",
        fileSize: asset.fileSize
          ? `${(asset.fileSize / (1024 * 1024)).toFixed(1)} MB`
          : undefined,
      }));
      setEvidenceList((prev) => [...prev, ...newItems]);
    }
  };

  const handleRemoveEvidence = (id: string) => {
    setEvidenceList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    setReviewVisible(true);
  };

  const handleConfirmSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = `#SN-${Math.floor(1000 + Math.random() * 9000)}`;
      const newReport: SubmittedReportData = {
        id: `rep-${Date.now()}`,
        trackingId: generatedId,
        category: selectedCategory,
        summary:
          headline.trim() || `${selectedCategory} reported at ${location}`,
        location,
        status: "submitted",
        evidenceCount: evidenceList.length,
        hasVideo: evidenceList.some((e) => e.type === "video"),
        timeAgo: "Just now",
        date: "Today • Just now",
        description:
          description.trim() || "Incident report submitted by citizen.",
        evidenceItems: evidenceList,
        isAnonymous,
      };

      if (onSubmitSuccess) {
        setReviewVisible(false);
        onSubmitSuccess(newReport);
      } else {
        setReviewVisible(false);
        onBack?.();
      }
    }, 600);
  };

  return (
    <>
      <ScreenContainer
        backgroundColor={colors.background}
        statusBarStyle="dark"
        scrollable
        edges={["top", "left", "right", "bottom"]}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Header */}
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
          <Text style={styles.screenHeaderTitle}>Upload Report</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Extra spacing below header to push the incident category down */}
        <View style={styles.headerSpacer} />

        <View style={styles.content}>
          {/* ── Incident Category Dropdown ── */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Incident Category</Text>

            {/* Trigger */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Select incident category"
              onPress={() => setDropdownOpen(true)}
              style={({ pressed }) => [
                styles.dropdownTrigger,
                pressed && styles.dropdownTriggerPressed,
              ]}
            >
              <View style={styles.dropdownTriggerInner}>
                {selectedCategoryObj.icon}
                <Text style={styles.dropdownTriggerText}>
                  {selectedCategory}
                </Text>
              </View>
              <ChevronDown size={20} color={colors.secondaryText} />
            </Pressable>

            {/* Dropdown Modal */}
            <Modal
              visible={dropdownOpen}
              transparent
              animationType="fade"
              onRequestClose={() => setDropdownOpen(false)}
            >
              <Pressable
                style={styles.dropdownBackdrop}
                onPress={() => setDropdownOpen(false)}
              >
                <View style={styles.dropdownSheet}>
                  <Text style={styles.dropdownSheetTitle}>
                    Select Incident Category
                  </Text>
                  <FlatList
                    data={CATEGORIES}
                    keyExtractor={(item) => item.label}
                    scrollEnabled={false}
                    renderItem={({ item }) => {
                      const isActive = item.label === selectedCategory;
                      return (
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => {
                            setSelectedCategory(item.label);
                            setDropdownOpen(false);
                          }}
                          style={({ pressed }) => [
                            styles.dropdownItem,
                            isActive && styles.dropdownItemActive,
                            pressed && styles.dropdownItemPressed,
                          ]}
                        >
                          <View style={styles.dropdownItemIcon}>
                            {item.icon}
                          </View>
                          <Text
                            style={[
                              styles.dropdownItemText,
                              isActive && styles.dropdownItemTextActive,
                            ]}
                          >
                            {item.label}
                          </Text>
                          {isActive && (
                            <CheckCircle2
                              size={18}
                              color={colors.primaryViolet}
                            />
                          )}
                        </Pressable>
                      );
                    }}
                  />
                </View>
              </Pressable>
            </Modal>
          </View>

          {/* ── Headline / Summary ── */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Headline / Summary</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Briefly describe what happened..."
              placeholderTextColor="rgba(100, 116, 139, 0.65)"
              value={headline}
              onChangeText={setHeadline}
            />
          </View>

          {/* ── Detailed Description ── */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Detailed Description</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              placeholder="Provide context, vehicle plates, exact spot, injuries, or hazards..."
              placeholderTextColor="rgba(100, 116, 139, 0.65)"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* ── Location ── */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Incident Location</Text>
            <View style={styles.locationContainer}>
              <MapPin size={20} color="#E83F5D" style={styles.locationIcon} />
              <TextInput
                style={styles.locationInput}
                value={location}
                onChangeText={setLocation}
                placeholder="Enter exact address or landmark..."
                placeholderTextColor="rgba(100, 116, 139, 0.65)"
              />
            </View>
          </View>

          {/* ── Evidence ── */}
          <View style={styles.fieldSection}>
            <View style={styles.evidenceHeaderRow}>
              <Text style={styles.fieldLabel}>
                Attach Evidence (Picture / Video)
              </Text>
              <Text style={styles.evidenceCounterText}>
                {evidenceList.length} item
                {evidenceList.length !== 1 ? "s" : ""}
              </Text>
            </View>

            {/* Add Photo / Video buttons → opens gallery */}
            <View style={styles.addMediaButtonsRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Add Photo from gallery"
                onPress={handleAddPhoto}
                style={({ pressed }) => [
                  styles.addMediaBtn,
                  pressed && styles.addMediaBtnPressed,
                ]}
              >
                <Camera size={18} color="#E83F5D" />
                <Text style={styles.addMediaBtnText}>Add Photo</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Add Video from gallery"
                onPress={handleAddVideo}
                style={({ pressed }) => [
                  styles.addMediaBtn,
                  pressed && styles.addMediaBtnPressed,
                ]}
              >
                <Video size={18} color="#E83F5D" />
                <Text style={styles.addMediaBtnText}>Add Video</Text>
              </Pressable>
            </View>

            {/* Evidence preview strip */}
            {evidenceList.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.evidencePreviewScroll}
              >
                {evidenceList.map((item) => (
                  <EvidenceThumbnail
                    key={item.id}
                    item={item}
                    size="md"
                    onRemove={() => handleRemoveEvidence(item.id)}
                  />
                ))}
              </ScrollView>
            ) : (
              <View style={styles.emptyEvidenceDropzone}>
                <Upload size={28} color="#E83F5D" style={{ marginBottom: 6 }} />
                <Text style={styles.dropzoneTitle}>
                  No evidence attached yet
                </Text>
                <Text style={styles.dropzoneSubtitle}>
                  Add photos or videos to expedite emergency verification
                </Text>
              </View>
            )}
          </View>

          {/* ── Anonymous Toggle ── */}
          <View style={styles.anonymousCard}>
            <View style={styles.anonymousIcon}>
              <EyeOff size={22} color="#E83F5D" />
            </View>
            <View style={styles.anonymousTexts}>
              <Text style={styles.anonymousTitle}>Report Anonymously</Text>
              <Text style={styles.anonymousSubtitle}>
                Hide your identity from community members and responders
              </Text>
            </View>
            <Switch
              value={isAnonymous}
              onValueChange={setIsAnonymous}
              trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
              thumbColor={isAnonymous ? colors.surface : "#94A3B8"}
            />
          </View>

          {/* ── Submit ── */}
          <View style={styles.submitSection}>
            <AppButton
              label="Submit Incident Report"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              onPress={handleSubmit}
              style={styles.submitButton}
            />
          </View>
        </View>
      </ScreenContainer>
      <ReviewReportScreen
        visible={reviewVisible}
        category={selectedCategory}
        headline={headline}
        description={description}
        location={location}
        evidenceCount={evidenceList.length}
        isAnonymous={isAnonymous}
        loading={isSubmitting}
        onCancel={() => setReviewVisible(false)}
        onConfirm={handleConfirmSubmit}
      />
    </>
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
  screenHeaderTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    color: colors.primaryText,
  },
  headerSpacer: {
    height: 28,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },

  /* ─── Field layout ─── */
  fieldSection: {
    marginBottom: spacing.lg,
  },
  fieldLabel: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.primaryText,
    marginBottom: spacing.xs + 2,
    letterSpacing: 0.2,
  },

  /* ─── Category Dropdown ─── */
  dropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    minHeight: 58,
    paddingVertical: spacing.sm,
  },
  dropdownTriggerPressed: {
    borderColor: colors.primaryViolet,
    backgroundColor: "#F8F7FF",
  },
  dropdownTriggerInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  dropdownTriggerText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 15,
    color: colors.primaryText,
  },

  /* ─── Dropdown Modal Sheet ─── */
  dropdownBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10,15,25,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  dropdownSheet: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    width: "100%",
    maxWidth: 400,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  dropdownSheetTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    color: colors.primaryText,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.sm,
    borderRadius: 14,
    gap: spacing.md,
  },
  dropdownItemActive: {
    backgroundColor: "rgba(81, 67, 154, 0.07)",
  },
  dropdownItemPressed: {
    backgroundColor: "#F1F5F9",
  },
  dropdownItemIcon: {
    width: 32,
    alignItems: "center",
  },
  dropdownItemText: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 15,
    color: colors.primaryText,
  },
  dropdownItemTextActive: {
    color: colors.primaryViolet,
    fontWeight: "700",
  },

  /* ─── Inputs ─── */
  textInput: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    color: colors.primaryText,
    minHeight: 56,
  },
  textArea: {
    minHeight: 110,
    paddingTop: spacing.md,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    minHeight: 56,
  },
  locationIcon: {
    marginRight: spacing.sm,
  },
  locationInput: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    color: colors.primaryText,
    paddingVertical: spacing.sm + 4,
  },

  /* ─── Evidence ─── */
  evidenceHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs + 2,
  },
  evidenceCounterText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: colors.coral,
  },
  addMediaButtonsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  addMediaBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(232, 63, 93, 0.08)",
    borderWidth: 1.5,
    borderColor: "rgba(232, 63, 93, 0.3)",
    borderRadius: 18,
    paddingVertical: 12,
    gap: 6,
  },
  addMediaBtnPressed: {
    opacity: 0.75,
  },
  addMediaBtnText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.coral,
  },
  evidencePreviewScroll: {
    paddingVertical: spacing.xs,
  },
  emptyEvidenceDropzone: {
    backgroundColor: "#F8FAFC",
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderStyle: "dashed",
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  dropzoneTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 14,
    color: colors.primaryText,
  },
  dropzoneSubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    textAlign: "center",
    marginTop: 2,
  },

  /* ─── Anonymous Toggle ─── */
  anonymousCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  anonymousIcon: {
    marginRight: spacing.sm,
  },
  anonymousTexts: {
    flex: 1,
    marginRight: spacing.sm,
  },
  anonymousTitle: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 15,
    color: colors.primaryText,
  },
  anonymousSubtitle: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    lineHeight: 16,
    color: colors.secondaryText,
    marginTop: 2,
  },

  /* ─── Submit ─── */
  submitSection: {
    marginBottom: spacing.xl,
  },
  submitButton: {
    borderRadius: 30,
    minHeight: 56,
  },
});

export default UploadReportScreen;
