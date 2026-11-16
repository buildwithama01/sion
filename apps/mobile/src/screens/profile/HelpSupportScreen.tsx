import { ChevronDown, ChevronUp } from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ProfileSettingsLayout from "../../components/profile/ProfileSettingsLayout";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies } from "../../constants/typography";

interface HelpSupportScreenProps {
  onBack: () => void;
}

const helpItems = [
  {
    title: "How do I submit a report?",
    body: "Open the Reports tab or use Quick Report on Home, choose a category, add details, review the information, then confirm submission.",
  },
  {
    title: "How do I report an emergency?",
    body: "Use the emergency report action and provide the location and details responders need. Call your local emergency service if you are in immediate danger.",
  },
  {
    title: "Can I submit anonymously?",
    body: "Enable Anonymous reports in Privacy Settings before submitting a report.",
  },
];

const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ onBack }) => {
  const [openItem, setOpenItem] = useState<number | null>(0);

  return (
    <ProfileSettingsLayout
      title="Help & Support"
      subtitle="Answers to common questions about using SION."
      onBack={onBack}
    >
      <View style={styles.group}>
        {helpItems.map((item, index) => {
          const isOpen = openItem === index;
          return (
            <View key={item.title} style={styles.item}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                onPress={() => setOpenItem(isOpen ? null : index)}
                style={styles.question}
              >
                <Text style={styles.questionText}>{item.title}</Text>
                {isOpen ? (
                  <ChevronUp size={18} color={colors.secondaryText} />
                ) : (
                  <ChevronDown size={18} color={colors.secondaryText} />
                )}
              </Pressable>
              {isOpen ? <Text style={styles.answer}>{item.body}</Text> : null}
            </View>
          );
        })}
      </View>
    </ProfileSettingsLayout>
  );
};

const styles = StyleSheet.create({
  group: {
    overflow: "hidden",
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
  },
  item: {
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  question: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  questionText: {
    flex: 1,
    color: colors.primaryText,
    fontFamily: fontFamilies.semiBold,
    fontSize: 14,
  },
  answer: {
    color: colors.secondaryText,
    fontFamily: fontFamilies.regular,
    fontSize: 13,
    lineHeight: 19,
    paddingBottom: spacing.md,
  },
});

export default HelpSupportScreen;
