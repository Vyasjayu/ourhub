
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

type HeaderProps = {
  language?: "en" | "hi";
  onNotificationsPress?: () => void;
};

const GOLD = "#DFAE45";
const BG = "#071424";
const BUTTON_BG = "#0B1421";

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

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as never);
    }
  };

  return (
    <View style={styles.container}>
      {/* Ambient gold glow */}
      <View
        pointerEvents="none"
        style={styles.ambientGlow}
      />

      {/* Main header row */}
      <View style={styles.headerRow}>
        {/* Back button */}
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={6}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <ArrowLeft
            size={21}
            color={GOLD}
            strokeWidth={2.2}
          />
        </Pressable>

        {/* Center branding */}
        <View
          pointerEvents="none"
          style={styles.centerBrand}
        >
          <View style={styles.brandRow}>
            <View style={styles.brandLineLeft} />

            <Text style={styles.brandText}>OURHUB</Text>

            <View style={styles.brandLineRight} />
          </View>

          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={styles.title}
          >
            {title}
          </Text>

          <View style={styles.accentRow}>
            <View style={styles.accentLine} />

            <Sparkles
              size={10}
              color={GOLD}
              strokeWidth={2}
            />

            <View style={styles.accentLine} />
          </View>
        </View>

        {/* Notification button */}
        <Pressable
          onPress={onNotificationsPress}
          accessibilityRole="button"
          accessibilityLabel={notificationLabel}
          hitSlop={6}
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

          {/* Notification indicator */}
          <View style={styles.notificationOuter}>
            <View style={styles.notificationDot} />
          </View>
        </Pressable>
      </View>

      {/* Bottom premium divider */}
      <View style={styles.bottomDivider}>
        <View style={styles.dividerLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: "transparent",
  },

  ambientGlow: {
    position: "absolute",
    top: -75,
    alignSelf: "center",
    width: 220,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.075)",
  },

  headerRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 3,
    paddingVertical: 3,
  },

  iconButton: {
    width: 44,
    height: 44,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.20)",
    backgroundColor: BUTTON_BG,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.20,
    shadowRadius: 10,
    elevation: 3,
  },

  buttonPressed: {
    backgroundColor: "#243044",
    borderColor: GOLD,
    transform: [{ scale: 0.94 }],
  },

  centerBrand: {
    position: "absolute",
    left: 52,
    right: 52,
    top: 3,
    bottom: 3,
    alignItems: "center",
    justifyContent: "center",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  brandLineLeft: {
    width: 15,
    height: 1,
    backgroundColor: "rgba(223,174,69,0.50)",
  },

  brandLineRight: {
    width: 15,
    height: 1,
    backgroundColor: "rgba(223,174,69,0.50)",
  },

  brandText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 3,
  },

  title: {
    maxWidth: "100%",
    marginTop: 4,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.3,
    textAlign: "center",
  },

  accentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginTop: 5,
  },

  accentLine: {
    width: 20,
    height: 1,
    backgroundColor: GOLD,
    opacity: 0.75,
  },

  notificationOuter: {
    position: "absolute",
    right: 8,
    top: 7,
    width: 10,
    height: 10,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: BUTTON_BG,
  },

  notificationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F04452",
  },

  bottomDivider: {
    marginTop: 7,
    alignItems: "center",
  },

  dividerLine: {
    width: "100%",
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.09)",
  },
});
