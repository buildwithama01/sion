import { Bell, FileText, Home, User } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Animated,
  Keyboard,
  LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { urbanistFontFamily } from "../../constants/typography";
import { MainTab } from "../../navigation/types";

const tabs = [
  { key: "home", label: "Home", Icon: Home },
  { key: "reports", label: "Reports", Icon: FileText },
  { key: "alerts", label: "Alerts", Icon: Bell },
  { key: "user", label: "User", Icon: User },
] as const;

interface BottomTabBarProps {
  activeTab: MainTab;
  onTabPress: (tab: MainTab) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onTabPress,
}) => {
  const [barWidth, setBarWidth] = useState(0);
  const [activePosition] = useState(() => new Animated.Value(0));
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const activeIndex = tabs.findIndex((tab) => tab.key === activeTab);
  const slotWidth = barWidth / tabs.length;

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, () => setIsKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setIsKeyboardVisible(false));

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    Animated.spring(activePosition, {
      toValue: activeIndex,
      damping: 20,
      stiffness: 190,
      useNativeDriver: true,
    }).start();
  }, [activeIndex, activePosition]);

  if (isKeyboardVisible) {
    return null;
  }

  const handleLayout = (event: LayoutChangeEvent) => {
    setBarWidth(event.nativeEvent.layout.width);
  };

  const translateX = activePosition.interpolate({
    inputRange: tabs.map((_, index) => index),
    outputRange: tabs.map((_, index) => index * slotWidth),
  });

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
      <View style={styles.bar}>
        <View onLayout={handleLayout} style={styles.tabRow}>
          {barWidth > 0 && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.activeIndicator,
                {
                  width: slotWidth,
                  transform: [{ translateX }],
                },
              ]}
            />
          )}
          {tabs.map(({ key, label, Icon }) => {
            const isActive = activeTab === key;
            return (
              <Pressable
                key={key}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={label}
                onPress={() => onTabPress(key)}
                style={styles.tab}
              >
                <Icon
                  size={19}
                  color={isActive ? colors.surface : colors.secondaryText}
                  strokeWidth={isActive ? 2.4 : 2}
                />
                {isActive && (
                  <Text numberOfLines={1} style={styles.activeLabel}>
                    {label}
                  </Text>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.surface,
  },
  bar: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xs,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  tabRow: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  activeIndicator: {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: 0,
    borderRadius: 30,
    backgroundColor: "#51439A",
  },
  tab: {
    flex: 1,
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    zIndex: 1,
  },
  activeLabel: {
    flexShrink: 1,
    color: colors.surface,
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    fontWeight: "700",
  },
});

export default BottomTabBar;
