
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  BackHandler,
} from "react-native";
import { router } from "expo-router";
import {
  ArrowLeft,
  Bell,
  Sparkles,
} from "lucide-react-native";

export default function Header() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as any);
    }
  };

  const handleNotifications = () => {
    // Connect your notifications screen here.
  };

  return (
    <View style={styles.header}>
      {/* Ambient Gold Glow */}
      <View pointerEvents="none" style={styles.ambientGlow} />

      {/* Header Row */}
      <View style={styles.row}>
        {/* Back Button */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={handleBack}
          style={({ pressed }) => [
            styles.sideButton,
            pressed && styles.pressed,
          ]}
        >
          <ArrowLeft
            size={21}
            color="#E7B94F"
            strokeWidth={2}
          />
        </Pressable>

        {/* Center Brand */}
        <View pointerEvents="none" style={styles.brandContainer}>
          <View style={styles.brandRow}>
            <Sparkles
              size={13}
              color="#DFAE45"
              strokeWidth={1.8}
            />

            <Text style={styles.brandText}>OurHub</Text>

            <Sparkles
              size={13}
              color="#DFAE45"
              strokeWidth={1.8}
            />
          </View>

          <Text style={styles.brandSubtitle}>
            RELIGIOUS SERVICES
          </Text>
        </View>

        {/* Notification Button */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          onPress={handleNotifications}
          style={({ pressed }) => [
            styles.sideButton,
            pressed && styles.pressed,
          ]}
        >
          <Bell
            size={20}
            color="#E2E8F0"
            strokeWidth={1.8}
          />

          <View style={styles.notificationDot} />
        </Pressable>
      </View>

      {/* Divider */}
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "relative",
    zIndex: 30,
    overflow: "hidden",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 10 : 14,
    paddingBottom: 11,
    backgroundColor: "#071321",
  },

  ambientGlow: {
    position: "absolute",
    top: -28,
    left: "50%",
    width: 210,
    height: 100,
    marginLeft: -105,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  row: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
  },

  sideButton: {
    width: 42,
    height: 42,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
    backgroundColor: "rgba(255,255,255,0.04)",
    position: "relative",
  },

  brandContainer: {
    position: "absolute",
    left: 50,
    right: 50,
    top: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  brandText: {
    color: "#E7B94F",
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 30,
    letterSpacing: -1.2,
  },

  brandSubtitle: {
    marginTop: 3,
    color: "#94A3B8",
    fontSize: 7,
    fontWeight: "700",
    letterSpacing: 1.5,
    textAlign: "center",
  },

  notificationDot: {
    position: "absolute",
    right: 8,
    top: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E7B94F",
    borderWidth: 2,
    borderColor: "#071321",
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },

  divider: {
    height: 1,
    width: "100%",
    marginTop: 11,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
});
