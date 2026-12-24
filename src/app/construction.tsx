
import React, { useRef } from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Hammer,
  HardHat,
  Home,
  Paintbrush,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  type LucideIcon,
} from "lucide-react-native";
import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const SOFT = "#FFFCF6";
const GOLD = "#DFAE45";
const GOLD_DARK = "#B98526";
const TEXT = "#172033";
const MUTED = "#7B8494";
const BORDER = "#E9ECF2";
const BORDER_GOLD = "#EAD9A8";
const PHONE = "918878632431";

// --------------------------------------------------
// CATEGORIES
// --------------------------------------------------

const categories = [
  {
    id: "home",
    title: { en: "Home Construction", hi: "होम कंस्ट्रक्शन" },
    subtitle: { en: "Build your dream home", hi: "अपने सपनों का घर बनाएं" },
    icon: Home,
    href: "/construction/home",
  },
  {
    id: "renovation",
    title: { en: "Renovation", hi: "रिनोवेशन" },
    subtitle: { en: "Upgrade your space", hi: "अपने स्पेस को नया रूप दें" },
    icon: Hammer,
    href: "/construction/renovation",
  },
  {
    id: "interior",
    title: { en: "Interior Work", hi: "इंटीरियर वर्क" },
    subtitle: { en: "Modern interiors", hi: "मॉडर्न इंटीरियर" },
    icon: Paintbrush,
    href: "/construction/interior",
  },
  {
    id: "repair",
    title: { en: "Repair Services", hi: "रिपेयर सर्विसेज" },
    subtitle: { en: "Quick & reliable", hi: "तेज़ और भरोसेमंद" },
    icon: Wrench,
    href: "/construction/repair",
  },
] as const;

// --------------------------------------------------
// SERVICES
// --------------------------------------------------

const services = [
  {
    id: "complete-construction",
    title: { en: "Complete Home Construction", hi: "कम्प्लीट होम कंस्ट्रक्शन" },
    description: {
      en: "Planning, materials and complete execution",
      hi: "प्लानिंग, मटेरियल और पूरा प्रोजेक्ट एग्जीक्यूशन",
    },
    price: { en: "Get Free Estimate", hi: "फ्री एस्टिमेट पाएं" },
    icon: Building2,
    href: "/construction/home",
  },
  {
    id: "renovation",
    title: { en: "Home Renovation", hi: "होम रिनोवेशन" },
    description: {
      en: "Transform your existing home beautifully",
      hi: "अपने मौजूदा घर को खूबसूरती से नया रूप दें",
    },
    price: { en: "Starting from ₹9,999", hi: "₹9,999 से शुरू" },
    icon: Hammer,
    href: "/construction/renovation",
  },
  {
    id: "interior",
    title: { en: "Interior Design", hi: "इंटीरियर डिजाइन" },
    description: {
      en: "Modern and premium interior solutions",
      hi: "मॉडर्न और प्रीमियम इंटीरियर सॉल्यूशंस",
    },
    price: { en: "Free Consultation", hi: "फ्री कंसल्टेशन" },
    icon: Sparkles,
    href: "/construction/interior",
  },
  {
    id: "painting",
    title: { en: "Painting Services", hi: "पेंटिंग सर्विसेज" },
    description: {
      en: "Professional painting for every space",
      hi: "हर स्पेस के लिए प्रोफेशनल पेंटिंग",
    },
    price: { en: "Starting from ₹2,999", hi: "₹2,999 से शुरू" },
    icon: Paintbrush,
    href: "/construction/painting",
  },
] as const;

// --------------------------------------------------
// FEATURES
// --------------------------------------------------

const features = [
  {
    en: "Verified Construction Professionals",
    hi: "वेरिफाइड कंस्ट्रक्शन प्रोफेशनल्स",
  },
  {
    en: "Transparent Pricing & Estimates",
    hi: "पारदर्शी प्राइसिंग और एस्टिमेट",
  },
  {
    en: "Quality Material Assurance",
    hi: "क्वालिटी मटेरियल की गारंटी",
  },
  {
    en: "Dedicated Project Support",
    hi: "डेडिकेटेड प्रोजेक्ट सपोर्ट",
  },
];

// --------------------------------------------------
// PROCESS STEPS
// --------------------------------------------------

const steps = [
  {
    number: "01",
    title: { en: "Share Your Requirement", hi: "अपनी जरूरत बताएं" },
    description: {
      en: "Tell us what you want to build or renovate.",
      hi: "बताएं कि आप क्या बनाना या रिनोवेट करना चाहते हैं।",
    },
    icon: ClipboardList,
  },
  {
    number: "02",
    title: { en: "Talk To Experts", hi: "एक्सपर्ट्स से बात करें" },
    description: {
      en: "Our professionals understand your project needs.",
      hi: "हमारे प्रोफेशनल्स आपके प्रोजेक्ट की जरूरत समझेंगे।",
    },
    icon: Ruler,
  },
  {
    number: "03",
    title: { en: "Start Your Project", hi: "अपना प्रोजेक्ट शुरू करें" },
    description: {
      en: "Get your estimate and start with confidence.",
      hi: "अपना एस्टिमेट पाएं और भरोसे के साथ शुरुआत करें।",
    },
    icon: HardHat,
  },
];

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>

      <Text style={styles.sectionTitle}>{title}</Text>

      {subtitle ? (
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      ) : null}

      <View style={styles.headingLine} />
    </View>
  );
}

// --------------------------------------------------
// GOLD BUTTON
// --------------------------------------------------

function GoldButton({
  title,
  onPress,
  icon: Icon = ArrowRight,
}: {
  title: string;
  onPress: () => void;
  icon?: LucideIcon;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.goldButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.goldButtonText}>{title}</Text>
      <Icon size={18} color="#30230D" />
    </Pressable>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function ConstructionPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isHindi = language === "hi";

  // IMPORTANT:
  // Using any here avoids the ScrollView component-vs-instance
  // ref type mismatch in this project's React Native typings.
  const scrollRef = useRef<any>(null);
  const servicesOffset = useRef(0);

  const t = {
    back: isHindi ? "वापस जाएं" : "Go Back",

    constructionServices: isHindi
      ? "कंस्ट्रक्शन सर्विसेज"
      : "Construction Services",

    trustedExperts: isHindi
      ? "भरोसेमंद कंस्ट्रक्शन एक्सपर्ट्स"
      : "Trusted Construction Experts",

    buildYour: isHindi ? "बनाएं अपना" : "Build Your",

    dreamSpace: isHindi ? "सपनों का स्पेस" : "Dream Space",

    confidence: isHindi ? "पूरे भरोसे के साथ" : "With Confidence",

    heroDescription: isHindi
      ? "कंस्ट्रक्शन और रिनोवेशन से लेकर इंटीरियर और रिपेयर तक, हर प्रोजेक्ट के लिए भरोसेमंद प्रोफेशनल्स से जुड़ें।"
      : "From construction and renovation to interiors and repairs, connect with trusted professionals for every project.",

    projects: isHindi ? "प्रोजेक्ट्स" : "Projects",

    rating: isHindi ? "रेटिंग" : "Rating",

    verified: isHindi ? "वेरिफाइड" : "Verified",

    exploreServices: isHindi ? "सर्विसेज देखें" : "Explore Services",

    whatWeOffer: isHindi ? "हम क्या प्रदान करते हैं" : "What We Offer",

    constructionSolutions: isHindi
      ? "कंस्ट्रक्शन सॉल्यूशंस"
      : "Construction Solutions",

    popularServices: isHindi ? "पॉपुलर सर्विसेज" : "Popular Services",

    startProject: isHindi
      ? "अपना प्रोजेक्ट शुरू करें"
      : "Start Your Project",

    whyOurHub: isHindi ? "OurHub क्यों" : "Why OurHub",

    builtOnTrust: isHindi ? "भरोसे पर बना" : "Built On Trust",

    simpleProcess: isHindi ? "आसान प्रक्रिया" : "Simple Process",

    howItWorks: isHindi ? "यह कैसे काम करता है" : "How It Works",

    step: isHindi ? "स्टेप" : "STEP",

    planningProject: isHindi
      ? "क्या आप कोई प्रोजेक्ट प्लान कर रहे हैं?"
      : "Planning A Project?",

    consultationDescription: isHindi
      ? "एक्सपर्ट गाइडेंस पाएं और भरोसेमंद कंस्ट्रक्शन प्रोफेशनल्स से जुड़ें।"
      : "Get expert guidance and connect with trusted construction professionals.",

    freeConsultation: isHindi
      ? "फ्री कंसल्टेशन पाएं"
      : "Get Free Consultation",
  };

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/" as never);
    }
  };

  const navigate = (href: string) => {
    router.push(href as never);
  };

  // --------------------------------------------------
  // CALL
  // --------------------------------------------------

  const callNow = async () => {
    try {
      await Linking.openURL(`tel:+${PHONE}`);
    } catch {
      Alert.alert(
        isHindi ? "कॉल नहीं हो पाई" : "Unable to call",
        isHindi
          ? "कृपया अपने फोन से दोबारा कोशिश करें।"
          : "Please try again from your phone."
      );
    }
  };

  // --------------------------------------------------
  // SCROLL TO SERVICES
  // --------------------------------------------------

  const scrollToServices = () => {
    scrollRef.current?.scrollTo({
      y: Math.max(servicesOffset.current - 12, 0),
      animated: true,
    });
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        {/* HEADER */}

        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.back}
            onPress={goBack}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={21} color={TEXT} />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerBrand}>OURHUB</Text>

            <Text style={styles.headerTitle}>
              {t.constructionServices}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHindi ? "संपर्क करें" : "Contact Us"}
            onPress={callNow}
            style={({ pressed }) => [
              styles.headerButton,
              styles.contactHeaderButton,
              pressed && styles.pressed,
            ]}
          >
            <Phone size={18} color={GOLD_DARK} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HERO */}

        <View style={styles.heroOuter}>
          <LinearGradient
            colors={["#FFF8E9", "#FFFFFF", "#FFFCF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.heroGlow} />
          <View style={styles.heroGlowBottom} />

          <View style={styles.heroContent}>
            <View style={styles.heroBadge}>
              <HardHat size={14} color={GOLD_DARK} />

              <Text style={styles.heroBadgeText}>
                {t.trustedExperts}
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              {t.buildYour}
              {"\n"}
              <Text style={styles.heroGold}>{t.dreamSpace}</Text>
              {"\n"}
              {t.confidence}
            </Text>

            <Text style={styles.heroDescription}>
              {t.heroDescription}
            </Text>

            {/* STATS */}

            <View style={styles.statsRow}>
              {[
                { value: "500+", label: t.projects },
                { value: "4.8★", label: t.rating },
                { value: "100%", label: t.verified },
              ].map((item) => (
                <View key={item.label} style={styles.statCard}>
                  <Text style={styles.statValue}>{item.value}</Text>
                  <Text style={styles.statLabel}>{item.label}</Text>
                </View>
              ))}
            </View>

            <GoldButton
              title={t.exploreServices}
              onPress={scrollToServices}
            />
          </View>
        </View>

        {/* CATEGORIES */}

        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.whatWeOffer}
            title={t.constructionSolutions}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  onPress={() => navigate(item.href)}
                  style={({ pressed }) => [
                    styles.categoryCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.categoryIcon}>
                    <Icon
                      size={25}
                      color={GOLD_DARK}
                      strokeWidth={1.7}
                    />
                  </View>

                  <Text style={styles.categoryTitle}>
                    {item.title[language]}
                  </Text>

                  <Text style={styles.categorySubtitle}>
                    {item.subtitle[language]}
                  </Text>

                  <View style={styles.cardArrow}>
                    <ArrowRight size={15} color={GOLD_DARK} />
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* POPULAR SERVICES */}

        <View
          style={styles.section}
          onLayout={(event) => {
            servicesOffset.current = event.nativeEvent.layout.y;
          }}
        >
          <SectionHeading
            eyebrow={t.popularServices}
            title={t.startProject}
            subtitle={
              isHindi
                ? "अपनी जरूरत के अनुसार सर्विस चुनें।"
                : "Choose a service that matches your project."
            }
          />

          <View style={styles.serviceList}>
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Pressable
                  key={service.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${service.title[language]} - ${
                    isHindi ? "रिक्वेस्ट करें" : "Request Service"
                  }`}
                  onPress={() => {
                    router.push({
                      pathname: "/construction/request",
                      params: {
                        service: service.id,
                      },
                    });
                  }}
                  style={({ pressed }) => [
                    styles.serviceCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.serviceIcon}>
                    <Icon
                      size={24}
                      color={GOLD_DARK}
                      strokeWidth={1.7}
                    />
                  </View>

                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle}>
                      {service.title[language]}
                    </Text>

                    <Text style={styles.serviceDescription}>
                      {service.description[language]}
                    </Text>

                    <Text style={styles.servicePrice}>
                      {service.price[language]}
                    </Text>
                  </View>

                  <View style={styles.serviceArrow}>
                    <ChevronRight size={19} color={GOLD_DARK} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* WHY OURHUB */}

        <View style={styles.section}>
          <View style={styles.whyCard}>
            <LinearGradient
              colors={["#FFF8E9", "#FFFFFF", "#FFFCF6"]}
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.whyHeader}>
              <View style={styles.whyIcon}>
                <ShieldCheck size={23} color={GOLD_DARK} />
              </View>

              <View style={styles.whyHeaderText}>
                <Text style={styles.eyebrow}>{t.whyOurHub}</Text>
                <Text style={styles.whyTitle}>{t.builtOnTrust}</Text>
              </View>
            </View>

            <View style={styles.featureList}>
              {features.map((feature) => (
                <View key={feature.en} style={styles.featureRow}>
                  <CheckCircle2 size={18} color={GOLD_DARK} />

                  <Text style={styles.featureText}>
                    {feature[language]}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* HOW IT WORKS */}

        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.simpleProcess}
            title={t.howItWorks}
            subtitle={
              isHindi
                ? "सिर्फ तीन आसान स्टेप्स में शुरुआत करें।"
                : "Get started in three simple steps."
            }
          />

          <View style={styles.stepsCard}>
            {steps.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === steps.length - 1;

              return (
                <View key={item.number} style={styles.stepRow}>
                  <View style={styles.timeline}>
                    <View style={styles.stepIcon}>
                      <Icon size={20} color={GOLD_DARK} />
                    </View>

                    {!isLast ? (
                      <View style={styles.timelineLine} />
                    ) : null}
                  </View>

                  <View style={styles.stepContent}>
                    <Text style={styles.stepNumber}>
                      {t.step} {item.number}
                    </Text>

                    <Text style={styles.stepTitle}>
                      {item.title[language]}
                    </Text>

                    <Text style={styles.stepDescription}>
                      {item.description[language]}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* CONSULTATION */}

        <View style={styles.section}>
          <View style={styles.consultationCard}>
            <LinearGradient
              colors={["#FFF8E9", "#FFFFFF"]}
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.consultationIcon}>
              <Star size={22} color={GOLD_DARK} fill={GOLD} />
            </View>

            <Text style={styles.consultationTitle}>
              {t.planningProject}
            </Text>

            <Text style={styles.consultationDescription}>
              {t.consultationDescription}
            </Text>

            <GoldButton
              title={t.freeConsultation}
              icon={HardHat}
              onPress={() => navigate("/construction/request")}
            />
          </View>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <View style={styles.footerBrandRow}>
            <View style={styles.footerLogo}>
              <Sparkles size={16} color="#30230D" fill="#30230D" />
            </View>

            <Text style={styles.footerBrand}>OurHub Services</Text>
          </View>

          <Text style={styles.footerTagline}>
            All Services, One Hub.
          </Text>

          <Text style={styles.footerCopyright}>
            © {new Date().getFullYear()} OurHub Services
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* STICKY BOTTOM CTA */}

      <SafeAreaView edges={["bottom"]} style={styles.bottomSafeArea}>
        <View style={styles.bottomBar}>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigate("/construction/request")}
            style={({ pressed }) => [
              styles.bottomButton,
              pressed && styles.pressed,
            ]}
          >
            <HardHat size={19} color="#30230D" />

            <Text style={styles.bottomButtonText}>
              {t.freeConsultation}
            </Text>

            <ArrowRight size={18} color="#30230D" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  safeArea: {
    backgroundColor: BG,
  },

  // HEADER

  header: {
    height: 62,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    backgroundColor: "#FFFFFF",
  },

  headerButton: {
    width: 41,
    height: 41,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  contactHeaderButton: {
    borderColor: BORDER_GOLD,
    backgroundColor: SOFT,
  },

  headerCenter: {
    alignItems: "center",
  },

  headerBrand: {
    color: GOLD_DARK,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 4,
  },

  headerTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  // HERO

  heroOuter: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    overflow: "hidden",
    backgroundColor: SOFT,
    shadowColor: "#B98526",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  heroGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.12)",
    top: -115,
    right: -65,
  },

  heroGlowBottom: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(234,174,69,0.08)",
    bottom: -95,
    left: -65,
  },

  heroContent: {
    padding: 19,
  },

  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  heroBadgeText: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "800",
  },

  heroTitle: {
    color: TEXT,
    fontSize: 31,
    lineHeight: 40,
    fontWeight: "900",
    letterSpacing: -0.6,
    marginTop: 23,
  },

  heroGold: {
    color: GOLD_DARK,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 21,
    marginTop: 14,
  },

  // STATS

  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 23,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    paddingVertical: 13,
    paddingHorizontal: 5,
    alignItems: "center",
  },

  statValue: {
    color: GOLD_DARK,
    fontSize: 17,
    fontWeight: "900",
  },

  statLabel: {
    color: MUTED,
    fontSize: 8,
    marginTop: 5,
    textAlign: "center",
  },

  // BUTTON

  goldButton: {
    minHeight: 50,
    paddingHorizontal: 15,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: GOLD_DARK,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.13,
    shadowRadius: 6,
    elevation: 2,
  },

  goldButtonText: {
    color: "#30230D",
    fontSize: 12,
    fontWeight: "900",
  },

  // SECTIONS

  section: {
    marginTop: 34,
  },

  sectionHeading: {
    marginBottom: 16,
  },

  eyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.8,
    marginBottom: 7,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },

  headingLine: {
    width: 42,
    height: 3,
    borderRadius: 5,
    backgroundColor: GOLD,
    marginTop: 12,
  },

  // CATEGORIES

  horizontalList: {
    gap: 12,
    paddingRight: 16,
    paddingBottom: 4,
  },

  categoryCard: {
    width: 163,
    minHeight: 185,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    padding: 15,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  categoryIcon: {
    width: 51,
    height: 51,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  categoryTitle: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "800",
    marginTop: 15,
  },

  categorySubtitle: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  cardArrow: {
    position: "absolute",
    right: 13,
    bottom: 13,
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: SOFT,
    alignItems: "center",
    justifyContent: "center",
  },

  // POPULAR SERVICES

  serviceList: {
    gap: 11,
  },

  serviceCard: {
    minHeight: 100,
    padding: 13,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 2,
  },

  serviceIcon: {
    width: 53,
    height: 53,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  serviceInfo: {
    flex: 1,
    minWidth: 0,
  },

  serviceTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 18,
  },

  serviceDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },

  servicePrice: {
    color: GOLD_DARK,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 7,
  },

  serviceArrow: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT,
  },

  // WHY OURHUB

  whyCard: {
    padding: 18,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    backgroundColor: SOFT,
    overflow: "hidden",
    shadowColor: "#B98526",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 9,
    elevation: 2,
  },

  whyHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  whyIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#FFF0CE",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  whyHeaderText: {
    flex: 1,
  },

  whyTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "900",
  },

  featureList: {
    marginTop: 21,
    gap: 16,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  featureText: {
    flex: 1,
    color: TEXT,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: "600",
  },

  // HOW IT WORKS

  stepsCard: {
    padding: 17,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 2,
  },

  stepRow: {
    flexDirection: "row",
    minHeight: 94,
    gap: 13,
  },

  timeline: {
    width: 44,
    alignItems: "center",
  },

  stepIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  timelineLine: {
    flex: 1,
    width: 1,
    minHeight: 35,
    backgroundColor: BORDER_GOLD,
    marginVertical: 5,
  },

  stepContent: {
    flex: 1,
    paddingTop: 2,
    paddingBottom: 18,
  },

  stepNumber: {
    color: GOLD_DARK,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
  },

  stepTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },

  stepDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 17,
    marginTop: 5,
  },

  // CONSULTATION

  consultationCard: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    backgroundColor: SOFT,
    overflow: "hidden",
    shadowColor: "#B98526",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 9,
    elevation: 2,
  },

  consultationIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#FFF0CE",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  consultationTitle: {
    color: TEXT,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: "900",
    marginTop: 15,
  },

  consultationDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 18,
  },

  // FOOTER

  footer: {
    marginTop: 33,
    paddingTop: 23,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    alignItems: "center",
  },

  footerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  footerLogo: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  footerBrand: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "900",
  },

  footerTagline: {
    color: GOLD_DARK,
    fontSize: 10,
    marginTop: 10,
    fontWeight: "700",
  },

  footerCopyright: {
    color: MUTED,
    fontSize: 9,
    marginTop: 14,
  },

  // STICKY BOTTOM CTA

  bottomSafeArea: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: "#FFFFFF",
  },

  bottomButton: {
    minHeight: 51,
    borderRadius: 16,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: GOLD_DARK,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 3,
  },

  bottomButtonText: {
    color: "#30230D",
    fontSize: 12,
    fontWeight: "900",
  },

  // PRESS EFFECT

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.985 }],
  },
});
