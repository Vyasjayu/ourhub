
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";

import { useRouter } from "expo-router";

import {
  ArrowLeft,
  Bell,
  Sparkles,
} from "lucide-react-native";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const GOLD = "#C28B2C";
const GOLD_LIGHT = "#F8F1E4";
const DARK = "#172033";
const MUTED = "#64748B";
const WHITE = "#FFFFFF";
const BORDER = "#E8EDF3";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type HeaderProps = {
  language?: "en" | "hi";
  onNotificationsPress?: () => void;
};

// --------------------------------------------------
// HEADER COMPONENT
// --------------------------------------------------

export default function Header({
  language = "en",
  onNotificationsPress,
}: HeaderProps) {
  const router = useRouter();

  const isHindi = language === "hi";

  const title = isHindi ? "पूजा बुकिंग" : "Pooja Booking";
  const backLabel = isHindi ? "वापस जाएँ" : "Go back";
  const notificationLabel = isHindi
    ? "सूचनाएँ"
    : "Notifications";

  // ------------------------------------------------
  // NAVIGATION
  // ------------------------------------------------

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as never);
    }
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Subtle background decoration */}
      <View
        pointerEvents="none"
        style={styles.ambientGlow}
      />

      {/* Header */}
      <View style={styles.headerRow}>

        {/* Back Button */}
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={8}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <ArrowLeft
            size={21}
            color={DARK}
            strokeWidth={2.2}
          />
        </Pressable>

        {/* Center Branding */}
        <View
          pointerEvents="none"
          style={styles.centerBrand}
        >
          {/* Brand */}
          <View style={styles.brandRow}>
            <View style={styles.brandLine} />

            <Text style={styles.brandText}>
              OURHUB
            </Text>

            <View style={styles.brandLine} />
          </View>

          {/* Page Title */}
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={styles.title}
          >
            {title}
          </Text>

          {/* Gold Accent */}
          <View style={styles.accentRow}>
            <View style={styles.accentLine} />

            <Sparkles
              size={11}
              color={GOLD}
              strokeWidth={2.2}
            />

            <View style={styles.accentLine} />
          </View>
        </View>

        {/* Notification Button */}
        <Pressable
          onPress={onNotificationsPress}
          accessibilityRole="button"
          accessibilityLabel={notificationLabel}
          hitSlop={8}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Bell
            size={20}
            color={GOLD}
            strokeWidth={2}
          />

          {/* Notification Indicator */}
          <View style={styles.notificationOuter}>
            <View style={styles.notificationDot} />
          </View>
        </Pressable>
      </View>

      {/* Premium Bottom Divider */}
      <View style={styles.bottomDivider}>
        <View style={styles.dividerLine} />
        <View style={styles.dividerAccent} />
      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: WHITE,
    paddingTop: 2,
  },

  ambientGlow: {
    position: "absolute",
    top: -95,
    alignSelf: "center",
    width: 230,
    height: 150,
    borderRadius: 120,
    backgroundColor: "rgba(194,139,44,0.055)",
  },

  // Header Row
  headerRow: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    paddingVertical: 4,
  },

  // Icon Buttons
  iconButton: {
    width: 44,
    height: 44,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: WHITE,

    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.07,
    shadowRadius: 7,
    elevation: 2,
  },

  buttonPressed: {
    backgroundColor: GOLD_LIGHT,
    borderColor: GOLD,
    transform: [{ scale: 0.94 }],
  },

  // Center Branding
  centerBrand: {
    position: "absolute",
    left: 54,
    right: 54,
    top: 3,
    bottom: 3,
    alignItems: "center",
    justifyContent: "center",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  brandLine: {
    width: 17,
    height: 1,
    backgroundColor: "rgba(194,139,44,0.55)",
  },

  brandText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 3.2,
  },

  // Page Title
  title: {
    maxWidth: "100%",
    marginTop: 3,
    color: DARK,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.4,
    textAlign: "center",
  },

  // Decorative Accent
  accentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 4,
  },

  accentLine: {
    width: 22,
    height: 1,
    backgroundColor: GOLD,
    opacity: 0.65,
  },

  // Notification Dot
  notificationOuter: {
    position: "absolute",
    right: 7,
    top: 6,
    width: 12,
    height: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: WHITE,
  },

  notificationDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#E5484D",
    borderWidth: 0.5,
    borderColor: WHITE,
  },

  // Bottom Divider
  bottomDivider: {
    position: "relative",
    marginTop: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  dividerLine: {
    width: "100%",
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E9E2D5",
  },

  dividerAccent: {
    position: "absolute",
    width: 48,
    height: 2,
    borderRadius: 2,
    backgroundColor: GOLD,
  },
});
