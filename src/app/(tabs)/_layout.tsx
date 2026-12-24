
import React from "react";

import {
  View,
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

// --------------------------------------------------
// PREMIUM WHITE + GOLD COLORS
// --------------------------------------------------

const COLORS = {
  background: "#F6F7FB",
  surface: "#FFFFFF",
  surfaceLight: "#FBF8F0",

  primary: "#B88722",
  goldLight: "#D4A63C",

  inactive: "#8994A5",

  border: "#E8EAF0",

  activeBg: "#FBF5E7",

  white: "#FFFFFF",
  text: "#263449",
};

// --------------------------------------------------
// TAB ICON
// --------------------------------------------------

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
          colors={["#FFF8E8", "#F8EBCB"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activeIconGradient}
        >
          <Icon
            size={22}
            color={COLORS.primary}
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

// --------------------------------------------------
// BOTTOM NAVIGATION
// --------------------------------------------------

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
      // initialRouteName="index"
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        // TAB BAR STYLE

        tabBarStyle: {
          height: 68 + insets.bottom,

          paddingTop: 7,
          paddingBottom: Math.max(insets.bottom, 8),

          backgroundColor: COLORS.surface,

          borderTopWidth: 1,
          borderTopColor: COLORS.border,

          elevation: 12,

          shadowColor: "#253858",

          shadowOffset: {
            width: 0,
            height: -4,
          },

          shadowOpacity: 0.08,
          shadowRadius: 12,

          position: "absolute",

          ...(Platform.OS === "android" && {
            elevation: 12,
          }),
        },

        // LABEL STYLE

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

        // WHITE BACKGROUND WITH SUBTLE TOP SHADE

        tabBarBackground: () => (
          <View style={styles.tabBackground}>
            <LinearGradient
              colors={[
                "#FFFFFF",
                "#FFFFFF",
                "#FBFCFE",
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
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
            <TabIcon
              Icon={House}
              focused={focused}
            />
          ),
        }}
      />

      {/* SERVICES */}

      <Tabs.Screen
        name="services"
        options={{
          title: labels.services,

          tabBarIcon: ({ focused }) => (
            <TabIcon
              Icon={LayoutGrid}
              focused={focused}
            />
          ),
        }}
      />

      {/* BOOKINGS */}

      <Tabs.Screen
        name="book"
        options={{
          title: labels.book,

          tabBarIcon: ({ focused }) => (
            <TabIcon
              Icon={CalendarDays}
              focused={focused}
            />
          ),
        }}
      />

      {/* HELP */}

      <Tabs.Screen
        name="help"
        options={{
          title: labels.help,

          tabBarIcon: ({ focused }) => (
            <TabIcon
              Icon={Headset}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  tabBackground: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },

  topHighlight: {
    height: 1,
    backgroundColor: "#F0E5CD",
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
    borderColor: "#F0E1BD",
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
