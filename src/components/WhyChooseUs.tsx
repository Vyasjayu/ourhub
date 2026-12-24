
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
// PREMIUM WHITE THEME
// --------------------------------------------------

const C = {
  bg: "#FFFFFF",
  card: "#FFFFFF",
  card2: "#FBF8F0",
  gold: "#B88722",
  goldLight: "#DDBB63",
  white: "#FFFFFF",
  text: "#172B45",
  muted: "#7B8797",
  border: "#E8ECF2",
  softGold: "#FBF7EC",
  green: "#16865B",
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
  const t = translations[language];

  const handleExploreServices = () => {
    router.push("/services" as any);
  };

  return (
    <View style={styles.container}>
      {/* SECTION HEADER */}

      <View style={styles.header}>
        <View style={styles.eyebrowRow}>
          <View style={styles.headingLine} />

          <Sparkles size={13} color={C.gold} />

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
                    size={21}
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
        <View style={styles.trustIconBox}>
          <CheckCircle2 size={16} color={C.green} />
        </View>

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
            <Sparkles size={12} color={C.gold} />

            <Text style={styles.promoLabel}>
              {t.platform}
            </Text>
          </View>

          <View style={styles.crownCircle}>
            <Crown
              size={23}
              color={C.gold}
              strokeWidth={1.7}
            />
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
            <ArrowRight size={15} color={C.text} />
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
    paddingBottom: 5,
    position: "relative",
    backgroundColor: C.bg,
  },

  // HEADER

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  headingLine: {
    width: 22,
    height: 1,
    backgroundColor: "#D9BD7B",
  },

  eyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  heading: {
    marginTop: 10,
    color: C.text,
    fontSize: 23,
    fontWeight: "900",
    lineHeight: 30,
    textAlign: "center",
    letterSpacing: -0.5,
  },

  goldText: {
    color: C.gold,
  },

  description: {
    maxWidth: 290,
    marginTop: 7,
    color: C.muted,
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
  },

  // FEATURE GRID

  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 11,
  },

  featureCard: {
    width: "48.5%",
    minHeight: 165,
    padding: 12,
    paddingBottom: 15,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    position: "relative",
    overflow: "hidden",

    shadowColor: "#172B45",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.045,
    shadowRadius: 7,
    elevation: 2,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconBox: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#F0E2C1",
    backgroundColor: C.softGold,
  },

  cardNumber: {
    color: "#C7CED8",
    fontSize: 10,
    fontWeight: "900",
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },

  labelDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: C.gold,
  },

  featureLabel: {
    color: C.gold,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  featureTitle: {
    marginTop: 6,
    color: C.text,
    fontSize: 11,
    fontWeight: "900",
    lineHeight: 16,
  },

  featureDescription: {
    marginTop: 5,
    color: C.muted,
    fontSize: 8,
    lineHeight: 14,
  },

  cardBottomLine: {
    position: "absolute",
    bottom: 0,
    left: 13,
    right: 13,
    height: 2,
    borderRadius: 2,
    backgroundColor: "#EBD8AB",
  },

  // TRUST STRIP

  trustStrip: {
    minHeight: 42,
    marginTop: 13,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E7EDE8",
    backgroundColor: "#F8FBF8",
  },

  trustIconBox: {
    width: 23,
    height: 23,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF5EE",
  },

  trustText: {
    flexShrink: 1,
    color: "#536A5D",
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.45,
    textAlign: "center",
  },

  // PROMO BANNER

  promoBanner: {
    position: "relative",
    overflow: "hidden",
    marginTop: 14,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E8D8B5",
    backgroundColor: "#FFFCF5",

    shadowColor: "#B88722",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 2,
  },

  promoGlow: {
    position: "absolute",
    top: -35,
    right: -25,
    width: 125,
    height: 125,
    borderRadius: 70,
    backgroundColor: "#F8EFD9",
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
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EBDDBD",
    backgroundColor: "#F8F0DE",
  },

  promoHeading: {
    marginTop: 11,
    color: C.text,
    fontSize: 19,
    fontWeight: "900",
    lineHeight: 26,
    letterSpacing: -0.4,
  },

  promoDescription: {
    marginTop: 8,
    color: "#718096",
    fontSize: 9,
    lineHeight: 16,
    paddingRight: 4,
  },

  ctaButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 15,
    paddingLeft: 15,
    paddingRight: 6,
    paddingVertical: 6,
    minHeight: 38,
    borderRadius: 11,
    backgroundColor: C.gold,
  },

  ctaText: {
    color: C.white,
    fontSize: 9,
    fontWeight: "900",
  },

  ctaArrow: {
    width: 26,
    height: 26,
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
    height: 2,
    backgroundColor: "#D9BD7B",
  },
});
