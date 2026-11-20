
import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";

import { router } from "expo-router";

import {
  ArrowRight,
  Search,
  X,
  Sparkles,
  MapPin,
  ChevronRight,
  ShieldCheck,
  Star,
  Zap,
  SlidersHorizontal,
  CalendarCheck,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const C = {
  bg: "#071321",
  surface: "#0D1B2B",
  surface2: "#11243A",
  surface3: "#172C43",
  gold: "#F4C542",
  goldLight: "#FFD96A",
  white: "#FFFFFF",
  text: "#DCE5F0",
  muted: "#8FA1B5",
  border: "#20364D",
  green: "#39C98A",
};

// --------------------------------------------------
// LOCAL IMAGES
// --------------------------------------------------

const SERVICE_IMAGES = {
  // pooja: require("../../../assets/images/categories/religious.png"),
  pooja: require("../../../assets/images/pooja.png"),

  electrician: require("../../../assets/images/home-service/electrician.jpg"),
  plumber: require("../../../assets/images/home-service/plumbing.jpg"),
  ac: require("../../../assets/images/home-service/ac.jpg"),
  cleaning: require("../../../assets/images/home-service/cleaning.jpg"),
  carpenter: require("../../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../../assets/images/home-service/painting.jpg"),
  events: require("../../../assets/images/categories/events.png"),
  web: require("../../../assets/images/web/banner.jpg"),
};

// --------------------------------------------------
// CATEGORIES
// --------------------------------------------------

const CATEGORIES = [
  { id: "all", en: "All Services", hi: "सभी सेवाएं" },
  { id: "home", en: "Home Services", hi: "होम सर्विस" },
  { id: "religious", en: "Religious", hi: "धार्मिक सेवाएं" },
  { id: "events", en: "Events", hi: "इवेंट" },
  { id: "digital", en: "Digital", hi: "डिजिटल सेवाएं" },
];

// --------------------------------------------------
// SERVICES
// --------------------------------------------------

const SERVICES = [
  {
    id: "pooja",
    title: "Pooja Booking",
    hindi: "पूजा बुकिंग",
    category: "religious",
    description: "Book experienced Pandits for pooja",
    hindiDescription: "पूजा के लिए अनुभवी पंडित बुक करें",
    image: SERVICE_IMAGES.pooja,
    route: "/pooja",
    tag: "POPULAR",
  },
  {
    id: "electrician",
    title: "Electrician",
    hindi: "इलेक्ट्रीशियन",
    category: "home",
    description: "Electrical repair & installation",
    hindiDescription: "बिजली की मरम्मत और इंस्टॉलेशन",
    image: SERVICE_IMAGES.electrician,
    route: "/home-services/electrician/book",
    tag: "POPULAR",
  },
  {
    id: "plumber",
    title: "Plumber",
    hindi: "प्लंबर",
    category: "home",
    description: "Plumbing & water solutions",
    hindiDescription: "प्लंबिंग और पानी से जुड़ी सेवाएं",
    image: SERVICE_IMAGES.plumber,
    route: "/home-services/plumber/book",
    tag: "",
  },
  {
    id: "ac",
    title: "AC Repair",
    hindi: "एसी रिपेयर",
    category: "home",
    description: "AC repair & servicing",
    hindiDescription: "एसी रिपेयर और सर्विसिंग",
    image: SERVICE_IMAGES.ac,
    route: "/home-services/ac-repair/book",
    tag: "POPULAR",
  },
  {
    id: "cleaning",
    title: "Home Cleaning",
    hindi: "होम क्लीनिंग",
    category: "home",
    description: "Professional cleaning services",
    hindiDescription: "प्रोफेशनल घर की सफाई",
    image: SERVICE_IMAGES.cleaning,
    route: "/home-services/cleaning/book",
    tag: "",
  },
  {
    id: "carpenter",
    title: "Carpenter",
    hindi: "कारपेंटर",
    category: "home",
    description: "Furniture repair & woodwork",
    hindiDescription: "फर्नीचर रिपेयर और लकड़ी का काम",
    image: SERVICE_IMAGES.carpenter,
    route: "/home-services/carpenter/book",
    tag: "",
  },
  {
    id: "painting",
    title: "Painting",
    hindi: "पेंटिंग",
    category: "home",
    description: "Beautiful home painting",
    hindiDescription: "घर की सुंदर पेंटिंग",
    image: SERVICE_IMAGES.painting,
    route: "/home-services/painting/book",
    tag: "",
  },
  {
    id: "events",
    title: "Event Management",
    hindi: "इवेंट मैनेजमेंट",
    category: "events",
    description: "Make every occasion special",
    hindiDescription: "हर कार्यक्रम को खास बनाएं",
    image: SERVICE_IMAGES.events,
    route: "/eventManagement",
    tag: "TRENDING",
  },
  {
    id: "web",
    title: "Web Development",
    hindi: "वेब डेवलपमेंट",
    category: "digital",
    description: "Website design & development",
    hindiDescription: "वेबसाइट डिजाइन और डेवलपमेंट",
    image: SERVICE_IMAGES.web,
    route: "/web-development/web-development",
    tag: "",
  },
];

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function ServicesScreen() {
  const { width } = useWindowDimensions();

  // Uses the language selected from the app's Global Header.
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const horizontalPadding = 18;
  const cardGap = 12;
  const cardWidth = (width - horizontalPadding * 2 - cardGap) / 2;

  const t = (en: string, hi: string) => (isHindi ? hi : en);

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return SERVICES.filter((item) => {
      const categoryMatch =
        activeCategory === "all" ||
        item.category === activeCategory;

      const searchMatch =
        item.title.toLowerCase().includes(query) ||
        item.hindi.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.hindiDescription.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const openService = (route: string) => {
    router.push(route as any);
  };

  const featuredService = SERVICES.find((item) => item.id === "pooja")!;

  const getTagLabel = (tag: string) => {
    if (tag === "POPULAR") return t("POPULAR", "लोकप्रिय");
    if (tag === "TRENDING") return t("TRENDING", "ट्रेंडिंग");
    return tag;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* BRAND HEADER */}

        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandLogo}>
              <Text style={styles.brandLogoText}>O</Text>
              <View style={styles.logoDot} />
            </View>

            <View>
              <Text style={styles.brandName}>OurHub</Text>
              <Text style={styles.brandCaption}>
                ALL SERVICES, ONE HUB
              </Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.headerTrustBadge}>
              <ShieldCheck size={14} color={C.green} />
              <Text style={styles.headerTrustText}>
                {t("Trusted", "भरोसेमंद")}
              </Text>
            </View>
          </View>
        </View>

        {/* LOCATION / INTRO */}

        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <MapPin size={14} color={C.gold} />
          </View>

          <Text style={styles.locationLabel}>
            {t("SERVICES FOR YOU", "आपके लिए सेवाएं")}
          </Text>

          <View style={styles.locationLine} />

          <Text style={styles.locationHint}>
            {t("Explore", "देखें")}
          </Text>
        </View>

        {/* HERO SECTION */}

        <View style={styles.hero}>
          <View style={styles.heroGlow} />

          <View style={styles.heroTop}>
            <View style={styles.heroBadge}>
              <Sparkles size={12} color={C.gold} />
              <Text style={styles.heroBadgeText}>
                {t("YOUR ONE-STOP SERVICE HUB", "आपका अपना सर्विस हब")}
              </Text>
            </View>

            <View style={styles.heroDecoration}>
              <Zap size={19} color={C.gold} />
            </View>
          </View>

          <Text style={styles.heroTitle}>
            {t("Everything You Need,", "आपकी हर जरूरत,")}
            {"\n"}
            <Text style={styles.heroTitleGold}>
              {t("All in One Place.", "अब एक ही जगह।")}
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t(
              "From home repairs to pooja bookings and digital services — discover the right service for every need.",
              "घर की मरम्मत से लेकर पूजा बुकिंग और डिजिटल सेवाओं तक — अपनी हर जरूरत के लिए सही सेवा चुनें।"
            )}
          </Text>

          <View style={styles.heroBottom}>
            <View style={styles.heroFeature}>
              <ShieldCheck size={15} color={C.gold} />
              <Text style={styles.heroFeatureText}>
                {t("Easy Booking", "आसान बुकिंग")}
              </Text>
            </View>

            <View style={styles.heroFeature}>
              <CalendarCheck size={15} color={C.gold} />
              <Text style={styles.heroFeatureText}>
                {t("Quick Requests", "त्वरित अनुरोध")}
              </Text>
            </View>
          </View>
        </View>

        {/* SEARCH */}

        <View style={styles.searchContainer}>
          <Search size={19} color={C.gold} />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t(
              "Search for a service...",
              "अपनी सेवा खोजें..."
            )}
            placeholderTextColor={C.muted}
            style={styles.searchInput}
            returnKeyType="search"
            selectionColor={C.gold}
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch("")}
              hitSlop={10}
              style={styles.clearSearch}
            >
              <X size={17} color={C.muted} />
            </Pressable>
          )}
        </View>

        {/* CATEGORY FILTER */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              {t("FIND WHAT YOU NEED", "अपनी जरूरत चुनें")}
            </Text>

            <Text style={styles.sectionTitle}>
              {t("Explore Categories", "कैटेगरी देखें")}
            </Text>
          </View>

          <View style={styles.filterIcon}>
            <SlidersHorizontal size={18} color={C.gold} />
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.id;

            return (
              <Pressable
                key={category.id}
                onPress={() => setActiveCategory(category.id)}
                style={({ pressed }) => [
                  styles.categoryChip,
                  active && styles.categoryChipActive,
                  pressed && styles.categoryPressed,
                ]}
              >
                {active && <Sparkles size={12} color={C.bg} />}

                <Text
                  style={[
                    styles.categoryChipText,
                    active && styles.categoryChipTextActive,
                  ]}
                >
                  {isHindi ? category.hi : category.en}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* FEATURED SERVICE */}

        {activeCategory === "all" && search.trim().length === 0 && (
          <>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionEyebrow}>
                  {t("HANDPICKED FOR YOU", "आपके लिए खास")}
                </Text>

                <Text style={styles.sectionTitle}>
                  {t("Featured Service", "विशेष सेवा")}
                </Text>
              </View>

              <View style={styles.featuredStar}>
                <Star size={17} color={C.gold} fill={C.gold} />
              </View>
            </View>

            <Pressable
              onPress={() => openService(featuredService.route)}
              style={({ pressed }) => [
                styles.featuredCard,
                pressed && styles.pressed,
              ]}
            >
              <Image
                source={featuredService.image}
                style={styles.featuredImage}
                resizeMode="cover"
              />

              <View style={styles.featuredShade} />

              <View style={styles.featuredBadge}>
                <Sparkles size={11} color={C.bg} />
                <Text style={styles.featuredBadgeText}>
                  {t("POPULAR CHOICE", "लोकप्रिय सेवा")}
                </Text>
              </View>

              <View style={styles.featuredContent}>
                <Text style={styles.featuredEyebrow}>
                  {t("RELIGIOUS SERVICES", "धार्मिक सेवाएं")}
                </Text>

                <Text style={styles.featuredTitle}>
                  {t("Pooja Booking", "पूजा बुकिंग")}
                </Text>

                <Text style={styles.featuredDescription}>
                  {t(
                    "Book experienced Pandits for your special occasions.",
                    "अपने खास अवसरों के लिए अनुभवी पंडित बुक करें।"
                  )}
                </Text>

                <View style={styles.featuredButton}>
                  <Text style={styles.featuredButtonText}>
                    {t("Explore Service", "सेवा देखें")}
                  </Text>
                  <ArrowRight size={15} color={C.bg} />
                </View>
              </View>
            </Pressable>
          </>
        )}

        {/* SERVICES HEADER */}

        <View style={styles.servicesHeader}>
          <View style={styles.servicesHeaderLeft}>
            <Text style={styles.sectionEyebrow}>
              {t("DISCOVER OUR SERVICES", "हमारी सेवाएं")}
            </Text>

            <Text style={styles.sectionTitle}>
              {activeCategory === "all"
                ? t("All Services", "सभी सेवाएं")
                : t("Available Services", "उपलब्ध सेवाएं")}
            </Text>

            <Text style={styles.servicesSubtitle}>
              {filteredServices.length}{" "}
              {t("services available", "सेवाएं उपलब्ध हैं")}
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {String(filteredServices.length).padStart(2, "0")}
            </Text>
          </View>
        </View>

        {/* SERVICE GRID */}

        {filteredServices.length > 0 && (
          <View style={styles.grid}>
            {filteredServices.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => openService(item.route)}
                style={({ pressed }) => [
                  styles.serviceCard,
                  { width: cardWidth },
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.serviceImageWrap}>
                  <Image
                    source={item.image}
                    style={styles.serviceImage}
                    resizeMode="cover"
                  />

                  <View style={styles.imageShade} />

                  {item.tag ? (
                    <View
                      style={[
                        styles.serviceTag,
                        item.tag === "TRENDING" && styles.trendingTag,
                      ]}
                    >
                      <Text style={styles.serviceTagText}>
                        {getTagLabel(item.tag)}
                      </Text>
                    </View>
                  ) : null}

                  <View style={styles.imageArrow}>
                    <ArrowRight size={15} color={C.bg} />
                  </View>
                </View>

                <View style={styles.serviceInfo}>
                  <Text
                    style={styles.serviceName}
                    numberOfLines={1}
                  >
                    {isHindi ? item.hindi : item.title}
                  </Text>

                  <Text
                    style={styles.serviceDescription}
                    numberOfLines={2}
                  >
                    {isHindi
                      ? item.hindiDescription
                      : item.description}
                  </Text>

                  <View style={styles.serviceFooter}>
                    <Text style={styles.bookNow}>
                      {t("Book Now", "बुक करें")}
                    </Text>

                    <ChevronRight size={16} color={C.gold} />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* EMPTY STATE */}

        {filteredServices.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Search size={27} color={C.gold} />
            </View>

            <Text style={styles.emptyTitle}>
              {t("No Services Found", "कोई सेवा नहीं मिली")}
            </Text>

            <Text style={styles.emptyDescription}>
              {t(
                "Try searching with a different keyword or choose another category.",
                "किसी दूसरे शब्द से खोजें या दूसरी कैटेगरी चुनें।"
              )}
            </Text>

            <Pressable
              style={styles.resetButton}
              onPress={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              <Text style={styles.resetButtonText}>
                {t("Show All Services", "सभी सेवाएं देखें")}
              </Text>
              <ArrowRight size={14} color={C.bg} />
            </Pressable>
          </View>
        )}

        {/* TRUST CARD */}

        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <ShieldCheck size={23} color={C.gold} />
          </View>

          <View style={styles.trustContent}>
            <Text style={styles.trustTitle}>
              {t("Booking Made Simple", "बुकिंग अब आसान")}
            </Text>

            <Text style={styles.trustDescription}>
              {t(
                "Choose your required service and send your booking request. OurHub makes it simple.",
                "अपनी जरूरत की सेवा चुनें और बुकिंग अनुरोध भेजें। OurHub के साथ यह आसान है।"
              )}
            </Text>
          </View>

          <View style={styles.trustArrow}>
            <ChevronRight size={18} color={C.gold} />
          </View>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <View style={styles.footerBrand}>
            <View style={styles.footerLogo}>
              <Text style={styles.footerLogoText}>O</Text>
            </View>

            <View style={styles.footerBrandText}>
              <Text style={styles.footerTitle}>OurHub Services</Text>
              <Text style={styles.footerTagline}>
                {t("All Services, One Hub.", "सभी सेवाएं, एक ही जगह।")}
              </Text>
            </View>
          </View>

          <View style={styles.footerDivider} />

          <View style={styles.footerBottom}>
            <Text style={styles.footerCopyright}>
              © 2026 OurHub Services
            </Text>

            <Text style={styles.footerRights}>
              {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  // HEADER

  header: {
    paddingHorizontal: 20,
    paddingTop: 17,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  brandLogo: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    shadowColor: C.gold,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  brandLogoText: {
    color: C.bg,
    fontSize: 26,
    fontWeight: "900",
  },

  logoDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.white,
    top: 8,
    right: 8,
  },

  brandName: {
    color: C.white,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 0.2,
  },

  brandCaption: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.35,
    marginTop: 3,
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerTrustBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "rgba(57,201,138,0.09)",
    borderWidth: 1,
    borderColor: "rgba(57,201,138,0.2)",
  },

  headerTrustText: {
    color: C.green,
    fontSize: 10,
    fontWeight: "800",
  },

  // LOCATION

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 21,
    gap: 8,
    marginBottom: 15,
  },

  locationIcon: {
    width: 25,
    height: 25,
    borderRadius: 9,
    backgroundColor: "rgba(244,197,66,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },

  locationLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  locationLine: {
    flex: 1,
    height: 1,
    backgroundColor: C.border,
    marginLeft: 4,
  },

  locationHint: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "800",
  },

  // HERO

  hero: {
    marginHorizontal: 18,
    padding: 20,
    borderRadius: 24,
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: "#34465C",
    overflow: "hidden",
  },

  heroGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(244,197,66,0.055)",
    top: -85,
    right: -55,
  },

  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(244,197,66,0.1)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.2)",
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  heroBadgeText: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.6,
  },

  heroDecoration: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#293B50",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#3B5068",
  },

  heroTitle: {
    color: C.white,
    fontSize: 27,
    lineHeight: 35,
    fontWeight: "900",
    marginTop: 19,
    letterSpacing: -0.6,
  },

  heroTitleGold: {
    color: C.gold,
  },

  heroDescription: {
    color: "#B4C1D0",
    fontSize: 11,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: 310,
  },

  heroBottom: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 18,
    marginTop: 19,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#35465B",
  },

  heroFeature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  heroFeatureText: {
    color: C.goldLight,
    fontSize: 9,
    fontWeight: "800",
  },

  // SEARCH

  searchContainer: {
    height: 54,
    marginHorizontal: 18,
    marginTop: 19,
    paddingHorizontal: 15,
    borderRadius: 16,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  searchInput: {
    flex: 1,
    color: C.white,
    fontSize: 12,
    fontWeight: "500",
    paddingVertical: 0,
  },

  clearSearch: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: C.surface2,
    alignItems: "center",
    justifyContent: "center",
  },

  // SECTION HEADERS

  sectionHeader: {
    marginTop: 27,
    marginBottom: 14,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionEyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.35,
    marginBottom: 6,
  },

  sectionTitle: {
    color: C.white,
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.3,
  },

  filterIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  // CATEGORY FILTER

  categoryList: {
    paddingHorizontal: 18,
    gap: 9,
    paddingBottom: 3,
  },

  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 15,
    paddingVertical: 11,
    backgroundColor: C.surface,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: C.border,
  },

  categoryChipActive: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },

  categoryChipText: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
  },

  categoryChipTextActive: {
    color: C.bg,
  },

  categoryPressed: {
    opacity: 0.8,
  },

  // FEATURED SERVICE

  featuredStar: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  featuredCard: {
    height: 218,
    marginHorizontal: 18,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.border,
  },

  featuredImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  featuredShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(3, 10, 20, 0.64)",
  },

  featuredBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.gold,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  featuredBadgeText: {
    color: C.bg,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  featuredContent: {
    flex: 1,
    padding: 17,
    justifyContent: "flex-end",
    alignItems: "flex-start",
  },

  featuredEyebrow: {
    color: C.goldLight,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.2,
    marginBottom: 5,
  },

  featuredTitle: {
    color: C.white,
    fontSize: 23,
    fontWeight: "900",
  },

  featuredDescription: {
    color: "#E1E7EE",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
    maxWidth: 270,
  },

  featuredButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: C.gold,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 9,
    marginTop: 11,
  },

  featuredButtonText: {
    color: C.bg,
    fontSize: 9,
    fontWeight: "900",
  },

  // SERVICE HEADER

  servicesHeader: {
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  servicesHeaderLeft: {
    flex: 1,
  },

  servicesSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },

  countBadge: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  countText: {
    color: C.gold,
    fontSize: 14,
    fontWeight: "900",
  },

  // SERVICE GRID

  grid: {
    paddingHorizontal: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 13,
  },

  serviceCard: {
    backgroundColor: C.surface,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.border,
  },

  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.985 }],
  },

  serviceImageWrap: {
    height: 119,
    backgroundColor: C.surface2,
    overflow: "hidden",
    position: "relative",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  imageShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.12)",
  },

  serviceTag: {
    position: "absolute",
    top: 9,
    left: 9,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: C.gold,
  },

  trendingTag: {
    backgroundColor: C.green,
  },

  serviceTagText: {
    color: C.bg,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.35,
  },

  imageArrow: {
    position: "absolute",
    right: 9,
    bottom: 9,
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
  },

  serviceInfo: {
    paddingHorizontal: 11,
    paddingTop: 11,
    paddingBottom: 10,
  },

  serviceName: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
  },

  serviceDescription: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 6,
    minHeight: 28,
  },

  serviceFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  bookNow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
  },

  // EMPTY STATE

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 42,
    marginHorizontal: 18,
    borderRadius: 20,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },

  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 21,
    backgroundColor: C.surface2,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  emptyTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
  },

  emptyDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 17,
    marginTop: 7,
    textAlign: "center",
  },

  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.gold,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 11,
    marginTop: 17,
  },

  resetButtonText: {
    color: C.bg,
    fontSize: 10,
    fontWeight: "900",
  },

  // TRUST CARD

  trustCard: {
    marginHorizontal: 18,
    marginTop: 27,
    padding: 14,
    borderRadius: 18,
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  trustIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#29364A",
    alignItems: "center",
    justifyContent: "center",
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    color: C.white,
    fontSize: 11,
    fontWeight: "900",
  },

  trustDescription: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 5,
  },

  trustArrow: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "rgba(244,197,66,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },

  // FOOTER

  footer: {
    marginTop: 30,
    paddingHorizontal: 21,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  footerLogo: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
  },

  footerLogoText: {
    color: C.bg,
    fontSize: 23,
    fontWeight: "900",
  },

  footerBrandText: {
    flex: 1,
  },

  footerTitle: {
    color: C.white,
    fontSize: 13,
    fontWeight: "900",
  },

  footerTagline: {
    color: C.gold,
    fontSize: 9,
    marginTop: 4,
    fontWeight: "600",
  },

  footerDivider: {
    height: 1,
    backgroundColor: C.border,
    marginTop: 17,
    marginBottom: 12,
  },

  footerBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
  },

  footerCopyright: {
    color: "#718196",
    fontSize: 9,
  },

  footerRights: {
    color: "#718196",
    fontSize: 9,
  },
});
