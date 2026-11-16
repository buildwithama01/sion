import {
  Bell,
  ChevronRight,
  EyeOff,
  HelpCircle,
  Info,
  LogOut,
  Pencil,
  Phone,
  SlidersHorizontal,
  User,
  X,
  Watch,
  Bluetooth,
  ShieldAlert,
  Sliders,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Animated,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface ProfileScreenProps {
  userName?: string;
  userEmail?: string;
  avatarUrl?: string;
  onEditProfile?: () => void;
  onNavigateToReports?: () => void;
  onNavigateToAlerts?: () => void;
  onNavigateToNotifications?: () => void;
  onNavigateToEmergencyContacts?: () => void;
  onNavigateToPrivacySettings?: () => void;
  onNavigateToAccessibilitySettings?: () => void;
  onNavigateToHelpSupport?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToSafeBandOverview?: () => void;
  onNavigateToPairSafeBand?: () => void;
  onNavigateToDeviceSettings?: () => void;
  onNavigateToSOSSettings?: () => void;
  onLogout?: () => void;
}

interface ProfileMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onPress?: () => void;
  destructive?: boolean;
}

interface ProfileSection {
  title: string;
  items: ProfileMenuItem[];
}

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80";

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName = "David McAnthony",
  userEmail = "davidmcanthony@gmail.com",
  avatarUrl = DEFAULT_AVATAR,
  onEditProfile,
  onNavigateToReports,
  onNavigateToAlerts,
  onNavigateToNotifications,
  onNavigateToEmergencyContacts,
  onNavigateToPrivacySettings,
  onNavigateToAccessibilitySettings,
  onNavigateToHelpSupport,
  onNavigateToAbout,
  onNavigateToSafeBandOverview,
  onNavigateToPairSafeBand,
  onNavigateToDeviceSettings,
  onNavigateToSOSSettings,
  onLogout,
}) => {
  const { height } = useWindowDimensions();
  const [name, setName] = useState(userName);
  const email = userEmail;
  const [phone, setPhone] = useState("+234 812 345 6789");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editPhone, setEditPhone] = useState(phone);
  const [avatarLoadError, setAvatarLoadError] = useState(false);

  // Animated values for bottom sheet pop-up overlay
  const sheetHeight = height * 0.46;
  const [slideAnim] = useState(() => new Animated.Value(sheetHeight));
  const [fadeAnim] = useState(() => new Animated.Value(0));

  const handleSaveProfile = () => {
    setName(editName.trim() || name);
    setPhone(editPhone.trim() || phone);
    setIsEditModalOpen(false);
  };

  const handleOpenLogout = () => {
    setIsLogoutModalOpen(true);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        damping: 24,
        stiffness: 240,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleCloseLogout = (onFinished?: () => void) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: sheetHeight,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsLogoutModalOpen(false);
      onFinished?.();
    });
  };

  const handleConfirmLogout = () => {
    handleCloseLogout(() => {
      onLogout?.();
    });
  };

  // Profile settings and account actions
  const sections: ProfileSection[] = [
    {
      title: "Settings",
      items: [
        {
          id: "safeband_overview",
          label: "SafeBand Overview",
          icon: <Watch size={20} color="#E83F5D" />,
          onPress: onNavigateToSafeBandOverview,
        },
        {
          id: "pair_safeband",
          label: "Pair SafeBand",
          icon: <Bluetooth size={20} color="#E83F5D" />,
          onPress: onNavigateToPairSafeBand,
        },
        {
          id: "device_settings",
          label: "Device Settings",
          icon: <Sliders size={20} color="#E83F5D" />,
          onPress: onNavigateToDeviceSettings,
        },
        {
          id: "sos_settings",
          label: "SOS Settings",
          icon: <ShieldAlert size={20} color="#E83F5D" />,
          onPress: onNavigateToSOSSettings,
        },
        {
          id: "emergency_contacts",
          label: "Emergency Contacts",
          icon: <Phone size={20} color="#E83F5D" />,
          onPress: onNavigateToEmergencyContacts,
        },
        {
          id: "notifications",
          label: "Notification Settings",
          icon: <Bell size={20} color="#E83F5D" />,
          onPress: onNavigateToNotifications,
        },
        {
          id: "privacy_settings",
          label: "Privacy Settings",
          icon: <EyeOff size={20} color="#E83F5D" />,
          onPress: onNavigateToPrivacySettings,
        },
        {
          id: "accessibility_settings",
          label: "Accessibility Settings",
          icon: <SlidersHorizontal size={20} color="#E83F5D" />,
          onPress: onNavigateToAccessibilitySettings,
        },
        {
          id: "help_support",
          label: "Help & Support",
          icon: <HelpCircle size={20} color="#E83F5D" />,
          onPress: onNavigateToHelpSupport,
        },
        {
          id: "about_sion",
          label: "About SION",
          icon: <Info size={20} color="#E83F5D" />,
          onPress: onNavigateToAbout,
        },
        {
          id: "logout",
          label: "Log Out",
          icon: <LogOut size={20} color="#E83F5D" />,
          onPress: handleOpenLogout,
          destructive: true,
        },
      ],
    },
  ];

  return (
    <View style={styles.root}>
      <ScreenContainer
        backgroundColor={colors.background}
        statusBarStyle="dark"
        scrollable
        edges={["top", "left", "right"]}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {/* Top Profile Card */}
          <View style={styles.profileCard}>
            {/* Avatar */}
            <View style={styles.avatarWrapper}>
              {!avatarLoadError ? (
                <Image
                  source={{ uri: avatarUrl }}
                  style={styles.avatarImage}
                  onError={() => setAvatarLoadError(true)}
                />
              ) : (
                <View style={styles.avatarFallback}>
                  <User size={36} color="#FFFFFF" />
                </View>
              )}
            </View>

            {/* User Details & Edit Profile Button */}
            <View style={styles.profileInfo}>
              <Text style={styles.profileName} numberOfLines={1}>
                {name}
              </Text>
              <Text style={styles.profileEmail} numberOfLines={1}>
                {email}
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Edit Profile"
                onPress={() => {
                  setEditName(name);
                  setEditPhone(phone);
                  setIsEditModalOpen(true);
                  onEditProfile?.();
                }}
                style={({ pressed }) => [
                  styles.editPillButton,
                  pressed && styles.editPillButtonPressed,
                ]}
              >
                <Text style={styles.editPillText}>Edit Profile</Text>
                <Pencil size={11} color="#FFFFFF" strokeWidth={2.6} />
              </Pressable>
            </View>
          </View>

          {/* Grouped Section Cards */}
          {sections.map((section) => (
            <View key={section.title} style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>{section.title}</Text>

              <View style={styles.cardGroup}>
                {section.items.map((item, index) => {
                  const isLast = index === section.items.length - 1;
                  return (
                    <Pressable
                      key={item.id}
                      accessibilityRole="button"
                      accessibilityLabel={item.label}
                      onPress={item.onPress}
                      style={({ pressed }) => [
                        styles.rowItem,
                        !isLast && styles.rowItemBorder,
                        pressed && styles.rowItemPressed,
                      ]}
                    >
                      {/* Leading Filled Icon */}
                      <View style={styles.iconCell}>{item.icon}</View>

                      {/* Row Label */}
                      <Text
                        style={[
                          styles.rowLabel,
                          item.destructive && styles.rowLabelDestructive,
                        ]}
                        numberOfLines={1}
                      >
                        {item.label}
                      </Text>

                      {/* Right Chevron */}
                      <ChevronRight
                        size={18}
                        color={item.destructive ? "#E83F5D" : "#94A3B8"}
                        strokeWidth={2.2}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}

          {/* Version Footer */}
          <View style={styles.versionFooter}>
            <Text style={styles.versionText}>
              SION Civic Emergency App • v1.0.0
            </Text>
          </View>
        </View>

        {/* Edit Profile Modal */}
        <Modal
          visible={isEditModalOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setIsEditModalOpen(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Edit Profile</Text>
                <Pressable
                  onPress={() => setIsEditModalOpen(false)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={styles.modalCloseBtn}
                >
                  <X size={18} color={colors.primaryText} />
                </Pressable>
              </View>

              <View style={styles.modalForm}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Your full name"
                  placeholderTextColor="#94A3B8"
                />

                <Text style={styles.inputLabel}>Emergency Phone</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editPhone}
                  onChangeText={setEditPhone}
                  placeholder="Your phone number"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                />

                <View style={styles.modalButtonsRow}>
                  <AppButton
                    label="Save Changes"
                    variant="primary"
                    size="md"
                    onPress={handleSaveProfile}
                    style={styles.saveBtn}
                  />
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </ScreenContainer>

      <Modal
        visible={isLogoutModalOpen}
        transparent
        animationType="none"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={() => handleCloseLogout()}
      >
        <View style={styles.overlayRoot}>
          {/* Backdrop */}
          <Animated.View
            style={[
              styles.overlayBackdrop,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => handleCloseLogout()}
            />
          </Animated.View>

          {/* Animated Sheet popping from below */}
          <Animated.View
            style={[
              styles.logoutSheet,
              {
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Top Drag Handle */}
            <View style={styles.sheetHandle} />

            {/* Logout Icon Bubble */}
            <View style={styles.logoutIconBubble}>
              <LogOut size={28} color="#E83F5D" strokeWidth={2.4} />
            </View>

            {/* Content */}
            <Text style={styles.logoutTitle}>Log Out</Text>
            <Text style={styles.logoutDescription}>
              Are you sure you want to log out of your account?
            </Text>

            {/* Actions */}
            <View style={styles.logoutActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Confirm Log Out"
                onPress={handleConfirmLogout}
                style={({ pressed }) => [
                  styles.logoutConfirmBtn,
                  pressed && styles.logoutConfirmBtnPressed,
                ]}
              >
                <Text style={styles.logoutConfirmText}>Yes, Log Out</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancel"
                onPress={() => handleCloseLogout()}
                style={({ pressed }) => [
                  styles.logoutCancelBtn,
                  pressed && styles.logoutCancelBtnPressed,
                ]}
              >
                <Text style={styles.logoutCancelText}>Cancel</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: "relative",
  },
  scrollContent: {
    paddingBottom: spacing.xxl + 20,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },

  /* Top Profile Hero Card */
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.xs,
  },
  avatarWrapper: {
    width: 76,
    height: 76,
    borderRadius: 38,
    overflow: "hidden",
    backgroundColor: "#F1F5F9",
    marginRight: spacing.md + 2,
    borderWidth: 2,
    borderColor: "#F8FAFC",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarFallback: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.primaryViolet,
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
    justifyContent: "center",
  },
  profileName: {
    fontFamily: fontFamilies.bold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.primaryText,
    letterSpacing: -0.2,
  },
  profileEmail: {
    fontFamily: urbanistFontFamily,
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 2,
    marginBottom: 8,
  },
  editPillButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.primaryViolet,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 5,
  },
  editPillButtonPressed: {
    opacity: 0.88,
  },
  editPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },

  /* Section Groups */
  sectionContainer: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.sm,
    marginLeft: 4,
    letterSpacing: -0.2,
  },
  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: "hidden",
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    paddingHorizontal: 18,
  },
  rowItemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#F1F5F9",
  },
  rowItemPressed: {
    backgroundColor: "#F8FAFC",
  },
  iconCell: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  rowLabel: {
    flex: 1,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    fontWeight: "600",
    color: colors.primaryText,
    letterSpacing: 0.1,
  },
  rowLabelDestructive: {
    color: "#E83F5D",
    fontWeight: "700",
  },

  /* Footer */
  versionFooter: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
  },
  versionText: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: "#94A3B8",
  },

  /* Edit Modal */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 15, 25, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  modalForm: {
    gap: spacing.sm,
  },
  inputLabel: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 13,
    color: colors.primaryText,
    marginTop: 4,
  },
  modalInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    color: colors.primaryText,
  },
  modalButtonsRow: {
    marginTop: spacing.md,
  },
  saveBtn: {
    borderRadius: 24,
  },

  /* ─── Logout Bottom Sheet Overlay ─── */
  overlayRoot: {
    ...StyleSheet.absoluteFill,
    zIndex: 999,
    elevation: 20,
    justifyContent: "flex-end",
  },
  overlayBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(10, 15, 25, 0.65)",
  },
  logoutSheet: {
    width: "100%",
    backgroundColor: colors.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 25,
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "#CBD5E1",
    marginBottom: spacing.lg,
  },
  logoutIconBubble: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "rgba(232, 63, 93, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  logoutTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primaryText,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  logoutDescription: {
    fontFamily: urbanistFontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.secondaryText,
    textAlign: "center",
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.xs,
  },
  logoutActions: {
    width: "100%",
    gap: spacing.sm,
  },
  logoutConfirmBtn: {
    width: "100%",
    minHeight: 56,
    borderRadius: 30,
    backgroundColor: colors.coral,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutConfirmBtnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  logoutConfirmText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  logoutCancelBtn: {
    width: "100%",
    minHeight: 56,
    borderRadius: 30,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutCancelBtnPressed: {
    backgroundColor: "#E2E8F0",
  },
  logoutCancelText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 16,
    color: colors.primaryText,
    letterSpacing: 0.3,
  },
});

export default ProfileScreen;
