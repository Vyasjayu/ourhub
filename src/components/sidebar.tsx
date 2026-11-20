
import React, { useState } from "react";
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { usePathname, useRouter } from "expo-router";

import {
  X,
  Home,
  Wrench,
  Monitor,
  Sparkles,
  MapPin,
  Building2,
  PartyPopper,
  ChevronRight,
  ShieldCheck,
  UserRound,
  Languages,
  CarFront,
  Megaphone,
  Info,
  Phone,
  Shield,
  FileText,
  RotateCcw,
  Ban,
  Headphones,
  CalendarCheck,
  Star,
  Gift,
  Crown,
  // Instagram,
  // Youtube,
  // Facebook,
  Globe,
  ArrowUpRight,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

type Language = "en" | "hi";

const GOLD = "#E9B949";
const GOLD_LIGHT = "#FFD978";
const BACKGROUND = "#080D14";
const SURFACE = "#101925";
const SURFACE_LIGHT = "#152130";
const WHITE = "#F8FAFC";
const MUTED = "#8795A7";
const BORDER = "rgba(255,255,255,0.08)";

// --------------------------------------------------
// NAVIGATION DATA
// --------------------------------------------------

const services = [
  {
    title: { en: "Religious Services", hi: "धार्मिक सेवाएं" },
    subtitle: { en: "Pooja, Pandit & Rituals", hi: "पूजा, पंडित एवं अनुष्ठान" },
    icon: Sparkles,
    href: "/religious",
  },
  {
    title: { en: "Home Services", hi: "होम सर्विसेज" },
    subtitle: { en: "Repair & Maintenance", hi: "मरम्मत एवं रखरखाव" },
    icon: Wrench,
    href: "/home-services",
  },
 
  {
    title: { en: "Construction", hi: "कंस्ट्रक्शन" },
    subtitle: { en: "Build & Renovation", hi: "निर्माण एवं रिनोवेशन" },
    icon: Building2,
    href: "/construction",
  },
  {
    title: { en: "Web Development", hi: "वेब डेवलपमेंट" },
    subtitle: { en: "Websites & Digital Solutions", hi: "वेबसाइट एवं डिजिटल समाधान" },
    icon: Monitor,
    href: "/web-development/web-development",
  },
  {
    title: { en: "Event Management", hi: "इवेंट मैनेजमेंट" },
    subtitle: { en: "Make Every Moment Special", hi: "हर पल को खास बनाएं" },
    icon: PartyPopper,
    href: "/eventManagement",
  },
];

const locations = [
  { en: "Ujjain, Madhya Pradesh", hi: "उज्जैन, मध्य प्रदेश" },
  { en: "Ratlam, Madhya Pradesh", hi: "रतलाम, मध्य प्रदेश" },
  { en: "Indore, Madhya Pradesh", hi: "इंदौर, मध्य प्रदेश" },
];

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  en: {
    tagline: "ALL SERVICES, ONE HUB",
    location: "SERVICE LOCATION",
    language: "LANGUAGE",
    welcome: "Welcome to OurHub",
    welcomeSub: "Everything you need, in one place.",
    explore: "OUR SERVICES",
    home: "Home",
    quick: "QUICK ACCESS",
    information: "HELP & INFORMATION",
    footerTitle: "Everything, Simplified.",
    footerSub: "Your trusted service destination.",
    follow: "FOLLOW OURHUB",
    copyright: "© 2026 OurHub. All rights reserved.",
    version: "MADE FOR YOUR EVERYDAY NEEDS",
    guest: "Guest User",
  },
  hi: {
    tagline: "सभी सेवाएं, एक ही जगह",
    location: "सेवा का स्थान",
    language: "भाषा",
    welcome: "OurHub में आपका स्वागत है",
    welcomeSub: "आपकी हर जरूरत, अब एक ही जगह।",
    explore: "हमारी सेवाएं",
    home: "होम",
    quick: "क्विक एक्सेस",
    information: "सहायता एवं जानकारी",
    footerTitle: "हर जरूरत का आसान समाधान।",
    footerSub: "आपका भरोसेमंद सर्विस प्लेटफॉर्म।",
    follow: "OURHUB को फॉलो करें",
    copyright: "© 2026 OurHub. सर्वाधिकार सुरक्षित।",
    version: "आपकी रोजमर्रा की जरूरतों के लिए",
    guest: "गेस्ट यूजर",
  },
};

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function Sidebar({ open, onClose }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const { language, setLanguage } = useLanguage();

  const lang = language as Language;
  const t = translations[lang] || translations.en;

  const [selectedLocation, setSelectedLocation] =
    useState("Ujjain, Madhya Pradesh");

  const [locationOpen, setLocationOpen] = useState(false);

  const currentLocation =
    locations.find((item) => item.en === selectedLocation)?.[lang] ||
    selectedLocation;

  // ------------------------------------------------
  // ACTIVE ROUTE
  // ------------------------------------------------

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // ------------------------------------------------
  // NAVIGATION
  // ------------------------------------------------

  const navigateTo = (href: string) => {
    setLocationOpen(false);
    onClose();
    router.push(href as never);
  };

  // ------------------------------------------------
  // EXTERNAL LINKS
  // ------------------------------------------------

  const openExternal = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.warn("Unable to open link", error);
    }
  };

  // ------------------------------------------------
  // REUSABLE SECTION HEADER
  // ------------------------------------------------

  const SectionHeader = ({ title }: { title: string }) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionDot} />
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionLine} />
    </View>
  );

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>

        {/* BACKDROP */}

        <Pressable
          style={styles.backdrop}
          onPress={onClose}
        />

        {/* SIDEBAR CONTAINER */}

        <View style={styles.sidebar}>

          {/* =====================================
              HEADER
          ===================================== */}

          <View style={styles.header}>

            <View style={styles.brandRow}>

              <View style={styles.brandIcon}>
                <Sparkles size={25} color={GOLD_LIGHT} />
              </View>

              <View style={styles.brandContent}>
                <Text style={styles.brandText}>
                  Our<Text style={styles.brandGold}>Hub</Text>
                </Text>

                <Text style={styles.brandTagline}>
                  {t.tagline}
                </Text>
              </View>

              <Pressable
                onPress={onClose}
                style={styles.closeButton}
                accessibilityRole="button"
                accessibilityLabel="Close sidebar"
              >
                <X size={20} color={WHITE} />
              </Pressable>

            </View>

            {/* LOCATION AND LANGUAGE */}

            <View style={styles.topControls}>

              <View style={styles.locationContainer}>

                <Pressable
                  onPress={() => setLocationOpen((prev) => !prev)}
                  style={styles.locationButton}
                >
                  <View style={styles.locationIcon}>
                    <MapPin size={16} color={GOLD} />
                  </View>

                  <View style={styles.locationContent}>
                    <Text style={styles.controlLabel}>
                      {t.location}
                    </Text>

                    <Text style={styles.locationName} numberOfLines={1}>
                      {currentLocation}
                    </Text>
                  </View>

                  <ChevronRight size={15} color={MUTED} />
                </Pressable>

                {locationOpen && (
                  <View style={styles.locationDropdown}>
                    {locations.map((item) => (
                      <Pressable
                        key={item.en}
                        onPress={() => {
                          setSelectedLocation(item.en);
                          setLocationOpen(false);
                        }}
                        style={styles.locationOption}
                      >
                        <MapPin size={14} color={GOLD} />

                        <Text style={styles.locationOptionText}>
                          {item[lang]}
                        </Text>

                        {selectedLocation === item.en && (
                          <ShieldCheck size={15} color={GOLD} />
                        )}
                      </Pressable>
                    ))}
                  </View>
                )}

              </View>

              <View style={styles.languageBox}>
                <Languages size={15} color={GOLD} />

                <Text style={styles.controlLabel}>
                  {t.language}
                </Text>

                <View style={styles.languageRow}>
                  <Pressable
                    onPress={() => setLanguage("en")}
                    style={[
                      styles.languageButton,
                      lang === "en" && styles.languageActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.languageText,
                        lang === "en" && styles.languageTextActive,
                      ]}
                    >
                      EN
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => setLanguage("hi")}
                    style={[
                      styles.languageButton,
                      lang === "hi" && styles.languageActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.languageText,
                        lang === "hi" && styles.languageTextActive,
                      ]}
                    >
                      हिं
                    </Text>
                  </Pressable>
                </View>
              </View>

            </View>
          </View>

          {/* =====================================
              SCROLL CONTENT
          ===================================== */}

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >

            {/* WELCOME CARD */}

            <View style={styles.welcomeCard}>

              <View style={styles.userAvatar}>
                <UserRound size={23} color={GOLD} />
              </View>

              <View style={styles.welcomeContent}>
                <View style={styles.welcomeTitleRow}>
                  <Text style={styles.welcomeTitle}>
                    {t.welcome}
                  </Text>
                  <ShieldCheck size={14} color={GOLD} />
                </View>

                <Text style={styles.welcomeSubtitle}>
                  {t.welcomeSub}
                </Text>
              </View>

              <Sparkles size={17} color={GOLD} />
            </View>



            {/* =====================================
                SERVICES
            ===================================== */}

            <SectionHeader title={t.explore} />

            <View style={styles.serviceList}>
              {services.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Pressable
                    key={item.href}
                    onPress={() => navigateTo(item.href)}
                    style={[
                      styles.serviceCard,
                      active && styles.activeCard,
                    ]}
                  >
                    <View
                      style={[
                        styles.serviceIcon,
                        active && styles.activeIcon,
                      ]}
                    >
                      <Icon size={20} color={GOLD} />
                    </View>

                    <View style={styles.serviceContent}>
                      <Text
                        style={[
                          styles.serviceTitle,
                          active && styles.activeText,
                        ]}
                      >
                        {item.title[lang]}
                      </Text>

                      <Text style={styles.serviceSubtitle}>
                        {item.subtitle[lang]}
                      </Text>
                    </View>

                    <ChevronRight
                      size={16}
                      color={active ? GOLD : "#64748B"}
                    />
                  </Pressable>
                );
              })}
            </View>

            {/* =====================================
                PREMIUM PROMO CARD
            ===================================== */}

            <View style={styles.promoCard}>

              <View style={styles.promoCrown}>
                <Crown size={22} color="#17120A" />
              </View>

              <View style={styles.promoContent}>
                <Text style={styles.promoTitle}>
                  {t.footerTitle}
                </Text>

                <Text style={styles.promoSubtitle}>
                  {t.footerSub}
                </Text>
              </View>

              <Sparkles size={20} color={GOLD_LIGHT} />

            </View>

            {/* =====================================
                QUICK ACCESS
            ===================================== */}

          

            {/* =====================================
                FOOTER
            ===================================== */}

           

          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// --------------------------------------------------
// PROFESSIONAL STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.76)",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
  },

  sidebar: {
    width: "90%",
    maxWidth: 390,
    height: "100%",
    backgroundColor: BACKGROUND,
    borderRightWidth: 1,
    borderRightColor: "rgba(233,185,73,0.22)",
    paddingTop: 42,
    overflow: "hidden",
  },

  // HEADER

  header: {
    paddingHorizontal: 17,
    paddingTop: 5,
    paddingBottom: 16,
    backgroundColor: "#0A111B",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    zIndex: 10,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  brandIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(233,185,73,0.12)",
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.32)",
  },

  brandContent: {
    flex: 1,
  },

  brandText: {
    color: WHITE,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.8,
  },

  brandGold: {
    color: GOLD,
  },

  brandTagline: {
    color: GOLD,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 3,
  },

  closeButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: SURFACE_LIGHT,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },

  // TOP CONTROLS

  topControls: {
    flexDirection: "row",
    gap: 9,
    marginTop: 16,
  },

  locationContainer: {
    flex: 1,
    zIndex: 20,
  },

  locationButton: {
    height: 57,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 9,
    borderRadius: 13,
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
  },

  locationIcon: {
    width: 31,
    height: 31,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(233,185,73,0.10)",
  },

  locationContent: {
    flex: 1,
  },

  controlLabel: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 4,
  },

  locationName: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "700",
  },

  locationDropdown: {
    position: "absolute",
    top: 62,
    left: 0,
    right: 0,
    backgroundColor: "#182332",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.30)",
    paddingHorizontal: 10,
    elevation: 15,
  },

  locationOption: {
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  locationOptionText: {
    color: WHITE,
    fontSize: 10,
    flex: 1,
  },

  languageBox: {
    width: 103,
    height: 57,
    borderRadius: 13,
    paddingHorizontal: 9,
    justifyContent: "center",
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
  },

  languageRow: {
    flexDirection: "row",
    gap: 5,
    marginTop: 4,
  },

  languageButton: {
    width: 32,
    height: 21,
    borderRadius: 6,
    backgroundColor: SURFACE_LIGHT,
    alignItems: "center",
    justifyContent: "center",
  },

  languageActive: {
    backgroundColor: GOLD,
  },

  languageText: {
    color: "#C4CEDA",
    fontSize: 9,
    fontWeight: "800",
  },

  languageTextActive: {
    color: "#17120A",
  },

  // SCROLL

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 35,
  },

  // WELCOME

  welcomeCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    minHeight: 75,
    padding: 12,
    borderRadius: 15,
    backgroundColor: "#111B28",
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.20)",
    marginBottom: 15,
  },

  userAvatar: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(233,185,73,0.12)",
  },

  welcomeContent: {
    flex: 1,
  },

  welcomeTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  welcomeTitle: {
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
  },

  welcomeSubtitle: {
    color: MUTED,
    fontSize: 9,
    marginTop: 5,
  },

  // HOME

  homeCard: {
    height: 53,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 11,
    borderRadius: 13,
    backgroundColor: "rgba(233,185,73,0.10)",
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.28)",
  },

  homeIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(233,185,73,0.13)",
  },

  homeText: {
    flex: 1,
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
  },

  // SECTION HEADINGS

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 22,
    marginBottom: 11,
  },

  sectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
  },

  sectionTitle: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: BORDER,
  },

  // SERVICES

  serviceList: {
    gap: 7,
  },

  serviceCard: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 13,
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
  },

  serviceIcon: {
    width: 41,
    height: 41,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(233,185,73,0.09)",
  },

  activeIcon: {
    backgroundColor: "rgba(233,185,73,0.20)",
  },

  serviceContent: {
    flex: 1,
  },

  serviceTitle: {
    color: WHITE,
    fontSize: 11,
    fontWeight: "800",
  },

  serviceSubtitle: {
    color: MUTED,
    fontSize: 9,
    marginTop: 4,
  },

  activeCard: {
    borderColor: "rgba(233,185,73,0.55)",
    backgroundColor: "rgba(233,185,73,0.09)",
  },

  activeText: {
    color: GOLD_LIGHT,
  },

  // PROMO

  promoCard: {
    minHeight: 79,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 16,
    padding: 13,
    borderRadius: 15,
    backgroundColor: "#211B0F",
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.35)",
  },

  promoCrown: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },

  promoContent: {
    flex: 1,
  },

  promoTitle: {
    color: GOLD_LIGHT,
    fontSize: 12,
    fontWeight: "900",
  },

  promoSubtitle: {
    color: "#C6BCA7",
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
  },

  // QUICK ACCESS

  quickCard: {
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    padding: 9,
  },

  quickGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  quickItem: {
    flex: 1,
    minHeight: 76,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 11,
  },

  quickActive: {
    backgroundColor: "rgba(233,185,73,0.09)",
  },

  quickIcon: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SURFACE_LIGHT,
    marginBottom: 7,
  },

  quickText: {
    color: "#CFD6E0",
    fontSize: 9,
    fontWeight: "700",
  },

  // INFORMATION

  informationCard: {
    backgroundColor: SURFACE,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },

  informationItem: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 4,
    borderRadius: 8,
  },

  informationBorder: {
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  informationActive: {
    backgroundColor: "rgba(233,185,73,0.07)",
  },

  informationIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#192433",
  },

  informationText: {
    flex: 1,
    color: "#D5DCE6",
    fontSize: 10,
    fontWeight: "700",
  },

  // FOOTER

  footer: {
    alignItems: "center",
    marginTop: 22,
    paddingTop: 19,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(233,185,73,0.24)",
  },

  footerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  footerLogo: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(233,185,73,0.12)",
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.20)",
  },

  footerBrand: {
    color: WHITE,
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  footerTagline: {
    color: GOLD,
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginTop: 3,
  },

  footerDescription: {
    color: MUTED,
    fontSize: 9,
    marginTop: 10,
    textAlign: "center",
  },

  followTitle: {
    color: "#AAB5C3",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 18,
    marginBottom: 10,
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 11,
  },

  socialButton: {
    width: 37,
    height: 37,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: "rgba(233,185,73,0.25)",
  },

  footerDivider: {
    width: "100%",
    height: 1,
    backgroundColor: BORDER,
    marginTop: 17,
    marginBottom: 12,
  },

  copyright: {
    color: "#A1ADBB",
    fontSize: 9,
    textAlign: "center",
  },

  footerVersion: {
    color: "#687587",
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginTop: 7,
    textAlign: "center",
  },
});
