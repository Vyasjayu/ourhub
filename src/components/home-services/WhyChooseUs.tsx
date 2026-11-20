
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

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock3,
  Headset,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  Users,
  HeartHandshake,
} from "lucide-react-native";

import { useRouter } from "expo-router";

const BG = "#080A0D";
const CARD = "#11151B";
const GOLD = "#DFAE45";
const GOLD_LIGHT = "#F3C75F";
const WHITE = "#FFFFFF";
const MUTED = "#929BA9";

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

const benefits: Benefit[] = [
  {
    id: "verified",
    title: "Verified Professionals",
    titleHi: "सत्यापित प्रोफेशनल्स",
    desc: "Find service professionals with a focus on trust, quality and reliability.",
    descHi: "विश्वसनीयता, गुणवत्ता और भरोसे को प्राथमिकता देने वाले सर्विस प्रोफेशनल्स चुनें।",
    icon: ShieldCheck,
    tag: "TRUST FIRST",
    tagHi: "भरोसा सबसे पहले",
  },
  {
    id: "booking",
    title: "Easy Booking",
    titleHi: "आसान बुकिंग",
    desc: "Explore services and connect with the right professional in a few simple steps.",
    descHi: "कुछ आसान स्टेप्स में सर्विस खोजें और सही प्रोफेशनल से जुड़ें।",
    icon: Clock3,
    tag: "SAVE TIME",
    tagHi: "समय बचाएँ",
  },
  {
    id: "pricing",
    title: "Clear Service Details",
    titleHi: "स्पष्ट सर्विस जानकारी",
    desc: "Understand the service details and discuss requirements before confirming.",
    descHi: "बुकिंग कन्फर्म करने से पहले सर्विस की जानकारी लें और अपनी जरूरतें बताएं।",
    icon: Wallet,
    tag: "MORE CLARITY",
    tagHi: "ज्यादा स्पष्टता",
  },
  {
    id: "support",
    title: "Helpful Support",
    titleHi: "सहयोगी सपोर्ट",
    desc: "Get help with your service enquiries and booking-related questions.",
    descHi: "सर्विस से जुड़ी पूछताछ और बुकिंग संबंधी सवालों में सहायता पाएँ।",
    icon: Headset,
    tag: "HERE TO HELP",
    tagHi: "हम मदद के लिए हैं",
  },
  {
    id: "choice",
    title: "Services in One Place",
    titleHi: "सभी सर्विस एक जगह",
    desc: "Discover home services and more through one convenient platform.",
    descHi: "होम सर्विसेज और अन्य सुविधाएँ एक ही प्लेटफॉर्म पर खोजें।",
    icon: Sparkles,
    tag: "ALL IN ONE",
    tagHi: "सब कुछ एक जगह",
  },
  {
    id: "people",
    title: "Customer-Focused",
    titleHi: "ग्राहकों की जरूरतें पहले",
    desc: "Choose services based on your needs, schedule and preferences.",
    descHi: "अपनी जरूरत, समय और पसंद के अनुसार सर्विस चुनें।",
    icon: HeartHandshake,
    tag: "MADE FOR YOU",
    tagHi: "आपके लिए",
  },
];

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
      <StatusBar
        barStyle="light-content"
        backgroundColor={BG}
      />

      <View style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel={isHi ? "वापस जाएँ" : "Go back"}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={20} color={WHITE} />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              {isHi ? "OurHub के बारे में" : "Why OurHub"}
            </Text>
            <Text style={styles.headerSubtitle}>
              {isHi ? "आपका भरोसेमंद सर्विस प्लेटफॉर्म" : "Your everyday service partner"}
            </Text>
          </View>

          <View style={styles.headerLogo}>
            <Sparkles size={20} color={GOLD_LIGHT} />
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.heroGlow} />

            <View style={styles.heroPill}>
              <Star size={12} color={GOLD_LIGHT} fill={GOLD_LIGHT} />
              <Text style={styles.heroPillText}>
                {isHi ? "आपकी सुविधा, हमारी प्राथमिकता" : "YOUR CONVENIENCE, OUR PRIORITY"}
              </Text>
            </View>

            <Text style={[styles.heroTitle, compact && styles.heroTitleCompact]}>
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
                <BadgeCheck size={17} color={GOLD_LIGHT} />
              </View>

              <Text style={styles.heroFooterText}>
                {isHi
                  ? "आपकी जरूरतों को ध्यान में रखकर बनाया गया"
                  : "Designed around your everyday needs"}
              </Text>
            </View>

            <View style={styles.decorCircleOne} />
            <View style={styles.decorCircleTwo} />
          </View>

          {/* Section title */}
          <View style={styles.sectionHeading}>
            <Text style={styles.eyebrow}>
              {isHi ? "OUR COMMITMENT" : "OUR COMMITMENT"}
            </Text>

            <Text style={styles.sectionTitle}>
              {isHi ? "OurHub क्यों चुनें?" : "Why Choose OurHub?"}
            </Text>

            <Text style={styles.sectionDescription}>
              {isHi
                ? "आपके अनुभव को आसान, सुविधाजनक और भरोसेमंद बनाने के लिए बनाई गई सुविधाएँ।"
                : "Thoughtful features designed to make finding and booking services more convenient."}
            </Text>
          </View>

          {/* Benefit cards */}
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
                        color={GOLD_LIGHT}
                        strokeWidth={1.8}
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
                      <Check size={12} color={GOLD_LIGHT} />
                    </View>

                    <Text style={styles.cardBottomText}>
                      {isHi ? "OurHub का अनुभव" : "The OurHub experience"}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Closing banner */}
          <View style={styles.closingCard}>
            <View style={styles.closingIcon}>
              <Users size={25} color={GOLD_LIGHT} />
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
              style={({ pressed }) => [
                styles.backToServicesButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.backToServicesText}>
                {isHi ? "वापस जाएँ" : "Explore OurHub"}
              </Text>

              <ArrowRight size={17} color="#17120A" />
            </Pressable>
          </View>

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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  page: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    minHeight: 68,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.055)",
  },

  backButton: {
    width: 41,
    height: 41,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  headerCenter: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    color: WHITE,
    fontSize: 15,
    fontWeight: "900",
  },

  headerSubtitle: {
    marginTop: 4,
    color: MUTED,
    fontSize: 10,
  },

  headerLogo: {
    width: 41,
    height: 41,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.09)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.2)",
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 30,
  },

  hero: {
    position: "relative",
    overflow: "hidden",
    paddingHorizontal: 19,
    paddingTop: 23,
    paddingBottom: 18,
    borderRadius: 25,
    backgroundColor: "#111720",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.23)",
  },

  heroGlow: {
    position: "absolute",
    top: -90,
    right: -50,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "rgba(223,174,69,0.075)",
  },

  heroPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.1)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.19)",
  },

  heroPillText: {
    marginLeft: 6,
    color: GOLD_LIGHT,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.55,
  },

  heroTitle: {
    marginTop: 21,
    color: WHITE,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: "900",
    letterSpacing: -0.9,
  },

  heroTitleCompact: {
    fontSize: 27,
    lineHeight: 34,
  },

  heroTitleGold: {
    color: GOLD_LIGHT,
  },

  heroDescription: {
    marginTop: 12,
    maxWidth: 330,
    color: "#A7B0BE",
    fontSize: 12,
    lineHeight: 20,
  },

  heroDivider: {
    height: 1,
    marginTop: 19,
    marginBottom: 14,
    backgroundColor: "rgba(255,255,255,0.075)",
  },

  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
  },

  heroFooterIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.1)",
  },

  heroFooterText: {
    flex: 1,
    marginLeft: 9,
    color: "#D5DAE2",
    fontSize: 10,
    fontWeight: "600",
  },

  decorCircleOne: {
    position: "absolute",
    right: -25,
    bottom: 25,
    width: 75,
    height: 75,
    borderRadius: 38,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.12)",
  },

  decorCircleTwo: {
    position: "absolute",
    right: 3,
    bottom: 52,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(223,174,69,0.1)",
  },

  sectionHeading: {
    marginTop: 28,
    marginBottom: 16,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.7,
  },

  sectionTitle: {
    marginTop: 8,
    color: WHITE,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  sectionDescription: {
    marginTop: 8,
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
  },

  benefitsList: {
    gap: 12,
  },

  benefitCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.065)",
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  benefitIcon: {
    width: 49,
    height: 49,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.085)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.2)",
  },

  benefitTag: {
    marginLeft: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.035)",
  },

  benefitTagText: {
    color: "#A8B1BE",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  indexBadge: {
    marginLeft: "auto",
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  indexText: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "900",
  },

  benefitTitle: {
    marginTop: 15,
    color: WHITE,
    fontSize: 15,
    fontWeight: "900",
  },

  benefitDescription: {
    marginTop: 7,
    color: "#939DAB",
    fontSize: 11,
    lineHeight: 18,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.055)",
  },

  cardCheck: {
    width: 20,
    height: 20,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.12)",
  },

  cardBottomText: {
    marginLeft: 7,
    color: "#B8C0CB",
    fontSize: 9,
    fontWeight: "600",
  },

  closingCard: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 23,
    alignItems: "center",
    borderRadius: 24,
    backgroundColor: "#111720",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
  },

  closingIcon: {
    width: 55,
    height: 55,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.1)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
  },

  closingTitle: {
    marginTop: 15,
    color: WHITE,
    fontSize: 19,
    fontWeight: "900",
    textAlign: "center",
  },

  closingDescription: {
    marginTop: 8,
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    textAlign: "center",
  },

  backToServicesButton: {
    minHeight: 47,
    marginTop: 19,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    backgroundColor: GOLD_LIGHT,
  },

  backToServicesText: {
    marginRight: 9,
    color: "#17120A",
    fontSize: 12,
    fontWeight: "900",
  },

  pressed: {
    opacity: 0.75,
  },

  footerText: {
    marginTop: 22,
    color: "#697383",
    fontSize: 9,
    fontWeight: "600",
    textAlign: "center",
  },
});
