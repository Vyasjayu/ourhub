
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Search, X, SlidersHorizontal } from "lucide-react-native";

const COLORS = {
  background: "#071321",
  card: "#0D1B2B",
  cardLight: "#12243A",
  gold: "#F4C542",
  goldLight: "#FFD96A",
  white: "#FFFFFF",
  muted: "#91A1B5",
  border: "rgba(244,197,66,0.16)",
};

type SearchBarProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  onSearch?: (text: string) => void;
  onFilterPress?: () => void;
  language?: "en" | "hi";
  showFilter?: boolean;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  onSearch,
  onFilterPress,
  language = "en",
  showFilter = true,
  placeholder,
}: SearchBarProps) {
  const [internalSearch, setInternalSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const search = value !== undefined ? value : internalSearch;

  const isHindi = language === "hi";

  const handleChange = (text: string) => {
    if (onChangeText) {
      onChangeText(text);
    } else {
      setInternalSearch(text);
    }
  };

  const handleClear = () => {
    handleChange("");
    onSearch?.("");
  };

  const handleSubmit = () => {
    onSearch?.(search.trim());
  };

  return (
    <View style={styles.container}>
      {/* SEARCH LABEL */}
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.heading}>
            {isHindi ? "क्या खोज रहे हैं?" : "What are you looking for?"}
          </Text>

          <Text style={styles.subHeading}>
            {isHindi
              ? "अपनी पसंद की सर्विस आसानी से खोजें"
              : "Find the right service for your needs"}
          </Text>
        </View>

        <View style={styles.searchBadge}>
          <Search size={13} color={COLORS.gold} />
          <Text style={styles.badgeText}>
            {isHindi ? "खोजें" : "EXPLORE"}
          </Text>
        </View>
      </View>

      {/* SEARCH INPUT */}
      <View
        style={[
          styles.searchBox,
          isFocused && styles.searchBoxFocused,
        ]}
      >
        <View style={styles.searchIconBox}>
          <Search
            size={21}
            color={isFocused ? COLORS.goldLight : COLORS.gold}
            strokeWidth={2.4}
          />
        </View>

        <TextInput
          value={search}
          onChangeText={handleChange}
          placeholder={
            placeholder ||
            (isHindi
              ? "सर्विस, इलेक्ट्रिशियन, प्लंबर..."
              : "Search services, electrician, plumber...")
          }
          placeholderTextColor={COLORS.muted}
          style={styles.input}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleSubmit}
          accessibilityLabel={
            isHindi ? "सर्विस खोजें" : "Search services"
          }
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={isHindi ? "हटाएं" : "Clear search"}
          >
            <X size={16} color={COLORS.white} />
          </TouchableOpacity>
        )}

        {showFilter && (
          <View style={styles.divider} />
        )}

        {showFilter && (
          <TouchableOpacity
            style={styles.filterButton}
            onPress={onFilterPress}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={isHindi ? "फ़िल्टर" : "Filters"}
          >
            <SlidersHorizontal
              size={19}
              color={COLORS.gold}
              strokeWidth={2.2}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* BOTTOM HINT */}
      <View style={styles.bottomRow}>
        <View style={styles.onlineDot} />
        <Text style={styles.bottomText}>
          {isHindi
            ? "अपनी जरूरत की सर्विस खोजें"
            : "Discover services near your location"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 12,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  heading: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.2,
  },

  subHeading: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
    fontWeight: "500",
  },

  searchBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(244,197,66,0.09)",
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  searchBox: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 17,
    paddingHorizontal: 10,

    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.18,
        shadowRadius: 10,
      },
    }),
  },

  searchBoxFocused: {
    borderColor: COLORS.gold,
    backgroundColor: COLORS.cardLight,
  },

  searchIconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(244,197,66,0.10)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "500",
    paddingVertical: 12,
  },

  clearButton: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: "#26384D",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },

  divider: {
    width: 1,
    height: 27,
    backgroundColor: COLORS.border,
    marginHorizontal: 9,
  },

  filterButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(244,197,66,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 3,
    gap: 7,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#35D49A",
  },

  bottomText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "500",
  },
});
