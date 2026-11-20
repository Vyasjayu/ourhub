
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";

import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { useLanguage } from "@/context/LanguageContext";

import {
  House,
  LayoutGrid,
  CalendarDays,
  Headset,
} from "lucide-react-native";

const COLORS = {
  background: "#071321",
  surface: "#0D1B2B",
  surfaceLight: "#142438",
  primary: "#F4C542",
  goldLight: "#FFD96A",
  inactive: "#8291A4",
  border: "#1B2A3A",
  activeBg: "rgba(244,197,66,0.12)",
  white: "#F7F9FC",
};

function TabIcon({
  Icon,
  focused,
}: {
  Icon: React.ElementType;
  focused: boolean;
}) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.activeIconContainer,
      ]}
    >
      {focused ? (
        <LinearGradient
          colors={["#3A321B", "#252719"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activeIconGradient}
        >
          <Icon
            size={22}
            color={COLORS.goldLight}
            strokeWidth={2.5}
          />
        </LinearGradient>
      ) : (
        <Icon
          size={22}
          color={COLORS.inactive}
          strokeWidth={1.9}
        />
      )}

      {focused && <View style={styles.iconDot} />}
    </View>
  );
}

export default function BottomNavigation() {
  const insets = useSafeAreaInsets();
  const { language } = useLanguage();

  const isHindi = language === "hi";

  const labels = {
    home: isHindi ? "होम" : "Home",
    services: isHindi ? "सेवाएं" : "Services",
    book: isHindi ? "बुकिंग" : "Book",
    help: isHindi ? "सहायता" : "Help",
  };

  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: {
          height: 68 + insets.bottom,

          paddingTop: 7,
          paddingBottom: Math.max(insets.bottom, 8),

          backgroundColor: COLORS.background,

          borderTopWidth: 1,
          borderTopColor: COLORS.border,

          elevation: 18,

          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: -5,
          },
          shadowOpacity: 0.28,
          shadowRadius: 14,

          position: "absolute",

          ...(Platform.OS === "android" && {
            elevation: 20,
          }),
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800",
          marginTop: 4,
          letterSpacing: 0.2,
        },

        tabBarItemStyle: {
          height: 58,
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarHideOnKeyboard: true,
        tabBarShowLabel: true,

        tabBarBackground: () => (
          <View style={styles.tabBackground}>
            <LinearGradient
              colors={["#0B1928", "#071321", "#050D17"]}
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.topHighlight} />
          </View>
        ),
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: labels.home,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={House} focused={focused} />
          ),
        }}
      />

      {/* SERVICES */}
      <Tabs.Screen
        name="services"
        options={{
          title: labels.services,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={LayoutGrid} focused={focused} />
          ),
        }}
      />

      {/* BOOKINGS */}
      <Tabs.Screen
        name="book"
        options={{
          title: labels.book,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={CalendarDays} focused={focused} />
          ),
        }}
      />

      {/* HELP */}
      <Tabs.Screen
        name="help"
        options={{
          title: labels.help,
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={Headset} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBackground: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  topHighlight: {
    height: 1,
    backgroundColor: "rgba(244,197,66,0.16)",
  },

  iconContainer: {
    width: 46,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 13,
    position: "relative",
  },

  activeIconContainer: {
    backgroundColor: COLORS.activeBg,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.22)",
  },

  activeIconGradient: {
    width: 44,
    height: 34,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  iconDot: {
    position: "absolute",
    bottom: -5,
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: COLORS.goldLight,
  },
});
