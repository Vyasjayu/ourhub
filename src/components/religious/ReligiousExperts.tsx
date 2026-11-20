
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Sparkles,
  ChevronRight,
  Flower2,
  Sun,
  Compass,
  BookOpen,
  HandHeart,
} from "lucide-react-native";

const GOLD = "#F4C542";

type ReligiousExpertsProps = {
  language?: "en" | "hi";
};

const experts = [
  {
    id: "pandit",
    name: "Pandit Ji",
    hindi: "पंडित जी",
    detail: "Pooja, rituals & havan",
    hindiDetail: "पूजा, अनुष्ठान और हवन",
    icon: Flower2,
    tag: "POOJA",
    hindiTag: "पूजा",
  },
  {
    id: "astrologer",
    name: "Astrologer",
    hindi: "ज्योतिषाचार्य",
    detail: "Kundli & astrology guidance",
    hindiDetail: "कुंडली और ज्योतिष परामर्श",
    icon: Sun,
    tag: "ASTROLOGY",
    hindiTag: "ज्योतिष",
  },
  {
    id: "vastu",
    name: "Vastu Expert",
    hindi: "वास्तु विशेषज्ञ",
    detail: "Home, office & shop vastu",
    hindiDetail: "घर, ऑफिस और दुकान का वास्तु",
    icon: Compass,
    tag: "VASTU",
    hindiTag: "वास्तु",
  },
  {
    id: "scripture",
    name: "Religious Advisor",
    hindi: "धार्मिक सलाहकार",
    detail: "Traditions & spiritual guidance",
    hindiDetail: "धार्मिक परंपराएँ और मार्गदर्शन",
    icon: BookOpen,
    tag: "GUIDANCE",
    hindiTag: "मार्गदर्शन",
  },
  {
    id: "spiritual",
    name: "Spiritual Guide",
    hindi: "आध्यात्मिक मार्गदर्शक",
    detail: "Personal spiritual consultation",
    hindiDetail: "व्यक्तिगत आध्यात्मिक परामर्श",
    icon: HandHeart,
    tag: "SPIRITUAL",
    hindiTag: "आध्यात्मिक",
  },
];

export default function ReligiousExperts({
  language = "en",
}: ReligiousExpertsProps) {
  const router = useRouter();
  const isHindi = language === "hi";

  const openRoute = (route: string) => {
    router.push(route as any);
  };

  return (
    <View style={styles.section}>
      {/* Section heading */}
      <View style={styles.sectionHeader}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles size={19} color={GOLD} strokeWidth={1.8} />
          </View>

          <View style={styles.headingText}>
            <Text style={styles.eyebrow}>
              {isHindi ? "विश्वसनीय मार्गदर्शन" : "TRUSTED GUIDANCE"}
            </Text>

            <Text style={styles.sectionTitle}>
              {isHindi ? "धार्मिक विशेषज्ञ" : "Religious Experts"}
            </Text>

            <Text style={styles.sectionSubtitle}>
              {isHindi
                ? "अपनी धार्मिक आवश्यकताओं के लिए सही विशेषज्ञ चुनें"
                : "Find the right expert for your religious needs"}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => openRoute("/pooja")}
          activeOpacity={0.7}
          style={styles.viewAll}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी" : "View all"}
          </Text>
          <ChevronRight size={15} color={GOLD} />
        </TouchableOpacity>
      </View>

      {/* Expert cards */}
      <View style={styles.expertList}>
        {experts.map((expert, index) => {
          const Icon = expert.icon;

          return (
            <TouchableOpacity
              key={expert.id}
              activeOpacity={0.78}
              onPress={() => openRoute("/pooja")}
              style={styles.expertCard}
            >
              {/* Icon */}
              <View style={styles.iconOuter}>
                <View style={styles.expertIcon}>
                  <Icon size={23} color={GOLD} strokeWidth={1.7} />
                </View>
                <View style={styles.iconDot} />
              </View>

              {/* Details */}
              <View style={styles.expertInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.expertName} numberOfLines={1}>
                    {isHindi ? expert.hindi : expert.name}
                  </Text>

                  <View style={styles.expertTag}>
                    <Text style={styles.expertTagText}>
                      {isHindi ? expert.hindiTag : expert.tag}
                    </Text>
                  </View>
                </View>

                <Text
                  style={styles.expertDescription}
                  numberOfLines={2}
                >
                  {isHindi ? expert.hindiDetail : expert.detail}
                </Text>

                <View style={styles.expertAction}>
                  <Text style={styles.actionText}>
                    {isHindi ? "विशेषज्ञ देखें" : "Explore expert"}
                  </Text>
                  <ChevronRight size={13} color={GOLD} />
                </View>
              </View>

              {/* Arrow */}
              <View style={styles.arrowContainer}>
                <ChevronRight size={19} color={GOLD} />
              </View>

              {/* Bottom accent */}
              <View
                style={[
                  styles.cardAccent,
                  index % 2 === 1 && styles.cardAccentAlternate,
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Trust footer */}
      <View style={styles.footer}>
        <View style={styles.footerIcon}>
          <HandHeart size={16} color={GOLD} />
        </View>
        <Text style={styles.footerText}>
          {isHindi
            ? "आपकी धार्मिक आवश्यकताओं के लिए एक ही जगह"
            : "One hub for your spiritual needs"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    marginBottom: 8,
  },

  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 17,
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
    borderColor: "rgba(244,197,66,0.25)",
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

  sectionTitle: {
    color: "#F8FAFC",
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  sectionSubtitle: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  viewAll: {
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

  expertList: {
    paddingHorizontal: 16,
    gap: 11,
  },

  expertCard: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    minHeight: 102,
    borderRadius: 19,
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.15)",
    overflow: "hidden",
  },

  iconOuter: {
    width: 55,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  expertIcon: {
    width: 51,
    height: 51,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.09)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.25)",
  },

  iconDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: GOLD,
    borderWidth: 2,
    borderColor: "#0B1728",
  },

  expertInfo: {
    flex: 1,
    minWidth: 0,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 7,
  },

  expertName: {
    flexShrink: 1,
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "800",
  },

  expertTag: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
    backgroundColor: "rgba(244,197,66,0.08)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.16)",
  },

  expertTagText: {
    color: "#DCC477",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  expertDescription: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  expertAction: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 2,
    marginTop: 7,
  },

  actionText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "700",
  },

  arrowContainer: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
    backgroundColor: "rgba(244,197,66,0.07)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.14)",
  },

  cardAccent: {
    position: "absolute",
    left: 0,
    top: 18,
    bottom: 18,
    width: 2,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: GOLD,
    opacity: 0.75,
  },

  cardAccentAlternate: {
    backgroundColor: "#E9B85D",
    opacity: 0.45,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 16,
    marginTop: 15,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: "rgba(244,197,66,0.045)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.10)",
  },

  footerIcon: {
    alignItems: "center",
    justifyContent: "center",
  },

  footerText: {
    color: "#A9B4C5",
    fontSize: 10,
    fontWeight: "600",
  },
});
