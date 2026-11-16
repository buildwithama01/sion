import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import ProfileSettingsLayout from "../../components/profile/ProfileSettingsLayout";
import SettingsToggle from "../../components/profile/SettingsToggle";
import { borderRadius } from "../../constants/spacing";

interface AccessibilitySettingsScreenProps {
  onBack: () => void;
}

const AccessibilitySettingsScreen: React.FC<
  AccessibilitySettingsScreenProps
> = ({ onBack }) => {
  const [highContrast, setHighContrast] = useState(false);
  const [largerText, setLargerText] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  return (
    <ProfileSettingsLayout
      title="Accessibility Settings"
      subtitle="Adjust the interface to suit your needs."
      onBack={onBack}
    >
      <View style={styles.group}>
        <SettingsToggle
          label="High contrast"
          description="Increase contrast between text and surfaces"
          value={highContrast}
          onValueChange={setHighContrast}
        />
        <SettingsToggle
          label="Larger text"
          description="Use larger text throughout the app"
          value={largerText}
          onValueChange={setLargerText}
        />
        <SettingsToggle
          label="Reduce motion"
          description="Reduce animated transitions and movement"
          value={reduceMotion}
          onValueChange={setReduceMotion}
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

export default AccessibilitySettingsScreen;
