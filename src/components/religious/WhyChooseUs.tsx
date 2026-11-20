
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import {
  BadgeCheck,
  ShieldCheck,
  CalendarCheck,
  Headphones,
  Sparkles,
  Check,
} from "lucide-react-native";

type WhyChooseUsProps = {
  language?: "en" | "hi";
};

const GOLD = "#F4C542";

const features = [
  {
    id: 1,
    title: "Verified Pandits",
    hindiTitle: "सत्यापित पंडित",
    description:
      "Experienced and trusted Pandit Ji for authentic rituals.",
    hindiDescription:
      "प्रामाणिक पूजा-अनुष्ठान के लिए अनुभवी और भरोसेमंद पंडित जी।",
    icon: BadgeCheck,
    tag: "TRUST",
    hindiTag: "भरोसा",
  },
  {
    id: 2,
    title: "Secure Payment",
    hindiTitle: "सुरक्षित भुगतान",
    description:
      "Safe and secure payment experience with trusted gateways.",
    hindiDescription:
      "विश्वसनीय भुगतान विकल्पों के साथ सुरक्षित लेन-देन।",
    icon: ShieldCheck,
    tag: "SECURE",
    hindiTag: "सुरक्षित",
  },
  {
    id: 3,
    title: "Easy Booking",
    hindiTitle: "आसान बुकिंग",
    description:
      "Book Pooja, Astrology and spiritual services in few clicks.",
    hindiDescription:
      "कुछ आसान चरणों में पूजा, ज्योतिष और आध्यात्मिक सेवाएँ बुक करें।",
    icon: CalendarCheck,
    tag: "SIMPLE",
    hindiTag: "आसान",
  },
  {
    id: 4,
    title: "Support",
    hindiTitle: "सहायता",
    description:
      "Our support team is ready to help with your questions.",
    hindiDescription:
      "आपके सवालों और समस्याओं में हमारी सहायता टीम मदद के लिए तैयार है।",
    icon: Headphones,
    tag: "SUPPORT",
    hindiTag: "सहायता",
  },
];

export default function WhyChooseUs({
  language = "en",
}: WhyChooseUsProps) {
  const isHindi = language === "hi";
  const { width } = useWindowDimensions();

  const horizontalPadding = 16;
  const cardGap = 12;
  const cardWidth =
    (width - horizontalPadding * 2 - cardGap) / 2;

  return (
    <View style={styles.section}>
      {/* Section heading */}
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <Sparkles size={21} color={GOLD} strokeWidth={1.8} />
        </View>

        <View style={styles.headingText}>
          <Text style={styles.eyebrow}>
            {isHindi ? "हमारी खासियत" : "THE OURHUB DIFFERENCE"}
          </Text>

          <Text style={styles.title}>
            {isHindi ? "OurHub क्यों चुनें?" : "Why Choose OurHub?"}
          </Text>

          <Text style={styles.subtitle}>
            {isHindi
              ? "आपकी आध्यात्मिक ज़रूरतों के लिए भरोसेमंद मंच"
              : "A trusted platform for your spiritual needs"}
          </Text>
        </View>
      </View>

      {/* Trust highlight */}
      <View style={styles.trustBanner}>
        <View style={styles.trustIcon}>
          <ShieldCheck size={17} color={GOLD} />
        </View>

        <Text style={styles.trustText}>
          {isHindi
            ? "सुविधाजनक और सरल सेवा अनुभव"
            : "Designed for a smooth, convenient experience"}
        </Text>

        <Sparkles size={14} color={GOLD} />
      </View>

      {/* Feature grid */}
      <View style={styles.grid}>
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <View
              key={item.id}
              style={[
                styles.card,
                {
                  width: cardWidth,
                  marginRight: index % 2 === 0 ? cardGap : 0,
                },
              ]}
            >
              {/* Icon and badge */}
              <View style={styles.cardTop}>
                <View style={styles.iconOuter}>
                  <View style={styles.iconInner}>
                    <Icon
                      size={23}
                      color="#111827"
                      strokeWidth={2}
                    />
                  </View>
                </View>

                <View style={styles.checkBadge}>
                  <Check size={11} color="#0B1728" strokeWidth={3} />
                </View>
              </View>

              {/* Text */}
              <Text style={styles.featureTitle}>
                {isHindi ? item.hindiTitle : item.title}
              </Text>

              <Text style={styles.description}>
                {isHindi ? item.hindiDescription : item.description}
              </Text>

              {/* Bottom label */}
              <View style={styles.cardFooter}>
                <View style={styles.footerDot} />

                <Text style={styles.tag}>
                  {isHindi ? item.hindiTag : item.tag}
                </Text>
              </View>

              {/* Decorative accent */}
              <View
                style={[
                  styles.cardAccent,
                  index % 2 === 1 && styles.cardAccentAlternate,
                ]}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    marginBottom: 12,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 17,
  },

  headingIcon: {
    width: 45,
    height: 45,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.10)",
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
    letterSpacing: 1.1,
    marginBottom: 4,
  },

  title: {
    color: "#F8FAFC",
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  trustBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 11,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 13,
    backgroundColor: "rgba(244,197,66,0.045)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.13)",
  },

  trustIcon: {
    alignItems: "center",
    justifyContent: "center",
  },

  trustText: {
    flex: 1,
    color: "#B5C0D0",
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 12,
  },

  card: {
    position: "relative",
    overflow: "hidden",
    minHeight: 194,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 13,
    borderRadius: 21,
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.17)",
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  iconOuter: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.10)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.20)",
  },

  iconInner: {
    width: 37,
    height: 37,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },

  checkBadge: {
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#0B1728",
  },

  featureTitle: {
    color: "#F8FAFC",
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 18,
    minHeight: 36,
  },

  description: {
    color: "#96A4B8",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
    flex: 1,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 13,
  },

  footerDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: GOLD,
  },

  tag: {
    color: "#DCC477",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  cardAccent: {
    position: "absolute",
    left: 0,
    top: 20,
    bottom: 20,
    width: 2,
    backgroundColor: GOLD,
    opacity: 0.65,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },

  cardAccentAlternate: {
    backgroundColor: "#E9B85D",
    opacity: 0.4,
  },
});
