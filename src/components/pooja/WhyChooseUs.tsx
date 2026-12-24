
import React from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import {
  ShieldCheck,
  BadgeCheck,
  CreditCard,
  Headphones,
  Sparkles,
  ArrowUpRight,
} from "lucide-react-native";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type WhyChooseUsProps = {
  language?: "en" | "hi";
};

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const GOLD = "#C28B2C";
const GOLD_LIGHT = "#E7B94F";

const DARK = "#172033";
const WHITE = "#FFFFFF";

const CARD_GAP = 10;

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function WhyChooseUs({
  language = "en",
}: WhyChooseUsProps) {
  const isHindi = language === "hi";

  // ------------------------------------------------
  // FEATURES
  // ------------------------------------------------

  const features = [
    {
      id: "verified",
      title: isHindi ? "सत्यापित पंडित" : "Verified Pandits",
      description: isHindi
        ? "अनुभवी और सत्यापित पंडितों से पूजा करवाएं।"
        : "Book experienced and verified pandits.",
      icon: ShieldCheck,
    },
    {
      id: "authentic",
      title: isHindi ? "प्रामाणिक पूजा" : "Authentic Rituals",
      description: isHindi
        ? "परंपरा और विधि के अनुसार पूजा।"
        : "Rituals performed as per tradition.",
      icon: BadgeCheck,
    },
    {
      id: "payment",
      title: isHindi ? "सुरक्षित बुकिंग" : "Secure Booking",
      description: isHindi
        ? "आसान और भरोसेमंद बुकिंग अनुभव।"
        : "A simple and reliable booking experience.",
      icon: CreditCard,
    },
    {
      id: "support",
      title: isHindi ? "सहायता सेवा" : "Dedicated Support",
      description: isHindi
        ? "बुकिंग में मदद के लिए हमारी टीम।"
        : "Our team is here to help you.",
      icon: Headphones,
    },
  ];

  // Two rows with two cards each
  const featureRows = [
    features.slice(0, 2),
    features.slice(2, 4),
  ];

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <View style={styles.section}>
      <View style={styles.outerCard}>

        {/* Soft Gold Ambient Glow */}

        <View
          pointerEvents="none"
          style={styles.glowTop}
        />

        <View
          pointerEvents="none"
          style={styles.glowBottom}
        />

        {/* Heading */}

        <View style={styles.header}>
          <View style={styles.headingRow}>
            <View style={styles.sparkleIcon}>
              <Sparkles
                size={16}
                color={GOLD}
                strokeWidth={2}
              />
            </View>

            <Text style={styles.eyebrow}>
              {isHindi
                ? "OURHUB का भरोसा"
                : "THE OURHUB PROMISE"}
            </Text>
          </View>

          <Text style={styles.title}>
            {isHindi
              ? "हमें क्यों चुनें?"
              : "Why Choose Us?"}
          </Text>

          <Text style={styles.subtitle}>
            {isHindi
              ? "आपकी पूजा के लिए भरोसेमंद साथी"
              : "Your trusted partner for every sacred occasion"}
          </Text>
        </View>

        {/* Features Grid */}

        <View style={styles.featuresGrid}>
          {featureRows.map((row, rowIndex) => (
            <View
              key={`feature-row-${rowIndex}`}
              style={[
                styles.featureRow,
                rowIndex > 0 && styles.secondRow,
              ]}
            >
              {row.map((feature, cardIndex) => {
                const Icon = feature.icon;

                return (
                  <View
                    key={feature.id}
                    style={[
                      styles.featureCard,
                      cardIndex === 0 && styles.firstCard,
                    ]}
                  >
                    {/* Card Highlight */}

                    <LinearGradient
                      colors={[
                        "rgba(223,174,69,0.10)",
                        "rgba(223,174,69,0.015)",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.cardGlow}
                      pointerEvents="none"
                    />

                    {/* Icon */}

                    <View style={styles.iconBox}>
                      <Icon
                        size={20}
                        color={GOLD}
                        strokeWidth={1.9}
                      />
                    </View>

                    {/* Title */}

                    <Text style={styles.featureTitle}>
                      {feature.title}
                    </Text>

                    {/* Description */}

                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>

                    {/* Arrow */}

                    <View style={styles.arrowBox}>
                      <ArrowUpRight
                        size={14}
                        color={GOLD}
                        strokeWidth={2}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          ))}
        </View>

        {/* Trust Footer */}

        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <View style={styles.footerContent}>
            <ShieldCheck
              size={15}
              color={GOLD}
              strokeWidth={2}
            />

            <Text style={styles.footerText}>
              {isHindi
                ? "आपकी आस्था, हमारी प्राथमिकता"
                : "Your faith, our priority"}
            </Text>
          </View>

          <View style={styles.footerLine} />
        </View>

      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  section: {
    width: "100%",
    alignSelf: "stretch",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: WHITE,
  },

  // Main White Card

  outerCard: {
    width: "100%",
    alignSelf: "stretch",
    overflow: "hidden",
    position: "relative",

    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F0E2C6",

    backgroundColor: WHITE,

    paddingHorizontal: 12,
    paddingTop: 19,
    paddingBottom: 14,

    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },

  // Ambient Gold Glow

  glowTop: {
    position: "absolute",
    top: -75,
    right: -65,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.075)",
  },

  glowBottom: {
    position: "absolute",
    bottom: -100,
    left: -70,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(40,100,160,0.035)",
  },

  // Header

  header: {
    marginBottom: 16,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  sparkleIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: "#F0DFB9",

    marginRight: 8,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  title: {
    color: DARK,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginBottom: 5,
  },

  subtitle: {
    color: "#7B8493",
    fontSize: 11,
    lineHeight: 17,
  },

  // Features Grid

  featuresGrid: {
    width: "100%",
    alignSelf: "stretch",
    flexDirection: "column",
  },

  featureRow: {
    width: "100%",
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "stretch",
  },

  secondRow: {
    marginTop: CARD_GAP,
  },

  // Individual Feature Card

  featureCard: {
    position: "relative",
    overflow: "hidden",

    flex: 1,
    minWidth: 0,
    minHeight: 155,

    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EFE7D9",

    backgroundColor: "#FFFEFC",

    paddingHorizontal: 10,
    paddingTop: 11,
    paddingBottom: 10,

    shadowColor: "#172033",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },

  firstCard: {
    marginRight: CARD_GAP,
  },

  cardGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 75,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  // Icon Box

  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,

    borderWidth: 1,
    borderColor: "#EFDFBB",

    backgroundColor: "#FFF8E9",

    alignItems: "center",
    justifyContent: "center",
  },

  // Feature Text

  featureTitle: {
    color: DARK,
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 16,
    marginTop: 10,
  },

  featureDescription: {
    color: "#7D8795",
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
    flexGrow: 1,
  },

  // Arrow

  arrowBox: {
    width: 24,
    height: 24,
    borderRadius: 8,

    borderWidth: 1,
    borderColor: "#F0E3C9",

    backgroundColor: "#FFFAF0",

    alignItems: "center",
    justifyContent: "center",

    marginTop: 8,
  },

  // Footer

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 17,
    gap: 8,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#EDE1CB",
  },

  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: "#987536",
    fontSize: 9,
    fontWeight: "700",
  },
});
