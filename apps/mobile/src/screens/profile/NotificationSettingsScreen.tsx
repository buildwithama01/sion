import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import ProfileSettingsLayout from "../../components/profile/ProfileSettingsLayout";
import SettingsToggle from "../../components/profile/SettingsToggle";
import { borderRadius } from "../../constants/spacing";

interface NotificationSettingsScreenProps {
  onBack: () => void;
}

const NotificationSettingsScreen: React.FC<NotificationSettingsScreenProps> = ({
  onBack,
}) => {
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);
  const [nearbyUpdates, setNearbyUpdates] = useState(true);
  const [reportUpdates, setReportUpdates] = useState(true);

  return (
    <ProfileSettingsLayout
      title="Notification Settings"
      subtitle="Choose which updates SION can send you."
      onBack={onBack}
    >
      <View style={styles.group}>
        <SettingsToggle
          label="Emergency alerts"
          description="Urgent safety broadcasts in your area"
          value={emergencyAlerts}
          onValueChange={setEmergencyAlerts}
        />
        <SettingsToggle
          label="Nearby updates"
          description="Reports and alerts close to your location"
          value={nearbyUpdates}
          onValueChange={setNearbyUpdates}
        />
        <SettingsToggle
          label="Report updates"
          description="Changes to reports you submitted"
          value={reportUpdates}
          onValueChange={setReportUpdates}
        />
      </View>
    </ProfileSettingsLayout>
  );
};

const styles = StyleSheet.create({
  group: {
    overflow: "hidden",
    borderRadius: borderRadius.lg,
  },
});

export default NotificationSettingsScreen;
