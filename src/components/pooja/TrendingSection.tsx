
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  ChevronRight,
  Star,
  Flame,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Video,
} from "lucide-react-native";

type Language = "en" | "hi";
type PoojaType = "online" | "offline";

export type PoojaItem = {
  id: string;
  title: { en: string; hi: string };
  image: string;
  price: string;
  rating: string;
  booked: string;
  badge: { en: string; hi: string };
};

type TrendingSectionProps = {
  language?: Language;
  onViewAllPress?: () => void;
  onPoojaPress?: (item: PoojaItem) => void;
  onExperiencePress?: (type: PoojaType) => void;
};

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.64, 245);

const GOLD = "#F3C75F";
const BG = "#071424";
const CARD = "#0D1C30";
const MUTED = "#8C99AC";

const ITEMS: PoojaItem[] = [
  {
    id: "ganesh-pooja",
    title: { en: "Ganesh Pooja", hi: "गणेश पूजा" },
    image: "https://ourhubservices.com/images/pooja/ganesh.jpg",
    price: "₹499",
    rating: "4.9",
    booked: "2.1k",
    badge: { en: "Trending", hi: "ट्रेंडिंग" },
  },
  {
    id: "lakshmi-pooja",
    title: { en: "Lakshmi Pooja", hi: "लक्ष्मी पूजा" },
    image: "https://ourhubservices.com/images/pooja/lakshmi.jpg",
    price: "₹799",
    rating: "4.9",
    booked: "2.8k",
    badge: { en: "Popular", hi: "लोकप्रिय" },
  },
  {
    id: "rudrabhishek",
    title: { en: "Rudrabhishek", hi: "रुद्राभिषेक" },
    image: "https://ourhubservices.com/images/pooja/rudrabhishek.jpg",
    price: "₹999",
    rating: "4.8",
    booked: "1.6k",
    badge: { en: "Recommended", hi: "सुझाई गई" },
  },
  {
    id: "satyanarayan-pooja",
    title: { en: "Satyanarayan Pooja", hi: "सत्यनारायण पूजा" },
    image: "https://ourhubservices.com/images/pooja/satyanarayan.jpg",
    price: "₹699",
    rating: "4.9",
    booked: "3.2k",
    badge: { en: "Top Choice", hi: "लोकप्रिय" },
  },
];

const COPY = {
  en: {
    eyebrow: "DEVOTED BY MANY",
    title: "Trending Poojas",
    subtitle: "Explore popular rituals chosen by devotees",
    viewAll: "View All",
    sacred: "SACRED RITUAL",
    booked: "bookings",
    startingFrom: "STARTING FROM",
    bookNow: "Book This Pooja",
    swipe: "SWIPE TO EXPLORE",
    onlineTitle: "Online Pooja",
    onlineDesc: "Join your ritual from anywhere",
    homeTitle: "At-Home Pooja",
    homeDesc: "Invite a pandit to your location",
    choose: "Explore services",
    trusted: "A more convenient way to book a pooja",
    secure: "Booking assistance",
    secureDesc: "Get help with your pooja request",
  },
  hi: {
    eyebrow: "श्रद्धालुओं की पसंद",
    title: "लोकप्रिय पूजा",
    subtitle: "श्रद्धालुओं द्वारा चुने गए लोकप्रिय अनुष्ठान",
    viewAll: "सभी देखें",
    sacred: "पवित्र अनुष्ठान",
    booked: "बुकिंग",
    startingFrom: "शुरुआती कीमत",
    bookNow: "यह पूजा बुक करें",
    swipe: "देखने के लिए स्वाइप करें",
    onlineTitle: "ऑनलाइन पूजा",
    onlineDesc: "कहीं से भी पूजा में जुड़ें",
    homeTitle: "घर पर पूजा",
    homeDesc: "अपने स्थान पर पंडित बुलाएँ",
    choose: "सेवाएँ देखें",
    trusted: "पूजा बुक करने का आसान तरीका",
    secure: "बुकिंग सहायता",
    secureDesc: "अपनी पूजा की बुकिंग में सहायता पाएँ",
  },
};

export default function TrendingSection({
  language = "en",
  onViewAllPress,
  onPoojaPress,
  onExperiencePress,
}: TrendingSectionProps) {
  const text = COPY[language];
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const handlePoojaPress = (item: PoojaItem) => {
    if (onPoojaPress) {
      onPoojaPress(item);
      return;
    }

    // No incorrect fallback route: let the parent own the booking flow.
    console.warn(
      "TrendingSection: pass onPoojaPress from the parent pooja screen.",
    );
  };

  const handleViewAll = () => {
    if (onViewAllPress) {
      onViewAllPress();
      return;
    }

    console.warn(
      "TrendingSection: pass onViewAllPress from the parent pooja screen.",
    );
  };

  const handleExperience = (type: PoojaType) => {
    if (onExperiencePress) {
      onExperiencePress(type);
      return;
    }

    // If the parent has not supplied this optional callback,
    // use the main View All action rather than navigating to a wrong route.
    handleViewAll();
  };

  return (
    <View style={styles.section}>
      {/* Section header */}
      <View style={styles.header}>
        <View style={styles.headingContent}>
          <View style={styles.eyebrowRow}>
            <View style={styles.flameIconBox}>
              <Flame size={16} color="#FF9A45" fill="#FF9A45" />
            </View>
            <Text style={styles.eyebrow}>{text.eyebrow}</Text>
          </View>

          <Text style={styles.sectionTitle}>{text.title}</Text>
          <Text style={styles.subtitle}>{text.subtitle}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={text.viewAll}
          onPress={handleViewAll}
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>{text.viewAll}</Text>
          <ChevronRight size={16} color={GOLD} />
        </Pressable>
      </View>

      {/* Online / at-home options */}
      <View style={styles.experienceRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => handleExperience("online")}
          style={({ pressed }) => [
            styles.experienceCard,
            pressed && styles.experiencePressed,
          ]}
        >
          <LinearGradient
            colors={["#172B43", "#0C1B2D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.experienceGradient}
          >
            <View style={styles.experienceIcon}>
              <Video size={21} color={GOLD} />
            </View>
            <View style={styles.experienceCopy}>
              <Text style={styles.experienceTitle}>{text.onlineTitle}</Text>
              <Text style={styles.experienceDesc}>{text.onlineDesc}</Text>
            </View>
            <ChevronRight size={17} color={GOLD} />
          </LinearGradient>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => handleExperience("offline")}
          style={({ pressed }) => [
            styles.experienceCard,
            pressed && styles.experiencePressed,
          ]}
        >
          <LinearGradient
            colors={["#302719", "#171D29"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.experienceGradient}
          >
            <View style={styles.experienceIcon}>
              <Sparkles size={21} color="#FFCA77" />
            </View>
            <View style={styles.experienceCopy}>
              <Text style={styles.experienceTitle}>{text.homeTitle}</Text>
              <Text style={styles.experienceDesc}>{text.homeDesc}</Text>
            </View>
            <ChevronRight size={17} color={GOLD} />
          </LinearGradient>
        </Pressable>
      </View>

      {/* Horizontal cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsContainer}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + 14}
        snapToAlignment="start"
      >
        {ITEMS.map((item) => {
          const title = item.title[language];
          const badge = item.badge[language];
          const imageFailed = failedImages.includes(item.id);

          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${title}, ${item.price}, ${text.bookNow}`}
              onPress={() => handlePoojaPress(item)}
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
            >
              {/* Image */}
              <View style={styles.imageContainer}>
                {!imageFailed ? (
                  <Image
                    source={{ uri: item.image }}
                    style={styles.cardImage}
                    resizeMode="cover"
                    onError={() =>
                      setFailedImages((previous) =>
                        previous.includes(item.id)
                          ? previous
                          : [...previous, item.id],
                      )
                    }
                  />
                ) : (
                  <View style={styles.imageFallback}>
                    <Sparkles size={38} color={GOLD} />
                    <Text style={styles.fallbackTitle}>{title}</Text>
                    <Text style={styles.fallbackSubtitle}>
                      OurHub Services
                    </Text>
                  </View>
                )}

                <LinearGradient
                  colors={[
                    "rgba(0,0,0,0.45)",
                    "rgba(5,11,20,0.02)",
                    "rgba(5,11,20,0.96)",
                  ]}
                  locations={[0, 0.42, 1]}
                  style={StyleSheet.absoluteFill}
                />

                <View style={styles.trendingBadge}>
                  <Flame size={12} color="#FF9A45" fill="#FF9A45" />
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>

                <View style={styles.sacredBadge}>
                  <Sparkles size={11} color={GOLD} />
                  <Text style={styles.sacredText}>{text.sacred}</Text>
                </View>

                <View style={styles.imageArrow}>
                  <ArrowUpRight size={16} color="#FFFFFF" />
                </View>
              </View>

              {/* Details */}
              <View style={styles.cardContent}>
                <View style={styles.ratingRow}>
                  <Star size={12} color={GOLD} fill={GOLD} />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <View style={styles.ratingDot} />
                  <Text style={styles.bookedText}>
                    {item.booked} {text.booked}
                  </Text>
                </View>

                <Text numberOfLines={2} style={styles.poojaTitle}>
                  {title}
                </Text>

                <View style={styles.divider} />

                <View style={styles.priceRow}>
                  <View style={styles.priceContent}>
                    <Text style={styles.priceLabel}>
                      {text.startingFrom}
                    </Text>
                    <Text style={styles.price}>{item.price}</Text>
                  </View>

                  <View style={styles.priceArrow}>
                    <ArrowUpRight size={17} color={GOLD} />
                  </View>
                </View>

                <LinearGradient
                  colors={["#DFAE45", "#F3C75F"]}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.bookGradient}
                >
                  <Text style={styles.bookButtonText}>
                    {text.bookNow}
                  </Text>
                  <ChevronRight
                    size={15}
                    color="#101016"
                    strokeWidth={2.5}
                  />
                </LinearGradient>
              </View>

              <View style={styles.bottomAccent} />
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Swipe hint */}
      <View style={styles.swipeHint}>
        <View style={styles.hintLine} />
        <Text style={styles.swipeText}>{text.swipe}</Text>
        <ChevronRight size={13} color="#747986" />
        <View style={styles.hintLine} />
      </View>

      {/* Trust note */}
      <View style={styles.trustNote}>
        <View style={styles.trustIcon}>
          <ShieldCheck size={19} color={GOLD} />
        </View>
        <View style={styles.trustCopy}>
          <Text style={styles.trustTitle}>{text.trusted}</Text>
          <Text style={styles.trustDesc}>{text.secureDesc}</Text>
        </View>
        <Sparkles size={17} color="#DFAE45" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    marginBottom: 16,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 17,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  headingContent: {
    flex: 1,
    paddingRight: 8,
  },
  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 9,
  },
  flameIconBox: {
    width: 29,
    height: 29,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,154,69,0.22)",
    backgroundColor: "rgba(255,154,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },
  eyebrow: {
    color: "#FF9A45",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  subtitle: {
    color: MUTED,
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
  },
  viewAllButton: {
    minHeight: 37,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.30)",
    backgroundColor: "rgba(223,174,69,0.08)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    marginBottom: 2,
  },
  viewAllText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "800",
  },
  experienceRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 18,
  },
  experienceCard: {
    flex: 1,
    minWidth: 0,
    borderRadius: 17,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.17)",
  },
  experiencePressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  experienceGradient: {
    minHeight: 104,
    padding: 11,
    justifyContent: "space-between",
  },
  experienceIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(243,199,95,0.10)",
    borderWidth: 1,
    borderColor: "rgba(243,199,95,0.18)",
    marginBottom: 9,
  },
  experienceCopy: {
    flex: 1,
  },
  experienceTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 4,
  },
  experienceDesc: {
    color: "#9AA7B8",
    fontSize: 10,
    lineHeight: 15,
    marginBottom: 8,
  },
  cardsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 14,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#0A111D",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
    borderColor: "rgba(223,174,69,0.55)",
  },
  imageContainer: {
    height: 174,
    width: "100%",
    overflow: "hidden",
    backgroundColor: "#111C2A",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  imageFallback: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#14243A",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  fallbackTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 12,
    textAlign: "center",
  },
  fallbackSubtitle: {
    color: "#9BA9BC",
    fontSize: 10,
    marginTop: 5,
  },
  trendingBadge: {
    position: "absolute",
    top: 12,
    left: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,174,112,0.28)",
    backgroundColor: "rgba(5,8,13,0.78)",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  sacredBadge: {
    position: "absolute",
    bottom: 11,
    left: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.28)",
    backgroundColor: "rgba(5,8,13,0.65)",
  },
  sacredText: {
    color: "#E4E6EA",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  imageArrow: {
    position: "absolute",
    bottom: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.19)",
    backgroundColor: "rgba(0,0,0,0.43)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 14,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  ratingDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#666D7A",
    marginHorizontal: 1,
  },
  bookedText: {
    color: MUTED,
    fontSize: 9,
    flexShrink: 1,
  },
  poojaTitle: {
    minHeight: 40,
    marginTop: 10,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  divider: {
    height: 1,
    marginTop: 10,
    marginBottom: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  priceContent: {
    flex: 1,
  },
  priceLabel: {
    color: "#828998",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  price: {
    color: GOLD,
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },
  priceArrow: {
    width: 35,
    height: 35,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.35)",
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },
  bookGradient: {
    minHeight: 41,
    borderRadius: 12,
    marginTop: 14,
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  bookButtonText: {
    color: "#101016",
    fontSize: 10,
    fontWeight: "900",
    flexShrink: 1,
  },
  bottomAccent: {
    height: 2,
    width: "66%",
    alignSelf: "center",
    backgroundColor: "#DFAE45",
    opacity: 0.85,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  swipeHint: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 10,
    gap: 8,
  },
  hintLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  swipeText: {
    color: "#747986",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  trustNote: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 19,
    padding: 13,
    borderRadius: 17,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.16)",
    gap: 11,
  },
  trustIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },
  trustCopy: {
    flex: 1,
  },
  trustTitle: {
    color: "#F5F6F8",
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 16,
  },
  trustDesc: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
    lineHeight: 15,
  },
  pressed: {
    opacity: 0.75,
  },
});
