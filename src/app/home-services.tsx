
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  ImageBackground,
  TextInput,
  StatusBar,
  Platform,
  Modal,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Droplets,
  Headphones,
  Home,
  MapPin,
  Paintbrush,
  Percent,
  Search,
  ShieldCheck,
  Sparkles,
  Sofa,
  Star,
  UserRound,
  WashingMachine,
  Wrench,
  Zap,
  Snowflake,
  Bug,
  Hammer,
  Settings,
  X,
} from "lucide-react-native";

import { useLanguage } from "../context/LanguageContext";

import PopularServices from "@/components/home-services/PopularServices";
import HowItWorks from "@/components/home-services/HowItWorks";
import WhyChooseUs from "@/components/home-services/WhyChooseUs";

// --------------------------------------------------
// PREMIUM WHITE + IVORY + GOLD THEME
// --------------------------------------------------

const GOLD = "#B88722";
const GOLD_DARK = "#A87919";
const GOLD_LIGHT = "#D4A63C";

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CARD_SOFT = "#FAFBFD";
const IVORY = "#FFFCF6";
const IVORY_DARK = "#FBF7ED";

const TEXT = "#263449";
const NAVY = "#172B45";
const MUTED = "#7B8798";

const BORDER = "#E9EDF2";
const GOLD_BORDER = "#F0E5CD";

const SERVICE_IMAGES = {
  ac: require("../../assets/images/home-service/ac.jpg"),
  cleaning: require("../../assets/images/home-service/cleaning.jpg"),
  plumbing: require("../../assets/images/home-service/plumbing.jpg"),
  electrician: require("../../assets/images/home-service/electrician.jpg"),
  appliance: require("../../assets/images/home-service/appliance.jpg"),
  carpentry: require("../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../assets/images/home-service/painting.jpg"),
  sanitization: require("../../assets/images/home-service/sanitization.jpg"),
  pestControl: require("../../assets/images/home-service/pest-control.jpg"),
  handyman: require("../../assets/images/home-service/pest-control.jpg"),
  furniture: require("../../assets/images/home-service/carpentry.jpg"),
  installation: require("../../assets/images/home-service/carpentry.jpg"),
};

// --------------------------------------------------
// SERVICES
// --------------------------------------------------

const services = [
  {
    id: "ac-repair",
    bookingSlug: "ac-repair",
    title: "AC Service & Repair",
    hi: "एसी सर्विस एवं रिपेयर",
    short: "AC Repair",
    shortHi: "एसी रिपेयर",
    desc: "Cooling, servicing and repairs.",
    descHi: "कूलिंग, सर्विसिंग और रिपेयर।",
    image: SERVICE_IMAGES.ac,
    icon: Snowflake,
  },
  {
    id: "cleaning",
    bookingSlug: "cleaning",
    title: "Home Cleaning",
    hi: "होम क्लीनिंग",
    short: "Cleaning",
    shortHi: "क्लीनिंग",
    desc: "A fresh and hygienic home.",
    descHi: "साफ-सुथरा और स्वच्छ घर।",
    image: SERVICE_IMAGES.cleaning,
    icon: Sparkles,
  },
  {
    id: "plumbing",
    bookingSlug: "plumber",
    title: "Plumbing Services",
    hi: "प्लंबिंग सर्विसेज",
    short: "Plumbing",
    shortHi: "प्लंबिंग",
    desc: "Taps, pipes, leaks and drainage.",
    descHi: "नल, पाइप, लीकेज और ड्रेनेज।",
    image: SERVICE_IMAGES.plumbing,
    icon: Droplets,
  },
  {
    id: "electrician",
    bookingSlug: "electrician",
    title: "Electrical Services",
    hi: "इलेक्ट्रिकल सर्विसेज",
    short: "Electrician",
    shortHi: "इलेक्ट्रीशियन",
    desc: "Lights, fans, switches and wiring.",
    descHi: "लाइट, पंखे, स्विच और वायरिंग।",
    image: SERVICE_IMAGES.electrician,
    icon: Zap,
  },
  {
    id: "appliance-repair",
    bookingSlug: "appliance-repair",
    title: "Appliance Repair",
    hi: "अप्लायंस रिपेयर",
    short: "Appliances",
    shortHi: "अप्लायंस",
    desc: "Repair for everyday appliances.",
    descHi: "घरेलू उपकरणों की रिपेयर।",
    image: SERVICE_IMAGES.appliance,
    icon: WashingMachine,
  },
  {
    id: "carpenter",
    bookingSlug: "carpenter",
    title: "Carpentry Services",
    hi: "कारपेंटरी सर्विसेज",
    short: "Carpenter",
    shortHi: "कारपेंटर",
    desc: "Furniture, doors and fittings.",
    descHi: "फर्नीचर, दरवाजे और फिटिंग।",
    image: SERVICE_IMAGES.carpentry,
    icon: Sofa,
  },
  {
    id: "painting",
    bookingSlug: "painting",
    title: "Painting Services",
    hi: "पेंटिंग सर्विसेज",
    short: "Painting",
    shortHi: "पेंटिंग",
    desc: "Interior and exterior painting.",
    descHi: "इंटीरियर और एक्सटीरियर पेंटिंग।",
    image: SERVICE_IMAGES.painting,
    icon: Paintbrush,
  },
  {
    id: "sanitization",
    bookingSlug: "sanitization",
    title: "Home Sanitization",
    hi: "होम सैनिटाइजेशन",
    short: "Sanitization",
    shortHi: "सैनिटाइजेशन",
    desc: "Professional home sanitization.",
    descHi: "घर के लिए प्रोफेशनल सैनिटाइजेशन।",
    image: SERVICE_IMAGES.sanitization,
    icon: ShieldCheck,
  },
  {
    id: "pest-control",
    bookingSlug: "pest-control",
    title: "Pest Control",
    hi: "पेस्ट कंट्रोल",
    short: "Pest Control",
    shortHi: "पेस्ट कंट्रोल",
    desc: "Solutions for common household pests.",
    descHi: "घरेलू कीड़ों से छुटकारे के उपाय।",
    image: SERVICE_IMAGES.pestControl,
    icon: Bug,
  },
  {
    id: "handyman",
    bookingSlug: "handyman",
    title: "Handyman Services",
    hi: "हैंडीमैन सर्विसेज",
    short: "Handyman",
    shortHi: "हैंडीमैन",
    desc: "Small repairs and maintenance.",
    descHi: "छोटे रिपेयर और मेंटेनेंस के काम।",
    image: SERVICE_IMAGES.handyman,
    icon: Wrench,
  },
  {
    id: "furniture",
    bookingSlug: "furniture",
    title: "Furniture Services",
    hi: "फर्नीचर सर्विसेज",
    short: "Furniture",
    shortHi: "फर्नीचर",
    desc: "Assembly, installation and repair.",
    descHi: "असेंबली, इंस्टॉलेशन और रिपेयर।",
    image: SERVICE_IMAGES.furniture,
    icon: Hammer,
  },
  {
    id: "appliance-installation",
    bookingSlug: "appliance-installation",
    title: "Appliance Installation",
    hi: "अप्लायंस इंस्टॉलेशन",
    short: "Installation",
    shortHi: "इंस्टॉलेशन",
    desc: "Safe appliance installation.",
    descHi: "सुरक्षित उपकरण इंस्टॉलेशन।",
    image: SERVICE_IMAGES.installation,
    icon: Settings,
  },
];

// --------------------------------------------------
// TRUST ITEMS
// --------------------------------------------------

const trustItems = [
  {
    icon: BadgeCheck,
    en: "Verified",
    hi: "सत्यापित",
    sub: "Experts",
    subHi: "एक्सपर्ट्स",
  },
  {
    icon: ShieldCheck,
    en: "Trusted",
    hi: "भरोसेमंद",
    sub: "Service",
    subHi: "सर्विस",
  },
  {
    icon: Clock3,
    en: "On-time",
    hi: "समय पर",
    sub: "Service",
    subHi: "सर्विस",
  },
  {
    icon: Headphones,
    en: "Support",
    hi: "सपोर्ट",
    sub: "Available",
    subHi: "उपलब्ध",
  },
];

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({
  eyebrow,
  title,
  action,
  onAction,
}: {
  eyebrow: string;
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={{ flex: 1 }}>
        <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>

      {!!action && (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={styles.viewAllButton}
        >
          <Text style={styles.viewAllText}>{action}</Text>
          <ChevronRight size={15} color={GOLD} />
        </Pressable>
      )}
    </View>
  );
}

// --------------------------------------------------
// HOME SERVICES PAGE
// --------------------------------------------------

export default function HomeServicesPage() {
  const router = useRouter();

  const { language } = useLanguage();
  const isHi = language === "hi";

  const [search, setSearch] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);
  const [sheetSearch, setSheetSearch] = useState("");

  const t = useMemo(
    () => ({
      homeServices: isHi ? "होम सर्विसेज" : "HOME SERVICES",
      serving: isHi ? "सेवा उपलब्ध" : "SERVING IN",
      location: isHi ? "उज्जैन, मध्य प्रदेश" : "Ujjain, Madhya Pradesh",
      search: isHi
        ? "आपको कौन सी सर्विस चाहिए?"
        : "What service do you need today?",
      trusted: isHi ? "भरोसेमंद होम सर्विसेज" : "TRUSTED HOME SERVICES",
      hero1: isHi ? "आपका घर।" : "Your Home.",
      hero2: isHi ? "हमारे एक्सपर्ट्स।" : "Our Experts.",
      heroDesc: isHi
        ? "छोटी रिपेयर से लेकर घर की देखभाल तक — भरोसेमंद प्रोफेशनल बुक करें।"
        : "From quick repairs to complete home care — book trusted professionals in minutes.",
      explore: isHi ? "सर्विसेज देखें" : "Explore Services",
      allServices: isHi ? "सभी होम सर्विसेज" : "All Home Services",
      viewAll: isHi ? "सभी देखें" : "View all",
      book: isHi ? "बुक करें" : "BOOK NOW",
      verified: isHi ? "सत्यापित" : "VERIFIED",
    }),
    [isHi]
  );

  // ------------------------------------------------
  // NAVIGATION
  // ------------------------------------------------

  const openAllServices = () => {
    setSheetSearch("");
    setShowAllServices(true);
  };

  const closeAllServices = () => {
    setShowAllServices(false);
    setSheetSearch("");
  };

  const goToBooking = (service: (typeof services)[number]) => {
    setShowAllServices(false);

    router.push({
      pathname: "/home-services/[service]/book",
      params: {
        service: service.bookingSlug,
        serviceId: service.id,
        serviceName: isHi ? service.hi : service.title,
        categoryId: "home-services",
      },
    } as never);
  };

  // ------------------------------------------------
  // FILTER SERVICES
  // ------------------------------------------------

  const filteredServices = services.filter((item) => {
    const term = search.trim().toLowerCase();

    if (!term) return true;

    return (
      item.title.toLowerCase().includes(term) ||
      item.short.toLowerCase().includes(term) ||
      item.id.toLowerCase().includes(term) ||
      item.hi.includes(search.trim()) ||
      item.shortHi.includes(search.trim())
    );
  });

  const sheetServices = services.filter((service) => {
    const term = sheetSearch.trim().toLowerCase();

    if (!term) return true;

    return (
      service.title.toLowerCase().includes(term) ||
      service.short.toLowerCase().includes(term) ||
      service.id.toLowerCase().includes(term) ||
      service.hi.includes(sheetSearch.trim()) ||
      service.shortHi.includes(sheetSearch.trim()) ||
      service.desc.toLowerCase().includes(term)
    );
  });

  // ------------------------------------------------
  // MAIN UI
  // ------------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.screen}>
        <LinearGradient
          colors={["#FFFCF5", "#FFFFFF", "#FFFFFF"]}
          style={styles.topGlow}
          pointerEvents="none"
        />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER */}

          <View style={styles.header}>
            <View style={styles.headerRow}>
              <Pressable
                onPress={() => router.back()}
                style={styles.iconButton}
              >
                <ArrowLeft size={21} color={NAVY} />
              </Pressable>

              <View style={styles.logoWrap}>
                <Text style={styles.logo}>
                  <Text style={styles.logoNavy}>OUR</Text>
                  <Text style={styles.logoGold}>HUB</Text>
                </Text>

                <View style={styles.logoSubRow}>
                  <View style={styles.logoDot} />
                  <Text style={styles.logoSub}>{t.homeServices}</Text>
                  <View style={styles.logoDot} />
                </View>
              </View>

              <Pressable
                accessibilityLabel="Notifications"
                onPress={() => {}}
                style={styles.iconButton}
              >
                <Bell size={20} color={NAVY} />
                <View style={styles.notificationDot} />
              </Pressable>
            </View>

            {/* LOCATION */}

            <Pressable style={styles.locationRow} onPress={() => {}}>
              <View style={styles.locationIcon}>
                <MapPin size={19} color={GOLD} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.locationEyebrow}>{t.serving}</Text>

                <View style={styles.locationTextRow}>
                  <Text style={styles.locationTitle}>{t.location}</Text>
                  <ChevronDown size={15} color={MUTED} />
                </View>
              </View>
            </Pressable>

            {/* SEARCH */}

            <View style={styles.searchBox}>
              <View style={styles.searchIconWrap}>
                <Search size={19} color={GOLD} />
              </View>

              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder={t.search}
                placeholderTextColor="#98A1AE"
                style={styles.searchInput}
                returnKeyType="search"
              />

              <Pressable onPress={openAllServices} style={styles.searchGo}>
                <ChevronRight size={17} color={GOLD} />
              </Pressable>
            </View>
          </View>

          {/* HERO */}

          <View style={styles.sectionPad}>
            <View style={styles.hero}>
              <ImageBackground
                style={styles.heroImage}
                imageStyle={styles.heroImageStyle}
                resizeMode="contain"
              >
                <View />
              </ImageBackground>

              <LinearGradient
                colors={[
                  "#FFFCF5",
                  "#FFF9ED",
                  "#F9F5EA",
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              />

              <View style={styles.heroDecoration} />

              <View style={styles.heroContent}>
                <View style={styles.heroBadge}>
                  <Sparkles size={12} color={GOLD} />
                  <Text style={styles.heroBadgeText}>{t.trusted}</Text>
                </View>

                <Text style={styles.heroTitle}>
                  {t.hero1}
                  {"\n"}
                  <Text style={styles.goldText}>{t.hero2}</Text>
                </Text>

                <Text style={styles.heroDescription}>
                  {t.heroDesc}
                </Text>

                <Pressable
                  onPress={openAllServices}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>
                    {t.explore}
                  </Text>
                  <ArrowRight size={16} color="#FFFFFF" />
                </Pressable>

                <View style={styles.heroTrust}>
                  <View style={styles.avatarStack}>
                    {[0, 1, 2].map((n) => (
                      <View
                        key={n}
                        style={[
                          styles.avatar,
                          { marginLeft: n ? -8 : 0 },
                        ]}
                      >
                        <UserRound size={12} color={NAVY} />
                      </View>
                    ))}
                  </View>

                  <View>
                    <View style={styles.ratingRow}>
                      <Star size={11} color={GOLD} fill={GOLD} />
                      <Text style={styles.ratingText}>
                        {isHi ? "भरोसेमंद सर्विस" : "Trusted service"}
                      </Text>
                    </View>

                    <Text style={styles.heroTrustSub}>
                      {isHi ? "स्थानीय प्रोफेशनल्स" : "Local professionals"}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* TRUST STRIP */}

          <View style={styles.sectionPad}>
            <View style={styles.trustStrip}>
              {trustItems.map((item) => {
                const Icon = item.icon;

                return (
                  <View key={item.en} style={styles.trustItem}>
                    <View style={styles.trustIcon}>
                      <Icon size={19} color={GOLD} strokeWidth={1.8} />
                    </View>

                    <Text style={styles.trustTitle}>
                      {isHi ? item.hi : item.en}
                    </Text>

                    <Text style={styles.trustSub}>
                      {isHi ? item.subHi : item.sub}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* POPULAR SERVICES */}

          <PopularServices
            onSelectService={(_categoryId, serviceId) => {
              router.push({
                pathname: "/home-services/[service]/book",
                params: {
                  service: serviceId,
                  serviceId,
                  categoryId: "home-services",
                },
              } as never);
            }}
          />

          {/* ALL HOME SERVICES */}

          <View style={styles.sectionPad}>
            <SectionHeading
              eyebrow={t.explore}
              title={t.allServices}
              action={t.viewAll}
              onAction={openAllServices}
            />

            <Text style={styles.servicesCount}>
              {services.length}{" "}
              {isHi ? "सर्विसेज उपलब्ध" : "services available"}
            </Text>

            <View style={styles.servicesGrid}>
              {(search.trim() ? filteredServices : services.slice(0, 4)).map(
                (service) => {
                  const Icon = service.icon;

                  return (
                    <Pressable
                      key={service.id}
                      onPress={() => goToBooking(service)}
                      style={({ pressed }) => [
                        styles.serviceCard,
                        pressed && styles.cardPressed,
                      ]}
                    >
                      <View style={styles.serviceImageWrap}>
                        <Image
                          source={service.image}
                          style={styles.serviceImage}
                          resizeMode="cover"
                        />

                        <LinearGradient
                          colors={[
                            "rgba(0,0,0,0.02)",
                            "rgba(0,0,0,0.28)",
                          ]}
                          style={StyleSheet.absoluteFill}
                          pointerEvents="none"
                        />

                        <View style={styles.serviceIconBadge}>
                          <Icon size={16} color={GOLD} />
                        </View>

                        <View style={styles.verifiedBadge}>
                          <BadgeCheck size={10} color={GOLD} />
                          <Text style={styles.verifiedText}>
                            {t.verified}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.serviceCardBody}>
                        <View style={styles.serviceTitleRow}>
                          <Text
                            numberOfLines={1}
                            style={styles.serviceTitle}
                          >
                            {isHi ? service.shortHi : service.short}
                          </Text>

                          <ChevronRight size={14} color={GOLD} />
                        </View>

                        <Text
                          numberOfLines={2}
                          style={styles.serviceDesc}
                        >
                          {isHi ? service.descHi : service.desc}
                        </Text>

                        <View style={styles.bookLink}>
                          <Text style={styles.bookLinkText}>
                            {t.book}
                          </Text>
                          <ArrowRight size={13} color={GOLD} />
                        </View>
                      </View>
                    </Pressable>
                  );
                }
              )}
            </View>

            {search.trim() && filteredServices.length === 0 && (
              <View style={styles.emptySearch}>
                <Search size={24} color={GOLD} />

                <Text style={styles.emptySearchText}>
                  {isHi ? "कोई सर्विस नहीं मिली" : "No services found"}
                </Text>

                <Pressable onPress={() => setSearch("")}>
                  <Text style={styles.clearSearch}>
                    {isHi ? "खोज साफ करें" : "Clear search"}
                  </Text>
                </Pressable>
              </View>
            )}

            <Pressable
              onPress={openAllServices}
              style={styles.allServicesButton}
            >
              <Sparkles size={16} color={GOLD} />

              <Text style={styles.allServicesButtonText}>
                {isHi
                  ? "सभी होम सर्विसेज देखें"
                  : "Explore all home services"}
              </Text>

              <ArrowRight size={17} color={GOLD} />
            </Pressable>
          </View>

          {/* OFFER */}

          <View style={styles.sectionPad}>
            <LinearGradient
              colors={["#FFFCF5", "#FFF8E8", "#FBF5E8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.offerCard}
            >
              <View style={styles.offerIcon}>
                <Percent size={26} color="#FFFFFF" strokeWidth={2.3} />
              </View>

              <View style={styles.offerText}>
                <Text style={styles.offerEyebrow}>
                  {isHi ? "वेलकम ऑफर" : "WELCOME OFFER"}
                </Text>

                <Text style={styles.offerTitle}>
                  {isHi ? "20% तक की छूट पाएं" : "Get up to 20% OFF"}
                </Text>

                <Text style={styles.offerSub}>
                  {isHi ? "पहली होम सर्विस पर।" : "On your first home service."}
                </Text>
              </View>

              <Pressable
                onPress={openAllServices}
                style={styles.offerButton}
              >
                <Text style={styles.offerButtonText}>{t.book}</Text>
              </Pressable>
            </LinearGradient>
          </View>

          {/* WHY OURHUB */}

          <WhyChooseUs language={isHi ? "hi" : "en"} />

          {/* HOW IT WORKS */}

          <HowItWorks />

          {/* COVERAGE */}

          <View style={styles.sectionPad}>
            <View style={styles.coverageCard}>
              <View style={styles.coverageHeading}>
                <View style={styles.coverageLocationIcon}>
                  <MapPin size={23} color={GOLD} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.locationEyebrow}>
                    {isHi ? "वर्तमान में सेवा उपलब्ध" : "CURRENTLY SERVING"}
                  </Text>

                  <Text style={styles.coverageTitle}>
                    {isHi
                      ? "उज्जैन • रतलाम • इंदौर"
                      : "Ujjain • Ratlam • Indore"}
                  </Text>
                </View>

                <View style={styles.coverageCount}>
                  <Text style={styles.coverageCountNumber}>03</Text>
                  <Text style={styles.coverageCountLabel}>
                    {isHi ? "शहर" : "CITIES"}
                  </Text>
                </View>
              </View>

              <View style={styles.coverageDivider} />

              <Text style={styles.coverageDescription}>
                {isHi
                  ? "हमारे सर्विस क्षेत्रों में गुणवत्तापूर्ण होम सर्विस उपलब्ध है।"
                  : "Quality home services delivered by professionals across our service areas."}
              </Text>

              <View style={styles.coverageCityChips}>
                {(isHi
                  ? ["उज्जैन", "रतलाम", "इंदौर"]
                  : ["Ujjain", "Ratlam", "Indore"]
                ).map((city) => (
                  <View key={city} style={styles.coverageCityChip}>
                    <MapPin size={13} color={GOLD} />
                    <Text style={styles.coverageCityChipText}>
                      {city}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.coverageFooter}>
                <CheckCircle2 size={15} color={GOLD} />

                <Text style={styles.coverageFooterText}>
                  {isHi
                    ? "आपके शहर में भरोसेमंद सेवाएँ"
                    : "Reliable services in your city"}
                </Text>

                <Sparkles size={15} color={GOLD} />
              </View>
            </View>
          </View>

          {/* FINAL CTA */}

          <View style={[styles.sectionPad, styles.finalSection]}>
            <LinearGradient
              colors={["#FFFCF5", "#FFF8E9", "#F9F5EA"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.finalCard}
            >
              <View style={styles.finalGlow} />

              <View style={styles.finalIcon}>
                <Home size={25} color="#FFFFFF" strokeWidth={2.3} />
              </View>

              <View style={styles.finalBadge}>
                <Sparkles size={12} color={GOLD} />
                <Text style={styles.finalBadgeText}>
                  OURHUB SERVICES
                </Text>
              </View>

              <Text style={styles.finalTitle}>
                {isHi ? "घर पर मदद चाहिए?" : "Need a hand at home?"}
              </Text>

              <Text style={styles.finalDescription}>
                {isHi
                  ? "एक सर्विस चुनें और बाकी काम OurHub पर छोड़ दें।"
                  : "Choose a service and let OurHub take care of the rest."}
              </Text>

              <Pressable
                onPress={openAllServices}
                accessibilityRole="button"
                style={styles.finalButton}
              >
                <Text style={styles.primaryButtonText}>{t.book}</Text>
                <ArrowRight size={17} color="#FFFFFF" />
              </Pressable>

              <View style={styles.finalTrust}>
                <ShieldCheck size={14} color={GOLD} />
                <Text style={styles.finalTrustText}>
                  Trusted Experts • Quality Service
                </Text>
              </View>
            </LinearGradient>
          </View>
        </ScrollView>

        {/* ALL SERVICES BOTTOM SHEET */}

        <Modal
          visible={showAllServices}
          transparent
          animationType="slide"
          statusBarTranslucent
          onRequestClose={closeAllServices}
        >
          <View style={styles.sheetOverlay}>
            <Pressable
              accessibilityLabel="Close services sheet"
              style={styles.sheetBackdrop}
              onPress={closeAllServices}
            />

            <View style={styles.sheetContainer}>
              <View style={styles.sheetHandle} />

              <View style={styles.sheetHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sheetEyebrow}>
                    OURHUB HOME SERVICES
                  </Text>

                  <Text style={styles.sheetTitle}>
                    {isHi ? "सभी होम सर्विसेज" : "All Home Services"}
                  </Text>

                  <Text style={styles.sheetSubtitle}>
                    {isHi
                      ? "अपनी जरूरत के अनुसार सर्विस चुनें"
                      : "Choose a service for your home"}
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  onPress={closeAllServices}
                  style={styles.sheetCloseButton}
                >
                  <X size={20} color={NAVY} />
                </Pressable>
              </View>

              {/* SHEET SEARCH */}

              <View style={styles.sheetSearchBox}>
                <Search size={18} color={GOLD} />

                <TextInput
                  value={sheetSearch}
                  onChangeText={setSheetSearch}
                  placeholder={
                    isHi ? "सर्विस खोजें..." : "Search services..."
                  }
                  placeholderTextColor="#98A1AE"
                  style={styles.sheetSearchInput}
                  returnKeyType="search"
                />

                {!!sheetSearch && (
                  <Pressable onPress={() => setSheetSearch("")}>
                    <X size={17} color={GOLD} />
                  </Pressable>
                )}
              </View>

              <Text style={styles.sheetResultCount}>
                {sheetServices.length} {isHi ? "सर्विसेज" : "services"}
              </Text>

              <ScrollView
                style={styles.sheetScroll}
                contentContainerStyle={styles.sheetGrid}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {sheetServices.map((service) => {
                  const Icon = service.icon;

                  return (
                    <Pressable
                      key={service.id}
                      onPress={() => goToBooking(service)}
                      style={({ pressed }) => [
                        styles.sheetServiceItem,
                        pressed && styles.cardPressed,
                      ]}
                    >
                      <View style={styles.sheetServiceImageWrap}>
                        <Image
                          source={service.image}
                          style={styles.sheetServiceImage}
                          resizeMode="cover"
                        />

                        <View style={styles.sheetServiceIcon}>
                          <Icon size={17} color={GOLD} />
                        </View>
                      </View>

                      <View style={styles.sheetServiceInfo}>
                        <Text
                          style={styles.sheetServiceTitle}
                          numberOfLines={1}
                        >
                          {isHi ? service.hi : service.title}
                        </Text>

                        <Text
                          style={styles.sheetServiceDescription}
                          numberOfLines={2}
                        >
                          {isHi ? service.descHi : service.desc}
                        </Text>

                        <View style={styles.sheetBookRow}>
                          <Text style={styles.sheetBookText}>
                            {isHi ? "बुक करें" : "Book service"}
                          </Text>

                          <ArrowRight size={13} color={GOLD} />
                        </View>
                      </View>

                      <ChevronRight size={17} color={MUTED} />
                    </Pressable>
                  );
                })}

                {sheetServices.length === 0 && (
                  <View style={styles.sheetEmpty}>
                    <Search size={26} color={GOLD} />

                    <Text style={styles.sheetEmptyTitle}>
                      {isHi ? "सर्विस नहीं मिली" : "No services found"}
                    </Text>

                    <Pressable onPress={() => setSheetSearch("")}>
                      <Text style={styles.sheetResetText}>
                        {isHi ? "खोज साफ करें" : "Clear search"}
                      </Text>
                    </Pressable>
                  </View>
                )}
              </ScrollView>

              <View style={styles.sheetFooter}>
                <ShieldCheck size={17} color={GOLD} />

                <Text style={styles.sheetFooterText}>
                  {isHi
                    ? "भरोसेमंद होम सर्विसेज — OurHub"
                    : "Trusted home services by OurHub"}
                </Text>
              </View>
            </View>
          </View>
        </Modal>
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

  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  scroll: {
    flex: 1,
    backgroundColor: BG,
  },

  scrollContent: {
    paddingBottom: 45,
    backgroundColor: BG,
  },

  topGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },

  // HEADER

  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: "#FFFFFF",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },

  logoWrap: {
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -1.8,
  },

  logoNavy: {
    color: NAVY,
  },

  logoGold: {
    color: GOLD,
  },

  logoSubRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 3,
  },

  logoDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  logoSub: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 2,
    color: MUTED,
  },

  notificationDot: {
    position: "absolute",
    right: 9,
    top: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: GOLD,
  },

  // LOCATION

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 25,
  },

  locationIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: "#FFFAEF",
    alignItems: "center",
    justifyContent: "center",
  },

  locationEyebrow: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  locationTextRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },

  locationTitle: {
    color: NAVY,
    fontSize: 14,
    fontWeight: "800",
  },

  // SEARCH

  searchBox: {
    minHeight: 58,
    marginTop: 18,
    paddingHorizontal: 11,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 2,
  },

  searchIconWrap: {
    height: 39,
    width: 39,
    borderRadius: 13,
    backgroundColor: "#FFF8E9",
    alignItems: "center",
    justifyContent: "center",
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    marginLeft: 10,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
    color: TEXT,
    fontSize: 12,
  },

  searchGo: {
    width: 31,
    height: 31,
    borderRadius: 11,
    backgroundColor: "#FFF9ED",
    alignItems: "center",
    justifyContent: "center",
  },

  // SECTION

  sectionPad: {
    paddingHorizontal: 20,
    marginTop: 28,
  },

  // HERO

  hero: {
    height: 350,
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: "#FFFCF5",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    shadowColor: "#9C7A36",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },

  heroImage: {
    position: "absolute",
    right: -15,
    bottom: 0,
    width: "72%",
    height: "100%",
  },

  heroImageStyle: {
    opacity: 0.95,
  },

  heroDecoration: {
    position: "absolute",
    width: 175,
    height: 175,
    borderRadius: 90,
    right: -55,
    top: -65,
    backgroundColor: "rgba(212,163,60,0.10)",
  },

  heroContent: {
    flex: 1,
    padding: 22,
    alignItems: "flex-start",
  },

  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  heroBadgeText: {
    color: GOLD_DARK,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  heroTitle: {
    marginTop: 18,
    maxWidth: 235,
    color: NAVY,
    fontSize: 31,
    lineHeight: 35,
    fontWeight: "900",
    letterSpacing: -1.1,
  },

  goldText: {
    color: GOLD,
  },

  heroDescription: {
    marginTop: 13,
    maxWidth: 205,
    color: "#657184",
    fontSize: 11,
    lineHeight: 18,
  },

  primaryButton: {
    minHeight: 47,
    borderRadius: 15,
    backgroundColor: GOLD,
    paddingHorizontal: 16,
    marginTop: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 2,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },

  heroTrust: {
    position: "absolute",
    left: 22,
    bottom: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#FFFCF5",
    backgroundColor: "#F0E8D8",
    alignItems: "center",
    justifyContent: "center",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  ratingText: {
    color: NAVY,
    fontSize: 9,
    fontWeight: "800",
  },

  heroTrustSub: {
    color: MUTED,
    fontSize: 8,
    marginTop: 3,
  },

  // TRUST STRIP

  trustStrip: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 17,
    paddingHorizontal: 3,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  trustItem: {
    width: "25%",
    alignItems: "center",
  },

  trustIcon: {
    height: 39,
    width: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF9ED",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  trustTitle: {
    marginTop: 9,
    color: NAVY,
    fontSize: 9,
    fontWeight: "800",
    textAlign: "center",
  },

  trustSub: {
    marginTop: 3,
    color: MUTED,
    fontSize: 8,
    textAlign: "center",
  },

  // SECTION HEADING

  sectionHeading: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 10,
  },

  eyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.8,
  },

  sectionTitle: {
    marginTop: 5,
    color: NAVY,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingBottom: 4,
  },

  viewAllText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "800",
  },

  servicesCount: {
    marginTop: 5,
    color: MUTED,
    fontSize: 10,
  },

  // SERVICE GRID

  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginTop: 16,
  },

  serviceCard: {
    width: "48.5%",
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.045,
    shadowRadius: 7,
    elevation: 2,
  },

  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  serviceImageWrap: {
    height: 116,
    overflow: "hidden",
    backgroundColor: "#F0F2F5",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  serviceIconBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    width: 31,
    height: 31,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  verifiedBadge: {
    position: "absolute",
    top: 9,
    right: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 4,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  verifiedText: {
    color: NAVY,
    fontSize: 7,
    fontWeight: "800",
  },

  serviceCardBody: {
    paddingHorizontal: 11,
    paddingTop: 10,
    paddingBottom: 12,
  },

  serviceTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },

  serviceTitle: {
    flex: 1,
    color: NAVY,
    fontSize: 11,
    fontWeight: "900",
  },

  serviceDesc: {
    marginTop: 5,
    color: MUTED,
    fontSize: 9,
    lineHeight: 14,
    minHeight: 28,
  },

  bookLink: {
    marginTop: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  bookLinkText: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  // EMPTY SEARCH

  emptySearch: {
    alignItems: "center",
    padding: 24,
    marginTop: 16,
    borderRadius: 18,
    backgroundColor: CARD_SOFT,
    borderWidth: 1,
    borderColor: BORDER,
    gap: 8,
  },

  emptySearchText: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "700",
  },

  clearSearch: {
    color: GOLD_DARK,
    fontWeight: "800",
    fontSize: 11,
  },

  // ALL SERVICES BUTTON

  allServicesButton: {
    marginTop: 16,
    minHeight: 49,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: IVORY,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 15,
  },

  allServicesButtonText: {
    flex: 1,
    color: GOLD_DARK,
    fontSize: 12,
    fontWeight: "800",
  },

  // OFFER

  offerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 15,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    overflow: "hidden",
  },

  offerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },

  offerText: {
    flex: 1,
    minWidth: 0,
  },

  offerEyebrow: {
    color: GOLD_DARK,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  offerTitle: {
    color: NAVY,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 5,
  },

  offerSub: {
    color: MUTED,
    fontSize: 9,
    marginTop: 4,
  },

  offerButton: {
    backgroundColor: GOLD,
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderRadius: 11,
  },

  offerButtonText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },

  // COVERAGE

  coverageCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 25,
    padding: 19,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: "#FFFCF6",
  },

  coverageHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  coverageLocationIcon: {
    width: 51,
    height: 51,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF6E5",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  coverageTitle: {
    color: NAVY,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "800",
    marginTop: 5,
  },

  coverageCount: {
    minWidth: 43,
    height: 45,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  coverageCountNumber: {
    color: GOLD_DARK,
    fontSize: 16,
    fontWeight: "900",
  },

  coverageCountLabel: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginTop: 1,
  },

  coverageDivider: {
    height: 1,
    backgroundColor: "#EEE8DC",
    marginTop: 18,
    marginBottom: 14,
  },

  coverageDescription: {
    color: "#657184",
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 17,
  },

  coverageCityChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  coverageCityChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 36,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  coverageCityChipText: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "700",
  },

  coverageFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 19,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEE8DC",
  },

  coverageFooterText: {
    flex: 1,
    color: "#657184",
    fontSize: 11,
    fontWeight: "600",
  },

  // FINAL CTA

  finalSection: {
    paddingTop: 14,
    paddingBottom: 25,
  },

  finalCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 23,
    alignItems: "center",
  },

  finalGlow: {
    position: "absolute",
    top: -85,
    right: -55,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(212,163,60,0.10)",
  },

  finalIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderWidth: 1,
    borderColor: "#EACB83",
    marginBottom: 16,
  },

  finalBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: GOLD_BORDER,
    backgroundColor: "#FFFFFF",
    marginBottom: 13,
  },

  finalBadgeText: {
    color: GOLD_DARK,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  finalTitle: {
    color: NAVY,
    fontSize: 25,
    lineHeight: 33,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },

  finalDescription: {
    color: "#657184",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "center",
    maxWidth: 310,
    marginBottom: 23,
  },

  finalButton: {
    width: "100%",
    minHeight: 54,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 17,
    marginBottom: 17,
    backgroundColor: GOLD,
    borderWidth: 1,
    borderColor: "#E5C47A",
  },

  finalTrust: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  finalTrustText: {
    color: MUTED,
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.15,
  },

  // BOTTOM SHEET

  sheetOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(15,23,42,0.38)",
  },

  sheetBackdrop: {
    ...StyleSheet.absoluteFill,
  },

  sheetContainer: {
    height: "84%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: BORDER,
    paddingTop: 10,
    paddingHorizontal: 19,
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
    overflow: "hidden",
  },

  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 5,
    backgroundColor: "#DCE2E9",
    alignSelf: "center",
    marginBottom: 20,
  },

  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },

  sheetEyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  sheetTitle: {
    color: NAVY,
    fontSize: 24,
    fontWeight: "900",
    marginTop: 5,
  },

  sheetSubtitle: {
    color: MUTED,
    fontSize: 11,
    marginTop: 5,
  },

  sheetCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F9FB",
    borderWidth: 1,
    borderColor: BORDER,
  },

  // SHEET SEARCH

  sheetSearchBox: {
    minHeight: 51,
    borderRadius: 15,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
  },

  sheetSearchInput: {
    flex: 1,
    minWidth: 0,
    color: TEXT,
    fontSize: 12,
    paddingVertical: 12,
  },

  sheetResultCount: {
    color: MUTED,
    fontSize: 10,
    marginTop: 12,
    marginBottom: 2,
  },

  sheetScroll: {
    flex: 1,
    marginTop: 5,
  },

  sheetGrid: {
    paddingBottom: 20,
    gap: 10,
  },

  // SHEET SERVICE

  sheetServiceItem: {
    minHeight: 100,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.025,
    shadowRadius: 5,
    elevation: 1,
  },

  sheetServiceImageWrap: {
    width: 76,
    height: 78,
    borderRadius: 13,
    overflow: "hidden",
    backgroundColor: "#F0F2F5",
  },

  sheetServiceImage: {
    width: "100%",
    height: "100%",
  },

  sheetServiceIcon: {
    position: "absolute",
    left: 6,
    bottom: 6,
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: GOLD_BORDER,
  },

  sheetServiceInfo: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 3,
  },

  sheetServiceTitle: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "900",
  },

  sheetServiceDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  sheetBookRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },

  sheetBookText: {
    color: GOLD_DARK,
    fontSize: 10,
    fontWeight: "800",
  },

  // SHEET EMPTY

  sheetEmpty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    borderRadius: 18,
    backgroundColor: CARD_SOFT,
    borderWidth: 1,
    borderColor: BORDER,
    gap: 10,
    marginTop: 15,
  },

  sheetEmptyTitle: {
    color: NAVY,
    fontSize: 15,
    fontWeight: "800",
  },

  sheetResetText: {
    color: GOLD_DARK,
    fontSize: 11,
    fontWeight: "800",
    marginTop: 5,
  },

  // SHEET FOOTER

  sheetFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingTop: 13,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  sheetFooterText: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "600",
  },
});
