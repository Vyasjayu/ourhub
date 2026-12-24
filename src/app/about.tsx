
import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import {
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Headphones,
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react-native";

import { useLanguage } from "../../src/context/LanguageContext";

// --------------------------------------------------
// PREMIUM WHITE THEME
// --------------------------------------------------

const GOLD = "#D5A52D";
const GOLD_LIGHT = "#E8BF5B";
const GOLD_SOFT = "#FFF7E5";

const BG = "#F6F8FC";
const CARD = "#FFFFFF";
const CARD_SOFT = "#F9FAFC";

const NAVY = "#142B45";
const NAVY_DARK = "#0D2036";

const BORDER = "#E6EBF2";
const MUTED = "#718096";
const WHITE = "#FFFFFF";

const GREEN = "#16A36A";

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  en: {
    brand: "OURHUB",
    tagline: "ALL SERVICES. ONE HUB.",

    heroTitle: "Your trusted destination for",
    heroHighlight: "professional services.",

    heroDescription:
      "Discover and book everyday services through one convenient platform designed around trust, simplicity and reliability.",

    stats: [
      { value: "1", label: "Unified Hub" },
      { value: "6+", label: "Categories" },
      { value: "Easy", label: "Discovery" },
    ],

    whoEyebrow: "GET TO KNOW US",
    whoTitle: "Who We Are",
    whoSubtitle: "One platform, many everyday needs.",

    intro1:
      "Welcome to OurHub Services, a multi-service platform created to make professional services easier to discover and book.",

    intro2:
      "From everyday home requirements to religious services, construction, events, automobile needs and digital solutions, OurHub brings multiple service categories together in one convenient platform.",

    highlight:
      "Connect customers with trusted professionals while creating meaningful opportunities for service providers to grow.",

    missionEyebrow: "OUR MISSION",
    missionSmall: "Simple. Convenient. Reliable.",
    missionTitle: "Making service booking simpler.",

    missionDescription:
      "We aim to create a trusted marketplace where customers can easily discover, compare and book professional services with greater confidence and convenience.",

    serviceEyebrow: "ONE PLATFORM",
    serviceTitle: "Services We Offer",
    serviceSubtitle:
      "Multiple needs. One convenient destination.",

    services: [
      {
        title: "Religious Services",
        description:
          "Pandit booking, astrology, online pooja and spiritual services.",
      },
      {
        title: "Home Services",
        description:
          "AC repair, electrician, plumbing, cleaning, carpenter and more.",
      },
      {
        title: "Automobile Services",
        description:
          "Reliable services for your vehicle and everyday automobile needs.",
      },
      {
        title: "Construction",
        description:
          "Home construction, renovation and professional construction services.",
      },
      {
        title: "Event Management",
        description:
          "Wedding, birthday, corporate events, decoration and catering.",
      },
      {
        title: "Digital & Web",
        description:
          "Digital marketing, advertising, web design and development.",
      },
    ],

    categoryLabel: "Our category",

    moreTitle: "More possibilities, one hub",

    moreDescription:
      "Our goal is to keep making service discovery simpler as the platform grows.",

    benefitsEyebrow: "BUILT AROUND TRUST",
    benefitsTitle: "Why Choose OurHub?",

    benefitsSubtitle:
      "Designed with customer confidence in mind.",

    benefits: [
      {
        title: "Verified Professionals",
        description:
          "We focus on connecting customers with genuine and experienced service professionals.",
      },
      {
        title: "Trusted Experience",
        description:
          "Our platform is designed around transparency, reliability and customer confidence.",
      },
      {
        title: "Secure Booking",
        description:
          "A simple and secure booking experience designed for everyday service needs.",
      },
      {
        title: "Customer Support",
        description:
          "We're building a dependable support experience to help customers throughout their journey.",
      },
    ],

    visionEyebrow: "OUR VISION",

    visionTitle:
      "Building a trusted service ecosystem for India.",

    visionDescription:
      "We envision OurHub becoming a trusted destination where customers can access quality services and professionals can build sustainable businesses through genuine opportunities.",

    visionTag: "ONE HUB. ENDLESS POSSIBILITIES.",

    commitmentTitle: "Our Commitment",

    commitmentDescription:
      "We are committed to building a transparent and reliable platform where customers can make informed booking decisions and service providers can grow through genuine opportunities.",

    footerTagline: "ALL SERVICES. ONE HUB.",

    footerDescription:
      "Discover services. Connect with professionals. Get things done.",

    footerBottom: "Made for everyday convenience.",
  },

  hi: {
    brand: "OURHUB",
    tagline: "सभी सेवाएँ। एक ही प्लेटफॉर्म।",

    heroTitle: "आपकी भरोसेमंद मंज़िल",
    heroHighlight: "हर प्रोफेशनल सेवा के लिए।",

    heroDescription:
      "एक ही सुविधाजनक प्लेटफॉर्म पर अपनी रोज़मर्रा की ज़रूरतों के लिए सेवाएँ खोजें और बुक करें। हमारा उद्देश्य है विश्वास, सरलता और बेहतर अनुभव।",

    stats: [
      { value: "1", label: "एक प्लेटफॉर्म" },
      { value: "6+", label: "सेवा श्रेणियाँ" },
      { value: "आसान", label: "सेवा खोज" },
    ],

    whoEyebrow: "हमारे बारे में जानें",
    whoTitle: "हम कौन हैं?",
    whoSubtitle: "एक प्लेटफॉर्म, आपकी अनेक ज़रूरतें।",

    intro1:
      "OurHub Services में आपका स्वागत है। यह एक मल्टी-सर्विस प्लेटफॉर्म है, जिसे प्रोफेशनल सेवाओं को आसानी से खोजने और बुक करने के लिए बनाया गया है।",

    intro2:
      "घर की रोज़मर्रा की ज़रूरतों से लेकर धार्मिक सेवाओं, निर्माण कार्य, इवेंट मैनेजमेंट, ऑटोमोबाइल और डिजिटल सेवाओं तक, OurHub अनेक सेवाओं को एक ही सुविधाजनक प्लेटफॉर्म पर उपलब्ध कराने का प्रयास करता है।",

    highlight:
      "ग्राहकों को भरोसेमंद सेवा प्रदाताओं से जोड़ना और प्रोफेशनल्स को आगे बढ़ने के बेहतर अवसर देना हमारा उद्देश्य है।",

    missionEyebrow: "हमारा मिशन",
    missionSmall: "सरल। सुविधाजनक। भरोसेमंद।",

    missionTitle:
      "सेवाओं की बुकिंग को आसान बनाना।",

    missionDescription:
      "हमारा उद्देश्य एक भरोसेमंद प्लेटफॉर्म बनाना है, जहाँ ग्राहक आसानी से प्रोफेशनल सेवाएँ खोज सकें, उनकी तुलना कर सकें और पूरे विश्वास के साथ बुकिंग कर सकें।",

    serviceEyebrow: "एक ही प्लेटफॉर्म",
    serviceTitle: "हमारी सेवाएँ",

    serviceSubtitle:
      "अनेक ज़रूरतें, एक ही सुविधाजनक प्लेटफॉर्म।",

    services: [
      {
        title: "धार्मिक सेवाएँ",
        description:
          "पंडित बुकिंग, ज्योतिष, ऑनलाइन पूजा और आध्यात्मिक सेवाएँ।",
      },
      {
        title: "होम सर्विसेज",
        description:
          "AC रिपेयर, इलेक्ट्रीशियन, प्लंबिंग, सफाई, कारपेंटर और अन्य सेवाएँ।",
      },
      {
        title: "ऑटोमोबाइल सेवाएँ",
        description:
          "आपके वाहन और रोज़मर्रा की ऑटोमोबाइल ज़रूरतों के लिए विश्वसनीय सेवाएँ।",
      },
      {
        title: "कंस्ट्रक्शन",
        description:
          "मकान निर्माण, रिनोवेशन और प्रोफेशनल निर्माण संबंधी सेवाएँ।",
      },
      {
        title: "इवेंट मैनेजमेंट",
        description:
          "शादी, जन्मदिन, कॉर्पोरेट इवेंट, डेकोरेशन और कैटरिंग।",
      },
      {
        title: "डिजिटल और वेब",
        description:
          "डिजिटल मार्केटिंग, विज्ञापन, वेबसाइट डिजाइन और डेवलपमेंट।",
      },
    ],

    categoryLabel: "हमारी सेवा श्रेणी",

    moreTitle: "अधिक सुविधाएँ, एक ही प्लेटफॉर्म",

    moreDescription:
      "हमारा लक्ष्य है कि प्लेटफॉर्म के विस्तार के साथ आपकी सेवाएँ खोजने का अनुभव और भी आसान बने।",

    benefitsEyebrow: "विश्वास हमारी प्राथमिकता",
    benefitsTitle: "OurHub ही क्यों चुनें?",

    benefitsSubtitle:
      "आपके भरोसे और सुविधा को ध्यान में रखकर बनाया गया।",

    benefits: [
      {
        title: "सत्यापित प्रोफेशनल्स",
        description:
          "हम ग्राहकों को वास्तविक और अनुभवी सेवा प्रदाताओं से जोड़ने पर ध्यान देते हैं।",
      },
      {
        title: "भरोसेमंद अनुभव",
        description:
          "हमारा प्लेटफॉर्म पारदर्शिता, विश्वसनीयता और ग्राहकों के विश्वास को ध्यान में रखकर बनाया गया है।",
      },
      {
        title: "सुरक्षित बुकिंग",
        description:
          "आपकी रोज़मर्रा की ज़रूरतों के लिए सरल और सुरक्षित बुकिंग अनुभव।",
      },
      {
        title: "ग्राहक सहायता",
        description:
          "हम आपकी पूरी सेवा यात्रा में सहायता देने के लिए एक भरोसेमंद सपोर्ट अनुभव विकसित कर रहे हैं।",
      },
    ],

    visionEyebrow: "हमारा विज़न",

    visionTitle:
      "भारत के लिए एक भरोसेमंद सेवा इकोसिस्टम बनाना।",

    visionDescription:
      "हम OurHub को ऐसा भरोसेमंद प्लेटफॉर्म बनाना चाहते हैं, जहाँ ग्राहकों को बेहतर सेवाएँ मिलें और प्रोफेशनल्स वास्तविक अवसरों के माध्यम से अपना व्यवसाय आगे बढ़ा सकें।",

    visionTag: "एक प्लेटफॉर्म। असीमित संभावनाएँ।",

    commitmentTitle: "हमारी प्रतिबद्धता",

    commitmentDescription:
      "हम एक पारदर्शी और विश्वसनीय प्लेटफॉर्म बनाने के लिए प्रतिबद्ध हैं, जहाँ ग्राहक सोच-समझकर बुकिंग का निर्णय ले सकें और सेवा प्रदाताओं को आगे बढ़ने के वास्तविक अवसर मिल सकें।",

    footerTagline: "सभी सेवाएँ। एक ही प्लेटफॉर्म।",

    footerDescription:
      "सेवाएँ खोजें। प्रोफेशनल्स से जुड़ें। अपने काम पूरे करें।",

    footerBottom:
      "आपकी रोज़मर्रा की सुविधा के लिए बनाया गया।",
  },
};

// --------------------------------------------------
// ICONS
// --------------------------------------------------

const serviceIcons = [
  Sparkles,
  BriefcaseBusiness,
  Rocket,
  Target,
  Users,
  Globe2,
];

const benefitIcons = [
  BadgeCheck,
  ShieldCheck,
  LockKeyhole,
  Headphones,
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
      <View style={styles.eyebrowRow}>
        <View style={styles.eyebrowLine} />

        <Text style={styles.eyebrow}>
          {eyebrow}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        {title}
      </Text>

      {subtitle ? (
        <Text style={styles.sectionSubtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

// --------------------------------------------------
// ICON TILE
// --------------------------------------------------

function IconTile({
  icon: Icon,
  size = 22,
  tileStyle,
}: {
  icon: any;
  size?: number;
  tileStyle?: object;
}) {
  return (
    <View style={[styles.iconTile, tileStyle]}>
      <Icon
        size={size}
        color={GOLD}
        strokeWidth={1.8}
      />
    </View>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function AboutScreen() {
  const { width } = useWindowDimensions();

  const languageContext = useLanguage();

  const language =
    (languageContext as any)?.language === "hi" ||
    (languageContext as any)?.lang === "hi"
      ? "hi"
      : "en";

  const t = useMemo(
    () => translations[language],
    [language]
  );

  const compact = width < 360;

  const horizontalPadding = 20;
  const cardGap = 12;

  const cardWidth = Math.max(
    0,
    (width - horizontalPadding * 2 - cardGap) / 2
  );

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top"]}
    >
      <StatusBar
        barStyle="dark-content"
        
      />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
      >

        {/* HERO */}

        <LinearGradient
          colors={["#FFFFFF", "#FFFDF8", "#FFF8E9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroGlow} />

          <View style={styles.heroTopRow}>
            <View style={styles.heroLogo}>
              <Sparkles
                size={29}
                color={GOLD}
                strokeWidth={1.7}
              />
            </View>

            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />

              <Text style={styles.liveBadgeText}>
                {t.brand}
              </Text>
            </View>
          </View>

          <View style={styles.pill}>
            <Sparkles size={12} color={GOLD} />

            <Text style={styles.pillText}>
              {t.tagline}
            </Text>
          </View>

          <Text
            style={[
              styles.heroTitle,
              compact && styles.heroTitleCompact,
            ]}
          >
            {t.heroTitle}{" "}
            <Text style={styles.goldText}>
              {t.heroHighlight}
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t.heroDescription}
          </Text>

          <View style={styles.heroDivider} />

          <View style={styles.statsRow}>
            {t.stats.map((item, index) => (
              <React.Fragment key={item.label}>
                {index > 0 ? (
                  <View style={styles.statDivider} />
                ) : null}

                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {item.value}
                  </Text>

                  <Text style={styles.statLabel}>
                    {item.label}
                  </Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </LinearGradient>

        {/* WHO WE ARE */}

        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.whoEyebrow}
            title={t.whoTitle}
            subtitle={t.whoSubtitle}
          />

          <View style={styles.introCard}>
            <View style={styles.introAccent} />

            <Text style={styles.bodyText}>
              {t.intro1}
            </Text>

            <Text style={styles.bodyText}>
              {t.intro2}
            </Text>

            <View style={styles.highlightBox}>
              <Sparkles size={19} color={GOLD} />

              <Text style={styles.highlightText}>
                {t.highlight}
              </Text>
            </View>
          </View>
        </View>

        {/* MISSION */}

        <View style={styles.section}>
          <LinearGradient
            colors={["#FFFFFF", "#FFF9EC"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featureCard}
          >
            <View style={styles.featureTop}>
              <IconTile
                icon={Target}
                size={25}
                tileStyle={styles.featureIcon}
              />

              <View style={styles.featureLabelWrap}>
                <Text style={styles.featureEyebrow}>
                  {t.missionEyebrow}
                </Text>

                <Text style={styles.featureSmallLabel}>
                  {t.missionSmall}
                </Text>
              </View>
            </View>

            <Text style={styles.featureTitle}>
              {t.missionTitle}
            </Text>

            <Text style={styles.featureDescription}>
              {t.missionDescription}
            </Text>

            <View style={styles.featureBottomLine} />
          </LinearGradient>
        </View>

        {/* SERVICES */}

        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.serviceEyebrow}
            title={t.serviceTitle}
            subtitle={t.serviceSubtitle}
          />

          <View style={styles.servicesGrid}>
            {t.services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <View
                  key={service.title}
                  style={[
                    styles.serviceCard,
                    { width: cardWidth },
                  ]}
                >
                  <View style={styles.serviceCardTop}>
                    <IconTile
                      icon={Icon}
                      size={21}
                      tileStyle={styles.serviceIcon}
                    />

                    <Text style={styles.serviceNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>
                  </View>

                  <Text style={styles.serviceTitle}>
                    {service.title}
                  </Text>

                  <Text style={styles.serviceDescription}>
                    {service.description}
                  </Text>

                  <View style={styles.serviceBottom}>
                    <Text style={styles.serviceExplore}>
                      {t.categoryLabel}
                    </Text>

                    <ChevronRight
                      size={15}
                      color={GOLD}
                    />
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.categoriesNote}>
            <View style={styles.categoriesNoteIcon}>
              <Globe2 size={18} color={GOLD} />
            </View>

            <View style={styles.categoriesNoteContent}>
              <Text style={styles.categoriesNoteTitle}>
                {t.moreTitle}
              </Text>

              <Text style={styles.categoriesNoteText}>
                {t.moreDescription}
              </Text>
            </View>
          </View>
        </View>

        {/* WHY OURHUB */}

        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.benefitsEyebrow}
            title={t.benefitsTitle}
            subtitle={t.benefitsSubtitle}
          />

          <View style={styles.benefitsList}>
            {t.benefits.map((benefit, index) => {
              const Icon = benefitIcons[index];

              return (
                <View
                  key={benefit.title}
                  style={styles.benefitCard}
                >
                  <View style={styles.benefitIconWrap}>
                    <Icon
                      size={22}
                      color={GOLD}
                      strokeWidth={1.8}
                    />

                    <View style={styles.benefitNumber}>
                      <Text style={styles.benefitNumberText}>
                        {index + 1}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.benefitContent}>
                    <Text style={styles.benefitTitle}>
                      {benefit.title}
                    </Text>

                    <Text style={styles.benefitDescription}>
                      {benefit.description}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* VISION */}

        <View style={styles.section}>
          <LinearGradient
            colors={["#FFFFFF", "#F8FAFD", "#FFF9ED"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.visionCard}
          >
            <View style={styles.visionGlow} />

            <IconTile
              icon={Rocket}
              size={25}
              tileStyle={styles.visionIcon}
            />

            <Text style={styles.featureEyebrow}>
              {t.visionEyebrow}
            </Text>

            <Text style={styles.visionTitle}>
              {t.visionTitle}
            </Text>

            <Text style={styles.featureDescription}>
              {t.visionDescription}
            </Text>

            <View style={styles.visionPill}>
              <Globe2 size={14} color={GOLD} />

              <Text style={styles.visionPillText}>
                {t.visionTag}
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* COMMITMENT */}

        <View style={styles.section}>
          <View style={styles.commitmentCard}>
            <View style={styles.commitmentIcon}>
              <CheckCircle2
                size={24}
                color={GREEN}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.commitmentContent}>
              <Text style={styles.commitmentTitle}>
                {t.commitmentTitle}
              </Text>

              <Text style={styles.commitmentDescription}>
                {t.commitmentDescription}
              </Text>
            </View>
          </View>
        </View>

        {/* BRAND FOOTER */}

        <View style={styles.brandCard}>
          <LinearGradient
            colors={["#FFFFFF", "#FFFDF7", "#FFF8E9"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.brandGradient}
          >
            <View style={styles.brandLogo}>
              <Globe2
                size={29}
                color={GOLD}
                strokeWidth={1.7}
              />
            </View>

            <Text style={styles.brandName}>
              OurHub Services
            </Text>

            <Text style={styles.brandTagline}>
              {t.footerTagline}
            </Text>

            <View style={styles.brandDivider} />

            <Text style={styles.brandDescription}>
              {t.footerDescription}
            </Text>

            <View style={styles.brandBottomBadge}>
              <Sparkles size={13} color={GOLD} />

              <Text style={styles.brandBottomText}>
                {t.footerBottom}
              </Text>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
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

  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },

  // HERO

  hero: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#F0E4C5",
    padding: 22,
    elevation: 3,
    shadowColor: "#B9A46D",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.09,
    shadowRadius: 15,
  },

  heroGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -85,
    right: -55,
    backgroundColor: "#FFF1C9",
    opacity: 0.65,
  },

  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
  },

  heroLogo: {
    width: 58,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    backgroundColor: GOLD_SOFT,
    borderWidth: 1,
    borderColor: "#F0E1B8",
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#F0E2C0",
    backgroundColor: "#FFF9EC",
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GREEN,
  },

  liveBadgeText: {
    color: NAVY,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  pill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#F0E2C0",
    backgroundColor: GOLD_SOFT,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginBottom: 17,
  },

  pillText: {
    color: "#977018",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  heroTitle: {
    color: NAVY_DARK,
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 42,
    letterSpacing: -0.5,
  },

  heroTitleCompact: {
    fontSize: 27,
    lineHeight: 38,
  },

  goldText: {
    color: "#B9871B",
  },

  heroDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 23,
    marginTop: 16,
  },

  heroDivider: {
    height: 1,
    backgroundColor: "#EAE5D9",
    marginTop: 23,
    marginBottom: 19,
  },

  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statItem: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 3,
  },

  statValue: {
    color: NAVY,
    fontSize: 19,
    fontWeight: "900",
  },

  statLabel: {
    color: MUTED,
    fontSize: 10,
    marginTop: 5,
    textAlign: "center",
  },

  statDivider: {
    height: 34,
    width: 1,
    backgroundColor: BORDER,
  },

  // SECTIONS

  section: {
    marginTop: 32,
  },

  sectionHeading: {
    marginBottom: 17,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  eyebrowLine: {
    width: 19,
    height: 2,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  eyebrow: {
    color: "#A77A17",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  sectionTitle: {
    color: NAVY_DARK,
    fontSize: 23,
    lineHeight: 34,
    fontWeight: "900",
    letterSpacing: -0.3,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 21,
    marginTop: 5,
  },

  // INTRO

  introCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    padding: 18,
    gap: 14,
    elevation: 2,
    shadowColor: NAVY,
    shadowOpacity: 0.035,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  introAccent: {
    position: "absolute",
    left: 0,
    top: 20,
    bottom: 20,
    width: 3,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: GOLD,
  },

  bodyText: {
    color: "#586B80",
    fontSize: 13,
    lineHeight: 24,
  },

  bodyStrong: {
    color: NAVY,
    fontWeight: "900",
  },

  highlightBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
    backgroundColor: GOLD_SOFT,
    borderWidth: 1,
    borderColor: "#F0E5C8",
    borderRadius: 15,
    padding: 13,
    marginTop: 2,
  },

  highlightText: {
    flex: 1,
    color: NAVY,
    fontSize: 12,
    lineHeight: 21,
    fontWeight: "700",
  },

  // ICONS

  iconTile: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_SOFT,
    borderWidth: 1,
    borderColor: "#F0E5C8",
  },

  // MISSION

  featureCard: {
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#EFE3C5",
    padding: 20,
    elevation: 2,
    shadowColor: "#B9A46D",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  featureTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 20,
  },

  featureIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
  },

  featureLabelWrap: {
    flex: 1,
    gap: 5,
  },

  featureEyebrow: {
    color: "#A77A17",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },

  featureSmallLabel: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
  },

  featureTitle: {
    color: NAVY_DARK,
    fontSize: 22,
    lineHeight: 34,
    fontWeight: "900",
    letterSpacing: -0.3,
  },

  featureDescription: {
    color: "#63758A",
    fontSize: 12,
    lineHeight: 23,
    marginTop: 12,
  },

  featureBottomLine: {
    height: 3,
    width: 44,
    borderRadius: 2,
    backgroundColor: GOLD,
    marginTop: 19,
  },

  // SERVICES

  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  serviceCard: {
    minHeight: 215,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    padding: 13,
    justifyContent: "flex-start",
    elevation: 2,
    shadowColor: NAVY,
    shadowOpacity: 0.035,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  serviceCardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  serviceIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
  },

  serviceNumber: {
    color: "#A2ADBA",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  serviceTitle: {
    color: NAVY,
    fontSize: 13,
    lineHeight: 21,
    fontWeight: "900",
  },

  serviceDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 19,
    marginTop: 8,
    flex: 1,
  },

  serviceBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 13,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  serviceExplore: {
    color: "#A77A17",
    fontSize: 10,
    fontWeight: "800",
    flexShrink: 1,
  },

  categoriesNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 15,
    padding: 15,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  categoriesNoteIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_SOFT,
  },

  categoriesNoteContent: {
    flex: 1,
  },

  categoriesNoteTitle: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 20,
  },

  categoriesNoteText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 4,
  },

  // BENEFITS

  benefitsList: {
    gap: 11,
  },

  benefitCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 15,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    elevation: 1,
    shadowColor: NAVY,
    shadowOpacity: 0.025,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
  },

  benefitIconWrap: {
    position: "relative",
    width: 47,
    height: 47,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    backgroundColor: GOLD_SOFT,
    borderWidth: 1,
    borderColor: "#F0E5C8",
  },

  benefitNumber: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 17,
    height: 17,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    backgroundColor: GOLD,
    borderWidth: 2,
    borderColor: CARD,
  },

  benefitNumberText: {
    color: WHITE,
    fontSize: 8,
    fontWeight: "900",
  },

  benefitContent: {
    flex: 1,
    paddingTop: 2,
  },

  benefitTitle: {
    color: NAVY,
    fontSize: 13,
    fontWeight: "900",
    lineHeight: 21,
  },

  benefitDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 20,
    marginTop: 6,
  },

  // VISION

  visionCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#EEE2C5",
    padding: 21,
    elevation: 2,
    shadowColor: "#B9A46D",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  visionGlow: {
    position: "absolute",
    top: -55,
    right: -50,
    width: 155,
    height: 155,
    borderRadius: 78,
    backgroundColor: "#FFF1C9",
    opacity: 0.65,
  },

  visionIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    marginBottom: 19,
  },

  visionTitle: {
    color: NAVY_DARK,
    fontSize: 24,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: -0.3,
    marginTop: 9,
  },

  visionPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#F0E2C0",
    backgroundColor: GOLD_SOFT,
    paddingHorizontal: 11,
    paddingVertical: 9,
    marginTop: 19,
  },

  visionPillText: {
    color: "#977018",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.3,
    flexShrink: 1,
  },

  // COMMITMENT

  commitmentCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#D8EEE2",
    backgroundColor: "#F4FBF6",
    padding: 17,
  },

  commitmentIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E5F5EA",
  },

  commitmentContent: {
    flex: 1,
  },

  commitmentTitle: {
    color: NAVY,
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 24,
  },

  commitmentDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 21,
    marginTop: 8,
  },

  // BRAND FOOTER

  brandCard: {
    overflow: "hidden",
    marginTop: 30,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#EEE2C5",
    elevation: 3,
    shadowColor: "#B9A46D",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  brandGradient: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 27,
  },

  brandLogo: {
    width: 61,
    height: 61,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F0E2C0",
    backgroundColor: GOLD_SOFT,
  },

  brandName: {
    color: NAVY_DARK,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginTop: 16,
  },

  brandTagline: {
    color: "#A77A17",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.8,
    marginTop: 8,
    textAlign: "center",
  },

  brandDivider: {
    width: 43,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
    marginTop: 18,
  },

  brandDescription: {
    maxWidth: 280,
    color: MUTED,
    fontSize: 12,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 15,
  },

  brandBottomBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 21,
  },

  brandBottomText: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
  },

  bottomSpace: {
    height: 15,
  },
});
