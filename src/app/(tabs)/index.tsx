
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
  Star,
  X,
  Zap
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
// OURHUB PREMIUM COLORS
// --------------------------------------------------

const C = {
  background: "#030B16",
  navy: "#071321",
  card: "#0B1B2D",
  cardLight: "#10243A",
  gold: "#F4C542",
  goldLight: "#FFD96A",
  white: "#FFFFFF",
  text: "#E8EEF7",
  muted: "#91A2B6",
  border: "rgba(244,197,66,0.24)",
  overlay: "rgba(0,0,0,0.78)",
  green: "#35D39A",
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
            strokeWidth={2.2}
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
        barStyle="light-content"
        backgroundColor={C.background}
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
                  strokeWidth={2.2}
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
          <WhyChooseUs  />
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
                  color={C.white}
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
                {t.tagline || (isHindi
                  ? "OurHub के साथ अपनी जरूरत की सेवाएं पाएं"
                  : "Find the services you need with OurHub")}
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
    backgroundColor: C.background,
  },

  screen: {
    flex: 1,
    backgroundColor: C.background,
  },

  scrollContent: {
    paddingHorizontal: 13,
    paddingTop: 10,
    paddingBottom: 35,
  },

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },

  // SEARCH

  searchSection: {
    marginBottom: 17,
  },

  // QUICK CATEGORIES

  quickSection: {
    marginBottom: 17,
  },

  quickHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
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
    color: C.white,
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
    borderColor: C.border,
    backgroundColor: C.card,
  },

  viewAllSmallText: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "800",
  },

  quickList: {
    gap: 8,
    paddingVertical: 2,
  },

  quickCategory: {
    width: 73,
    minHeight: 89,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 15,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.19)",
  },

  quickIconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(244,197,66,0.09)",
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
    marginBottom: 17,
  },

  // TRUST STRIP

  trustStrip: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 5,
    marginBottom: 23,
    borderRadius: 16,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.15)",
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
    backgroundColor: C.border,
  },

  // POPULAR SERVICES

  popularSection: {
    marginBottom: 24,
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
    color: C.white,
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
    marginBottom: 24,
  },

  // FOOTER BRAND

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: C.border,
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
    backgroundColor: "#081625",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: C.border,
  },

  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 5,
    alignSelf: "center",
    backgroundColor: "#65758A",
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
    color: C.white,
    fontSize: 21,
    fontWeight: "900",
  },

  closeButton: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: C.cardLight,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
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
    minHeight: 126,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 13,
    marginBottom: 10,
    borderRadius: 17,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.25)",
    position: "relative",
  },

  categoryIconBox: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.09)",
    marginBottom: 8,
  },

  categoryName: {
    color: C.white,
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
    backgroundColor: C.card,
    borderRadius: 17,
  },

  emptyTitle: {
    color: C.white,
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
    borderTopColor: C.border,
  },

  modalFooterText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "600",
    textAlign: "center",
  },

});
