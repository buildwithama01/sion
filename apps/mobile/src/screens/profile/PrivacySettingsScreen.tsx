import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import ProfileSettingsLayout from "../../components/profile/ProfileSettingsLayout";
import SettingsToggle from "../../components/profile/SettingsToggle";
import { borderRadius } from "../../constants/spacing";

interface PrivacySettingsScreenProps {
  onBack: () => void;
}

const PrivacySettingsScreen: React.FC<PrivacySettingsScreenProps> = ({
  onBack,
}) => {
  const [anonymousReports, setAnonymousReports] = useState(false);
  const [preciseLocation, setPreciseLocation] = useState(true);

  return (
    <ProfileSettingsLayout
      title="Privacy Settings"
      subtitle="Control the information included with your activity."
      onBack={onBack}
    >
      <View style={styles.group}>
        <SettingsToggle
          label="Anonymous reports"
          description="Hide your name from public report details"
          value={anonymousReports}
          onValueChange={setAnonymousReports}
        />
        <SettingsToggle
          label="Precise location"
          description="Use your exact location when submitting a report"
          value={preciseLocation}
          onValueChange={setPreciseLocation}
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

export default PrivacySettingsScreen;
