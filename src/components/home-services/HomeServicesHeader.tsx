import React from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
} from "react-native";
import {
  ArrowLeft,
  Bell,
  ChevronDown,
  MapPin,
  Search,
  X,
  Sparkles,
} from "lucide-react-native";

export type Language = "en" | "hi";

type HomeServicesHeaderProps = {
  language: Language;
  setLanguage: React.Dispatch<React.SetStateAction<Language>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  onBack: () => void;
  onNotification?: () => void;
  onLocationPress?: () => void;
};

const GOLD = "#DFAE45";
const GOLD_LIGHT = "#F3C75F";
const BG = "#020407";

export default function HomeServicesHeader({
  language,
  setLanguage,
  search,
  setSearch,
  onBack,
  onNotification,
  onLocationPress,
}: HomeServicesHeaderProps) {
  const hi = language === "hi";

  const text = {
    homeServices: hi ? "होम सर्विसेज" : "HOME SERVICES",
    serving: hi ? "सेवा उपलब्ध" : "SERVING IN",
    location: hi ? "उज्जैन, मध्य प्रदेश" : "Ujjain, Madhya Pradesh",
    available: hi ? "उपलब्ध" : "Available",
    search: hi
      ? "आज आपको कौन सी सर्विस चाहिए?"
      : "What service do you need today?",
  };

  return (
    <View style={styles.container}>
      {/* =========================================================
          TOP HEADER
      ========================================================= */}
      <View style={styles.topHeader}>
        {/* BACK */}
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={hi ? "वापस जाएं" : "Go back"}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.pressed,
          ]}
        >
          <ArrowLeft size={20} color="#FFFFFF" strokeWidth={2.2} />
        </Pressable>

        {/* BRAND */}
        <View style={styles.brand}>
          <View style={styles.brandNameRow}>
            <Text style={styles.ourText}>OUR</Text>
            <Text style={styles.hubText}>HUB</Text>
          </View>

          <View style={styles.brandTagRow}>
            <View style={styles.brandDot} />

            <Text style={styles.brandTag}>
              {text.homeServices}
            </Text>

            <View style={styles.brandDot} />
          </View>
        </View>

        {/* ACTIONS */}
        <View style={styles.headerActions}>
          {/* LANGUAGE */}
          <Pressable
            onPress={() =>
              setLanguage((current) =>
                current === "en" ? "hi" : "en",
              )
            }
            accessibilityRole="button"
            accessibilityLabel={
              hi ? "भाषा बदलें" : "Change language"
            }
            style={({ pressed }) => [
              styles.languageButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.languageText}>
              {hi ? "हि" : "EN"}
            </Text>

            <ChevronDown
              size={11}
              color={GOLD_LIGHT}
              strokeWidth={2.5}
            />
          </Pressable>

          {/* NOTIFICATION */}
          <Pressable
            onPress={onNotification}
            accessibilityRole="button"
            accessibilityLabel={
              hi ? "नोटिफिकेशन" : "Notifications"
            }
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Bell
              size={19}
              color="#FFFFFF"
              strokeWidth={2}
            />

            <View style={styles.notificationBadge}>
              <View style={styles.notificationDot} />
            </View>
          </Pressable>
        </View>
      </View>

      {/* =========================================================
          GOLD DIVIDER / BRAND ACCENT
      ========================================================= */}
      <View style={styles.brandDivider}>
        <View style={styles.dividerLine} />
        <View style={styles.dividerDiamond}>
          <Sparkles
            size={9}
            color={GOLD_LIGHT}
            strokeWidth={2.2}
          />
        </View>
        <View style={styles.dividerLine} />
      </View>

      {/* =========================================================
          LOCATION
      ========================================================= */}
      <Pressable
        onPress={onLocationPress}
        accessibilityRole="button"
        accessibilityLabel={
          hi ? "लोकेशन बदलें" : "Change location"
        }
        style={({ pressed }) => [
          styles.locationCard,
          pressed && styles.locationPressed,
        ]}
      >
        {/* LOCATION ICON */}
        <View style={styles.locationIcon}>
          <MapPin
            size={19}
            color={GOLD_LIGHT}
            strokeWidth={2.1}
          />
        </View>

        {/* LOCATION CONTENT */}
        <View style={styles.locationContent}>
          <View style={styles.locationLabelRow}>
            <Text style={styles.locationLabel}>
              {text.serving}
            </Text>

            <View style={styles.locationLive}>
              <View style={styles.liveDot} />

              <Text style={styles.liveText}>
                {text.available}
              </Text>
            </View>
          </View>

          <View style={styles.locationTitleRow}>
            <Text
              numberOfLines={1}
              style={styles.locationTitle}
            >
              {text.location}
            </Text>

            <ChevronDown
              size={15}
              color="#8B95A5"
              strokeWidth={2.2}
            />
          </View>
        </View>

        {/* LOCATION ARROW AREA */}
        <View style={styles.locationArrow}>
          <MapPin
            size={13}
            color="rgba(243,199,95,0.75)"
            strokeWidth={2}
          />
        </View>
      </Pressable>

      {/* =========================================================
          SEARCH BAR
      ========================================================= */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchIconBox}>
          <Search
            size={18}
            color={GOLD_LIGHT}
            strokeWidth={2}
          />
        </View>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder={text.search}
          placeholderTextColor="#687385"
          style={styles.searchInput}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          selectionColor={GOLD_LIGHT}
        />

        {/* CLEAR */}
        {search.length > 0 ? (
          <Pressable
            onPress={() => setSearch("")}
            hitSlop={10}
            style={({ pressed }) => [
              styles.searchAction,
              pressed && styles.searchActionPressed,
            ]}
          >
            <X
              size={17}
              color="#B4BDCA"
              strokeWidth={2.2}
            />
          </Pressable>
        ) : (
          <View style={styles.searchShortcut}>
            <Search
              size={12}
              color="#687385"
              strokeWidth={2}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: 4,
  },

  /* ============================================================
     TOP HEADER
  ============================================================ */

  topHeader: {
    minHeight: 58,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 15,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(255,255,255,0.035)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.085)",

    position: "relative",
  },

  /* ============================================================
     BRAND
  ============================================================ */

  brand: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  brandNameRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  ourText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: -1.8,
  },

  hubText: {
    color: GOLD,
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: -1.8,
  },

  brandTagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 1,
  },

  brandTag: {
    color: "rgba(255,255,255,0.39)",
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 1.8,
  },

  brandDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  /* ============================================================
     ACTIONS
  ============================================================ */

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  languageButton: {
    height: 37,
    minWidth: 40,

    paddingHorizontal: 8,

    borderRadius: 13,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    gap: 3,

    backgroundColor: "rgba(223,174,69,0.075)",

    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
  },

  languageText: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "900",
  },

  notificationBadge: {
    position: "absolute",
    right: 5,
    top: 5,

    width: 11,
    height: 11,

    borderRadius: 6,

    backgroundColor: BG,

    alignItems: "center",
    justifyContent: "center",
  },

  notificationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD_LIGHT,
  },

  /* ============================================================
     DIVIDER
  ============================================================ */

  brandDivider: {
    height: 13,

    marginHorizontal: 22,

    flexDirection: "row",
    alignItems: "center",

    gap: 8,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(223,174,69,0.09)",
  },

  dividerDiamond: {
    width: 20,
    height: 20,
    borderRadius: 7,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(223,174,69,0.06)",

    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.13)",
  },

  /* ============================================================
     LOCATION
  ============================================================ */

  locationCard: {
    marginHorizontal: 18,
    marginTop: 11,

    minHeight: 64,

    paddingHorizontal: 10,
    paddingVertical: 9,

    flexDirection: "row",
    alignItems: "center",

    borderRadius: 19,

    backgroundColor: "#080B0F",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.065)",
  },

  locationPressed: {
    opacity: 0.84,
    transform: [{ scale: 0.992 }],
  },

  locationIcon: {
    width: 43,
    height: 43,

    borderRadius: 14,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(223,174,69,0.075)",

    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.19)",
  },

  locationContent: {
    flex: 1,
    marginLeft: 11,
  },

  locationLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    paddingRight: 6,
  },

  locationLabel: {
    color: "rgba(255,255,255,0.34)",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.35,
  },

  locationLive: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,

    paddingHorizontal: 7,
    paddingVertical: 4,

    borderRadius: 10,

    backgroundColor: "rgba(75,185,105,0.07)",
  },

  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#65C887",
  },

  liveText: {
    color: "#82C99A",
    fontSize: 7,
    fontWeight: "800",
  },

  locationTitleRow: {
    marginTop: 4,

    flexDirection: "row",
    alignItems: "center",

    gap: 5,
  },

  locationTitle: {
    flexShrink: 1,

    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  locationArrow: {
    width: 31,
    height: 31,

    marginLeft: 7,

    borderRadius: 11,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(223,174,69,0.045)",

    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.09)",
  },

  /* ============================================================
     SEARCH
  ============================================================ */

  searchWrapper: {
    height: 56,

    marginHorizontal: 18,
    marginTop: 12,

    paddingHorizontal: 8,

    flexDirection: "row",
    alignItems: "center",

    borderRadius: 18,

    backgroundColor: "#0A0D11",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.075)",

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 3,
  },

  searchIconBox: {
    width: 39,
    height: 39,

    borderRadius: 13,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(223,174,69,0.055)",
  },

  searchInput: {
    flex: 1,

    marginLeft: 7,

    color: "#FFFFFF",

    fontSize: 12,
    fontWeight: "500",

    paddingVertical: 0,
    paddingHorizontal: 4,
  },

  searchShortcut: {
    width: 31,
    height: 31,

    marginRight: 2,

    borderRadius: 10,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(255,255,255,0.035)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },

  searchAction: {
    width: 34,
    height: 34,

    marginRight: 1,

    borderRadius: 11,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "rgba(255,255,255,0.045)",
  },

  searchActionPressed: {
    opacity: 0.65,
  },

  /* ============================================================
     PRESS
  ============================================================ */

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },
});