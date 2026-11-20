
import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { Search, Sparkles } from "lucide-react-native";

type SearchBarProps = {
  language?: "en" | "hi";
  onSearch?: (query: string) => void;
  onChangeText?: (query: string) => void;
  placeholder?: string;
};

const GOLD = "#DFAE45";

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
    (isHindi ? "पूजा, मंदिर खोजें..." : "Search Pooja, Temple...");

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

  return (
    <View style={styles.wrapper}>
      {/* Ambient gold glow */}
      <View
        pointerEvents="none"
        style={[
          styles.glow,
          isFocused && styles.glowFocused,
        ]}
      />

      {/* Search container */}
      <View
        style={[
          styles.container,
          isFocused && styles.containerFocused,
        ]}
      >
        {/* Search icon */}
        <View
          style={[
            styles.searchIconBox,
            isFocused && styles.searchIconBoxFocused,
          ]}
        >
          <Search
            size={19}
            color={isFocused ? GOLD : "#7D8796"}
            strokeWidth={2}
          />
        </View>

        {/* Search input */}
        <TextInput
          value={query}
          onChangeText={handleChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSubmit}
          placeholder={searchPlaceholder}
          placeholderTextColor="#687384"
          accessibilityLabel={
            isHindi ? "पूजा या मंदिर खोजें" : "Search Pooja or Temple"
          }
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          underlineColorAndroid="transparent"
          selectionColor={GOLD}
          style={styles.input}
        />

        {/* Clear button or sparkle icon */}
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
              size={16}
              color="rgba(223,174,69,0.8)"
              strokeWidth={1.8}
            />
          </View>
        )}

        {/* Bottom gold accent */}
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

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    position: "relative",
  },

  glow: {
    position: "absolute",
    top: -3,
    bottom: -3,
    left: 10,
    right: 10,
    borderRadius: 22,
    backgroundColor: "rgba(223,174,69,0.025)",
  },

  glowFocused: {
    backgroundColor: "rgba(223,174,69,0.09)",
  },

  container: {
    height: 56,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "rgba(11,20,33,0.98)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 4,
  },

  containerFocused: {
    borderColor: "rgba(223,174,69,0.45)",
    backgroundColor: "#0D1725",
    shadowColor: GOLD,
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 5,
  },

  searchIconBox: {
    width: 40,
    height: 40,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.10)",
    backgroundColor: "rgba(223,174,69,0.06)",
  },

  searchIconBoxFocused: {
    borderColor: "rgba(223,174,69,0.28)",
    backgroundColor: "rgba(223,174,69,0.11)",
  },

  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    paddingHorizontal: 12,
    paddingVertical: 0,
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
  },

  rightIconBox: {
    width: 36,
    height: 36,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.035)",
  },

  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.94 }],
  },

  clearIcon: {
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  clearLineOne: {
    position: "absolute",
    width: 14,
    height: 1.5,
    borderRadius: 2,
    backgroundColor: GOLD,
    transform: [{ rotate: "45deg" }],
  },

  clearLineTwo: {
    position: "absolute",
    width: 14,
    height: 1.5,
    borderRadius: 2,
    backgroundColor: GOLD,
    transform: [{ rotate: "-45deg" }],
  },

  bottomAccent: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: "0%",
    height: 1,
    backgroundColor: GOLD,
  },

  bottomAccentFocused: {
    width: "55%",
  },
});
