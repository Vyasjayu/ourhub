
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ImageBackground,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Camera,
  ChevronRight,
  Crown,
  Gift,
  Heart,
  MapPin,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Utensils,
  Baby,
  WandSparkles,
  Users,
  Music,
  CheckCircle2,
} from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type LanguageText = {
  en: string;
  hi: string;
};

type ServiceItem = {
  id: string;
  title: LanguageText;
  description: LanguageText;
  image: string;
  href: string;
  icon: LucideIcon;
};

// --------------------------------------------------
// PREMIUM WHITE THEME
// --------------------------------------------------

const GOLD = "#DFAE45";
const GOLD_DARK = "#B98525";
const GOLD_LIGHT = "#FFF6E3";

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CARD_SOFT = "#FFFCF6";

const TEXT = "#172033";
const MUTED = "#7B8494";
const BORDER = "#E9ECF2";
const BORDER_GOLD = "#F0DFB8";

const IMAGE_BASE = "https://ourhubservices.com/images/events/";

// --------------------------------------------------
// EVENT SERVICES
// --------------------------------------------------

const eventServices: ServiceItem[] = [
  {
    id: "wedding",
    title: { en: "Wedding & Shaadi", hi: "वेडिंग और शादी" },
    description: {
      en: "Complete planning from Mehndi to Reception.",
      hi: "मेहंदी से रिसेप्शन तक पूरी वेडिंग प्लानिंग।",
    },
    image: "wedding.jpg",
    href: "/eventManagement/wedding-event",
    icon: Heart,
  },
  {
    id: "birthday",
    title: { en: "Birthday Parties", hi: "बर्थडे पार्टी" },
    description: {
      en: "Memorable celebrations for every age.",
      hi: "हर उम्र के लिए यादगार सेलिब्रेशन।",
    },
    image: "birthday.jpg",
    href: "/eventManagement/birthday-parties",
    icon: Gift,
  },
  {
    id: "corporate",
    title: { en: "Corporate Events", hi: "कॉरपोरेट इवेंट्स" },
    description: {
      en: "Professional meetings and events.",
      hi: "प्रोफेशनल मीटिंग्स और कॉरपोरेट इवेंट्स।",
    },
    image: "corporate.jpg",
    href: "/eventManagement/corporate-events",
    icon: Crown,
  },
  {
    id: "engagement",
    title: { en: "Engagement", hi: "सगाई" },
    description: {
      en: "Beautiful engagement planning and decor.",
      hi: "खूबसूरत सगाई प्लानिंग और डेकोर।",
    },
    image: "engagement.jpg",
    href: "/eventManagement/engagement",
    icon: Heart,
  },
  {
    id: "baby-shower",
    title: { en: "Baby Shower", hi: "बेबी शावर" },
    description: {
      en: "Creative themes and beautiful arrangements.",
      hi: "क्रिएटिव थीम्स और खूबसूरत अरेंजमेंट्स।",
    },
    image: "baby-shower.jpg",
    href: "/eventManagement/baby-shower",
    icon: Baby,
  },
  {
    id: "anniversary",
    title: { en: "Anniversary", hi: "एनिवर्सरी" },
    description: {
      en: "Celebrate your special moments in style.",
      hi: "अपने खास पलों को शानदार अंदाज में मनाएं।",
    },
    image: "anniversary.jpg",
    href: "/eventManagement/anniversary",
    icon: Sparkles,
  },
  {
    id: "decoration",
    title: { en: "Decoration", hi: "डेकोरेशन" },
    description: {
      en: "Balloon, floral, stage and theme decor.",
      hi: "बैलून, फ्लोरल, स्टेज और थीम डेकोरेशन।",
    },
    image: "decoration.jpg",
    href: "/eventManagement/decoration",
    icon: PartyPopper,
  },
  {
    id: "catering",
    title: { en: "Catering", hi: "कैटरिंग" },
    description: {
      en: "Delicious food for every celebration.",
      hi: "हर सेलिब्रेशन के लिए स्वादिष्ट खाना।",
    },
    image: "catering.jpg",
    href: "/eventManagement/catering",
    icon: Utensils,
  },
];

// --------------------------------------------------
// WEDDING ENTRY SERVICES
// --------------------------------------------------

const entryServices: ServiceItem[] = [
  {
    id: "bridal-entry",
    title: { en: "Bridal Entry Decoration", hi: "ब्राइडल एंट्री डेकोरेशन" },
    description: {
      en: "Floral tunnels and elegant bridal entries.",
      hi: "फ्लोरल टनल और खूबसूरत ब्राइडल एंट्री।",
    },
    image: "bridal-entry.jpg",
    href: "/eventManagement/bridal-entry",
    icon: Heart,
  },
  {
    id: "floral-bridal-entry",
    title: { en: "Grand Floral Entry", hi: "ग्रैंड फ्लोरल एंट्री" },
    description: {
      en: "Royal entries with flowers and lights.",
      hi: "फूलों और लाइट्स के साथ रॉयल एंट्री।",
    },
    image: "FloralBridalEntry.jpg",
    href: "/eventManagement/floralBridal-entry",
    icon: Crown,
  },
  {
    id: "couple-entry",
    title: { en: "Couple Entry", hi: "कपल एंट्री" },
    description: {
      en: "Romantic concepts for a special moment.",
      hi: "खास पलों के लिए रोमांटिक एंट्री।",
    },
    image: "couple-entry.jpg",
    href: "/eventManagement/wedding-event/couple-entry",
    icon: Sparkles,
  },
  {
    id: "varmala-entry",
    title: { en: "Varmala Entry", hi: "वरमाला एंट्री" },
    description: {
      en: "Beautiful floral and grand stage setups.",
      hi: "खूबसूरत फ्लोरल और ग्रैंड स्टेज सेटअप।",
    },
    image: "varmala-entry.jpg",
    href: "/eventManagement/wedding-event/varmala-entry",
    icon: PartyPopper,
  },
];

// --------------------------------------------------
// CHARACTER SERVICES
// --------------------------------------------------

const characterServices: ServiceItem[] = [
  {
    id: "gorilla",
    title: { en: "Giant Gorilla", hi: "जायंट गोरिल्ला" },
    description: {
      en: "Fun character entertainment for kids.",
      hi: "बच्चों के लिए मजेदार कैरेक्टर एंटरटेनमेंट।",
    },
    image: "gorilla.jpg",
    href: "/eventManagement/characters/gorilla",
    icon: WandSparkles,
  },
  {
    id: "chhotabheem",
    title: { en: "Chhota Bheem", hi: "छोटा भीम" },
    description: {
      en: "Fun entertainment for birthday parties.",
      hi: "बर्थडे पार्टी के लिए मजेदार एंटरटेनमेंट।",
    },
    image: "funny-character.jpg",
    href: "/eventManagement/characters/chhotabheem",
    icon: PartyPopper,
  },
  {
    id: "motupatlu",
    title: { en: "Motu Patlu", hi: "मोटू पतलू" },
    description: {
      en: "Lively entertainment for kids.",
      hi: "बच्चों के लिए मजेदार एंटरटेनमेंट।",
    },
    image: "motupatlu.jpg",
    href: "/eventManagement/characters/motupatlu",
    icon: Crown,
  },
  {
    id: "elephant",
    title: { en: "Elephant", hi: "हाथी" },
    description: {
      en: "Unique character entertainment.",
      hi: "यूनिक कैरेक्टर एंटरटेनमेंट।",
    },
    image: "elephant.jpg",
    href: "/eventManagement/characters/elephant",
    icon: Sparkles,
  },
];

// --------------------------------------------------
// WHY OURHUB FEATURES
// --------------------------------------------------

const features: {
  icon: LucideIcon;
  title: LanguageText;
  description: LanguageText;
}[] = [
  {
    icon: BadgeCheck,
    title: { en: "Verified Partners", hi: "वेरिफाइड पार्टनर्स" },
    description: {
      en: "Trusted event professionals",
      hi: "भरोसेमंद इवेंट प्रोफेशनल्स",
    },
  },
  {
    icon: ShieldCheck,
    title: { en: "Premium Quality", hi: "प्रीमियम क्वालिटी" },
    description: {
      en: "Quality-focused services",
      hi: "क्वालिटी पर फोकस्ड सर्विसेज",
    },
  },
  {
    icon: CalendarDays,
    title: { en: "Easy Booking", hi: "आसान बुकिंग" },
    description: {
      en: "Simple and hassle-free",
      hi: "आसान और बिना परेशानी",
    },
  },
  {
    icon: Users,
    title: { en: "Complete Support", hi: "कम्प्लीट सपोर्ट" },
    description: {
      en: "Help for every celebration",
      hi: "हर सेलिब्रेशन के लिए मदद",
    },
  },
];

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>

      <Text style={styles.sectionTitle}>{title}</Text>

      {description ? (
        <Text style={styles.sectionDescription}>{description}</Text>
      ) : null}

      <View style={styles.goldLine} />
    </View>
  );
}

// --------------------------------------------------
// SERVICE CARD
// --------------------------------------------------

function ServiceCard({
  service,
  isHindi,
  cardWidth,
}: {
  service: ServiceItem;
  isHindi: boolean;
  cardWidth: number;
}) {
  const router = useRouter();
  const Icon = service.icon;
  const title = service.title[isHindi ? "hi" : "en"];

  const handleServicePress = () => {
    router.push({
      pathname: "/eventManagement/request" as never,
      params: {
        serviceId: service.id,
        serviceTitle: title,
        serviceHref: service.href,
      },
    } as never);
  };

  return (
    <Pressable
      onPress={handleServicePress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.serviceCard,
        { width: cardWidth },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.serviceImageWrap}>
        <Image
          source={{ uri: `${IMAGE_BASE}${service.image}` }}
          style={styles.serviceImage}
          resizeMode="cover"
        />

        <LinearGradient
          colors={["rgba(0,0,0,0.02)", "rgba(10,15,25,0.55)"]}
          locations={[0.2, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.imageBadge}>
          <Sparkles size={10} color={GOLD} />
          <Text style={styles.imageBadgeText}>OURHUB</Text>
        </View>

        <View style={styles.imageIcon}>
          <Icon size={17} color={GOLD_DARK} />
        </View>
      </View>

      <View style={styles.serviceCardContent}>
        <Text numberOfLines={2} style={styles.serviceTitle}>
          {title}
        </Text>

        <Text numberOfLines={2} style={styles.serviceDescription}>
          {service.description[isHindi ? "hi" : "en"]}
        </Text>

        <View style={styles.exploreRow}>
          <Text numberOfLines={1} style={styles.exploreText}>
            {isHindi ? "रिक्वेस्ट करें" : "Request Service"}
          </Text>

          <ChevronRight size={14} color={GOLD_DARK} />
        </View>
      </View>
    </Pressable>
  );
}

// --------------------------------------------------
// SERVICE GRID
// --------------------------------------------------

function ServiceGrid({
  services,
  isHindi,
  width,
}: {
  services: ServiceItem[];
  isHindi: boolean;
  width: number;
}) {
  const gap = 12;
  const cardWidth = Math.max(0, Math.floor((width - gap) / 2));

  return (
    <View style={styles.serviceGrid}>
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          isHindi={isHindi}
          cardWidth={cardWidth}
        />
      ))}
    </View>
  );
}

// --------------------------------------------------
// FEATURE ROW
// --------------------------------------------------

function FeatureRow({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Icon size={20} color={GOLD_DARK} />
      </View>

      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>

      <CheckCircle2 size={17} color={GOLD_DARK} />
    </View>
  );
}

// --------------------------------------------------
// MAIN EVENT MANAGEMENT SCREEN
// --------------------------------------------------

export default function EventManagementScreen() {
  const router = useRouter();
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const { width: windowWidth } = useWindowDimensions();

  const pageWidth = Math.min(windowWidth - 24, 430);
  const contentWidth = pageWidth - 32;

  const t = {
    header: isHindi ? "इवेंट मैनेजमेंट" : "Event Management",
    locations: "Ujjain • Ratlam • Indore",

    heroBadge: isHindi
      ? "OURHUB के साथ सेलिब्रेट करें"
      : "CELEBRATE WITH OURHUB",

    heroTitle1: isHindi ? "आपका इवेंट।" : "Your Event.",
    heroTitle2: isHindi ? "हमारी एक्सपर्टीज़।" : "Our Expertise.",

    heroDescription: isHindi
      ? "छोटे सेलिब्रेशन से ग्रैंड वेडिंग तक, भरोसेमंद इवेंट सर्विसेज — सब एक ही जगह।"
      : "From intimate celebrations to grand weddings, discover trusted event services — all in one place.",

    explore: isHindi ? "इवेंट्स एक्सप्लोर करें" : "Explore Events",

    trusted: isHindi
      ? "भरोसेमंद प्रोफेशनल्स • प्रीमियम सर्विस"
      : "Trusted professionals • Premium service",

    eventTypes: isHindi ? "इवेंट टाइप्स" : "Event Types",
    services: isHindi ? "सर्विसेज" : "Services",
    characters: isHindi ? "कैरेक्टर्स" : "Characters",

    eventsEyebrow: isHindi
      ? "इवेंट्स और सेलिब्रेशन"
      : "EVENTS & CELEBRATIONS",

    eventsTitle: isHindi
      ? "अपना सेलिब्रेशन चुनें"
      : "Choose Your Celebration",

    eventsDescription: isHindi
      ? "इवेंट प्लानिंग और सेलिब्रेशन सर्विसेज एक्सप्लोर करें।"
      : "Explore event planning and celebration services.",

    weddingSpecial: isHindi ? "वेडिंग स्पेशल" : "WEDDING SPECIAL",

    weddingTitle: isHindi
      ? "कम्प्लीट वेडिंग प्लानिंग"
      : "Complete Wedding Planning",

    weddingDescription: isHindi
      ? "मेहंदी, हल्दी, संगीत, बारात, ब्राइडल एंट्री, वरमाला और रिसेप्शन।"
      : "Mehndi, Haldi, Sangeet, Baraat, Bridal Entry, Varmala, Reception and more.",

    entryEyebrow: isHindi ? "वेडिंग एंट्रीज" : "WEDDING ENTRIES",

    entryTitle: isHindi
      ? "अपनी एंट्री को ग्रैंड बनाएं"
      : "Make Your Entry Grand",

    entryDescription: isHindi
      ? "दुल्हन, दूल्हे या कपल के लिए खूबसूरत एंट्री सेटअप।"
      : "Choose a beautiful entry setup for the bride, groom or couple.",

    characterEyebrow: isHindi
      ? "किड्स और एंटरटेनमेंट"
      : "KIDS & ENTERTAINMENT",

    characterTitle: isHindi
      ? "कैरेक्टर एंटरटेनमेंट"
      : "Character Entertainment",

    characterDescription: isHindi
      ? "बर्थडे और फैमिली सेलिब्रेशन में मज़ा और यादगार पल जोड़ें।"
      : "Add fun and unforgettable moments to birthday parties and family celebrations.",

    whyEyebrow: isHindi ? "OURHUB क्यों" : "WHY OURHUB",

    whyTitle: isHindi
      ? "सब कुछ एक ही हब में"
      : "Everything Under One Hub",

    whyDescription: isHindi
      ? "भरोसेमंद प्रोफेशनल्स के साथ पूरे सेलिब्रेशन की प्लानिंग करें।"
      : "Plan your celebration with trusted professionals.",

    processEyebrow: isHindi ? "आसान प्रक्रिया" : "SIMPLE PROCESS",

    processTitle: isHindi
      ? "प्लान करें। बुक करें। सेलिब्रेट करें।"
      : "Plan. Book. Celebrate.",

    steps: [
      {
        title: isHindi ? "अपना इवेंट चुनें" : "Choose Your Event",
        description: isHindi
          ? "वेडिंग, बर्थडे, कॉरपोरेट या दूसरा सेलिब्रेशन चुनें।"
          : "Select wedding, birthday, corporate or another celebration.",
      },
      {
        title: isHindi ? "अपनी जरूरत बताएं" : "Tell Us Your Needs",
        description: isHindi
          ? "अपनी डेट, लोकेशन और इवेंट की जरूरतें शेयर करें।"
          : "Share your date, location and event requirements.",
      },
      {
        title: isHindi ? "एक्सपर्ट सपोर्ट पाएं" : "Get Expert Support",
        description: isHindi
          ? "हमारे इवेंट एक्सपर्ट्स प्लानिंग में मदद करेंगे।"
          : "Our event experts help you plan everything.",
      },
      {
        title: isHindi ? "सेलिब्रेशन एंजॉय करें" : "Enjoy Your Celebration",
        description: isHindi
          ? "अपने खास पलों का आनंद लें।"
          : "Relax and enjoy your special moments.",
      },
    ],

    catering: isHindi ? "कैटरिंग" : "Catering",

    cateringDescription: isHindi
      ? "हर सेलिब्रेशन के लिए स्वादिष्ट मेन्यू।"
      : "Delicious menus for every celebration.",

    photography: isHindi ? "फोटोग्राफी" : "Photography",

    photographyDescription: isHindi
      ? "हर खास पल को कैप्चर करें।"
      : "Capture every important moment.",

    decoration: isHindi ? "डेकोरेशन" : "Decoration",

    decorationDescription: isHindi
      ? "थीम्स, बैलून, फ्लोरल और स्टेज डेकोर।"
      : "Themes, balloons, floral and stage decor.",

    entertainment: isHindi ? "एंटरटेनमेंट" : "Entertainment",

    entertainmentDescription: isHindi
      ? "म्यूजिक, कैरेक्टर्स और मजेदार एक्टिविटीज।"
      : "Music, characters and fun activities.",

    ctaTitle: isHindi ? "अपने सेलिब्रेशन को" : "Make Your Celebration",
    ctaAccent: isHindi ? "खास बनाएं" : "Truly Special",

    ctaDescription: isHindi
      ? "अपना आइडिया बताएं और OurHub के साथ यादगार इवेंट की प्लानिंग शुरू करें।"
      : "Tell us what you are planning and let OurHub help turn your idea into a memorable event.",

    startPlanning: isHindi ? "प्लानिंग शुरू करें" : "Start Planning",

    footer: isHindi
      ? "आपकी सभी सर्विसेज। एक ही हब।"
      : "All your services. One hub.",
  };

  const goToWedding = () => {
    router.push("/eventManagement" as never);
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.page, { width: pageWidth }]}>

          {/* HEADER */}

          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel={isHindi ? "वापस जाएं" : "Go back"}
              style={({ pressed }) => [
                styles.headerButton,
                pressed && styles.pressed,
              ]}
            >
              <ArrowLeft size={20} color={TEXT} />
            </Pressable>

            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>{t.header}</Text>

              <View style={styles.locationRow}>
                <MapPin size={12} color={GOLD_DARK} />
                <Text style={styles.locationText}>{t.locations}</Text>
              </View>
            </View>

            <View style={styles.headerBrandIcon}>
              <PartyPopper size={19} color={GOLD_DARK} />
            </View>
          </View>

          {/* HERO BANNER */}

          <ImageBackground
            source={{ uri: `${IMAGE_BASE}wedding.jpg` }}
            resizeMode="cover"
            style={styles.hero}
            imageStyle={styles.heroImage}
          >
            <LinearGradient
              colors={[
                "rgba(8,13,22,0.10)",
                "rgba(8,13,22,0.38)",
                "rgba(8,13,22,0.88)",
              ]}
              locations={[0, 0.48, 1]}
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.heroGlow} />

            <View style={styles.heroContent}>
              <View style={styles.heroBadge}>
                <Sparkles size={13} color={GOLD} />
                <Text style={styles.heroBadgeText}>{t.heroBadge}</Text>
              </View>

              <Text style={styles.heroTitle}>
                {t.heroTitle1}
                {"\n"}
                <Text style={styles.goldText}>{t.heroTitle2}</Text>
              </Text>

              <Text style={styles.heroDescription}>
                {t.heroDescription}
              </Text>

              <Pressable
                onPress={goToWedding}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.primaryButtonText}>{t.explore}</Text>
                <ArrowRight size={17} color="#172033" />
              </Pressable>

              <View style={styles.trustRow}>
                <ShieldCheck size={15} color={GOLD} />
                <Text style={styles.trustText}>{t.trusted}</Text>
              </View>
            </View>
          </ImageBackground>

          {/* STATS */}

          <View style={styles.statsRow}>
            {[
              { value: "8+", label: t.eventTypes },
              { value: "19+", label: t.services },
              { value: "6+", label: t.characters },
            ].map((item) => (
              <View key={item.label} style={styles.statCard}>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          {/* MAIN EVENTS */}

          <View style={styles.section}>
            <SectionHeading
              eyebrow={t.eventsEyebrow}
              title={t.eventsTitle}
              description={t.eventsDescription}
            />

            <ServiceGrid
              services={eventServices}
              isHindi={isHindi}
              width={contentWidth}
            />
          </View>

          {/* WEDDING SPOTLIGHT */}

          <Pressable
            onPress={goToWedding}
            style={({ pressed }) => [
              styles.weddingSpotlight,
              pressed && styles.pressed,
            ]}
          >
            <LinearGradient
              colors={["#FFF9ED", "#FFFFFF", "#FFFDF8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.spotlightGradient}
            >
              <View style={styles.spotlightIcon}>
                <Heart size={22} color={GOLD_DARK} />
              </View>

              <View style={styles.spotlightText}>
                <Text style={styles.spotlightEyebrow}>
                  {t.weddingSpecial}
                </Text>

                <Text style={styles.spotlightTitle}>
                  {t.weddingTitle}
                </Text>

                <Text style={styles.spotlightDescription}>
                  {t.weddingDescription}
                </Text>
              </View>

              <ChevronRight size={19} color={GOLD_DARK} />
            </LinearGradient>
          </Pressable>

          {/* ENTRY SERVICES */}

          <View style={styles.section}>
            <SectionHeading
              eyebrow={t.entryEyebrow}
              title={t.entryTitle}
              description={t.entryDescription}
            />

            <ServiceGrid
              services={entryServices}
              isHindi={isHindi}
              width={contentWidth}
            />
          </View>

          {/* CHARACTER ENTERTAINMENT */}

          <View style={styles.section}>
            <View style={styles.characterBanner}>
              <View style={styles.characterBannerIcon}>
                <WandSparkles size={20} color={GOLD_DARK} />
              </View>

              <View style={styles.characterBannerText}>
                <Text style={styles.eyebrow}>{t.characterEyebrow}</Text>

                <Text style={styles.characterBannerTitle}>
                  {t.characterTitle}
                </Text>

                <Text style={styles.sectionDescription}>
                  {t.characterDescription}
                </Text>
              </View>
            </View>

            <View style={{ height: 15 }} />

            <ServiceGrid
              services={characterServices}
              isHindi={isHindi}
              width={contentWidth}
            />
          </View>

          {/* WHY OURHUB */}

          <View style={styles.section}>
            <SectionHeading
              eyebrow={t.whyEyebrow}
              title={t.whyTitle}
              description={t.whyDescription}
            />

            <View style={styles.featuresList}>
              {features.map((feature) => (
                <FeatureRow
                  key={feature.title.en}
                  icon={feature.icon}
                  title={feature.title[isHindi ? "hi" : "en"]}
                  description={feature.description[isHindi ? "hi" : "en"]}
                />
              ))}
            </View>
          </View>

          {/* HOW IT WORKS */}

          <View style={styles.processCard}>
            <View style={styles.processHeader}>
              <View style={styles.processHeaderIcon}>
                <CalendarDays size={18} color={GOLD_DARK} />
              </View>

              <View style={styles.processHeaderText}>
                <Text style={styles.eyebrow}>{t.processEyebrow}</Text>
                <Text style={styles.processTitle}>{t.processTitle}</Text>
              </View>
            </View>

            <View style={styles.stepsList}>
              {t.steps.map((item, index) => (
                <View key={item.title} style={styles.processStep}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>
                  </View>

                  <View style={styles.stepText}>
                    <Text style={styles.stepTitle}>{item.title}</Text>

                    <Text style={styles.stepDescription}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* SERVICE HIGHLIGHTS */}

          <View style={styles.highlightsGrid}>
            {[
              {
                title: t.catering,
                description: t.cateringDescription,
                icon: Utensils,
              },
              {
                title: t.photography,
                description: t.photographyDescription,
                icon: Camera,
              },
              {
                title: t.decoration,
                description: t.decorationDescription,
                icon: PartyPopper,
              },
              {
                title: t.entertainment,
                description: t.entertainmentDescription,
                icon: Music,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <View key={item.title} style={styles.highlightCard}>
                  <View style={styles.highlightIcon}>
                    <Icon size={19} color={GOLD_DARK} />
                  </View>

                  <Text style={styles.highlightTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.highlightDescription}>
                    {item.description}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* PREMIUM CTA */}

          <LinearGradient
            colors={["#FFF8E9", "#FFFFFF", "#FFFCF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaCard}
          >
            <View style={styles.ctaIcon}>
              <Sparkles size={22} color="#FFFFFF" />
            </View>

            <Text style={styles.ctaTitle}>
              {t.ctaTitle}
              {"\n"}
              <Text style={styles.goldText}>{t.ctaAccent}</Text>
            </Text>

            <Text style={styles.ctaDescription}>
              {t.ctaDescription}
            </Text>

            <Pressable
              onPress={goToWedding}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                {t.startPlanning}
              </Text>

              <ArrowRight size={17} color="#172033" />
            </Pressable>
          </LinearGradient>

          {/* FOOTER */}

          <View style={styles.footer}>
            <View style={styles.footerBrandRow}>
              <View style={styles.footerLine} />
              <Text style={styles.footerBrand}>OURHUB EVENTS</Text>
              <View style={styles.footerLine} />
            </View>

            <Text style={styles.footerText}>{t.footer}</Text>
          </View>

        </View>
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

  scrollContent: {
    alignItems: "center",
    paddingBottom: Platform.OS === "android" ? 28 : 18,
  },

  page: {
    maxWidth: 430,
    paddingHorizontal: 16,
    alignSelf: "center",
  },

  // HEADER

  header: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingVertical: 10,
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 2,
    shadowColor: "#172033",
    shadowOpacity: 0.06,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },

  headerCenter: {
    flex: 1,
    minWidth: 0,
  },

  headerTitle: {
    color: TEXT,
    fontSize: 16,
    fontWeight: "800",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },

  locationText: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "500",
  },

  headerBrandIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  // HERO

  hero: {
    minHeight: 370,
    justifyContent: "flex-end",
    overflow: "hidden",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    backgroundColor: "#E8E0D0",
  },

  heroImage: {
    borderRadius: 25,
  },

  heroGlow: {
    position: "absolute",
    top: -55,
    right: -45,
    width: 170,
    height: 170,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.18)",
  },

  heroContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 20,
  },

  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.55)",
    backgroundColor: "rgba(10,14,20,0.72)",
    borderRadius: 30,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginBottom: 19,
  },

  heroBadgeText: {
    color: "#FFE2A0",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 31,
    lineHeight: 38,
    fontWeight: "900",
    letterSpacing: -0.7,
  },

  goldText: {
    color: GOLD,
  },

  heroDescription: {
    color: "#F1F2F4",
    fontSize: 12,
    lineHeight: 20,
    marginTop: 12,
  },

  primaryButton: {
    minHeight: 49,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 15,
    marginTop: 19,
    elevation: 3,
    shadowColor: GOLD_DARK,
    shadowOpacity: 0.18,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },

  primaryButtonText: {
    color: "#172033",
    fontSize: 12,
    fontWeight: "900",
  },

  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 16,
  },

  trustText: {
    color: "#F2F3F5",
    fontSize: 10,
  },

  // STATS

  statsRow: {
    flexDirection: "row",
    gap: 9,
    marginTop: 13,
  },

  statCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingVertical: 13,
    borderRadius: 17,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    elevation: 2,
    shadowColor: "#172033",
    shadowOpacity: 0.045,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  statValue: {
    color: GOLD_DARK,
    fontSize: 21,
    fontWeight: "900",
  },

  statLabel: {
    color: MUTED,
    fontSize: 9,
    textAlign: "center",
    marginTop: 4,
  },

  // SECTIONS

  section: {
    marginTop: 34,
  },

  sectionHeading: {
    marginBottom: 17,
  },

  eyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.8,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "900",
    letterSpacing: -0.4,
    marginTop: 7,
  },

  sectionDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },

  goldLine: {
    width: 38,
    height: 3,
    borderRadius: 5,
    backgroundColor: GOLD,
    marginTop: 13,
  },

  // SERVICE GRID

  serviceGrid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  serviceCard: {
    minWidth: 0,
    flexShrink: 0,
    overflow: "hidden",
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 2,
    shadowColor: "#172033",
    shadowOpacity: 0.055,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  serviceImageWrap: {
    height: 125,
    overflow: "hidden",
    backgroundColor: "#F1EEE8",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  imageBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 5,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  imageBadgeText: {
    color: GOLD_DARK,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  imageIcon: {
    position: "absolute",
    right: 9,
    bottom: 9,
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.96)",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  serviceCardContent: {
    padding: 10,
  },

  serviceTitle: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "800",
    minHeight: 34,
  },

  serviceDescription: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
    minHeight: 28,
  },

  exploreRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 3,
    marginTop: 12,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: "#F0F1F4",
  },

  exploreText: {
    flex: 1,
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "800",
  },

  // WEDDING SPOTLIGHT

  weddingSpotlight: {
    overflow: "hidden",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    marginTop: 19,
    elevation: 2,
    shadowColor: GOLD_DARK,
    shadowOpacity: 0.07,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 3 },
  },

  spotlightGradient: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 15,
  },

  spotlightIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  spotlightText: {
    flex: 1,
    minWidth: 0,
  },

  spotlightEyebrow: {
    color: GOLD_DARK,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  spotlightTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },

  spotlightDescription: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 5,
  },

  // CHARACTER BANNER

  characterBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 16,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    backgroundColor: CARD_SOFT,
  },

  characterBannerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  characterBannerText: {
    flex: 1,
    minWidth: 0,
  },

  characterBannerTitle: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "900",
    marginTop: 5,
  },

  // FEATURES

  featuresList: {
    gap: 10,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 13,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 1,
    shadowColor: "#172033",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  featureIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  featureText: {
    flex: 1,
    minWidth: 0,
  },

  featureTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
  },

  featureDescription: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
  },

  // PROCESS CARD

  processCard: {
    marginTop: 32,
    padding: 17,
    borderRadius: 22,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    elevation: 2,
    shadowColor: "#172033",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  processHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  processHeaderIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
  },

  processHeaderText: {
    flex: 1,
    minWidth: 0,
  },

  processTitle: {
    color: TEXT,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 4,
  },

  stepsList: {
    gap: 20,
    marginTop: 22,
  },

  processStep: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  stepNumberText: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
  },

  stepText: {
    flex: 1,
    minWidth: 0,
    paddingTop: 2,
  },

  stepTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
  },

  stepDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },

  // HIGHLIGHTS

  highlightsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 11,
    marginTop: 25,
  },

  highlightCard: {
    width: "48.5%",
    minWidth: 0,
    minHeight: 140,
    padding: 13,
    borderRadius: 19,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 1,
    shadowColor: "#172033",
    shadowOpacity: 0.045,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
  },

  highlightIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD_LIGHT,
  },

  highlightTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 12,
  },

  highlightDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  // CTA

  ctaCard: {
    overflow: "hidden",
    marginTop: 27,
    padding: 19,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    elevation: 2,
    shadowColor: GOLD_DARK,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },

  ctaIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },

  ctaTitle: {
    color: TEXT,
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "900",
    marginTop: 16,
  },

  ctaDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 9,
  },

  // FOOTER

  footer: {
    alignItems: "center",
    paddingTop: 27,
    paddingBottom: 8,
  },

  footerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  footerLine: {
    width: 27,
    height: 1,
    backgroundColor: BORDER_GOLD,
  },

  footerBrand: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
  },

  footerText: {
    color: MUTED,
    fontSize: 9,
    marginTop: 9,
  },

  // PRESS FEEDBACK

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
});
