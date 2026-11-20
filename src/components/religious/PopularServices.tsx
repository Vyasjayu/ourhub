
import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Sparkles,
  Home,
  Moon,
  Heart,
  ScrollText,
  Star,
  ArrowUpRight,
} from "lucide-react-native";

type PopularServicesProps = {
  language?: "en" | "hi";
};

const services = [
  {
    id: 1,
    title: "Pooja Booking",
    hiTitle: "पूजा बुकिंग",
    subtitle: "Create positive energy at home",
    hiSubtitle: "घर में सकारात्मक ऊर्जा लाएँ",
    image: null,
    icon: Sparkles,
    price: "₹499",
    link: "/pooja",
    color: "#F4C542",
  },
  {
    id: 2,
    title: "Online Pooja",
    hiTitle: "ऑनलाइन पूजा",
    subtitle: "Perform sacred rituals online",
    hiSubtitle: "ऑनलाइन पूजा-पाठ करवाएँ",
    image: null,
    icon: Moon,
    price: "₹499",
    link: "/pooja",
    color: "#E9B85D",
  },
  {
    id: 3,
    title: "Vastu Consultation",
    hiTitle: "वास्तु परामर्श",
    subtitle: "Bring harmony to your space",
    hiSubtitle: "घर और कार्यस्थल में संतुलन लाएँ",
    image: require("../../../assets/images/services/vastu-hero.jpg"),
    icon: Home,
    price: "₹499",
    link: "/religious/vastu",
    color: "#E8C879",
  },
  {
    id: 4,
    title: "Kundli Matching",
    hiTitle: "कुंडली मिलान",
    subtitle: "Marriage compatibility analysis",
    hiSubtitle: "विवाह के लिए कुंडली मिलान",
    image: null,
    icon: ScrollText,
    price: "₹299",
    link: "/religious/kundli",
    color: "#F4C542",
  },
  {
    id: 5,
    title: "Numerology",
    hiTitle: "अंक ज्योतिष",
    subtitle: "Discover your lucky numbers",
    hiSubtitle: "अपने शुभ अंकों को जानें",
    image: null,
    icon: Star,
    price: "₹199",
    link: "/religious/numerology",
    color: "#E9B85D",
  },
  {
    id: 6,
    title: "Daily Horoscope",
    hiTitle: "दैनिक राशिफल",
    subtitle: "Your daily astrological guidance",
    hiSubtitle: "आज का राशिफल और मार्गदर्शन",
    image: null,
    icon: Moon,
    price: "Free",
    hiPrice: "निःशुल्क",
    link: "/religious/horoscope",
    color: "#E8C879",
  },
  {
    id: 7,
    title: "Spiritual Guidance",
    hiTitle: "आध्यात्मिक मार्गदर्शन",
    subtitle: "Personal spiritual consultation",
    hiSubtitle: "व्यक्तिगत आध्यात्मिक परामर्श",
    image: null,
    icon: Heart,
    price: "₹299",
    link: "/religious/consultation",
    color: "#F4C542",
  },
];

export default function PopularServices({
  language = "en",
}: PopularServicesProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isHindi = language === "hi";

  const cardWidth = Math.min(width * 0.72, 285);

  return (
    <View style={styles.container}>
      {/* Section heading */}
      <View style={styles.header}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles
              size={19}
              color="#F4C542"
              strokeWidth={1.8}
            />
          </View>

          <View style={styles.headingTextContainer}>
            <Text style={styles.eyebrow}>
              {isHindi ? "आपके लिए विशेष" : "CURATED FOR YOU"}
            </Text>

            <Text style={styles.heading}>
              {isHindi ? "लोकप्रिय सेवाएँ" : "Popular Services"}
            </Text>

            <Text style={styles.subtitle}>
              {isHindi
                ? "अपनी आध्यात्मिक यात्रा शुरू करें"
                : "Explore our spiritual services"}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push("/religious/services" as any)
          }
          hitSlop={8}
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी देखें" : "View all"}
          </Text>

          <ArrowUpRight size={15} color="#F4C542" />
        </Pressable>
      </View>

      {/* Horizontal services carousel */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        contentContainerStyle={styles.servicesScrollContent}
      >
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Pressable
              key={service.id}
              accessibilityRole="button"
              accessibilityLabel={
                isHindi ? service.hiTitle : service.title
              }
              onPress={() => router.push(service.link as any)}
              style={({ pressed }) => [
                styles.card,
                { width: cardWidth },
                pressed && styles.cardPressed,
              ]}
            >
              {/* Image / Icon placeholder */}
              <View style={styles.imageContainer}>
                {service.image ? (
                  <Image
                    source={service.image}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <View style={styles.placeholderGlow} />

                    <Icon
                      size={46}
                      color={service.color}
                      strokeWidth={1.5}
                    />

                    <Sparkles
                      size={15}
                      color="#F4C542"
                      style={styles.placeholderSparkle}
                    />
                  </View>
                )}

                <View style={styles.imageOverlay} />

                <View
                  style={[
                    styles.iconBadge,
                    { borderColor: `${service.color}65` },
                  ]}
                >
                  <Icon
                    size={20}
                    color="#111827"
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.imageArrow}>
                  <ArrowUpRight
                    size={15}
                    color="#FFFFFF"
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.imageBottomGlow} />

                <View style={styles.serviceTag}>
                  <Sparkles size={10} color="#F4C542" />
                  <Text style={styles.serviceTagText}>
                    {isHindi ? "विशेष सेवा" : "OURHUB SERVICE"}
                  </Text>
                </View>
              </View>

              {/* Service details */}
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {isHindi ? service.hiTitle : service.title}
                </Text>

                <Text
                  style={styles.cardSubtitle}
                  numberOfLines={2}
                >
                  {isHindi
                    ? service.hiSubtitle
                    : service.subtitle}
                </Text>

                <View style={styles.cardDivider} />

                <View style={styles.cardBottom}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>
                      {isHindi ? "शुरुआती कीमत" : "STARTING AT"}
                    </Text>

                    <Text style={styles.price}>
                      {isHindi
                        ? service.hiPrice ?? service.price
                        : service.price}
                    </Text>
                  </View>

                  <View style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>
                      {isHindi ? "बुक करें" : "Book"}
                    </Text>

                    <ArrowUpRight
                      size={13}
                      color="#111827"
                      strokeWidth={2.5}
                    />
                  </View>
                </View>
              </View>

              <View
                style={[
                  styles.bottomAccent,
                  { backgroundColor: service.color },
                ]}
              />
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Swipe hint */}
      <View style={styles.scrollHint}>
        <View style={styles.hintLine} />

        <Text style={styles.hintText}>
          {isHindi
            ? "और सेवाएँ देखने के लिए स्वाइप करें"
            : "SWIPE TO EXPLORE"}
        </Text>

        <View style={styles.hintLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
  },

  header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 18,
  },

  headingLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  headingIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "rgba(244,197,66,0.10)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.28)",
    alignItems: "center",
    justifyContent: "center",
  },

  headingTextContainer: {
    flex: 1,
  },

  eyebrow: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 3,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  subtitle: {
    color: "#92A0B4",
    fontSize: 10,
    marginTop: 4,
    lineHeight: 15,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingVertical: 10,
    paddingLeft: 4,
  },

  viewAllText: {
    color: "#F4C542",
    fontSize: 11,
    fontWeight: "700",
  },

  pressed: {
    opacity: 0.65,
  },

  servicesScrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 13,
  },

  card: {
    borderRadius: 21,
    overflow: "hidden",
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.17)",
  },

  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.975 }],
    borderColor: "rgba(244,197,66,0.55)",
  },

  imageContainer: {
    height: 125,
    width: "100%",
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#172438",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#142238",
  },

  placeholderGlow: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(244,197,66,0.06)",
  },

  placeholderSparkle: {
    position: "absolute",
    top: 22,
    right: 35,
  },

  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(3,9,18,0.16)",
  },

  iconBadge: {
    position: "absolute",
    left: 10,
    top: 10,
    width: 37,
    height: 37,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F4C542",
    borderWidth: 1,
  },

  imageArrow: {
    position: "absolute",
    right: 10,
    top: 10,
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(5,11,20,0.68)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.13)",
  },

  imageBottomGlow: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 35,
    backgroundColor: "rgba(5,11,20,0.22)",
  },

  serviceTag: {
    position: "absolute",
    left: 10,
    bottom: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
    backgroundColor: "rgba(5,11,20,0.76)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.20)",
  },

  serviceTagText: {
    color: "#F4D985",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  cardContent: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 13,
  },

  cardTitle: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 20,
    minHeight: 40,
    letterSpacing: -0.2,
  },

  cardSubtitle: {
    color: "#92A0B4",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
    minHeight: 30,
  },

  cardDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    marginTop: 12,
    marginBottom: 11,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },

  priceContainer: {
    flexShrink: 1,
  },

  priceLabel: {
    color: "#8291A5",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  price: {
    color: "#F4D985",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 4,
  },

  bookButton: {
    minHeight: 33,
    paddingHorizontal: 9,
    borderRadius: 10,
    backgroundColor: "#F4C542",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  bookButtonText: {
    color: "#111827",
    fontSize: 10,
    fontWeight: "800",
  },

  bottomAccent: {
    height: 2,
    width: "32%",
    opacity: 0.85,
    borderTopRightRadius: 3,
  },

  scrollHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 8,
  },

  hintLine: {
    width: 22,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.25)",
  },

  hintText: {
    color: "#64748B",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
});
