
import { useMemo, useState, type ReactNode } from "react";
import { router } from "expo-router";

import {
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  BadgeCheck,
  ChevronRight,
  Code2,
  Flower2,
  Grid2X2,
  HardHat,
  Home as HomeIcon,
  PartyPopper,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import MostBookedServices from "@/components/MostBookedServices";
import PopularCategories from "@/components/PopularCategories";
import SearchBar from "@/components/SearchBar";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// PREMIUM WHITE + SOFT IVORY + GOLD THEME
// --------------------------------------------------

const C = {
  // Main background: pure white
  background: "#FFFFFF",

  // Very light section shades
  backgroundWarm: "#FFFCF6",
  backgroundCool: "#F8FAFD",
  backgroundSoft: "#FAFBFD",

  navy: "#172B45",
  card: "#FFFFFF",
  cardLight: "#FCFCFD",

  // Gold accents
  gold: "#B88722",
  goldLight: "#D4A63C",
  goldSoft: "#FFF9EC",
  goldBorder: "#F1E7D2",

  white: "#FFFFFF",
  text: "#263449",
  muted: "#7B8798",

  border: "#EDF0F4",
  overlay: "rgba(15,23,42,0.42)",

  green: "#159B70",
};

// --------------------------------------------------
// QUICK CATEGORIES
// --------------------------------------------------

const QUICK_CATEGORIES = [
  {
    id: "home",
    en: "Home\nServices",
    hi: "होम\nसर्विसेज",
    route: "/home-services",
    Icon: HomeIcon,
  },
  {
    id: "pooja",
    en: "Pooja &\nPandit",
    hi: "पूजा और\nपंडित",
    route: "/pooja",
    Icon: Flower2,
  },
  {
    id: "web",
    en: "Web Development",
    hi: "वेब डेवलपमेंट",
    subEn: "Website & App",
    subHi: "वेबसाइट और ऐप",
    route: "/web-development-details",
    Icon: Code2,
  },
  {
    id: "events",
    en: "Event Management",
    hi: "इवेंट मैनेजमेंट",
    subEn: "Events & Functions",
    subHi: "कार्यक्रम आयोजन",
    route: "/eventManagement",
    Icon: PartyPopper,
  },
];

// --------------------------------------------------
// ALL CATEGORIES
// --------------------------------------------------

const CATEGORIES = [
  {
    id: "home",
    en: "Home Services",
    hi: "होम सर्विसेज",
    subEn: "Repair & Care",
    subHi: "मरम्मत और देखभाल",
    route: "/home-services",
    Icon: HomeIcon,
  },
  {
    id: "pooja",
    en: "Pooja & Pandit",
    hi: "पूजा और पंडित",
    subEn: "Spiritual Services",
    subHi: "धार्मिक सेवाएं",
    route: "/pooja",
    Icon: Flower2,
  },
  {
    id: "construction",
    en: "Construction",
    hi: "कंस्ट्रक्शन",
    subEn: "Build & Renovate",
    subHi: "निर्माण और रिनोवेशन",
    route: "/construction",
    Icon: HardHat,
  },
  {
    id: "events",
    en: "Event Management",
    hi: "इवेंट मैनेजमेंट",
    subEn: "Events & Functions",
    subHi: "कार्यक्रम आयोजन",
    route: "/eventManagement",
    Icon: PartyPopper,
  },
  {
    id: "web",
    en: "Web Development",
    hi: "वेब डेवलपमेंट",
    subEn: "Website & App",
    subHi: "वेबसाइट और ऐप",
    route: "/web-development-details",
    Icon: Code2,
  },
];

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const TRANSLATIONS = {
  en: {
    search: "Search services...",
    popular: "Popular Services",
    viewAll: "View All",
    allCategories: "All Categories",
    explore: "EXPLORE OURHUB",
    choose: "Choose a service",
    noServices: "No services found",
    tryAnother: "Try another keyword.",
    close: "Close",
    trusted: "Trusted Professionals",
    premium: "PREMIUM SERVICES",
    allHub: "All Services, One Hub",
    tagline: "Find the right professionals for your everyday needs.",
    verified: "Verified Experts",
    quality: "Quality Service",
    fast: "Quick Booking",
  },

  hi: {
    search: "सर्विस खोजें...",
    popular: "लोकप्रिय सर्विसेज",
    viewAll: "सभी देखें",
    allCategories: "सभी कैटेगरी",
    explore: "OURHUB एक्सप्लोर करें",
    choose: "अपनी सर्विस चुनें",
    noServices: "कोई सर्विस नहीं मिली",
    tryAnother: "किसी दूसरे शब्द से खोजें।",
    close: "बंद करें",
    trusted: "भरोसेमंद प्रोफेशनल्स",
    premium: "प्रीमियम सर्विसेज",
    allHub: "सभी सेवाएं, एक ही हब",
    tagline: "अपनी हर जरूरत के लिए सही प्रोफेशनल चुनें।",
    verified: "वेरिफाइड एक्सपर्ट",
    quality: "बेहतरीन सर्विस",
    fast: "आसान बुकिंग",
  },
};

// --------------------------------------------------
// HOME SCREEN
// --------------------------------------------------

export default function Home() {
  const { language } = useLanguage();

  const lang = language === "hi" ? "hi" : "en";
  const isHindi = lang === "hi";

  const t = TRANSLATIONS[lang];

  const [search, setSearch] = useState("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Ujjain");

  // ------------------------------------------------
  // FILTER CATEGORIES
  // ------------------------------------------------

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return CATEGORIES;

    return CATEGORIES.filter((item) => {
      const searchableText = [
        item.en,
        item.hi,
        item.subEn,
        item.subHi,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [search]);

  // ------------------------------------------------
  // NAVIGATION
  // ------------------------------------------------

  const openCategory = (route: string) => {
    setCategoriesOpen(false);
    router.push(route as never);
  };

  // ------------------------------------------------
  // QUICK CATEGORY ITEM
  // ------------------------------------------------

  const renderQuickCategory = (
    item: (typeof QUICK_CATEGORIES)[number]
  ) => {
    const Icon = item.Icon;

    return (
      <Pressable
        key={item.id}
        onPress={() => openCategory(item.route)}
        style={({ pressed }) => [
          styles.quickCategory,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.quickIconBox}>
          <Icon
            size={25}
            color={C.gold}
            strokeWidth={2.1}
          />
        </View>

        <Text
          style={styles.quickCategoryText}
          numberOfLines={2}
        >
          {isHindi ? item.hi : item.en}
        </Text>
      </Pressable>
    );
  };

  // ------------------------------------------------
  // MAIN UI
  // ------------------------------------------------

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <StatusBar
        barStyle="dark-content"
        animated={true}
      />

      {/* HEADER */}

      <Header
        location={selectedLocation}
        onLocationChange={setSelectedLocation}
      />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* SEARCH BAR */}

        <View style={styles.searchSection}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            language={lang}
            onSearch={setSearch}
            showFilter={true}
          />
        </View>

        {/* QUICK CATEGORY SHORTCUTS */}

        <View style={styles.quickSection}>
          <View style={styles.quickHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>
                {t.explore}
              </Text>

              <Text style={styles.quickHeading}>
                {t.choose}
              </Text>
            </View>

            <Pressable
              onPress={() => setCategoriesOpen(true)}
              style={styles.viewAllSmall}
            >
              <Grid2X2
                size={15}
                color={C.gold}
              />

              <Text style={styles.viewAllSmallText}>
                {t.viewAll}
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickList}
          >
            {QUICK_CATEGORIES.map(renderQuickCategory)}

            {/* MORE CATEGORY */}

            <Pressable
              onPress={() => setCategoriesOpen(true)}
              style={({ pressed }) => [
                styles.quickCategory,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.quickIconBox}>
                <Grid2X2
                  size={25}
                  color={C.gold}
                  strokeWidth={2.1}
                />
              </View>

              <Text style={styles.quickCategoryText}>
                {isHindi ? "और देखें" : "More"}
              </Text>
            </Pressable>
          </ScrollView>
        </View>

        {/* HERO BANNER */}

        <View style={styles.heroSection}>
          <HeroBanner />
        </View>

        {/* TRUST STRIP */}

        <View style={styles.trustStrip}>
          <TrustItem
            icon={
              <ShieldCheck
                size={20}
                color={C.gold}
              />
            }
            title={t.verified}
          />

          <View style={styles.trustDivider} />

          <TrustItem
            icon={
              <BadgeCheck
                size={20}
                color={C.gold}
              />
            }
            title={t.quality}
          />

          <View style={styles.trustDivider} />

          <TrustItem
            icon={
              <Zap
                size={20}
                color={C.gold}
              />
            }
            title={t.fast}
          />
        </View>

        {/* POPULAR SERVICES */}

        <View style={styles.popularSection}>
          <PopularCategories
            search={search}
            language={lang}
            onMoreClick={() => setCategoriesOpen(true)}
          />
        </View>

        {/* MOST BOOKED SERVICES */}

        <View style={styles.contentSection}>
          <MostBookedServices
            search={search}
            language={lang}
          />
        </View>

        {/* WHY CHOOSE US */}

        <View style={styles.contentSection}>
          <WhyChooseUs />
        </View>

        {/* TESTIMONIALS */}

        <View style={styles.contentSection}>
          <Testimonials />
        </View>

        {/* FOOTER BRAND STRIP */}

        <View style={styles.footerBrand}>
          <Sparkles
            size={15}
            color={C.gold}
          />

          <Text style={styles.footerBrandText}>
            OurHub • All Services, One Hub
          </Text>

          <Sparkles
            size={15}
            color={C.gold}
          />
        </View>
      </ScrollView>

      {/* ALL CATEGORIES MODAL */}

      <Modal
        visible={categoriesOpen}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setCategoriesOpen(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setCategoriesOpen(false)}
          />

          <View style={styles.categoriesSheet}>
            {/* HANDLE */}

            <View style={styles.sheetHandle} />

            {/* MODAL HEADER */}

            <View style={styles.modalHeader}>
              <View style={styles.modalTitleArea}>
                <Text style={styles.modalEyebrow}>
                  {t.explore}
                </Text>

                <Text style={styles.modalTitle}>
                  {t.allCategories}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setCategoriesOpen(false)}
                accessibilityRole="button"
                accessibilityLabel={t.close}
              >
                <X
                  size={20}
                  color={C.text}
                />
              </TouchableOpacity>
            </View>

            {/* CATEGORY GRID */}

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.categoryGrid}
            >
              {filteredCategories.map((item) => {
                const Icon = item.Icon;

                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.8}
                    style={styles.categoryCard}
                    onPress={() => openCategory(item.route)}
                  >
                    <View style={styles.categoryIconBox}>
                      <Icon
                        size={29}
                        color={C.gold}
                        strokeWidth={2.1}
                      />
                    </View>

                    <Text style={styles.categoryName}>
                      {isHindi ? item.hi : item.en}
                    </Text>

                    <Text style={styles.categorySubtitle}>
                      {isHindi ? item.subHi : item.subEn}
                    </Text>

                    <View style={styles.categoryArrow}>
                      <ChevronRight
                        size={15}
                        color={C.gold}
                      />
                    </View>
                  </TouchableOpacity>
                );
              })}

              {filteredCategories.length === 0 && (
                <View style={styles.emptyState}>
                  <Search
                    size={28}
                    color={C.gold}
                  />

                  <Text style={styles.emptyTitle}>
                    {t.noServices}
                  </Text>

                  <Text style={styles.emptyText}>
                    {t.tryAnother}
                  </Text>
                </View>
              )}
            </ScrollView>

            {/* MODAL FOOTER */}

            <View style={styles.modalFooter}>
              <Sparkles
                size={14}
                color={C.gold}
              />

              <Text style={styles.modalFooterText}>
                {t.tagline}
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// TRUST ITEM
// --------------------------------------------------

function TrustItem({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) {
  return (
    <View style={styles.trustItem}>
      {icon}

      <Text
        style={styles.trustTitle}
        numberOfLines={2}
      >
        {title}
      </Text>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollContent: {
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 35,
    backgroundColor: "#FFFFFF",
  },

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },

  // SEARCH

  searchSection: {
    marginBottom: 19,
  },

  // QUICK CATEGORIES

  quickSection: {
    marginBottom: 19,
    padding: 13,
    borderRadius: 19,

    // Very light ivory shade
    backgroundColor: "#FFFCF6",

    borderWidth: 1,
    borderColor: "#F2EBDD",
  },

  quickHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
    paddingHorizontal: 2,
  },

  sectionEyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 4,
  },

  quickHeading: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
  },

  viewAllSmall: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EFE5D2",
    backgroundColor: "#FFFFFF",
  },

  viewAllSmallText: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "800",
  },

  quickList: {
    gap: 9,
    paddingVertical: 2,
  },

  quickCategory: {
    width: 76,
    minHeight: 91,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EBDD",

    shadowColor: "#9B865C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },

  quickIconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,

    // Soft gold icon background
    backgroundColor: "#FFF8E9",

    alignItems: "center",
    justifyContent: "center",
    marginBottom: 7,
  },

  quickCategoryText: {
    color: C.text,
    fontSize: 9,
    lineHeight: 12,
    fontWeight: "800",
    textAlign: "center",
  },

  // HERO

  heroSection: {
    marginBottom: 19,
  },

  // TRUST STRIP

  trustStrip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 5,
    marginBottom: 24,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EDF0F4",

    shadowColor: "#253858",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.045,
    shadowRadius: 8,
    elevation: 2,
  },

  trustItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 3,
  },

  trustTitle: {
    color: C.text,
    fontSize: 8,
    fontWeight: "800",
    textAlign: "center",
  },

  trustDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#EDF0F4",
  },

  // POPULAR SERVICES

  popularSection: {
    marginBottom: 25,
  },

  sectionHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingHorizontal: 2,
  },

  headingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  viewAllText: {
    color: C.gold,
    fontSize: 11,
    fontWeight: "800",
  },

  // OTHER CONTENT

  contentSection: {
    marginBottom: 25,
    padding: 1,
  },

  // FOOTER BRAND

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingVertical: 17,

    borderTopWidth: 1,
    borderTopColor: "#F0F1F4",

    marginTop: 5,
  },

  footerBrandText: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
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

  categoriesSheet: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "86%",
    alignSelf: "center",
    paddingHorizontal: 17,
    paddingTop: 12,
    paddingBottom: 24,

    backgroundColor: "#FFFFFF",

    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,

    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: "#E9EDF2",
  },

  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 5,
    alignSelf: "center",
    backgroundColor: "#DDE2E9",
    marginBottom: 19,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },

  modalTitleArea: {
    flex: 1,
  },

  modalEyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 5,
  },

  modalTitle: {
    color: C.navy,
    fontSize: 21,
    fontWeight: "900",
  },

  closeButton: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#F8F9FB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EDF0F4",
  },

  // CATEGORY GRID

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 12,
  },

  categoryCard: {
    width: "48.5%",
    minHeight: 130,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 13,
    marginBottom: 11,
    borderRadius: 18,

    backgroundColor: "#FFFFFF",

    borderWidth: 1,
    borderColor: "#EDF0F4",

    position: "relative",

    shadowColor: "#253858",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 6,
    elevation: 1,
  },

  categoryIconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#FFF8E9",

    marginBottom: 9,
  },

  categoryName: {
    color: C.navy,
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
  },

  categorySubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
    textAlign: "center",
  },

  categoryArrow: {
    position: "absolute",
    right: 8,
    bottom: 8,
  },

  // EMPTY STATE

  emptyState: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 38,

    backgroundColor: "#FFFFFF",

    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#EDF0F4",
  },

  emptyTitle: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 12,
  },

  emptyText: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },

  // MODAL FOOTER

  modalFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingTop: 13,

    borderTopWidth: 1,
    borderTopColor: "#EDF0F4",
  },

  modalFooterText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "600",
    textAlign: "center",
  },
});
