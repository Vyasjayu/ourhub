
import React, { useMemo, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ArrowUpRight,
  Crown,
  Sparkles,
  Star,
  ShieldCheck,
  Search,
  X,
  ArrowRight,
  Grid2X2,
  CheckCircle2,
} from "lucide-react-native";

/* =========================================================
   TYPES
========================================================= */

interface Props {
  search?: string;
  onMoreClick: () => void;
  language?: "en" | "hi";
}

interface Category {
  id: string;
  title: string;
  hindiTitle: string;
  image: ImageSourcePropType;
  rating: string;
  link: string;
  tag: string;
  hindiTag: string;
  description: string;
  hindiDescription: string;
}

/* =========================================================
   WHITE + GOLD THEME
========================================================= */

const GOLD = "#B88722";
const GOLD_LIGHT = "#D4A63C";
const GOLD_PALE = "#FBF7EC";

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CARD_2 = "#F8FAFC";

const WHITE = "#FFFFFF";
const NAVY = "#172B45";
const TEXT = "#263449";

const MUTED = "#8190A3";
const MUTED_LIGHT = "#64748B";

const BORDER = "#E7EAF0";
const GOLD_BORDER = "#EDE1C4";

/* =========================================================
   LOCAL IMAGES
========================================================= */

const LOCAL_IMAGES = {
  pooja: require("../../assets/images/categories/religious.png"),
  electrician: require("../../assets/images/home-service/electrician.jpg"),
  acRepair: require("../../assets/images/home-service/ac.jpg"),
  plumbing: require("../../assets/images/home-service/plumbing.jpg"),
  carpenter: require("../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../assets/images/home-service/painting.jpg"),
  cleaning: require("../../assets/images/home-service/cleaning.jpg"),
  deepCleaning: require("../../assets/images/home-service/cleaning.jpg"),
  applianceRepair: require("../../assets/images/home-service/appliance.jpg"),
  washingMachine: require("../../assets/images/home-service/washing-machine.jpg"),
  events: require("../../assets/images/categories/events.png"),
  construction: require("../../assets/images/categories/construction.png"),
  webDevelopment: require("../../assets/images/web/banner.jpg"),
  websiteDesign: require("../../assets/images/web/banner.jpg"),
};

/* =========================================================
   POPULAR CATEGORIES
========================================================= */

const categories: Category[] = [
  {
    id: "pooja",
    title: "Pooja Booking",
    hindiTitle: "पूजा बुकिंग",
    image: LOCAL_IMAGES.pooja,
    rating: "4.9",
    link: "/pooja",
    tag: "Sacred",
    hindiTag: "पवित्र",
    description: "Book trusted Pandits & Pooja services",
    hindiDescription: "भरोसेमंद पंडित और पूजा सर्विस बुक करें",
  },
  {
    id: "electrician",
    title: "Electrician",
    hindiTitle: "इलेक्ट्रीशियन",
    image: LOCAL_IMAGES.electrician,
    rating: "4.8",
    link: "/home-services/electrician/book",
    tag: "Expert",
    hindiTag: "एक्सपर्ट",
    description: "Expert electrical services at your doorstep",
    hindiDescription: "घर पर एक्सपर्ट इलेक्ट्रिकल सर्विस",
  },
  {
    id: "ac-repair",
    title: "AC Repair",
    hindiTitle: "एसी रिपेयर",
    image: LOCAL_IMAGES.acRepair,
    rating: "4.8",
    link: "/home-services/ac-repair/book",
    tag: "Trending",
    hindiTag: "ट्रेंडिंग",
    description: "Fast AC repair & service",
    hindiDescription: "फास्ट एसी रिपेयर और सर्विस",
  },
  {
    id: "events",
    title: "Event Management",
    hindiTitle: "इवेंट मैनेजमेंट",
    image: LOCAL_IMAGES.events,
    rating: "4.9",
    link: "/eventManagement",
    tag: "Premium",
    hindiTag: "प्रीमियम",
    description: "Make your events memorable",
    hindiDescription: "अपने इवेंट को शानदार बनाएं",
  },
  {
    id: "web-development",
    title: "Web Development",
    hindiTitle: "वेब डेवलपमेंट",
    image: LOCAL_IMAGES.webDevelopment,
    rating: "5.0",
    link: "/web-development/web-development",
    tag: "Popular",
    hindiTag: "लोकप्रिय",
    description: "Modern websites for your business",
    hindiDescription: "आपके बिजनेस के लिए मॉडर्न वेबसाइट",
  },
  {
    id: "construction",
    title: "Construction",
    hindiTitle: "कंस्ट्रक्शन",
    image: LOCAL_IMAGES.construction,
    rating: "4.8",
    link: "/construction",
    tag: "Trusted",
    hindiTag: "भरोसेमंद",
    description: "Build your dream project",
    hindiDescription: "अपने सपनों का प्रोजेक्ट बनाएं",
  },
];

/* =========================================================
   ALL CATEGORIES
========================================================= */

const allCategories: Category[] = [
  ...categories,
  {
    id: "plumber",
    title: "Plumber",
    hindiTitle: "प्लंबर",
    image: LOCAL_IMAGES.plumbing,
    rating: "4.8",
    link: "/home-services/plumber/book",
    tag: "Expert",
    hindiTag: "एक्सपर्ट",
    description: "Tap, leakage and pipe repair services",
    hindiDescription: "नल, लीकेज और पाइप रिपेयर सर्विस",
  },
  {
    id: "carpenter",
    title: "Carpenter",
    hindiTitle: "कारपेंटर",
    image: LOCAL_IMAGES.carpenter,
    rating: "4.8",
    link: "/home-services/carpenter/book",
    tag: "Skilled",
    hindiTag: "कुशल कारीगर",
    description: "Furniture repair and woodwork",
    hindiDescription: "फर्नीचर रिपेयर और लकड़ी का काम",
  },
  {
    id: "wedding-planner",
    title: "Wedding Planner",
    hindiTitle: "वेडिंग प्लानर",
    image: LOCAL_IMAGES.events,
    rating: "4.9",
    link: "/eventManagement",
    tag: "Premium",
    hindiTag: "प्रीमियम",
    description: "Plan your dream wedding",
    hindiDescription: "अपनी शादी को शानदार बनाएं",
  },
  {
    id: "vastu",
    title: "Vastu Consultation",
    hindiTitle: "वास्तु परामर्श",
    image: LOCAL_IMAGES.pooja,
    rating: "4.9",
    link: "/pooja",
    tag: "Guidance",
    hindiTag: "मार्गदर्शन",
    description: "Vastu guidance for home and business",
    hindiDescription: "घर और बिजनेस के लिए वास्तु सलाह",
  },
  {
    id: "painter",
    title: "Painter",
    hindiTitle: "पेंटर",
    image: LOCAL_IMAGES.painting,
    rating: "4.7",
    link: "/home-services/painting/book",
    tag: "Fresh Look",
    hindiTag: "नया लुक",
    description: "Home painting and wall finishing",
    hindiDescription: "घर की पेंटिंग और वॉल फिनिशिंग",
  },
  {
    id: "home-cleaning",
    title: "Home Cleaning",
    hindiTitle: "होम क्लीनिंग",
    image: LOCAL_IMAGES.cleaning,
    rating: "4.8",
    link: "/home-services/cleaning/book",
    tag: "Popular",
    hindiTag: "लोकप्रिय",
    description: "Professional home cleaning services",
    hindiDescription: "प्रोफेशनल घर की सफाई",
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    hindiTitle: "डीप क्लीनिंग",
    image: LOCAL_IMAGES.deepCleaning,
    rating: "4.8",
    link: "/home-services/cleaning/book",
    tag: "Premium",
    hindiTag: "प्रीमियम",
    description: "Detailed cleaning for every corner",
    hindiDescription: "घर के हर कोने की गहरी सफाई",
  },
  {
    id: "appliance-repair",
    title: "Appliance Repair",
    hindiTitle: "अप्लायंस रिपेयर",
    image: LOCAL_IMAGES.applianceRepair,
    rating: "4.7",
    link: "/home-services/appliance-repair/book",
    tag: "Reliable",
    hindiTag: "भरोसेमंद",
    description: "Repair services for home appliances",
    hindiDescription: "घरेलू उपकरणों की रिपेयर सर्विस",
  },
  {
    id: "washing-machine",
    title: "Washing Machine",
    hindiTitle: "वॉशिंग मशीन",
    image: LOCAL_IMAGES.washingMachine,
    rating: "4.7",
    link: "/home-services/appliance-repair/book",
    tag: "Quick Fix",
    hindiTag: "जल्दी रिपेयर",
    description: "Washing machine service and repair",
    hindiDescription: "वॉशिंग मशीन सर्विस और रिपेयर",
  },
  {
    id: "wall-painting",
    title: "Wall Painting",
    hindiTitle: "वॉल पेंटिंग",
    image: LOCAL_IMAGES.painting,
    rating: "4.8",
    link: "/home-services/painting/book",
    tag: "Home Makeover",
    hindiTag: "घर का नया लुक",
    description: "Refresh your walls with expert painters",
    hindiDescription: "एक्सपर्ट पेंटर से दीवारों को नया लुक दें",
  },
  {
    id: "website-design",
    title: "Website Design",
    hindiTitle: "वेबसाइट डिजाइन",
    image: LOCAL_IMAGES.websiteDesign,
    rating: "5.0",
    link: "/web-development/web-development",
    tag: "Digital",
    hindiTag: "डिजिटल",
    description: "Professional websites for your business",
    hindiDescription: "आपके बिजनेस के लिए प्रोफेशनल वेबसाइट",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function PopularCategories({
  search = "",
  language = "en",
}: Props) {
  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [sheetSearch, setSheetSearch] = useState("");

  const isHindi = language === "hi";

  const t = {
    eyebrow: isHindi ? "आपके लिए चुनी गई सर्विस" : "CURATED FOR YOU",
    popular: isHindi ? "लोकप्रिय सर्विस" : "Popular Services",
    subtitle: isHindi
      ? "आपकी जरूरत के लिए भरोसेमंद प्रोफेशनल"
      : "Trusted professionals for your everyday needs",
    viewAll: isHindi ? "सभी देखें" : "View All",
    topRated: isHindi ? "टॉप रेटेड" : "TOP RATED",
    noServices: isHindi ? "कोई सर्विस नहीं मिली" : "No services found",
    tryAnother: isHindi ? "दूसरा कीवर्ड इस्तेमाल करें" : "Try another search keyword",
    verified: isHindi ? "वेरिफाइड" : "VERIFIED",
    bookNow: isHindi ? "अभी देखें" : "Explore Now",
    allCategories: isHindi ? "सभी कैटेगरी" : "All Categories",
    chooseService: isHindi
      ? "अपनी जरूरत के अनुसार सर्विस चुनें"
      : "Find the right service for your needs",
    close: isHindi ? "बंद करें" : "Close",
    searchPlaceholder: isHindi ? "सर्विस खोजें..." : "Search services...",
    noSheetServices: isHindi
      ? "इस नाम की कोई सर्विस नहीं मिली"
      : "No matching services found",
    available: isHindi ? "सर्विस उपलब्ध" : "services available",
  };

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      [
        category.title,
        category.hindiTitle,
        category.tag,
        category.hindiTag,
        category.description,
        category.hindiDescription,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const filteredAllCategories = useMemo(() => {
    const query = sheetSearch.trim().toLowerCase();

    if (!query) return allCategories;

    return allCategories.filter((category) =>
      [
        category.title,
        category.hindiTitle,
        category.tag,
        category.hindiTag,
        category.description,
        category.hindiDescription,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [sheetSearch]);

  const openCategory = (category: Category) => {
    router.push(category.link as any);
  };

  const openSheetCategory = (category: Category) => {
    setIsSheetVisible(false);
    setSheetSearch("");
    router.push(category.link as any);
  };

  const closeSheet = () => {
    setIsSheetVisible(false);
    setSheetSearch("");
  };

  /* =========================================================
     POPULAR CARD
  ========================================================= */

  const renderCategoryCard = (category: Category, index: number) => (
    <Pressable
      key={category.id}
      onPress={() => openCategory(category)}
      accessibilityRole="button"
      accessibilityLabel={isHindi ? category.hindiTitle : category.title}
      style={({ pressed }) => [
        styles.popularCard,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={category.image}
        style={styles.popularImage}
        resizeMode="cover"
      />

      <LinearGradient
        colors={[
          "rgba(4,10,18,0.04)",
          "rgba(4,10,18,0.20)",
          "rgba(3,9,17,0.94)",
        ]}
        locations={[0, 0.38, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View style={styles.cardTopRow}>
        <View style={styles.tagPill}>
          <Sparkles size={11} color={GOLD_LIGHT} />
          <Text style={styles.tagText}>
            {isHindi ? category.hindiTag : category.tag}
          </Text>
        </View>

        <View style={styles.ratingPill}>
          <Star size={11} color={GOLD_LIGHT} fill={GOLD_LIGHT} />
          <Text style={styles.ratingText}>{category.rating}</Text>
        </View>
      </View>

      {index === 0 && (
        <View style={styles.featuredBadge}>
          <Crown size={11} color={NAVY} />
          <Text style={styles.featuredBadgeText}>
            {t.topRated}
          </Text>
        </View>
      )}

      <View style={styles.cardBottom}>
        <View style={styles.verifiedRow}>
          <ShieldCheck size={13} color={GOLD_LIGHT} />
          <Text style={styles.verifiedText}>{t.verified}</Text>
        </View>

        <Text style={styles.popularTitle} numberOfLines={1}>
          {isHindi ? category.hindiTitle : category.title}
        </Text>

        <Text style={styles.popularDescription} numberOfLines={2}>
          {isHindi ? category.hindiDescription : category.description}
        </Text>

        <View style={styles.cardAction}>
          <Text style={styles.cardActionText}>{t.bookNow}</Text>
          <ArrowUpRight size={16} color={NAVY} strokeWidth={2.7} />
        </View>
      </View>
    </Pressable>
  );

  /* =========================================================
     BOTTOM SHEET CATEGORY CARD
  ========================================================= */

  const renderSheetCategory = (category: Category) => (
    <Pressable
      key={category.id}
      onPress={() => openSheetCategory(category)}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.sheetCategory,
        pressed && styles.sheetCardPressed,
      ]}
    >
      <View style={styles.sheetImageWrap}>
        <Image
          source={category.image}
          style={styles.sheetImage}
          resizeMode="cover"
        />

        <LinearGradient
          colors={["transparent", "rgba(4,10,18,0.25)"]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />

        <View style={styles.sheetRating}>
          <Star size={10} color={GOLD_LIGHT} fill={GOLD_LIGHT} />
          <Text style={styles.sheetRatingText}>
            {category.rating}
          </Text>
        </View>
      </View>

      <View style={styles.sheetCardBody}>
        <Text style={styles.sheetCategoryTitle} numberOfLines={2}>
          {isHindi ? category.hindiTitle : category.title}
        </Text>

        <Text
          style={styles.sheetCategoryDescription}
          numberOfLines={2}
        >
          {isHindi ? category.hindiDescription : category.description}
        </Text>

        <View style={styles.sheetCardFooter}>
          <View style={styles.sheetVerified}>
            <CheckCircle2 size={11} color={GOLD} />
            <Text style={styles.sheetVerifiedText}>
              {t.verified}
            </Text>
          </View>

          <View style={styles.sheetArrow}>
            <ArrowUpRight size={15} color={NAVY} strokeWidth={2.7} />
          </View>
        </View>
      </View>
    </Pressable>
  );

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.sectionHeader}>
        <View style={styles.headingContent}>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowIcon}>
              <Sparkles size={12} color={GOLD} />
            </View>

            <Text style={styles.eyebrow}>{t.eyebrow}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t.popular}</Text>

          <Text style={styles.sectionSubtitle}>
            {t.subtitle}
          </Text>
        </View>

        <Pressable
          onPress={() => {
            setSheetSearch("");
            setIsSheetVisible(true);
          }}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Grid2X2 size={13} color={GOLD} />
          <Text style={styles.viewAllText}>{t.viewAll}</Text>
          <ArrowUpRight size={14} color={GOLD} />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.popularList}
        keyboardShouldPersistTaps="handled"
      >
        {filteredCategories.length > 0 ? (
          filteredCategories.map(renderCategoryCard)
        ) : (
          <View style={styles.emptyPopular}>
            <Search size={25} color={GOLD} />
            <Text style={styles.emptyTitle}>{t.noServices}</Text>
            <Text style={styles.emptySubtitle}>{t.tryAnother}</Text>
          </View>
        )}
      </ScrollView>

      {/* ALL CATEGORIES BOTTOM SHEET */}

      <Modal
        visible={isSheetVisible}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={closeSheet}
      >
        <StatusBar barStyle="dark-content" />

        <View style={styles.modalRoot}>
          <Pressable
            style={styles.backdrop}
            onPress={closeSheet}
          />

          <View style={styles.bottomSheet}>
            <View style={styles.sheetHandle} />

            {/* HEADER */}

            <View style={styles.sheetHeader}>
              <View style={styles.sheetHeadingLeft}>
                <LinearGradient
                  colors={[GOLD_LIGHT, GOLD]}
                  style={styles.sheetHeaderIcon}
                >
                  <Grid2X2 size={21} color={WHITE} />
                </LinearGradient>

                <View style={styles.sheetHeaderText}>
                  <Text style={styles.sheetTitle}>
                    {t.allCategories}
                  </Text>

                  <Text style={styles.sheetSubtitle}>
                    {t.chooseService}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={closeSheet}
                accessibilityRole="button"
                accessibilityLabel={t.close}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <X size={19} color={NAVY} />
              </Pressable>
            </View>

            {/* SEARCH */}

            <View style={styles.searchBox}>
              <Search size={19} color={GOLD} />

              <TextInput
                value={sheetSearch}
                onChangeText={setSheetSearch}
                placeholder={t.searchPlaceholder}
                placeholderTextColor={MUTED}
                style={styles.searchInput}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                clearButtonMode="while-editing"
              />

              {sheetSearch.length > 0 && (
                <Pressable
                  onPress={() => setSheetSearch("")}
                  style={styles.clearSearchButton}
                >
                  <X size={15} color={MUTED_LIGHT} />
                </Pressable>
              )}
            </View>

            {/* RESULTS */}

            <View style={styles.resultsRow}>
              <Text style={styles.resultsLabel}>
                {isHindi ? "सभी सर्विस" : "EXPLORE SERVICES"}
              </Text>

              <View style={styles.resultsCountWrap}>
                <View style={styles.countDot} />
                <Text style={styles.resultsCount}>
                  {filteredAllCategories.length} {t.available}
                </Text>
              </View>
            </View>

            {/* CATEGORY GRID */}

            <ScrollView
              style={styles.sheetScroll}
              contentContainerStyle={styles.sheetList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {filteredAllCategories.length > 0 ? (
                <View style={styles.sheetGrid}>
                  {filteredAllCategories.map(renderSheetCategory)}
                </View>
              ) : (
                <View style={styles.emptySheet}>
                  <View style={styles.emptyIconWrap}>
                    <Search size={27} color={GOLD} />
                  </View>

                  <Text style={styles.emptySheetTitle}>
                    {t.noSheetServices}
                  </Text>

                  <Text style={styles.emptySheetSubtitle}>
                    {t.tryAnother}
                  </Text>

                  <Pressable
                    onPress={() => setSheetSearch("")}
                    style={styles.resetSearchButton}
                  >
                    <Text style={styles.resetSearchText}>
                      {isHindi
                        ? "सभी सर्विस देखें"
                        : "Show all services"}
                    </Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>

            {/* BOTTOM BAR */}

            <View style={styles.sheetBottomBar}>
              <View style={styles.bottomBarInfo}>
                <View style={styles.bottomBarDot} />

                <Text style={styles.bottomBarText}>
                  {isHindi
                    ? "आपकी जरूरत, हमारी सर्विस"
                    : "Your needs, our services"}
                </Text>
              </View>

              <Pressable
                onPress={closeSheet}
                style={({ pressed }) => [
                  styles.doneButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.doneButtonText}>
                  {isHindi ? "हो गया" : "Done"}
                </Text>
                <ArrowRight size={14} color={NAVY} />
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* =========================================================
   PROFESSIONAL WHITE + GOLD STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: 14,
    backgroundColor: BG,
  },

  /* SECTION HEADER */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginBottom: 17,
  },

  headingContent: {
    flex: 1,
    paddingRight: 7,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 8,
  },

  eyebrowIcon: {
    width: 21,
    height: 21,
    borderRadius: 7,
    backgroundColor: GOLD_PALE,
    alignItems: "center",
    justifyContent: "center",
  },

  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  sectionTitle: {
    color: NAVY,
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -0.8,
  },

  sectionSubtitle: {
    color: MUTED_LIGHT,
    fontSize: 11,
    marginTop: 5,
    lineHeight: 16,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: GOLD_PALE,
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 11,
  },

  viewAllText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "900",
  },

  /* POPULAR CARDS */

  popularList: {
    paddingHorizontal: 18,
    paddingBottom: 9,
    gap: 13,
  },

  popularCard: {
    width: 222,
    height: 286,
    backgroundColor: CARD,
    borderRadius: 23,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
  },

  popularImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 11,
  },

  tagPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(5,12,22,0.82)",
    borderColor: "rgba(244,197,66,0.3)",
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  tagText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "800",
  },

  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(5,12,22,0.82)",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  ratingText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "900",
  },

  featuredBadge: {
    position: "absolute",
    top: 51,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    backgroundColor: GOLD_LIGHT,
    borderRadius: 9,
  },

  featuredBadgeText: {
    color: NAVY,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  cardBottom: {
    position: "absolute",
    left: 13,
    right: 13,
    bottom: 13,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 7,
  },

  verifiedText: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  popularTitle: {
    color: WHITE,
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  popularDescription: {
    color: "#F1F5F9",
    fontSize: 11,
    lineHeight: 16,
    marginTop: 6,
    minHeight: 32,
  },

  cardAction: {
    marginTop: 12,
    height: 38,
    backgroundColor: GOLD_LIGHT,
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cardActionText: {
    color: NAVY,
    fontSize: 11,
    fontWeight: "900",
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  /* EMPTY POPULAR */

  emptyPopular: {
    width: 255,
    minHeight: 175,
    backgroundColor: CARD,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  emptyTitle: {
    color: NAVY,
    fontWeight: "900",
    fontSize: 14,
    marginTop: 11,
  },

  emptySubtitle: {
    color: MUTED_LIGHT,
    fontSize: 11,
    marginTop: 6,
    textAlign: "center",
  },

  /* MODAL */

  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(15,23,42,0.20)",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(15,23,42,0.45)",
  },

  bottomSheet: {
    height: "88%",
    backgroundColor: BG,
    borderTopLeftRadius: 29,
    borderTopRightRadius: 29,
    paddingTop: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: GOLD_BORDER,
  },

  sheetHandle: {
    width: 43,
    height: 4,
    borderRadius: 10,
    backgroundColor: "#D5DCE5",
    alignSelf: "center",
    marginBottom: 18,
  },

  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingBottom: 17,
  },

  sheetHeadingLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  sheetHeaderIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  sheetHeaderText: {
    flex: 1,
  },

  sheetTitle: {
    color: NAVY,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.6,
  },

  sheetSubtitle: {
    color: MUTED_LIGHT,
    fontSize: 11,
    marginTop: 4,
  },

  closeButton: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: CARD_2,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },

  /* SEARCH */

  searchBox: {
    height: 51,
    marginHorizontal: 18,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 15,
    backgroundColor: CARD_2,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  searchInput: {
    flex: 1,
    color: NAVY,
    fontSize: 13,
    paddingVertical: 0,
    height: "100%",
  },

  clearSearchButton: {
    width: 29,
    height: 29,
    alignItems: "center",
    justifyContent: "center",
  },

  /* RESULTS */

  resultsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 19,
    marginTop: 19,
    marginBottom: 13,
  },

  resultsLabel: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  resultsCountWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  countDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: GOLD,
  },

  resultsCount: {
    color: MUTED_LIGHT,
    fontSize: 10,
    fontWeight: "700",
  },

  /* GRID */

  sheetScroll: {
    flex: 1,
  },

  sheetList: {
    paddingHorizontal: 15,
    paddingTop: 2,
    paddingBottom: 20,
  },

  sheetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 13,
  },

  sheetCategory: {
    width: "48.5%",
    backgroundColor: CARD,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 2,
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  sheetCardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
    borderColor: GOLD,
  },

  sheetImageWrap: {
    height: 112,
    width: "100%",
    backgroundColor: CARD_2,
    position: "relative",
  },

  sheetImage: {
    height: "100%",
    width: "100%",
  },

  sheetRating: {
    position: "absolute",
    right: 8,
    top: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(5,12,22,0.82)",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 9,
  },

  sheetRatingText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "900",
  },

  sheetCardBody: {
    paddingHorizontal: 10,
    paddingTop: 11,
    paddingBottom: 11,
  },

  sheetCategoryTitle: {
    color: NAVY,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "900",
    minHeight: 34,
  },

  sheetCategoryDescription: {
    color: MUTED_LIGHT,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 4,
    minHeight: 29,
  },

  sheetCardFooter: {
    marginTop: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sheetVerified: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flexShrink: 1,
  },

  sheetVerifiedText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
  },

  sheetArrow: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: GOLD_LIGHT,
    alignItems: "center",
    justifyContent: "center",
  },

  /* EMPTY STATE */

  emptySheet: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 55,
  },

  emptyIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: GOLD_PALE,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  emptySheetTitle: {
    color: NAVY,
    fontSize: 15,
    fontWeight: "900",
    textAlign: "center",
  },

  emptySheetSubtitle: {
    color: MUTED_LIGHT,
    fontSize: 11,
    marginTop: 7,
    textAlign: "center",
  },

  resetSearchButton: {
    marginTop: 18,
    backgroundColor: GOLD_LIGHT,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },

  resetSearchText: {
    color: NAVY,
    fontSize: 11,
    fontWeight: "900",
  },

  /* BOTTOM BAR */

  sheetBottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 13,
    paddingBottom: 19,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    backgroundColor: BG,
  },

  bottomBarInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },

  bottomBarDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: GOLD,
  },

  bottomBarText: {
    color: MUTED_LIGHT,
    fontSize: 10,
    fontWeight: "700",
  },

  doneButton: {
    backgroundColor: GOLD_LIGHT,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    marginLeft: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  doneButtonText: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "900",
  },
});
