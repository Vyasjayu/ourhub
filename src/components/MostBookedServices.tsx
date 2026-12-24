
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
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Crown,
  Search,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react-native";

type Language = "en" | "hi";

interface Props {
  search?: string;
  language?: Language;
}

const C = {
  gold: "#B88722",
  goldLight: "#D4A63C",
  goldSoft: "#FBF6E9",
  bg: "#FFFFFF",
  card: "#FFFFFF",
  card2: "#F8FAFC",
  sheet: "#FFFFFF",
  white: "#FFFFFF",
  text: "#172B45",
  textDark: "#263449",
  muted: "#8190A3",
  green: "#15966B",
  border: "#E7EAF0",
  cream: "#FBF7EC",
};

const LOCAL_IMAGES: Record<string, ImageSourcePropType> = {
  pooja: require("../../assets/images/categories/religious.png"),
  electrician: require("../../assets/images/home-service/electrician.jpg"),
  acRepair: require("../../assets/images/home-service/ac.jpg"),
  plumbing: require("../../assets/images/home-service/plumbing.jpg"),
  carpenter: require("../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../assets/images/home-service/painting.jpg"),
  cleaning: require("../../assets/images/home-service/cleaning.jpg"),
  applianceRepair: require("../../assets/images/home-service/appliance.jpg"),
  events: require("../../assets/images/categories/events.png"),
  webDevelopment: require("../../assets/images/web/banner.jpg"),
};

type Service = {
  id: number;
  title: string;
  image: ImageSourcePropType;
  rating: string;
  link: string;
  tag: string;
  homeService?: string;
};

const services: Service[] = [
  {
    id: 1,
    title: "Pooja Booking",
    image: LOCAL_IMAGES.pooja,
    rating: "4.9",
    link: "/pooja",
    tag: "Spiritual",
  },
  {
    id: 3,
    title: "AC Repair",
    image: LOCAL_IMAGES.acRepair,
    rating: "4.8",
    link: "/services/ac-repair",
    tag: "Home Care",
    homeService: "ac-repair",
  },
  {
    id: 4,
    title: "Electrician",
    image: LOCAL_IMAGES.electrician,
    rating: "4.8",
    link: "/services/electrician",
    tag: "Expert",
    homeService: "electrician",
  },
  {
    id: 5,
    title: "Carpenter",
    image: LOCAL_IMAGES.carpenter,
    rating: "4.7",
    link: "/services/carpenter",
    tag: "Popular",
    homeService: "carpenter",
  },
  {
    id: 6,
    title: "Wedding Planner",
    image: LOCAL_IMAGES.events,
    rating: "5.0",
    link: "/eventManagement",
    tag: "Premium",
  },
  {
    id: 7,
    title: "Vastu",
    image: LOCAL_IMAGES.pooja,
    rating: "4.9",
    link: "/vastu",
    tag: "Spiritual",
  },
  {
    id: 8,
    title: "Home Cleaning",
    image: LOCAL_IMAGES.cleaning,
    rating: "4.8",
    link: "/home-services",
    tag: "Trusted",
    homeService: "cleaning",
  },
  {
    id: 9,
    title: "Plumber",
    image: LOCAL_IMAGES.plumbing,
    rating: "4.7",
    link: "/home-services/plumber/book",
    tag: "Home Care",
    homeService: "plumber",
  },
  {
    id: 10,
    title: "Painter",
    image: LOCAL_IMAGES.painting,
    rating: "4.8",
    link: "/home-services",
    tag: "Expert",
    homeService: "painting",
  },
  {
    id: 13,
    title: "AC Installation",
    image: LOCAL_IMAGES.acRepair,
    rating: "4.8",
    link: "/home-services",
    tag: "Home Care",
    homeService: "ac-installation",
  },
  {
    id: 14,
    title: "Home Appliance",
    image: LOCAL_IMAGES.applianceRepair,
    rating: "4.7",
    link: "/home-services",
    tag: "Repair",
    homeService: "home-appliance",
  },
  {
    id: 15,
    title: "Event Management",
    image: LOCAL_IMAGES.events,
    rating: "4.9",
    link: "/eventManagement",
    tag: "Events",
  },
  {
    id: 16,
    title: "Web Development",
    image: LOCAL_IMAGES.webDevelopment,
    rating: "4.9",
    link: "/web-development",
    tag: "Digital",
  },
];

const hindiTitles: Record<number, string> = {
  1: "पूजा बुकिंग",
  3: "एसी रिपेयर",
  4: "इलेक्ट्रीशियन",
  5: "बढ़ई सेवा",
  6: "वेडिंग प्लानर",
  7: "वास्तु सेवा",
  8: "होम क्लीनिंग",
  9: "प्लंबर",
  10: "पेंटर",
  13: "एसी इंस्टॉलेशन",
  14: "होम अप्लायंस",
  15: "इवेंट मैनेजमेंट",
  16: "वेब डेवलपमेंट",
};

const hindiTags: Record<string, string> = {
  Spiritual: "आध्यात्मिक",
  "Home Care": "होम केयर",
  Expert: "एक्सपर्ट",
  Popular: "लोकप्रिय",
  Premium: "प्रीमियम",
  Trusted: "भरोसेमंद",
  Repair: "रिपेयर",
  Events: "इवेंट्स",
  Digital: "डिजिटल",
};

const translations = {
  en: {
    eyebrow: "CUSTOMER FAVORITES",
    titleOne: "Most",
    titleTwo: "Booked",
    subtitle: "Discover services customers love and trust",
    viewAll: "View all",
    trusted: "TRUSTED SERVICES",
    support: "Professional support for your needs",
    explore: "Explore all services",
    bookNow: "Book now",
    book: "Book",
    marketplace: "OURHUB MARKETPLACE",
    sheetTitle: "Explore services",
    sheetSubtitle: "Find the right service for your needs",
    search: "Search services...",
    available: "AVAILABLE SERVICES",
    services: "services",
    noServices: "No services found",
    tryAgain: "Try another keyword or clear your search.",
    clear: "Clear search",
    close: "Close",
    popularChoice: "POPULAR CHOICE",
    quickBooking: "Quick booking",
    discover: "Find the right professional",
  },
  hi: {
    eyebrow: "ग्राहकों की पसंद",
    titleOne: "सबसे",
    titleTwo: "लोकप्रिय",
    subtitle: "ग्राहकों की पसंदीदा और भरोसेमंद सेवाएं",
    viewAll: "सभी देखें",
    trusted: "भरोसेमंद सेवाएं",
    support: "आपकी जरूरतों के लिए प्रोफेशनल सपोर्ट",
    explore: "सभी सेवाएं देखें",
    bookNow: "अभी बुक करें",
    book: "बुक करें",
    marketplace: "OURHUB मार्केटप्लेस",
    sheetTitle: "सभी सेवाएं देखें",
    sheetSubtitle: "अपनी जरूरत के अनुसार सही सेवा चुनें",
    search: "सर्विस खोजें...",
    available: "उपलब्ध सेवाएं",
    services: "सेवाएं",
    noServices: "कोई सेवा नहीं मिली",
    tryAgain: "दूसरे शब्द से खोजें या सर्च साफ करें।",
    clear: "सर्च साफ करें",
    close: "बंद करें",
    popularChoice: "लोकप्रिय पसंद",
    quickBooking: "आसान बुकिंग",
    discover: "सही प्रोफेशनल खोजें",
  },
};

const normalize = (value: string) =>
  value.trim().toLocaleLowerCase();

function getFilteredServices(queryText: string) {
  const query = normalize(queryText);
  if (!query) return services;

  return services.filter((service) => {
    const english = normalize(service.title);
    const hindi = normalize(hindiTitles[service.id] || "");
    const tag = normalize(service.tag);
    const hindiTag = normalize(hindiTags[service.tag] || "");

    return (
      english.includes(query) ||
      hindi.includes(query) ||
      tag.includes(query) ||
      hindiTag.includes(query)
    );
  });
}

function ServiceCard({
  service,
  language,
  index,
  compact = false,
  onPress,
}: {
  service: Service;
  language: Language;
  index: number;
  compact?: boolean;
  onPress: () => void;
}) {
  const t = translations[language];

  const title =
    language === "hi"
      ? hindiTitles[service.id] || service.title
      : service.title;

  const tag =
    language === "hi"
      ? hindiTags[service.tag] || service.tag
      : service.tag;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${t.bookNow}`}
      style={[
        styles.serviceCard,
        compact ? styles.compactCard : styles.regularCard,
      ]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={service.image}
          style={styles.serviceImage}
          resizeMode="cover"
        />

        <LinearGradient
          colors={[
            "rgba(10,20,35,0.04)",
            "rgba(10,20,35,0.00)",
            "rgba(10,20,35,0.48)",
          ]}
          locations={[0, 0.48, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>
            {String(index + 1).padStart(2, "0")}
          </Text>
        </View>

        <View style={styles.ratingBadge}>
          <Star size={10} color={C.goldLight} fill={C.goldLight} />
          <Text style={styles.ratingText}>{service.rating}</Text>
        </View>

        {!compact && index === 0 ? (
          <View style={styles.popularBadge}>
            <Crown size={9} color={C.text} />
            <Text style={styles.popularBadgeText}>
              {t.popularChoice}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.cardContent}>
        {!compact ? (
          <View style={styles.tagRow}>
            <Sparkles size={10} color={C.gold} />
            <Text numberOfLines={1} style={styles.tagText}>
              {tag.toUpperCase()}
            </Text>
          </View>
        ) : null}

        <Text numberOfLines={2} style={styles.serviceTitle}>
          {title}
        </Text>

        <View style={styles.bookButton}>
          <Text numberOfLines={1} style={styles.bookButtonText}>
            {compact ? t.book : t.bookNow}
          </Text>
          {compact ? (
            <ArrowRight size={12} color={C.gold} />
          ) : (
            <ArrowUpRight size={13} color={C.gold} />
          )}
        </View>
      </View>

      <View style={styles.bottomGoldLine} />
    </TouchableOpacity>
  );
}

export default function MostBookedServices({
  search = "",
  language = "en",
}: Props) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [sheetSearch, setSheetSearch] = useState("");
  const { width } = useWindowDimensions();

  const t = translations[language];

  const filteredServices = useMemo(
    () => getFilteredServices(search),
    [search],
  );

  const sheetServices = useMemo(
    () => getFilteredServices(sheetSearch),
    [sheetSearch],
  );

  const columns = width < 350 ? 2 : 3;
  const gridItemWidth = `${100 / columns - 2}%` as `${number}%`;

  const openService = (service: Service) => {
    setIsSheetOpen(false);

    if (service.homeService) {
      router.push({
        pathname: "/home-services/[service]/book",
        params: { service: service.homeService },
      });
      return;
    }

    router.push(service.link as any);
  };

  const openSheet = () => {
    setSheetSearch("");
    setIsSheetOpen(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headingContent}>
          <View style={styles.eyebrowRow}>
            <View style={styles.smallGoldLine} />
            <Sparkles size={13} color={C.gold} />
            <Text style={styles.eyebrow}>{t.eyebrow}</Text>
          </View>

          <Text style={styles.heading}>
            {t.titleOne}{" "}
            <Text style={styles.goldText}>{t.titleTwo}</Text>
          </Text>

          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={openSheet}
          style={styles.viewAllButton}
          accessibilityRole="button"
          accessibilityLabel={t.viewAll}
        >
          <Text style={styles.viewAllText}>{t.viewAll}</Text>
          <ChevronRight size={15} color={C.gold} />
        </TouchableOpacity>
      </View>

      <View style={styles.topTrustStrip}>
        <View style={styles.trustIcon}>
          <CheckCircle2 size={15} color={C.green} />
        </View>

        <View style={styles.trustCopy}>
          <Text style={styles.trustTitle}>{t.trusted}</Text>
          <Text style={styles.trustSubtitle}>{t.support}</Text>
        </View>

        <View style={styles.trustSparkle}>
          <Sparkles size={17} color={C.gold} />
        </View>
      </View>

      {filteredServices.length > 0 ? (
        <>
          <View style={styles.grid}>
            {filteredServices.slice(0, 6).map((service, index) => (
              <View
                key={service.id}
                style={[styles.gridItem, { width: gridItemWidth }]}
              >
                <ServiceCard
                  service={service}
                  language={language}
                  index={index}
                  onPress={() => openService(service)}
                />
              </View>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={openSheet}
            style={styles.exploreButton}
            accessibilityRole="button"
          >
            <View style={styles.exploreIcon}>
              <Zap size={16} color={C.gold} />
            </View>

            <View style={styles.exploreCopy}>
              <Text style={styles.exploreButtonText}>
                {t.explore}
              </Text>
              <Text style={styles.exploreSubtext}>
                {t.discover}
              </Text>
            </View>

            <View style={styles.exploreArrow}>
              <ArrowRight size={17} color={C.white} />
            </View>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Search size={22} color={C.gold} />
          </View>
          <Text style={styles.emptyTitle}>{t.noServices}</Text>
          <Text style={styles.emptySubtitle}>{t.tryAgain}</Text>
        </View>
      )}

      <Modal
        visible={isSheetOpen}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setIsSheetOpen(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.backdrop}
            onPress={() => setIsSheetOpen(false)}
            accessibilityRole="button"
            accessibilityLabel={t.close}
          />

          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeader}>
              <View style={styles.sheetHeadingContent}>
                <View style={styles.eyebrowRow}>
                  <Sparkles size={12} color={C.gold} />
                  <Text style={styles.eyebrow}>{t.marketplace}</Text>
                </View>

                <Text style={styles.sheetTitle}>{t.sheetTitle}</Text>
                <Text style={styles.subtitle}>{t.sheetSubtitle}</Text>
              </View>

              <TouchableOpacity
                onPress={() => setIsSheetOpen(false)}
                activeOpacity={0.8}
                style={styles.closeButton}
                accessibilityRole="button"
                accessibilityLabel={t.close}
              >
                <X size={19} color={C.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.sheetSearch}>
              <View style={styles.searchIconBox}>
                <Search size={17} color={C.gold} />
              </View>

              <TextInput
                value={sheetSearch}
                onChangeText={setSheetSearch}
                placeholder={t.search}
                placeholderTextColor={C.muted}
                style={styles.searchInput}
                autoCorrect={false}
                returnKeyType="search"
                accessibilityLabel={t.search}
              />

              {sheetSearch.length > 0 ? (
                <TouchableOpacity
                  onPress={() => setSheetSearch("")}
                  style={styles.clearButton}
                  accessibilityRole="button"
                  accessibilityLabel={t.clear}
                >
                  <X size={15} color={C.muted} />
                </TouchableOpacity>
              ) : null}
            </View>

            <View style={styles.resultsInfo}>
              <Text style={styles.availableText}>{t.available}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {sheetServices.length} {t.services}
                </Text>
              </View>
            </View>

            <ScrollView
              style={styles.sheetScroll}
              contentContainerStyle={styles.sheetGrid}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {sheetServices.length > 0 ? (
                <View style={styles.grid}>
                  {sheetServices.map((service, index) => (
                    <View
                      key={service.id}
                      style={[styles.gridItem, { width: gridItemWidth }]}
                    >
                      <ServiceCard
                        service={service}
                        language={language}
                        index={index}
                        compact
                        onPress={() => openService(service)}
                      />
                    </View>
                  ))}
                </View>
              ) : (
                <View style={styles.emptyState}>
                  <View style={styles.emptyIcon}>
                    <Search size={21} color={C.gold} />
                  </View>

                  <Text style={styles.emptyTitle}>{t.noServices}</Text>
                  <Text style={styles.emptySubtitle}>{t.tryAgain}</Text>

                  <TouchableOpacity
                    onPress={() => setSheetSearch("")}
                    style={styles.clearSearchButton}
                  >
                    <Text style={styles.clearSearchText}>
                      {t.clear}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    paddingHorizontal: 2,
    backgroundColor: C.bg,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },

  headingContent: {
    flex: 1,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  smallGoldLine: {
    width: 17,
    height: 2,
    borderRadius: 2,
    backgroundColor: C.gold,
  },

  eyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  heading: {
    marginTop: 8,
    color: C.text,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.7,
  },

  goldText: {
    color: C.gold,
  },

  subtitle: {
    marginTop: 5,
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 11,
    paddingVertical: 10,
    marginBottom: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: C.cream,
  },

  viewAllText: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "900",
  },

  topTrustStrip: {
    minHeight: 61,
    marginBottom: 15,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F7FBF9",
    borderWidth: 1,
    borderColor: "#DCEFE6",
  },

  trustIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8F6EF",
  },

  trustCopy: {
    flex: 1,
  },

  trustTitle: {
    color: C.text,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  trustSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  trustSparkle: {
    width: 31,
    height: 31,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: C.goldSoft,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  gridItem: {
    marginBottom: 1,
  },

  serviceCard: {
    overflow: "hidden",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 7,
    elevation: 2,
  },

  regularCard: {
    minHeight: 204,
  },

  compactCard: {
    minHeight: 157,
    borderRadius: 15,
  },

  imageWrapper: {
    width: "100%",
    aspectRatio: 1.08,
    overflow: "hidden",
    backgroundColor: "#F1F4F8",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  numberBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    minWidth: 25,
    height: 25,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    backgroundColor: "rgba(23,43,69,0.78)",
  },

  numberText: {
    color: C.white,
    fontSize: 8,
    fontWeight: "900",
  },

  ratingBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    backgroundColor: "rgba(23,43,69,0.82)",
  },

  ratingText: {
    color: C.white,
    fontSize: 9,
    fontWeight: "900",
  },

  popularBadge: {
    position: "absolute",
    top: 8,
    right: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#FFF4D6",
    borderWidth: 1,
    borderColor: "#E8D4A2",
  },

  popularBadgeText: {
    color: C.text,
    fontSize: 7,
    fontWeight: "900",
  },

  cardContent: {
    paddingHorizontal: 9,
    paddingTop: 9,
    paddingBottom: 10,
  },

  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 5,
  },

  tagText: {
    flex: 1,
    color: C.gold,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  serviceTitle: {
    minHeight: 30,
    color: C.text,
    fontSize: 11,
    fontWeight: "900",
    lineHeight: 15,
  },

  bookButton: {
    minHeight: 32,
    marginTop: 8,
    paddingHorizontal: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: C.cream,
  },

  bookButtonText: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
  },

  bottomGoldLine: {
    height: 2,
    backgroundColor: "#E8D9B6",
  },

  exploreButton: {
    minHeight: 67,
    marginTop: 17,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: "#FFFCF5",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  exploreIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.goldSoft,
  },

  exploreCopy: {
    flex: 1,
  },

  exploreButtonText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "900",
  },

  exploreSubtext: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
  },

  exploreArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.gold,
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 35,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card2,
  },

  emptyIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: C.cream,
  },

  emptyTitle: {
    marginTop: 13,
    color: C.text,
    fontSize: 14,
    fontWeight: "900",
  },

  emptySubtitle: {
    marginTop: 5,
    color: C.muted,
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
  },

  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(23,43,69,0.18)",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(23,43,69,0.40)",
  },

  sheet: {
    width: "100%",
    maxWidth: 430,
    height: "88%",
    alignSelf: "center",
    overflow: "hidden",
    paddingTop: 10,
    paddingHorizontal: 16,
    borderTopLeftRadius: 29,
    borderTopRightRadius: 29,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: C.sheet,
  },

  sheetHandle: {
    width: 43,
    height: 4,
    borderRadius: 4,
    alignSelf: "center",
    marginBottom: 19,
    backgroundColor: "#D4C49E",
  },

  sheetHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
    paddingBottom: 17,
  },

  sheetHeadingContent: {
    flex: 1,
  },

  sheetTitle: {
    marginTop: 8,
    color: C.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  closeButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card2,
  },

  sheetSearch: {
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "#F8FAFC",
  },

  searchIconBox: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: C.cream,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 10,
    color: C.text,
    fontSize: 12,
  },

  clearButton: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  resultsInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 16,
    paddingBottom: 12,
  },

  availableText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },

  countBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8D9B6",
    backgroundColor: C.cream,
  },

  countText: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
  },

  sheetScroll: {
    flex: 1,
  },

  sheetGrid: {
    paddingBottom: 28,
  },

  clearSearchButton: {
    marginTop: 15,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 10,
    backgroundColor: C.cream,
    borderWidth: 1,
    borderColor: "#E8D9B6",
  },

  clearSearchText: {
    color: C.gold,
    fontSize: 11,
    fontWeight: "900",
  },
});
