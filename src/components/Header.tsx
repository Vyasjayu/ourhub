
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  FlatList,
  StatusBar,
  Platform,
} from "react-native";

import {
  MapPin,
  ChevronDown,
  Check,
  Globe2,
  X,
  MapPinned,
  Sparkles,
  Navigation,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// OURHUB PREMIUM WHITE + GOLD THEME
// --------------------------------------------------

const C = {
  bg: "#FFFFFF",
  card: "#FFFFFF",
  cardLight: "#F7F8FA",
  cream: "#FBF7EC",

  gold: "#B88722",
  goldLight: "#D4A63C",

  navy: "#172B45",
  white: "#172033",
  text: "#263449",
  muted: "#8190A3",

  green: "#159B70",
  border: "#E7EAF0",
  overlay: "rgba(15,23,42,0.42)",
};

// --------------------------------------------------
// AVAILABLE LOCATIONS
// --------------------------------------------------

const LOCATIONS = [
  { id: "1", en: "Ujjain", hi: "उज्जैन" },
  { id: "2", en: "Indore", hi: "इंदौर" },
  { id: "3", en: "Ratlam", hi: "रतलाम" },
  { id: "4", en: "Jaora", hi: "जावरा" },
  { id: "5", en: "Sailana", hi: "सैलाना" },
];

// --------------------------------------------------
// HEADER PROPS
// --------------------------------------------------

interface HeaderProps {
  location?: string;
  onLocationChange?: (location: string) => void;
}

// --------------------------------------------------
// HEADER COMPONENT
// --------------------------------------------------

export default function Header({
  location = "Ujjain",
  onLocationChange,
}: HeaderProps) {
  const { language, setLanguage } = useLanguage();

  const isHindi = language === "hi";

  const [selectedLocation, setSelectedLocation] =
    useState(location);

  const [locationModal, setLocationModal] =
    useState(false);

  useEffect(() => {
    setSelectedLocation(location);
  }, [location]);

  // ------------------------------------------------
  // TRANSLATIONS
  // ------------------------------------------------

  const t = {
    yourLocation: isHindi ? "आपका शहर" : "YOUR LOCATION",

    premiumServices: isHindi
      ? "प्रीमियम सर्विसेज"
      : "PREMIUM SERVICES",

    premiumHome: isHindi
      ? "आपकी हर सेवा, एक ही जगह"
      : "ALL SERVICES, ONE HUB",

    chooseCity: isHindi
      ? "अपना शहर चुनें"
      : "Choose Your City",

    chooseSubtitle: isHindi
      ? "अपने शहर में उपलब्ध सेवाएं एक्सप्लोर करें"
      : "Explore services available in your city",

    availableCities: isHindi
      ? "उपलब्ध शहर"
      : "AVAILABLE CITIES",

    selected: isHindi
      ? "चयनित शहर"
      : "SELECTED CITY",

    active: isHindi ? "चुना गया" : "Active",

    footer: isHindi
      ? "OurHub के साथ अपनी जरूरत की सेवाएं पाएं"
      : "Find the services you need with OurHub",

    region: isHindi
      ? "मध्य प्रदेश"
      : "Madhya Pradesh",
  };

  // ------------------------------------------------
  // CURRENT CITY
  // ------------------------------------------------

  const currentCity = LOCATIONS.find(
    (item) => item.en === selectedLocation
  );

  const cityName = currentCity
    ? isHindi
      ? currentCity.hi
      : currentCity.en
    : selectedLocation;

  // ------------------------------------------------
  // LANGUAGE CHANGE
  // ------------------------------------------------

  const changeLanguage = (value: "en" | "hi") => {
    if (language !== value) {
      setLanguage(value);
    }
  };

  // ------------------------------------------------
  // CITY CHANGE
  // ------------------------------------------------

  const selectLocation = (city: string) => {
    setSelectedLocation(city);
    onLocationChange?.(city);
    setLocationModal(false);
  };

  // ------------------------------------------------
  // MAIN UI
  // ------------------------------------------------

  return (
    <View style={styles.header}>
      {/* STATUS BAR */}

      <StatusBar
        barStyle="dark-content"
        animated={true}
      />

      {/* BACKGROUND DECORATION */}

      <View style={styles.backgroundGlow} />
      <View style={styles.topGoldLine} />

      <View style={styles.container}>

        {/* MAIN HEADER ROW */}

        <View style={styles.mainRow}>

          {/* LOCATION SELECTOR */}

          <Pressable
            onPress={() => setLocationModal(true)}
            accessibilityRole="button"
            accessibilityLabel={t.yourLocation}
            style={({ pressed }) => [
              styles.locationButton,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.locationIconBox}>
              <MapPin
                size={19}
                color={C.gold}
                strokeWidth={2.3}
              />
            </View>

            <View style={styles.locationDetails}>
              <Text style={styles.locationLabel}>
                {t.yourLocation}
              </Text>

              <Text
                style={styles.locationName}
                numberOfLines={1}
              >
                {cityName}
              </Text>
            </View>

            <ChevronDown
              size={14}
              color={C.gold}
              strokeWidth={2.5}
            />
          </Pressable>

          {/* CENTER LOGO */}

          <View style={styles.logoContainer}>
            <View style={styles.logoRow}>
              <Text style={styles.logoOur}>
                Our
              </Text>

              <Text style={styles.logoHub}>
                Hub
              </Text>

              <Sparkles
                size={14}
                color={C.goldLight}
                style={styles.sparkle}
              />
            </View>

            <View style={styles.logoSubtitle}>
              <View style={styles.subtitleLine} />

              <Text style={styles.crown}>
                ✦
              </Text>

              <Text style={styles.subtitleText}>
                {t.premiumServices}
              </Text>

              <View style={styles.subtitleLine} />
            </View>
          </View>

          {/* LANGUAGE SWITCH */}

          <View style={styles.languageContainer}>
            <Globe2
              size={16}
              color={C.gold}
              style={styles.globe}
            />

            <Pressable
              onPress={() => changeLanguage("en")}
              accessibilityRole="button"
              accessibilityLabel="English"
              accessibilityState={{
                selected: !isHindi,
              }}
              style={[
                styles.languageOption,
                !isHindi && styles.activeLanguage,
              ]}
            >
              <Text
                style={[
                  styles.languageText,
                  !isHindi && styles.activeLanguageText,
                ]}
              >
                EN
              </Text>
            </Pressable>

            <Pressable
              onPress={() => changeLanguage("hi")}
              accessibilityRole="button"
              accessibilityLabel="Hindi"
              accessibilityState={{
                selected: isHindi,
              }}
              style={[
                styles.languageOption,
                isHindi && styles.activeLanguage,
              ]}
            >
              <Text
                style={[
                  styles.languageText,
                  isHindi && styles.activeLanguageText,
                ]}
              >
                हिं
              </Text>
            </Pressable>
          </View>
        </View>

        {/* BRAND STRIP */}

        <View style={styles.bottomStrip}>
          <View style={styles.stripLeft}>
            <View style={styles.onlineDot} />

            <Text
              style={styles.stripText}
              numberOfLines={1}
            >
              {t.premiumHome}
            </Text>
          </View>

          <View style={styles.stripRight}>
            <Sparkles
              size={14}
              color={C.gold}
            />

            <Text style={styles.stripRightText}>
              OURHUB
            </Text>
          </View>
        </View>
      </View>

      {/* ------------------------------------------------
          CITY SELECTION MODAL
      ------------------------------------------------ */}

      <Modal
        visible={locationModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setLocationModal(false)}
      >
        <View style={styles.modalRoot}>

          {/* OVERLAY */}

          <Pressable
            style={styles.modalOverlay}
            onPress={() => setLocationModal(false)}
          />

          {/* BOTTOM SHEET */}

          <View style={styles.bottomSheet}>

            <View style={styles.sheetHandle} />

            {/* MODAL HEADER */}

            <View style={styles.sheetHeader}>
              <View style={styles.sheetTitleArea}>
                <View style={styles.sheetIcon}>
                  <MapPinned
                    size={23}
                    color={C.gold}
                  />
                </View>

                <View style={styles.sheetTitleContent}>
                  <Text style={styles.sheetTitle}>
                    {t.chooseCity}
                  </Text>

                  <Text style={styles.sheetSubtitle}>
                    {t.chooseSubtitle}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={() => setLocationModal(false)}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={isHindi ? "बंद करें" : "Close"}
              >
                <X
                  size={19}
                  color={C.text}
                />
              </Pressable>
            </View>

            {/* CURRENT CITY */}

            <View style={styles.currentLocationCard}>
              <View style={styles.currentLocationIcon}>
                <Navigation
                  size={19}
                  color={C.gold}
                />
              </View>

              <View style={styles.currentLocationDetails}>
                <Text style={styles.currentLocationLabel}>
                  {t.selected}
                </Text>

                <Text style={styles.currentLocationName}>
                  {cityName}
                </Text>
              </View>

              <View style={styles.currentBadge}>
                <Check
                  size={13}
                  color="#FFFFFF"
                />

                <Text style={styles.currentBadgeText}>
                  {t.active}
                </Text>
              </View>
            </View>

            {/* AVAILABLE CITIES */}

            <Text style={styles.listHeading}>
              {t.availableCities}
            </Text>

            <FlatList
              data={LOCATIONS}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.cityList}
              renderItem={({ item }) => {
                const selected =
                  selectedLocation === item.en;

                return (
                  <Pressable
                    onPress={() => selectLocation(item.en)}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected,
                    }}
                    style={({ pressed }) => [
                      styles.cityItem,
                      selected && styles.cityItemSelected,
                      pressed && styles.cityPressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.cityIcon,
                        selected && styles.cityIconSelected,
                      ]}
                    >
                      <MapPin
                        size={19}
                        color={C.gold}
                      />
                    </View>

                    <View style={styles.cityDetails}>
                      <Text style={styles.cityName}>
                        {isHindi ? item.hi : item.en}
                      </Text>

                      <Text style={styles.cityRegion}>
                        {t.region}
                      </Text>
                    </View>

                    {selected ? (
                      <View style={styles.selectedCheck}>
                        <Check
                          size={16}
                          color="#FFFFFF"
                        />
                      </View>
                    ) : (
                      <ChevronDown
                        size={17}
                        color={C.muted}
                        style={styles.cityArrow}
                      />
                    )}
                  </Pressable>
                );
              }}
            />

            {/* MODAL FOOTER */}

            <View style={styles.sheetFooter}>
              <Sparkles
                size={15}
                color={C.gold}
              />

              <Text style={styles.footerText}>
                {t.footer}
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// --------------------------------------------------
// PROFESSIONAL WHITE + GOLD STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  // MAIN HEADER

  header: {
    backgroundColor: C.bg,
    position: "relative",
    overflow: "hidden",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  backgroundGlow: {
    position: "absolute",
    top: -80,
    left: "24%",
    width: "55%",
    height: 145,
    borderRadius: 100,
    backgroundColor: "rgba(212,166,60,0.07)",
  },

  topGoldLine: {
    height: 2,
    width: "42%",
    alignSelf: "center",
    backgroundColor: C.goldLight,
    borderRadius: 5,
  },

  container: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 11,
    paddingTop: 6,
    paddingBottom: 9,
  },

  // MAIN ROW

  mainRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 48,
    gap: 5,
  },

  // LOCATION

  locationButton: {
    width: 105,
    minHeight: 47,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    gap: 5,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    elevation: 1,
    shadowColor: "#000000",
    shadowOpacity: 0.035,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  locationIconBox: {
    width: 27,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.cream,
  },

  locationDetails: {
    flex: 1,
    minWidth: 0,
  },

  locationLabel: {
    color: C.muted,
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  locationName: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
    marginTop: 4,
  },

  // LOGO

  logoContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  logoOur: {
    color: C.navy,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1.4,
  },

  logoHub: {
    color: C.gold,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -1.4,
  },

  sparkle: {
    marginLeft: 3,
    marginTop: -15,
  },

  logoSubtitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    gap: 4,
  },

  subtitleLine: {
    width: 9,
    height: 1,
    backgroundColor: C.goldLight,
  },

  crown: {
    color: C.gold,
    fontSize: 9,
  },

  subtitleText: {
    color: C.muted,
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  // LANGUAGE

  languageContainer: {
    width: 86,
    height: 41,
    padding: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },

  globe: {
    marginHorizontal: 3,
  },

  languageOption: {
    flex: 1,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  activeLanguage: {
    backgroundColor: C.gold,
  },

  languageText: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "900",
  },

  activeLanguageText: {
    color: "#FFFFFF",
  },

  // BRAND STRIP

  bottomStrip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 11,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: "#F0F1F4",
  },

  stripLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
    minWidth: 0,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.green,
  },

  stripText: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
    flexShrink: 1,
  },

  stripRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft: 5,
  },

  stripRightText: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  // MODAL

  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },

  modalOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: C.overlay,
  },

  bottomSheet: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "82%",
    alignSelf: "center",
    backgroundColor: C.bg,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 1,
    borderColor: C.border,
    paddingTop: 12,
    paddingHorizontal: 18,
    paddingBottom: Platform.OS === "ios" ? 30 : 24,
  },

  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 5,
    alignSelf: "center",
    backgroundColor: "#D6DBE3",
    marginBottom: 20,
  },

  // MODAL HEADER

  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 19,
  },

  sheetTitleArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    flex: 1,
  },

  sheetIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.cream,
    borderWidth: 1,
    borderColor: "#F0E6CA",
  },

  sheetTitleContent: {
    flex: 1,
  },

  sheetTitle: {
    color: C.navy,
    fontSize: 18,
    fontWeight: "900",
  },

  sheetSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: C.cardLight,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
  },

  // CURRENT LOCATION

  currentLocationCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderRadius: 15,
    backgroundColor: "#FFFCF4",
    borderWidth: 1,
    borderColor: "#EDE0BD",
    gap: 10,
    marginBottom: 21,
  },

  currentLocationIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F8F0DC",
    alignItems: "center",
    justifyContent: "center",
  },

  currentLocationDetails: {
    flex: 1,
  },

  currentLocationLabel: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  currentLocationName: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 4,
  },

  currentBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: C.gold,
  },

  currentBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },

  // CITY LIST

  listHeading: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginBottom: 11,
  },

  cityList: {
    paddingBottom: 7,
  },

  cityItem: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
    paddingVertical: 9,
    marginBottom: 9,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    gap: 11,
  },

  cityItemSelected: {
    backgroundColor: "#FFFCF4",
    borderColor: C.goldLight,
  },

  cityPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.985 }],
  },

  cityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.cardLight,
  },

  cityIconSelected: {
    backgroundColor: "#F8F0DC",
  },

  cityDetails: {
    flex: 1,
  },

  cityName: {
    color: C.navy,
    fontSize: 14,
    fontWeight: "900",
  },

  cityRegion: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },

  selectedCheck: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.gold,
  },

  cityArrow: {
    transform: [{ rotate: "-90deg" }],
  },

  // MODAL FOOTER

  sheetFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: C.border,
    marginTop: 7,
  },

  footerText: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "600",
  },

  // PRESS FEEDBACK

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },
});
