import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import {
  Search,
  X,
  Sparkles,
} from "lucide-react-native";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  const clearSearch = () => {
    onChange("");
  };

  return (
    <View style={styles.wrapper}>

      {/* Search Container */}
      <View style={styles.searchContainer}>

        {/* Search Icon Box */}
        <View style={styles.iconBox}>
          <Search
            size={19}
            strokeWidth={2.2}
            color="#F4C542"
          />

          {/* Small Premium Sparkle */}
          <View style={styles.sparkle}>
            <Sparkles
              size={9}
              color="rgba(244,197,66,0.70)"
            />
          </View>
        </View>

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Search services..."
            placeholderTextColor="#64748B"
            style={styles.input}
            returnKeyType="search"
            selectionColor="#F4C542"
          />
        </View>

        {/* Clear Search */}
        {value.length > 0 && (
          <Pressable
            onPress={clearSearch}
            style={({ pressed }) => [
              styles.clearButton,
              pressed && styles.pressed,
            ]}
          >
            <X
              size={17}
              color="#94A3B8"
            />
          </Pressable>
        )}

        {/* Search Button */}
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => [
            styles.searchButton,
            pressed && styles.searchButtonPressed,
          ]}
        >
          <Search
            size={20}
            strokeWidth={2.8}
            color="#0A101A"
          />
        </Pressable>

      </View>

      {/* Bottom Hint */}
      <View style={styles.hintContainer}>

        <View style={styles.hintLeft}>
          <View style={styles.dot} />

          <Text style={styles.hintText}>
            FIND TRUSTED PROFESSIONALS
          </Text>
        </View>

        <Text style={styles.ourhubText}>
          OURHUB
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",

    width: "100%",
    height: 66,

    padding: 7,

    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(217,169,30,0.25)",

    backgroundColor: "rgba(10,23,39,0.95)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.32,
    shadowRadius: 35,

    elevation: 8,
  },

  /* Search Icon */
  iconBox: {
    position: "relative",

    width: 44,
    height: 44,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.15)",

    backgroundColor: "rgba(244,197,66,0.06)",
  },

  sparkle: {
    position: "absolute",
    right: -4,
    top: -4,
  },

  /* Input */
  inputContainer: {
    flex: 1,
    minWidth: 0,
    marginLeft: 8,
  },

  input: {
    width: "100%",
    height: 50,

    paddingHorizontal: 2,
    paddingVertical: 0,

    color: "#FFFFFF",

    fontSize: 14,
    fontWeight: "500",
  },

  /* Clear Button */
  clearButton: {
    width: 34,
    height: 34,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 17,
  },

  /* Search Button */
  searchButton: {
    width: 48,
    height: 48,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255,224,138,0.60)",

    backgroundColor: "#F4C542",

    shadowColor: "#F4C542",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.22,
    shadowRadius: 24,

    elevation: 6,
  },

  searchButtonPressed: {
    transform: [{ scale: 0.95 }],
  },

  pressed: {
    opacity: 0.6,
  },

  /* Bottom Hint */
  hintContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    marginTop: 8,
    paddingHorizontal: 8,
  },

  hintLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  dot: {
    width: 4,
    height: 4,

    borderRadius: 2,

    backgroundColor: "#F4C542",
  },

  hintText: {
    fontSize: 9,
    fontWeight: "500",
    letterSpacing: 0.8,

    color: "#64748B",
  },

  ourhubText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.8,

    color: "rgba(244,197,66,0.70)",
  },
});