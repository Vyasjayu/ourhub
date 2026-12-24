
import React, { useState } from "react";

import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  Search,
  Sparkles,
} from "lucide-react-native";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const GOLD = "#C28B2C";
const DARK = "#172033";
const MUTED = "#64748B";
const WHITE = "#FFFFFF";
const BORDER = "#E8EDF3";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type SearchBarProps = {
  language?: "en" | "hi";
  onSearch?: (query: string) => void;
  onChangeText?: (query: string) => void;
  placeholder?: string;
};

// --------------------------------------------------
// SEARCH BAR
// --------------------------------------------------

export default function SearchBar({
  language = "en",
  onSearch,
  onChangeText,
  placeholder,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const isHindi = language === "hi";

  const searchPlaceholder =
    placeholder ??
    (isHindi
      ? "पूजा, मंदिर खोजें..."
      : "Search Pooja, Temple...");

  // ------------------------------------------------
  // HANDLERS
  // ------------------------------------------------

  const handleChangeText = (value: string) => {
    setQuery(value);
    onChangeText?.(value);
  };

  const handleSubmit = () => {
    onSearch?.(query.trim());
  };

  const clearSearch = () => {
    setQuery("");
    onChangeText?.("");
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <View style={styles.wrapper}>

      {/* Soft Gold Glow */}
      <View
        pointerEvents="none"
        style={[
          styles.glow,
          isFocused && styles.glowFocused,
        ]}
      />

      {/* Search Container */}
      <View
        style={[
          styles.container,
          isFocused && styles.containerFocused,
        ]}
      >

        {/* Search Icon */}
        <View
          style={[
            styles.searchIconBox,
            isFocused && styles.searchIconBoxFocused,
          ]}
        >
          <Search
            size={19}
            color={isFocused ? GOLD : MUTED}
            strokeWidth={2.2}
          />
        </View>

        {/* Search Input */}
        <TextInput
          value={query}
          onChangeText={handleChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSubmit}
          placeholder={searchPlaceholder}
          placeholderTextColor="#94A3B8"
          accessibilityLabel={
            isHindi
              ? "पूजा या मंदिर खोजें"
              : "Search Pooja or Temple"
          }
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          underlineColorAndroid="transparent"
          selectionColor={GOLD}
          style={styles.input}
        />

        {/* Clear Button / Sparkle */}
        {query.length > 0 ? (
          <Pressable
            onPress={clearSearch}
            accessibilityRole="button"
            accessibilityLabel={
              isHindi ? "खोज साफ करें" : "Clear search"
            }
            hitSlop={8}
            style={({ pressed }) => [
              styles.rightIconBox,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.clearIcon}>
              <View style={styles.clearLineOne} />
              <View style={styles.clearLineTwo} />
            </View>
          </Pressable>
        ) : (
          <View style={styles.rightIconBox}>
            <Sparkles
              size={17}
              color={GOLD}
              strokeWidth={1.9}
            />
          </View>
        )}

        {/* Bottom Gold Accent */}
        <View
          pointerEvents="none"
          style={[
            styles.bottomAccent,
            isFocused && styles.bottomAccentFocused,
          ]}
        />

      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    position: "relative",
  },

  // Soft background glow
  glow: {
    position: "absolute",
    top: -3,
    bottom: -3,
    left: 10,
    right: 10,
    borderRadius: 22,
    backgroundColor: "rgba(194,139,44,0.035)",
  },

  glowFocused: {
    backgroundColor: "rgba(194,139,44,0.09)",
  },

  // Main Search Box
  container: {
    height: 58,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",

    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,

    backgroundColor: WHITE,

    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },

  // Focused Search Box
  containerFocused: {
    borderColor: GOLD,
    backgroundColor: WHITE,

    shadowColor: GOLD,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },

  // Search Icon Container
  searchIconBox: {
    width: 40,
    height: 40,
    marginLeft: 9,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F0E7D6",
    backgroundColor: "#FBF8F2",
  },

  searchIconBoxFocused: {
    borderColor: "#E8D4AC",
    backgroundColor: "#F8F1E4",
  },

  // Input Text
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",

    paddingHorizontal: 12,
    paddingVertical: 0,

    color: DARK,
    fontSize: 14,
    fontWeight: "500",
  },

  // Right Icon
  rightIconBox: {
    width: 36,
    height: 36,
    marginRight: 9,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F1E8D8",
    backgroundColor: "#FCF9F3",
  },

  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.93 }],
  },

  // Clear Icon
  clearIcon: {
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  clearLineOne: {
    position: "absolute",
    width: 14,
    height: 1.8,
    borderRadius: 2,
    backgroundColor: GOLD,
    transform: [{ rotate: "45deg" }],
  },

  clearLineTwo: {
    position: "absolute",
    width: 14,
    height: 1.8,
    borderRadius: 2,
    backgroundColor: GOLD,
    transform: [{ rotate: "-45deg" }],
  },

  // Bottom Gold Accent
  bottomAccent: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: "0%",
    height: 2,
    borderRadius: 5,
    backgroundColor: GOLD,
  },

  bottomAccentFocused: {
    width: "55%",
  },
});
