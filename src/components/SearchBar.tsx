
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";

import {
  Search,
  X,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react-native";

// --------------------------------------------------
// OURHUB PREMIUM WHITE + GOLD COLORS
// --------------------------------------------------

const COLORS = {
  background: "#FFFFFF",
  card: "#FFFFFF",
  cardLight: "#FFFCF5",

  gold: "#B88722",
  goldLight: "#D4A63C",

  navy: "#172B45",
  white: "#172033",
  text: "#263449",
  muted: "#8190A3",

  border: "#E7EAF0",
  goldBorder: "#EDE1C4",

  green: "#159B70",
};

// --------------------------------------------------
// PROPS
// --------------------------------------------------

type SearchBarProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  onSearch?: (text: string) => void;
  onFilterPress?: () => void;
  language?: "en" | "hi";
  showFilter?: boolean;
  placeholder?: string;
};

// --------------------------------------------------
// SEARCH BAR COMPONENT
// --------------------------------------------------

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

  const search =
    value !== undefined ? value : internalSearch;

  const isHindi = language === "hi";

  // ------------------------------------------------
  // CHANGE SEARCH
  // ------------------------------------------------

  const handleChange = (text: string) => {
    if (onChangeText) {
      onChangeText(text);
    } else {
      setInternalSearch(text);
    }
  };

  // ------------------------------------------------
  // CLEAR SEARCH
  // ------------------------------------------------

  const handleClear = () => {
    handleChange("");
    onSearch?.("");
  };

  // ------------------------------------------------
  // SUBMIT SEARCH
  // ------------------------------------------------

  const handleSubmit = () => {
    onSearch?.(search.trim());
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <View style={styles.container}>

      {/* ------------------------------------------
          SEARCH HEADING
      ------------------------------------------ */}

      <View style={styles.headingRow}>
        <View style={styles.headingContent}>

          <View style={styles.titleRow}>
            <Text style={styles.heading}>
              {isHindi
                ? "क्या खोज रहे हैं?"
                : "What are you looking for?"}
            </Text>

            <Sparkles
              size={15}
              color={COLORS.gold}
            />
          </View>

          <Text style={styles.subHeading}>
            {isHindi
              ? "अपनी पसंद की सर्विस आसानी से खोजें"
              : "Find the right service for your needs"}
          </Text>
        </View>

        {/* EXPLORE BADGE */}

        <View style={styles.searchBadge}>
          <Search
            size={13}
            color={COLORS.gold}
          />

          <Text style={styles.badgeText}>
            {isHindi ? "खोजें" : "EXPLORE"}
          </Text>
        </View>
      </View>

      {/* ------------------------------------------
          SEARCH INPUT
      ------------------------------------------ */}

      <View
        style={[
          styles.searchBox,
          isFocused && styles.searchBoxFocused,
        ]}
      >

        {/* SEARCH ICON */}

        <View style={styles.searchIconBox}>
          <Search
            size={21}
            color={COLORS.gold}
            strokeWidth={2.3}
          />
        </View>

        {/* TEXT INPUT */}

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
            isHindi
              ? "सर्विस खोजें"
              : "Search services"
          }
        />

        {/* CLEAR BUTTON */}

        {search.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={
              isHindi ? "हटाएं" : "Clear search"
            }
          >
            <X
              size={15}
              color={COLORS.text}
            />
          </TouchableOpacity>
        )}

        {/* FILTER DIVIDER */}

        {showFilter && (
          <View style={styles.divider} />
        )}

        {/* FILTER BUTTON */}

        {showFilter && (
          <TouchableOpacity
            style={styles.filterButton}
            onPress={onFilterPress}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={
              isHindi ? "फ़िल्टर" : "Filters"
            }
          >
            <SlidersHorizontal
              size={19}
              color={COLORS.gold}
              strokeWidth={2.2}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* ------------------------------------------
          BOTTOM HINT
      ------------------------------------------ */}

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

// --------------------------------------------------
// PROFESSIONAL WHITE + GOLD STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  // MAIN CONTAINER

  container: {
    width: "100%",
    marginVertical: 10,
    backgroundColor: COLORS.background,
  },

  // HEADING

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  headingContent: {
    flex: 1,
    minWidth: 0,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  heading: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 0.1,
  },

  subHeading: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
    fontWeight: "500",
  },

  // EXPLORE BADGE

  searchBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFCF4",
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    marginLeft: 7,
  },

  badgeText: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  // SEARCH BOX

  searchBox: {
    minHeight: 59,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,

    borderWidth: 1,
    borderColor: COLORS.border,

    borderRadius: 16,

    paddingHorizontal: 9,

    ...Platform.select({
      android: {
        elevation: 2,
      },

      ios: {
        shadowColor: "#172B45",
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.07,
        shadowRadius: 8,
      },
    }),
  },

  searchBoxFocused: {
    borderColor: COLORS.goldLight,
    backgroundColor: COLORS.cardLight,
  },

  // SEARCH ICON BOX

  searchIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,

    backgroundColor: "#FBF6E9",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 9,
  },

  // INPUT

  input: {
    flex: 1,
    minWidth: 0,

    color: COLORS.text,

    fontSize: 13,
    fontWeight: "600",

    paddingVertical: 12,
    paddingHorizontal: 0,
  },

  // CLEAR BUTTON

  clearButton: {
    width: 29,
    height: 29,
    borderRadius: 10,

    backgroundColor: "#F0F2F5",

    alignItems: "center",
    justifyContent: "center",

    marginLeft: 4,
  },

  // DIVIDER

  divider: {
    width: 1,
    height: 27,

    backgroundColor: COLORS.border,

    marginHorizontal: 8,
  },

  // FILTER BUTTON

  filterButton: {
    width: 39,
    height: 39,

    borderRadius: 12,

    backgroundColor: "#FBF6E9",

    alignItems: "center",
    justifyContent: "center",
  },

  // BOTTOM HINT

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",

    marginTop: 11,
    paddingHorizontal: 3,

    gap: 7,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,

    backgroundColor: COLORS.green,
  },

  bottomText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "500",
  },
});
