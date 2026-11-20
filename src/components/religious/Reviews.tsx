
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Star,
  Quote,
  ChevronRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react-native";

type ReviewsProps = {
  language?: "en" | "hi";
};

const GOLD = "#F4C542";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    service: "Satyanarayan Pooja",
    hindiService: "सत्यनारायण पूजा",
    rating: 5,
    review:
      "OurHub se ghar par pooja booking ka experience bahut accha raha. Pandit ji bahut knowledgeable the.",
    hindiReview:
      "OurHub से घर पर पूजा बुक करने का अनुभव बहुत अच्छा रहा। पंडित जी को पूजा की बहुत अच्छी जानकारी थी।",
    // image: require("../../../assets/images/users/user1.png"),
  },
  {
    id: 2,
    name: "Priya Verma",
    service: "Kundli Consultation",
    hindiService: "कुंडली परामर्श",
    rating: 5,
    review:
      "Astrologer ne meri kundli ka detailed analysis diya. Service fast aur trusted thi.",
    hindiReview:
      "ज्योतिषाचार्य ने मेरी कुंडली का विस्तार से विश्लेषण किया। सेवा तेज़ और भरोसेमंद थी।",
    // image: require("../../../assets/images/users/user2.png"),
  },
  {
    id: 3,
    name: "Amit Patel",
    service: "Vastu Consultation",
    hindiService: "वास्तु परामर्श",
    rating: 4,
    review:
      "Vastu guidance se ghar me positive changes feel hue. Highly recommended.",
    hindiReview:
      "वास्तु मार्गदर्शन से घर में सकारात्मक बदलाव महसूस हुए। मैं इस सेवा की सलाह दूँगा।",
    // image: require("../../../assets/images/users/user3.png"),
  },
  {
    id: 4,
    name: "Neha Singh",
    service: "Ganesh Pooja",
    hindiService: "गणेश पूजा",
    rating: 5,
    review:
      "Online booking process bahut simple tha aur pooja ka arrangement perfect tha.",
    hindiReview:
      "ऑनलाइन बुकिंग बहुत आसान थी और पूजा की पूरी व्यवस्था बेहतरीन थी।",
    // image: require("../../../assets/images/users/user4.png"),
  },
];

export default function Reviews({ language = "en" }: ReviewsProps) {
  const router = useRouter();
  const isHindi = language === "hi";

  return (
    <View style={styles.section}>
      {/* Heading */}
      <View style={styles.header}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Quote size={20} color={GOLD} strokeWidth={2} />
          </View>

          <View style={styles.headingText}>
            <Text style={styles.eyebrow}>
              {isHindi ? "भक्तों के अनुभव" : "REAL EXPERIENCES"}
            </Text>

            <Text style={styles.title}>
              {isHindi ? "भक्तों की समीक्षाएँ" : "Devotee Reviews"}
            </Text>

            <Text style={styles.subtitle}>
              {isHindi
                ? "हमारी सेवाओं के बारे में लोगों के अनुभव"
                : "Trusted experiences from our community"}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/reviews" as any)}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी देखें" : "View all"}
          </Text>
          <ChevronRight size={15} color={GOLD} />
        </Pressable>
      </View>

      {/* Trust indicator */}
      <View style={styles.trustRow}>
        <View style={styles.trustIcon}>
          <ShieldCheck size={15} color={GOLD} />
        </View>

        <Text style={styles.trustText}>
          {isHindi
            ? "आपके भरोसे और अनुभव हमारे लिए महत्वपूर्ण हैं"
            : "Your trust and experience matter to us"}
        </Text>

        <View style={styles.trustStars}>
          <Star size={11} color={GOLD} fill={GOLD} />
          <Text style={styles.trustRating}>4.8</Text>
        </View>
      </View>

      {/* Horizontal review cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        contentContainerStyle={styles.scrollContent}
      >
        {reviews.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Card top */}
            <View style={styles.cardTop}>
              <View style={styles.profileRow}>
                <View style={styles.avatarBorder}>
                  {/* <Image
                    source={item.image}
                    style={styles.avatar}
                    resizeMode="cover"
                  /> */}
                </View>

                <View style={styles.profileInfo}>
                  <Text style={styles.name} numberOfLines={1}>
                    {item.name}
                  </Text>

                  <Text style={styles.service} numberOfLines={1}>
                    {isHindi ? item.hindiService : item.service}
                  </Text>
                </View>
              </View>

              <View style={styles.quoteIcon}>
                <Quote size={22} color={GOLD} strokeWidth={1.8} />
              </View>
            </View>

            {/* Rating */}
            <View style={styles.ratingRow}>
              <View style={styles.stars}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={14}
                    color={index < item.rating ? GOLD : "#455166"}
                    fill={index < item.rating ? GOLD : "transparent"}
                    strokeWidth={1.7}
                  />
                ))}
              </View>

              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>
                  {item.rating}.0
                </Text>
              </View>
            </View>

            {/* Review text */}
            <Text style={styles.reviewText}>
              “{isHindi ? item.hindiReview : item.review}”
            </Text>

            {/* Bottom */}
            <View style={styles.cardDivider} />

            <View style={styles.cardFooter}>
              <View style={styles.footerLeft}>
                <Sparkles size={13} color={GOLD} />
                <Text style={styles.footerLabel}>
                  {isHindi ? "भक्त का अनुभव" : "DEVOTEE EXPERIENCE"}
                </Text>
              </View>

              <View style={styles.reviewAccent} />
            </View>

            <View style={styles.bottomAccent} />
          </View>
        ))}
      </ScrollView>

      {/* Swipe hint */}
      <View style={styles.swipeHint}>
        <View style={styles.hintLine} />
        <Text style={styles.hintText}>
          {isHindi
            ? "और समीक्षाएँ देखने के लिए स्वाइप करें"
            : "SWIPE TO READ MORE"}
        </Text>
        <View style={styles.hintLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    marginBottom: 10,
  },

  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  headingLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  headingIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.09)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.27)",
  },

  headingText: {
    flex: 1,
  },

  eyebrow: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 4,
  },

  title: {
    color: "#F8FAFC",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingVertical: 10,
    paddingLeft: 4,
  },

  viewAllText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "700",
  },

  pressed: {
    opacity: 0.65,
  },

  trustRow: {
    marginHorizontal: 16,
    marginBottom: 14,
    minHeight: 37,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 11,
    backgroundColor: "rgba(244,197,66,0.045)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.11)",
  },

  trustIcon: {
    alignItems: "center",
    justifyContent: "center",
  },

  trustText: {
    flex: 1,
    color: "#A9B4C5",
    fontSize: 9,
    lineHeight: 14,
  },

  trustStars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  trustRating: {
    color: "#F8FAFC",
    fontSize: 10,
    fontWeight: "800",
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 13,
  },

  card: {
    width: 282,
    minHeight: 224,
    padding: 15,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.18)",
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  profileRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
  },

  avatarBorder: {
    width: 49,
    height: 49,
    padding: 2,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.65)",
    backgroundColor: "rgba(244,197,66,0.08)",
  },

  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 23,
    backgroundColor: "#172438",
  },

  profileInfo: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    color: "#F8FAFC",
    fontSize: 12,
    fontWeight: "800",
  },

  service: {
    color: "#DCC477",
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
  },

  quoteIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.08)",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 17,
  },

  stars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  ratingBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
    backgroundColor: "rgba(244,197,66,0.09)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.17)",
  },

  ratingText: {
    color: "#F4D985",
    fontSize: 9,
    fontWeight: "800",
  },

  reviewText: {
    color: "#C5CEDA",
    fontSize: 11,
    lineHeight: 19,
    marginTop: 12,
    flex: 1,
  },

  cardDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    marginTop: 13,
    marginBottom: 11,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  footerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  footerLabel: {
    color: "#8492A6",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.55,
  },

  reviewAccent: {
    width: 22,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
    opacity: 0.8,
  },

  bottomAccent: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    backgroundColor: "rgba(244,197,66,0.45)",
  },

  swipeHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 9,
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
