
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Pressable,
  useWindowDimensions,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  Headset,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  Users,
  HeartHandshake,
} from "lucide-react-native";

// --------------------------------------------------
// THEME
// --------------------------------------------------

const BG = "#FFFFFF";
const WHITE = "#FFFFFF";
const NAVY = "#172F4B";
const NAVY_DARK = "#102238";
const GOLD = "#B88722";
const GOLD_LIGHT = "#D6A63A";
const MUTED = "#718096";
const BORDER = "#E8EDF3";
const SOFT_GOLD = "#FBF5E9";
const SOFT_BLUE = "#F3F7FD";

type Language = "en" | "hi";

interface Benefit {
  id: string;
  title: string;
  titleHi: string;
  desc: string;
  descHi: string;
  icon: React.ComponentType<any>;
  tag: string;
  tagHi: string;
}

// --------------------------------------------------
// BENEFITS
// --------------------------------------------------

const benefits: Benefit[] = [
  {
    id: "verified",
    title: "Verified Professionals",
    titleHi: "सत्यापित प्रोफेशनल्स",
    desc: "Find service professionals with a focus on trust, quality and reliability.",
    descHi:
      "विश्वसनीयता, गुणवत्ता और भरोसे को प्राथमिकता देने वाले सर्विस प्रोफेशनल्स चुनें।",
    icon: ShieldCheck,
    tag: "TRUST FIRST",
    tagHi: "भरोसा सबसे पहले",
  },
  {
    id: "booking",
    title: "Easy Booking",
    titleHi: "आसान बुकिंग",
    desc: "Explore services and connect with the right professional in a few simple steps.",
    descHi:
      "कुछ आसान स्टेप्स में सर्विस खोजें और सही प्रोफेशनल से जुड़ें।",
    icon: Clock3,
    tag: "SAVE TIME",
    tagHi: "समय बचाएँ",
  },
  {
    id: "pricing",
    title: "Clear Service Details",
    titleHi: "स्पष्ट सर्विस जानकारी",
    desc: "Understand the service details and discuss requirements before confirming.",
    descHi:
      "बुकिंग कन्फर्म करने से पहले सर्विस की जानकारी लें और अपनी जरूरतें बताएं।",
    icon: Wallet,
    tag: "MORE CLARITY",
    tagHi: "ज्यादा स्पष्टता",
  },
  {
    id: "support",
    title: "Helpful Support",
    titleHi: "सहयोगी सपोर्ट",
    desc: "Get help with your service enquiries and booking-related questions.",
    descHi:
      "सर्विस से जुड़ी पूछताछ और बुकिंग संबंधी सवालों में सहायता पाएँ।",
    icon: Headset,
    tag: "HERE TO HELP",
    tagHi: "हम मदद के लिए हैं",
  },
  {
    id: "choice",
    title: "Services in One Place",
    titleHi: "सभी सर्विस एक जगह",
    desc: "Discover home services and more through one convenient platform.",
    descHi:
      "होम सर्विसेज और अन्य सुविधाएँ एक ही प्लेटफॉर्म पर खोजें।",
    icon: Sparkles,
    tag: "ALL IN ONE",
    tagHi: "सब कुछ एक जगह",
  },
  {
    id: "people",
    title: "Customer-Focused",
    titleHi: "ग्राहकों की जरूरतें पहले",
    desc: "Choose services based on your needs, schedule and preferences.",
    descHi:
      "अपनी जरूरत, समय और पसंद के अनुसार सर्विस चुनें।",
    icon: HeartHandshake,
    tag: "MADE FOR YOU",
    tagHi: "आपके लिए",
  },
];

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

interface WhyChooseUsProps {
  language?: Language;
  onBack?: () => void;
}

export default function WhyChooseUs({
  language = "en",
  onBack,
}: WhyChooseUsProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const isHi = language === "hi";
  const compact = width < 360;

  const goBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as never);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.page}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HERO */}

          <LinearGradient
            colors={["#FFFFFF", "#F5F8FE", "#EAF2FC"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.heroGlow} />

            <View style={styles.heroPill}>
              <Star
                size={12}
                color={GOLD}
                fill={GOLD}
              />

              <Text style={styles.heroPillText}>
                {isHi
                  ? "आपकी सुविधा, हमारी प्राथमिकता"
                  : "YOUR CONVENIENCE, OUR PRIORITY"}
              </Text>
            </View>

            <Text
              style={[
                styles.heroTitle,
                compact && styles.heroTitleCompact,
              ]}
            >
              {isHi ? "सर्विस बुकिंग" : "Service Booking"}
              {"\n"}
              <Text style={styles.heroTitleGold}>
                {isHi ? "अब और आसान" : "Made Simpler"}
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              {isHi
                ? "घर और रोजमर्रा की जरूरतों के लिए सही सर्विस खोजें, प्रोफेशनल्स से जुड़ें और अपनी सुविधा के अनुसार बुकिंग करें।"
                : "Discover services for your home and everyday needs, connect with professionals and book at your convenience."}
            </Text>

            <View style={styles.heroDivider} />

            <View style={styles.heroFooter}>
              <View style={styles.heroFooterIcon}>
                <BadgeCheck size={18} color={GOLD} />
              </View>

              <Text style={styles.heroFooterText}>
                {isHi
                  ? "आपकी जरूरतों को ध्यान में रखकर बनाया गया"
                  : "Designed around your everyday needs"}
              </Text>
            </View>

            <View style={styles.decorCircleOne} />
            <View style={styles.decorCircleTwo} />
          </LinearGradient>

          {/* SECTION TITLE */}

          <View style={styles.sectionHeading}>
            <View style={styles.sectionEyebrowRow}>
              <View style={styles.eyebrowLine} />

              <Text style={styles.eyebrow}>
                {isHi ? "हमारी प्रतिबद्धता" : "OUR COMMITMENT"}
              </Text>

              <View style={styles.eyebrowLine} />
            </View>

            <Text style={styles.sectionTitle}>
              {isHi ? "OurHub क्यों चुनें?" : "Why Choose OurHub?"}
            </Text>

            <Text style={styles.sectionDescription}>
              {isHi
                ? "आपके अनुभव को आसान, सुविधाजनक और भरोसेमंद बनाने के लिए बनाई गई सुविधाएँ।"
                : "Thoughtful features designed to make finding and booking services more convenient."}
            </Text>
          </View>

          {/* BENEFIT CARDS */}

          <View style={styles.benefitsList}>
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <View
                  key={benefit.id}
                  style={styles.benefitCard}
                >
                  <View style={styles.cardTopRow}>
                    <View style={styles.benefitIcon}>
                      <Icon
                        size={23}
                        color={GOLD}
                        strokeWidth={1.9}
                      />
                    </View>

                    <View style={styles.benefitTag}>
                      <Text style={styles.benefitTagText}>
                        {isHi ? benefit.tagHi : benefit.tag}
                      </Text>
                    </View>

                    <View style={styles.indexBadge}>
                      <Text style={styles.indexText}>
                        {String(index + 1).padStart(2, "0")}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.benefitTitle}>
                    {isHi ? benefit.titleHi : benefit.title}
                  </Text>

                  <Text style={styles.benefitDescription}>
                    {isHi ? benefit.descHi : benefit.desc}
                  </Text>

                  <View style={styles.cardBottom}>
                    <View style={styles.cardCheck}>
                      <Check size={12} color={GOLD} />
                    </View>

                    <Text style={styles.cardBottomText}>
                      {isHi
                        ? "OurHub का अनुभव"
                        : "The OurHub experience"}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* CLOSING BANNER */}

          <LinearGradient
            colors={["#FFFFFF", "#F4F8FF", "#EAF2FC"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.closingCard}
          >
            <View style={styles.closingGlow} />

            <View style={styles.closingIcon}>
              <Users size={25} color={GOLD} />
            </View>

            <Text style={styles.closingTitle}>
              {isHi
                ? "आपकी जरूरत, हमारा फोकस"
                : "Your Needs. Our Focus."}
            </Text>

            <Text style={styles.closingDescription}>
              {isHi
                ? "OurHub के साथ अपनी जरूरत के अनुसार सर्विस खोजने की शुरुआत करें।"
                : "Start exploring services that fit your needs with OurHub."}
            </Text>

            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel={
                isHi ? "वापस जाएँ" : "Explore OurHub"
              }
              style={({ pressed }) => [
                styles.backToServicesButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.backToServicesText}>
                {isHi ? "वापस जाएँ" : "Explore OurHub"}
              </Text>

              <ArrowRight size={17} color={WHITE} />
            </Pressable>
          </LinearGradient>

          {/* FOOTER */}

          <Text style={styles.footerText}>
            {isHi
              ? "OurHub Services • सभी सर्विस, एक ही हब"
              : "OurHub Services • All Services, One Hub"}
          </Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  page: {
    flex: 1,
    backgroundColor: BG,
  },

  // SCROLL

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 35,
  },

  // HERO

  hero: {
    position: "relative",
    overflow: "hidden",
    paddingHorizontal: 20,
    paddingTop: 23,
    paddingBottom: 20,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E2EAF5",
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.07,
    shadowRadius: 15,
    elevation: 3,
  },

  heroGlow: {
    position: "absolute",
    top: -85,
    right: -55,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "rgba(184,135,34,0.07)",
  },

  heroPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0E2C2",
  },

  heroPillText: {
    marginLeft: 6,
    color: GOLD,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.55,
  },

  heroTitle: {
    marginTop: 21,
    color: NAVY,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "900",
    letterSpacing: -0.9,
  },

  heroTitleCompact: {
    fontSize: 27,
    lineHeight: 34,
  },

  heroTitleGold: {
    color: GOLD,
  },

  heroDescription: {
    marginTop: 12,
    maxWidth: 330,
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    fontWeight: "500",
  },

  heroDivider: {
    height: 1,
    marginTop: 19,
    marginBottom: 14,
    backgroundColor: "#E3EAF3",
  },

  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
  },

  heroFooterIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0E2C2",
  },

  heroFooterText: {
    flex: 1,
    marginLeft: 9,
    color: NAVY,
    fontSize: 10,
    fontWeight: "700",
  },

  decorCircleOne: {
    position: "absolute",
    right: -25,
    bottom: 25,
    width: 75,
    height: 75,
    borderRadius: 38,
    borderWidth: 1,
    borderColor: "rgba(184,135,34,0.15)",
  },

  decorCircleTwo: {
    position: "absolute",
    right: 3,
    bottom: 52,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(184,135,34,0.10)",
  },

  // SECTION HEADING

  sectionHeading: {
    marginTop: 30,
    marginBottom: 19,
    alignItems: "center",
  },

  sectionEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  eyebrowLine: {
    width: 21,
    height: 2,
    borderRadius: 2,
    backgroundColor: GOLD_LIGHT,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  sectionTitle: {
    marginTop: 11,
    color: NAVY,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.6,
    textAlign: "center",
  },

  sectionDescription: {
    marginTop: 8,
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    textAlign: "center",
    maxWidth: 330,
  },

  // BENEFIT CARDS

  benefitsList: {
    gap: 13,
  },

  benefitCard: {
    padding: 16,
    borderRadius: 21,
    backgroundColor: WHITE,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  benefitIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0E2C2",
  },

  benefitTag: {
    marginLeft: 10,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: SOFT_BLUE,
    borderWidth: 1,
    borderColor: "#E8EEF6",
  },

  benefitTagText: {
    color: NAVY,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.25,
  },

  indexBadge: {
    marginLeft: "auto",
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0E2C2",
  },

  indexText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "900",
  },

  benefitTitle: {
    marginTop: 15,
    color: NAVY,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: -0.2,
  },

  benefitDescription: {
    marginTop: 7,
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    fontWeight: "500",
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEF1F5",
  },

  cardCheck: {
    width: 21,
    height: 21,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
  },

  cardBottomText: {
    marginLeft: 7,
    color: MUTED,
    fontSize: 9,
    fontWeight: "700",
  },

  // CLOSING CARD

  closingCard: {
    position: "relative",
    overflow: "hidden",
    marginTop: 23,
    paddingHorizontal: 22,
    paddingVertical: 27,
    borderRadius: 25,
    alignItems: "center",
    backgroundColor: SOFT_BLUE,
    borderWidth: 1,
    borderColor: "#E1EAF5",
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 3,
  },

  closingGlow: {
    position: "absolute",
    top: 0,
    left: "15%",
    right: "15%",
    height: 2,
    backgroundColor: GOLD_LIGHT,
    opacity: 0.7,
  },

  closingIcon: {
    width: 59,
    height: 59,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0DFBD",
    marginBottom: 15,
  },

  closingTitle: {
    color: NAVY,
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: -0.4,
  },

  closingDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 9,
    maxWidth: 300,
  },

  backToServicesButton: {
    minHeight: 47,
    paddingHorizontal: 23,
    borderRadius: 15,
    backgroundColor: NAVY,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 21,
    gap: 10,
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 7,
    elevation: 3,
  },

  backToServicesText: {
    color: WHITE,
    fontSize: 12,
    fontWeight: "900",
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }],
  },

  // FOOTER

  footerText: {
    marginTop: 23,
    color: "#8994A5",
    fontSize: 9,
    fontWeight: "600",
    textAlign: "center",
  },
});
