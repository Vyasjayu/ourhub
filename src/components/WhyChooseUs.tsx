
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";

import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Crown,
  Headphones,
  ShieldCheck,
  Sparkles,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const C = {
  bg: "#030812",
  card: "#091624",
  card2: "#0D1B2B",
  gold: "#F4C542",
  goldLight: "#FFD966",
  white: "#FFFFFF",
  muted: "#94A3B8",
  border: "rgba(255,255,255,0.075)",
};

// --------------------------------------------------
// FEATURES
// --------------------------------------------------

const features = [
  {
    id: 1,
    icon: BadgeCheck,
    title: {
      en: "Verified Experts",
      hi: "वेरिफाइड एक्सपर्ट्स",
    },
    description: {
      en: "Professionals selected for reliable service.",
      hi: "विश्वसनीय सेवा के लिए चुने गए प्रोफेशनल्स।",
    },
    label: {
      en: "TRUSTED",
      hi: "भरोसेमंद",
    },
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: {
      en: "Secure Payments",
      hi: "सुरक्षित भुगतान",
    },
    description: {
      en: "Protected payments through trusted partners.",
      hi: "भरोसेमंद पार्टनर्स के माध्यम से सुरक्षित भुगतान।",
    },
    label: {
      en: "SECURE",
      hi: "सुरक्षित",
    },
  },
  {
    id: 3,
    icon: Clock3,
    title: {
      en: "Easy Booking",
      hi: "आसान बुकिंग",
    },
    description: {
      en: "Book your required service in a few steps.",
      hi: "कुछ आसान स्टेप्स में अपनी सर्विस बुक करें।",
    },
    label: {
      en: "SIMPLE",
      hi: "आसान",
    },
  },
  {
    id: 4,
    icon: Headphones,
    title: {
      en: "Customer Support",
      hi: "कस्टमर सपोर्ट",
    },
    description: {
      en: "Our team is ready to assist you.",
      hi: "हमारी टीम आपकी मदद के लिए तैयार है।",
    },
    label: {
      en: "SUPPORT",
      hi: "सहायता",
    },
  },
];

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  en: {
    eyebrow: "THE OURHUB DIFFERENCE",
    title: "Why choose",
    brand: "OurHub?",
    description:
      "Discover professional services through one convenient platform.",
    verified: "VERIFIED",
    secure: "SECURE",
    reliable: "RELIABLE",
    platform: "ONE PLATFORM",
    heading: "Everything You Need.",
    subHeading: "All In One Hub.",
    bannerDescription:
      "From pooja and home services to automobile, events, construction and digital solutions — discover it all in one place.",
    explore: "Explore Services",
  },

  hi: {
    eyebrow: "OURHUB की खासियत",
    title: "OurHub को",
    brand: "क्यों चुनें?",
    description:
      "प्रोफेशनल सर्विसेज खोजने का एक आसान और भरोसेमंद तरीका।",
    verified: "वेरिफाइड",
    secure: "सुरक्षित",
    reliable: "भरोसेमंद",
    platform: "एक प्लेटफॉर्म",
    heading: "आपकी हर जरूरत।",
    subHeading: "एक ही हब में।",
    bannerDescription:
      "पूजा, होम सर्विसेज, ऑटोमोबाइल, इवेंट्स, कंस्ट्रक्शन और डिजिटल सॉल्यूशंस — सब कुछ एक ही जगह।",
    explore: "सर्विसेज देखें",
  },
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const hi = language === "hi";

  const t = translations[language];

  const handleExploreServices = () => {
    router.push("/services" as any);
  };

  return (
    <View style={styles.container}>
      {/* DECORATIVE GLOW */}

      <View pointerEvents="none" style={styles.topGlow} />

      {/* SECTION HEADER */}

      <View style={styles.header}>
        <View style={styles.eyebrowRow}>
          <View style={styles.headingLine} />

          <Sparkles size={12} color={C.gold} />

          <Text style={styles.eyebrow}>
            {t.eyebrow}
          </Text>

          <View style={styles.headingLine} />
        </View>

        <Text style={styles.heading}>
          {t.title}{" "}
          <Text style={styles.goldText}>
            {t.brand}
          </Text>
        </Text>

        <Text style={styles.description}>
          {t.description}
        </Text>
      </View>

      {/* FEATURE GRID */}

      <View style={styles.featureGrid}>
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <View key={item.id} style={styles.featureCard}>
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Icon
                    size={20}
                    color={C.gold}
                    strokeWidth={1.9}
                  />
                </View>

                <Text style={styles.cardNumber}>
                  0{index + 1}
                </Text>
              </View>

              <View style={styles.labelRow}>
                <View style={styles.labelDot} />

                <Text style={styles.featureLabel}>
                  {item.label[language]}
                </Text>
              </View>

              <Text style={styles.featureTitle}>
                {item.title[language]}
              </Text>

              <Text style={styles.featureDescription}>
                {item.description[language]}
              </Text>

              <View style={styles.cardBottomLine} />
            </View>
          );
        })}
      </View>

      {/* TRUST STRIP */}

      <View style={styles.trustStrip}>
        <CheckCircle2 size={15} color={C.gold} />

        <Text style={styles.trustText}>
          {t.verified}
          {"  •  "}
          {t.secure}
          {"  •  "}
          {t.reliable}
        </Text>
      </View>

      {/* PROMO BANNER */}

      <View style={styles.promoBanner}>
        <View pointerEvents="none" style={styles.promoGlow} />

        <View style={styles.promoTop}>
          <View style={styles.promoEyebrow}>
            <Sparkles size={11} color={C.gold} />

            <Text style={styles.promoLabel}>
              {t.platform}
            </Text>
          </View>

          <View style={styles.crownCircle}>
            <Crown size={23} color={C.gold} strokeWidth={1.6} />
          </View>
        </View>

        <Text style={styles.promoHeading}>
          {t.heading}
          {"\n"}
          <Text style={styles.goldText}>
            {t.subHeading}
          </Text>
        </Text>

        <Text style={styles.promoDescription}>
          {t.bannerDescription}
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleExploreServices}
          style={styles.ctaButton}
          accessibilityRole="button"
        >
          <Text style={styles.ctaText}>
            {t.explore}
          </Text>

          <View style={styles.ctaArrow}>
            <ArrowRight size={15} color={C.bg} />
          </View>
        </TouchableOpacity>

        <View style={styles.promoBottomLine} />
      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    paddingHorizontal: 2,
    paddingTop: 5,
    paddingBottom: 3,
    position: "relative",
  },

  topGlow: {
    position: "absolute",
    top: 0,
    alignSelf: "center",
    width: 170,
    height: 100,
    borderRadius: 100,
    backgroundColor: "rgba(244,197,66,0.035)",
  },

  // HEADER

  header: {
    alignItems: "center",
    marginBottom: 19,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  headingLine: {
    width: 21,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.45)",
  },

  eyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  heading: {
    marginTop: 9,
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
    lineHeight: 29,
    textAlign: "center",
    letterSpacing: -0.5,
  },

  goldText: {
    color: C.gold,
  },

  description: {
    maxWidth: 285,
    marginTop: 6,
    color: "#8795A8",
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
  },

  // FEATURE GRID

  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 9,
  },

  featureCard: {
    width: "48.5%",
    minHeight: 158,
    padding: 11,
    paddingBottom: 13,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    position: "relative",
    overflow: "hidden",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconBox: {
    width: 39,
    height: 39,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.18)",
    backgroundColor: "rgba(244,197,66,0.07)",
  },

  cardNumber: {
    color: "rgba(255,255,255,0.17)",
    fontSize: 9,
    fontWeight: "900",
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 9,
  },

  labelDot: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: C.gold,
  },

  featureLabel: {
    color: "rgba(244,197,66,0.85)",
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  featureTitle: {
    marginTop: 5,
    color: C.white,
    fontSize: 11,
    fontWeight: "900",
    lineHeight: 15,
  },

  featureDescription: {
    marginTop: 5,
    color: "#8996A8",
    fontSize: 8,
    lineHeight: 13,
  },

  cardBottomLine: {
    position: "absolute",
    bottom: 0,
    left: 13,
    right: 13,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.23)",
  },

  // TRUST STRIP

  trustStrip: {
    minHeight: 37,
    marginTop: 12,
    paddingHorizontal: 9,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },

  trustText: {
    flexShrink: 1,
    color: "#A0AABA",
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.4,
    textAlign: "center",
  },

  // PROMO BANNER

  promoBanner: {
    position: "relative",
    overflow: "hidden",
    marginTop: 13,
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.22)",
    backgroundColor: C.card,
  },

  promoGlow: {
    position: "absolute",
    top: -30,
    right: -25,
    width: 120,
    height: 120,
    borderRadius: 70,
    backgroundColor: "rgba(244,197,66,0.055)",
  },

  promoTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  promoEyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  promoLabel: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.3,
  },

  crownCircle: {
    width: 43,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.17)",
    backgroundColor: "rgba(244,197,66,0.06)",
  },

  promoHeading: {
    marginTop: 10,
    color: C.white,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 24,
    letterSpacing: -0.3,
  },

  promoDescription: {
    marginTop: 7,
    color: "#A0AABA",
    fontSize: 9,
    lineHeight: 15,
    paddingRight: 4,
  },

  ctaButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 13,
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 6,
    minHeight: 36,
    borderRadius: 11,
    backgroundColor: C.gold,
  },

  ctaText: {
    color: C.bg,
    fontSize: 9,
    fontWeight: "900",
  },

  ctaArrow: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: C.goldLight,
    alignItems: "center",
    justifyContent: "center",
  },

  promoBottomLine: {
    position: "absolute",
    bottom: 0,
    left: 18,
    right: 18,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.4)",
  },
});
