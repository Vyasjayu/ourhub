
import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  House,
  LayoutGrid,
  CalendarDays,
  Headset,
} from "lucide-react-native";

const COLORS = {
  primary: "#5422D9",
  primaryLight: "#6D3BEA",
  inactive: "#15153D",
  background: "#FFFFFF",
  border: "#EAE6F5",
};

function TabIcon({
  Icon,
  focused,
}: {
  Icon: any;
  focused: boolean;
}) {
  return (
    <View style={styles.iconWrapper}>
      {focused && <View style={styles.activeLine} />}

      <Icon
        size={24}
        color={focused ? COLORS.primary : COLORS.inactive}
        strokeWidth={focused ? 2.6 : 2}
      />
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,

          height: 65 + insets.bottom,
          paddingTop: 7,
          paddingBottom: Math.max(insets.bottom, 7),

          backgroundColor: COLORS.background,

          borderTopWidth: 1,
          borderTopColor: COLORS.border,

          elevation: 12,

          shadowColor: "#302060",
          shadowOffset: {
            width: 0,
            height: -3,
          },
          shadowOpacity: 0.08,
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 2,
        },

        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarHideOnKeyboard: true,
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={House} focused={focused} />
          ),
        }}
      />

      {/* SERVICES */}
      <Tabs.Screen
        name="services"
        options={{
          title: "Services",
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={LayoutGrid} focused={focused} />
          ),
        }}
      />

      {/* BOOK */}
      <Tabs.Screen
        name="book"
        options={{
          title: "Book",
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={CalendarDays} focused={focused} />
          ),
        }}
      />

      {/* HELP */}
      <Tabs.Screen
        name="help"
        options={{
          title: "Help",
          tabBarIcon: ({ focused }) => (
            <TabIcon Icon={Headset} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    width: 48,
    height: 37,
    justifyContent: "center",
    alignItems: "center",
  },

  activeLine: {
    position: "absolute",
    top: -7,
    width: 34,
    height: 3,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
});
