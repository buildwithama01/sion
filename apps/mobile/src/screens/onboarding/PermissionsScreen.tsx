import { Bell, Camera, MapPin } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

export interface PermissionsScreenProps {
  onAllowAll?: () => void;
  onSkip?: () => void;
}

export const PermissionsScreen: React.FC<PermissionsScreenProps> = ({
  onAllowAll,
  onSkip,
}) => {
  const { height } = useWindowDimensions();
  const slideAnim = useRef(new Animated.Value(height * 0.7)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [locationEnabled, setLocationEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        damping: 24,
        stiffness: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleContinue = () => {
    if (onAllowAll) {
      onAllowAll();
    }
  };

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: height * 0.7,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onSkip?.();
    });
  };

  const permissionsList = [
    {
      id: "location",
      title: "Location Services",
      description: "Pin incident coordinates & receive local alerts",
      icon: <MapPin size={22} color={colors.primaryViolet} />,
      iconBg: "rgba(81, 67, 154, 0.1)",
      enabled: locationEnabled,
      toggle: () => setLocationEnabled((prev) => !prev),
    },
    {
      id: "notifications",
      title: "Push Notifications",
      description: "Receive emergency broadcasts & status updates",
      icon: <Bell size={22} color={colors.coral} />,
      iconBg: "rgba(232, 63, 93, 0.1)",
      enabled: notificationsEnabled,
      toggle: () => setNotificationsEnabled((prev) => !prev),
    },
    {
      id: "camera",
      title: "Camera & Media",
      description: "Attach photo/video evidence to emergency reports",
      icon: <Camera size={22} color={colors.warmOrange} />,
      iconBg: "rgba(240, 120, 60, 0.1)",
      enabled: cameraEnabled,
      toggle: () => setCameraEnabled((prev) => !prev),
    },
  ];

  return (
    <View style={styles.container}>
      {/* Blurry / Dimmed Overlay Backdrop */}
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={handleDismiss}
          accessibilityRole="button"
          accessibilityLabel="Dismiss permissions"
        />
      </Animated.View>

      {/* Bottom Sheet Sheet: Takes approx half of the screen */}
      <Animated.View
        style={[
          styles.bottomSheet,
          {
            maxHeight: height * 0.68,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Drag Handle Indicator */}
        <View style={styles.dragHandleContainer}>
          <View style={styles.dragHandle} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Enable Permissions</Text>
            <Text style={styles.subtitle}>
              SION uses these features to deliver verified emergency broadcasts
              and rapid local response.
            </Text>
          </View>

          {/* Permission items */}
          <View style={styles.permissionsContainer}>
            {permissionsList.map((item) => (
              <View key={item.id} style={styles.permissionItem}>
                <View
                  style={[styles.iconCircle, { backgroundColor: item.iconBg }]}
                >
                  {item.icon}
                </View>

                <View style={styles.permissionTexts}>
                  <Text style={styles.permissionTitle}>{item.title}</Text>
                  <Text style={styles.permissionDescription}>
                    {item.description}
                  </Text>
                </View>

                <Switch
                  value={item.enabled}
                  onValueChange={item.toggle}
                  trackColor={{
                    false: "#E2E8F0",
                    true: colors.primaryViolet,
                  }}
                  thumbColor={item.enabled ? colors.surface : "#94A3B8"}
                />
              </View>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <AppButton
              label="Allow & Continue"
              variant="primary"
              size="lg"
              onPress={handleContinue}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Maybe Later"
              onPress={handleDismiss}
              hitSlop={{ top: 12, bottom: 12, left: 20, right: 20 }}
              style={styles.maybeLaterAction}
            >
              <Text style={styles.maybeLaterText}>Maybe Later</Text>
            </Pressable>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(20, 43, 69, 0.58)",
  },
  bottomSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    width: "100%",
  },
  dragHandleContainer: {
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  dragHandle: {
    width: 44,
    height: 5,
    borderRadius: borderRadius.full,
    backgroundColor: "#CBD5E1",
  },
  sheetContent: {
    paddingBottom: spacing.md,
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  title: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primaryText,
    textAlign: "center",
    letterSpacing: 0.2,
  },
  subtitle: {
    fontFamily: fontFamilies.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.secondaryText,
    textAlign: "center",
    marginTop: spacing.xs,
  },
  permissionsContainer: {
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },
  permissionItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  permissionTexts: {
    flex: 1,
    marginRight: spacing.sm,
  },
  permissionTitle: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.primaryText,
  },
  permissionDescription: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.secondaryText,
    marginTop: 2,
  },
  actions: {
    marginTop: spacing.md,
    gap: spacing.sm,
    alignItems: "center",
  },
  maybeLaterAction: {
    paddingVertical: spacing.xs,
  },
  maybeLaterText: {
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    color: colors.secondaryText,
  },
});

export default PermissionsScreen;
