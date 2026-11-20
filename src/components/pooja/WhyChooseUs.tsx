
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  ShieldCheck,
  BadgeCheck,
  CreditCard,
  Headphones,
  Sparkles,
  ArrowUpRight,
} from "lucide-react-native";

type WhyChooseUsProps = {
  language?: "en" | "hi";
};

const CARD_GAP = 10;

export default function WhyChooseUs({
  language = "en",
}: WhyChooseUsProps) {
  const isHindi = language === "hi";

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

  // Explicitly create two rows with two cards in each row
  const featureRows = [
    features.slice(0, 2),
    features.slice(2, 4),
  ];

  return (
    <View style={styles.section}>
      <LinearGradient
        colors={["#101F32", "#091422", "#07111E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.outerCard}
      >
        <View pointerEvents="none" style={styles.glowTop} />
        <View pointerEvents="none" style={styles.glowBottom} />

        {/* Heading */}
        <View style={styles.header}>
          <View style={styles.headingRow}>
            <View style={styles.sparkleIcon}>
              <Sparkles size={16} color="#E7B94F" />
            </View>

            <Text style={styles.eyebrow}>
              {isHindi
                ? "OURHUB का भरोसा"
                : "THE OURHUB PROMISE"}
            </Text>
          </View>

          <Text style={styles.title}>
            {isHindi ? "हमें क्यों चुनें?" : "Why Choose Us?"}
          </Text>

          <Text style={styles.subtitle}>
            {isHindi
              ? "आपकी पूजा के लिए भरोसेमंद साथी"
              : "Your trusted partner for every sacred occasion"}
          </Text>
        </View>

        {/* Two explicit rows */}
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
                    <LinearGradient
                      colors={[
                        "rgba(223,174,69,0.09)",
                        "rgba(223,174,69,0.015)",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.cardGlow}
                      pointerEvents="none"
                    />

                    <View style={styles.iconBox}>
                      <Icon
                        size={20}
                        color="#E7B94F"
                        strokeWidth={1.8}
                      />
                    </View>

                    <Text style={styles.featureTitle}>
                      {feature.title}
                    </Text>

                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>

                    <View style={styles.arrowBox}>
                      <ArrowUpRight
                        size={14}
                        color="#DFAE45"
                        strokeWidth={2}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          ))}
        </View>

        {/* Trust footer */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <View style={styles.footerContent}>
            <ShieldCheck size={15} color="#E7B94F" />

            <Text style={styles.footerText}>
              {isHindi
                ? "आपकी आस्था, हमारी प्राथमिकता"
                : "Your faith, our priority"}
            </Text>
          </View>

          <View style={styles.footerLine} />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    alignSelf: "stretch",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
  },

  outerCard: {
    width: "100%",
    alignSelf: "stretch",
    overflow: "hidden",
    position: "relative",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.19)",
    paddingHorizontal: 12,
    paddingTop: 19,
    paddingBottom: 14,
  },

  glowTop: {
    position: "absolute",
    top: -75,
    right: -65,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.065)",
  },

  glowBottom: {
    position: "absolute",
    bottom: -100,
    left: -70,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(40,100,160,0.08)",
  },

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
    backgroundColor: "rgba(223,174,69,0.11)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.2)",
    marginRight: 8,
  },

  eyebrow: {
    color: "#DFAE45",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginBottom: 5,
  },

  subtitle: {
    color: "#9AA6B6",
    fontSize: 11,
    lineHeight: 17,
  },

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

  featureCard: {
    position: "relative",
    overflow: "hidden",
    flex: 1,
    minWidth: 0,
    minHeight: 155,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.075)",
    backgroundColor: "#0B1727",
    paddingHorizontal: 10,
    paddingTop: 11,
    paddingBottom: 10,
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

  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.3)",
    backgroundColor: "rgba(223,174,69,0.07)",
    alignItems: "center",
    justifyContent: "center",
  },

  featureTitle: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 16,
    marginTop: 10,
  },

  featureDescription: {
    color: "#9199A8",
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
    flexGrow: 1,
  },

  arrowBox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    backgroundColor: "rgba(255,255,255,0.025)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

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
    backgroundColor: "rgba(223,174,69,0.18)",
  },

  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: "#D9C18C",
    fontSize: 9,
    fontWeight: "700",
  },
});
