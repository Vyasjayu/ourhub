
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock,
  Flame,
  HandHeart,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react-native";

import Header from "@/components/religious/Header";
import HeroBanner from "@/components/religious/HeroBanner";
import SearchBar from "@/components/religious/SearchBar";
import QuickActions from "@/components/religious/QuickActions";
import TrendingPoojas from "@/components/religious/TrendingPoojas";
import PopularServices from "@/components/religious/PopularServices";
import ReligiousExperts from "@/components/religious/ReligiousExperts";
import Reviews from "@/components/religious/Reviews";
import FAQ from "@/components/religious/FAQ";
import HelpSection from "@/components/religious/HelpSection";
import WhyChooseUs from "@/components/religious/WhyChooseUs";
import Footer from "@/components/Footer";

const BG = "#071321";
const CARD = "#0D1B2A";
const GOLD = "#E7B94F";
const MUTED = "#94A3B8";
const WHITE = "#FFFFFF";

const festivals = [
  {
    name: "Diwali",
    hindi: "दीपावली",
    date: "Festival calendar",
    hindiDate: "पंचांग में तिथि देखें",
    icon: "diwali",
  },
  {
    name: "Ekadashi",
    hindi: "एकादशी",
    date: "Check festival dates",
    hindiDate: "पंचांग में तिथि देखें",
    icon: "ekadashi",
  },
  {
    name: "Purnima",
    hindi: "पूर्णिमा",
    date: "Check festival dates",
    hindiDate: "पंचांग में तिथि देखें",
    icon: "purnima",
  },
];

const services = [
  {
    name: "Pandit Booking",
    hindi: "पंडित बुक करें",
    icon: HandHeart,
    route: "/pooja",
  },
  {
    name: "Online Pooja",
    hindi: "ऑनलाइन पूजा",
    icon: Sparkles,
    route: "/pooja",
  },
  {
    name: "Astrology",
    hindi: "ज्योतिष",
    icon: Star,
    route: "/religious/astrology",
  },
  {
    name: "Vastu Consultation",
    hindi: "वास्तु परामर्श",
    icon: ShieldCheck,
    route: "/vastu",
  },
];

const experts = [
  {
    name: "Pandit Booking",
    hindi: "पंडित बुकिंग",
    detail: "Find a religious service",
    hindiDetail: "अपनी पूजा के लिए पंडित खोजें",
    icon: HandHeart,
  },
  {
    name: "Online Consultation",
    hindi: "ऑनलाइन परामर्श",
    detail: "Connect from anywhere",
    hindiDetail: "कहीं से भी परामर्श लें",
    icon: Users,
  },
];

const reviews = [
  {
    name: "Rahul Sharma",
    city: "Indore",
    text: "The booking process was easy and the service was well organised.",
  },
  {
    name: "Priya Verma",
    city: "Bhopal",
    text: "A convenient way to find religious services for our family.",
  },
  {
    name: "Amit Patel",
    city: "Ujjain",
    text: "Helpful service and a simple booking experience.",
  },
];

const faqs = [
  {
    question: "How can I book a Pandit?",
    hindiQuestion: "पंडित कैसे बुक करें?",
    answer:
      "Choose a pooja or religious service and follow the booking instructions.",
    hindiAnswer:
      "अपनी पसंद की पूजा या धार्मिक सेवा चुनें और बुकिंग के निर्देशों का पालन करें।",
  },
  {
    question: "Can I request a pooja price?",
    hindiQuestion: "क्या पूजा की कीमत पूछ सकते हैं?",
    answer:
      "Open the relevant service to check available pricing or request a quote.",
    hindiAnswer:
      "संबंधित सेवा खोलकर उपलब्ध कीमत देखें या कीमत के लिए अनुरोध करें।",
  },
  {
    question: "Are online services available?",
    hindiQuestion: "क्या ऑनलाइन सेवाएँ उपलब्ध हैं?",
    answer:
      "Online consultation availability depends on the selected service.",
    hindiAnswer:
      "ऑनलाइन परामर्श की उपलब्धता चुनी गई सेवा पर निर्भर करती है।",
  },
];

function SectionTitle({
  title,
  subtitle,
  onMore,
  moreLabel,
}: {
  title: string;
  subtitle?: string;
  onMore?: () => void;
  moreLabel?: string;
}) {
  return (
    <View style={styles.sectionTitleRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {!!subtitle && (
          <Text style={styles.sectionSubtitle}>{subtitle}</Text>
        )}
      </View>

      {!!onMore && (
        <TouchableOpacity
          onPress={onMore}
          style={styles.viewAll}
          activeOpacity={0.75}
        >
          <Text style={styles.viewAllText}>
            {moreLabel || "View all"}
          </Text>
          <ChevronRight size={15} color={GOLD} />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function ReligiousPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [location, setLocation] = useState("Indore");
  const [search, setSearch] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const isHindi = language === "hi";

  const openRoute = (path: string) => {
    router.push(path as any);
  };

  const chooseLocation = () => {
    Alert.alert(
      isHindi ? "अपना शहर चुनें" : "Select your city",
      isHindi ? "सेवा का स्थान चुनें" : "Choose a service location",
      [
        { text: "Ujjain", onPress: () => setLocation("Ujjain") },
        { text: "Indore", onPress: () => setLocation("Indore") },
        { text: "Ratlam", onPress: () => setLocation("Ratlam") },
        {
          text: isHindi ? "रद्द करें" : "Cancel",
          style: "cancel",
        },
      ]
    );
  };

  const query = search.trim().toLowerCase();

  const filteredServices = services.filter((item) => {
    return (
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.hindi.includes(search.trim())
    );
  });

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View pointerEvents="none" style={styles.glowTop} />
        <View pointerEvents="none" style={styles.glowMiddle} />

        {/* Header */}
        <View style={styles.headerWrap}>
          <Header />
        </View>

        {/* Location and language */}
        <View style={styles.locationLanguageRow}>
          <TouchableOpacity
            style={styles.locationButton}
            onPress={chooseLocation}
            activeOpacity={0.8}
          >
            <View style={styles.locationIcon}>
              <Users size={15} color={GOLD} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.locationLabel}>
                {isHindi ? "आपका शहर" : "YOUR LOCATION"}
              </Text>
              <Text style={styles.locationText}>{location}</Text>
            </View>
            <ChevronDown size={15} color={MUTED} />
          </TouchableOpacity>

          <View style={styles.languageSwitch}>
            <TouchableOpacity
              onPress={() => setLanguage("en")}
              style={[
                styles.languageOption,
                !isHindi && styles.languageActive,
              ]}
            >
              <Text
                style={[
                  styles.languageText,
                  !isHindi && styles.languageTextActive,
                ]}
              >
                EN
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setLanguage("hi")}
              style={[
                styles.languageOption,
                isHindi && styles.languageActive,
              ]}
            >
              <Text
                style={[
                  styles.languageText,
                  isHindi && styles.languageTextActive,
                ]}
              >
                हिन्दी
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero */}
        <HeroBanner />

        {/* Search */}
        <View style={styles.searchWrap}>
          <SearchBar value={search} onChange={setSearch} />
        </View>

        {/* Quick actions */}
       <QuickActions language={language} />

        {/* Offer */}
        <View style={styles.offerCard}>
          <View style={styles.offerIcon}>
            <Flame size={24} color={GOLD} />
          </View>

          <View style={styles.offerCopy}>
            <Text style={styles.offerEyebrow}>
              {isHindi ? "विशेष सुविधा" : "SPECIAL SERVICE"}
            </Text>
            <Text style={styles.offerTitle}>
              {isHindi ? "अपनी अगली पूजा की योजना बनाएँ" : "Plan Your Next Pooja"}
            </Text>
            <Text style={styles.offerSubtitle}>
              {isHindi
                ? "सेवाएँ देखें और कीमत के लिए अनुरोध करें"
                : "Explore services and request pricing"}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.offerArrow}
            onPress={() => openRoute("/pooja")}
            activeOpacity={0.8}
          >
            <ChevronRight size={20} color={BG} />
          </TouchableOpacity>
        </View>

        {/* Trending Poojas */}
        <TrendingPoojas language={language} />

        {/* Upcoming Festivals */}
       <View style={styles.section}>
  {/* Section Header */}
  <View style={styles.festivalHeader}>
    <View style={{ flex: 1 }}>
      <View style={styles.festivalTitleRow}>
        <View style={styles.festivalTitleAccent} />
        <Text style={styles.festivalEyebrow}>
          {isHindi ? "पंचांग और पर्व" : "FESTIVAL CALENDAR"}
        </Text>
      </View>

      <Text style={styles.festivalSectionTitle}>
        {isHindi ? "आने वाले त्योहार" : "Upcoming Festivals"}
      </Text>

      <Text style={styles.festivalSectionSubtitle}>
        {isHindi
          ? "खास दिनों को पहले से जानें"
          : "Celebrate every special occasion"}
      </Text>
    </View>

    <View style={styles.calendarBadge}>
      <CalendarDays size={23} color={GOLD} strokeWidth={1.8} />
      <View style={styles.calendarBadgeDot} />
    </View>
  </View>

  {/* Festival Cards */}
  <View style={styles.festivalList}>
    {festivals.map((festival, index) => (
      <View
        key={festival.name}
        style={styles.festivalCard}
      >
        {/* Gold accent */}
        <View style={styles.festivalAccent} />

        {/* Festival icon */}
        <View style={styles.festivalIcon}>
          <CalendarDays size={21} color={GOLD} strokeWidth={1.8} />
        </View>

        {/* Festival details */}
        <View style={styles.festivalInfo}>
          <Text style={styles.festivalName} numberOfLines={2}>
            {isHindi ? festival.hindi : festival.name}
          </Text>

          <View style={styles.festivalDateRow}>
            <View style={styles.dateDot} />
            <Text style={styles.festivalDate} numberOfLines={2}>
              {isHindi ? festival.hindiDate : festival.date}
            </Text>
          </View>
        </View>

        {/* Decorative index */}
        <View style={styles.festivalIndex}>
          <Text style={styles.festivalIndexText}>
            {String(index + 1).padStart(2, "0")}
          </Text>
          <ChevronRight size={16} color={GOLD} />
        </View>
      </View>
    ))}
  </View>

  {/* Bottom note */}
  <View style={styles.festivalFooter}>
    <Sparkles size={15} color={GOLD} />
    <Text style={styles.festivalFooterText}>
      {isHindi
        ? "हर पर्व में छिपी है एक खास परंपरा"
        : "Every festival carries a special tradition"}
    </Text>
  </View>
</View>


        {/* Popular Services */}
        <PopularServices language={language} />

        {/* Religious experts */}
       {/* <ReligiousExperts language={language} /> */}

        {/* Reviews */}
       <Reviews language={language} />

        {/* FAQ */}
       <FAQ language={language} />

        {/* Help */}
        <HelpSection language={language} />

        {/* Why OurHub */}
        <WhyChooseUs language={language} />

        {/* Footer */}
        <Footer language={language} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/" as any)}
        >
          <Sparkles size={20} color={MUTED} />
          <Text style={styles.navText}>
            {isHindi ? "होम" : "Home"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => openRoute("/religious")}
        >
          <HandHeart size={20} color={GOLD} />
          <Text style={[styles.navText, { color: GOLD }]}>
            {isHindi ? "धार्मिक" : "Religious"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => openRoute("/bookings")}
        >
          <CalendarDays size={20} color={MUTED} />
          <Text style={styles.navText}>
            {isHindi ? "बुकिंग" : "Bookings"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => openRoute("/profile")}
        >
          <Users size={20} color={MUTED} />
          <Text style={styles.navText}>
            {isHindi ? "प्रोफाइल" : "Profile"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  glowTop: {
    position: "absolute",
    top: -100,
    left: -100,
    width: 280,
    height: 280,
    borderRadius: 150,
    backgroundColor: "rgba(231,185,79,0.06)",
  },
  glowMiddle: {
    position: "absolute",
    top: 700,
    right: -120,
    width: 260,
    height: 260,
    borderRadius: 150,
    backgroundColor: "rgba(249,115,22,0.035)",
  },
  headerWrap: {
    paddingBottom: 4,
  },
  locationLanguageRow: {
    paddingHorizontal: 16,
    paddingTop: 10,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  locationButton: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    backgroundColor: CARD,
  },
  locationIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.10)",
  },
  locationLabel: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },
  locationText: {
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2,
  },
  languageSwitch: {
    flexDirection: "row",
    padding: 3,
    borderRadius: 12,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  languageOption: {
    paddingHorizontal: 9,
    paddingVertical: 9,
    borderRadius: 9,
  },
  languageActive: {
    backgroundColor: "rgba(231,185,79,0.15)",
  },
  languageText: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "700",
  },
  languageTextActive: {
    color: GOLD,
  },
  searchWrap: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  section: {
    marginTop: 29,
  },
  sectionTitleRow: {
    paddingHorizontal: 17,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  viewAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingVertical: 7,
  },
  viewAllText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "700",
  },
  offerCard: {
    marginHorizontal: 16,
    marginTop: 27,
    padding: 14,
    borderRadius: 19,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    borderWidth: 1,
    borderColor: "rgba(231,185,79,0.25)",
    backgroundColor: "#172334",
  },
  offerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.12)",
  },
  offerCopy: {
    flex: 1,
  },
  offerEyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  offerTitle: {
    color: WHITE,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 4,
  },
  offerSubtitle: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },
  offerArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },
  festivalHeader: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 20,
  gap: 12,
},

festivalTitleRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 7,
  marginBottom: 7,
},

festivalTitleAccent: {
  width: 19,
  height: 2,
  borderRadius: 2,
  backgroundColor: GOLD,
},

festivalEyebrow: {
  color: GOLD,
  fontSize: 10,
  fontWeight: "800",
  letterSpacing: 1.6,
},

festivalSectionTitle: {
  color: "#F8FAFC",
  fontSize: 23,
  fontWeight: "800",
  letterSpacing: -0.5,
},

festivalSectionSubtitle: {
  color: "#8995A7",
  fontSize: 12,
  lineHeight: 18,
  marginTop: 5,
},

calendarBadge: {
  width: 52,
  height: 52,
  borderRadius: 17,
  backgroundColor: "#171B20",
  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.28)",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
},

calendarBadgeDot: {
  position: "absolute",
  width: 7,
  height: 7,
  borderRadius: 4,
  backgroundColor: GOLD,
  top: 9,
  right: 9,
},

festivalList: {
  gap: 11,
},

festivalCard: {
  minHeight: 88,
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#0D1725",
  borderWidth: 1,
  borderColor: "#1D2A3A",
  borderRadius: 18,
  paddingVertical: 14,
  paddingHorizontal: 13,
  gap: 12,
  overflow: "hidden",
},

festivalAccent: {
  position: "absolute",
  left: 0,
  top: 17,
  bottom: 17,
  width: 3,
  borderTopRightRadius: 4,
  borderBottomRightRadius: 4,
  backgroundColor: GOLD,
},

festivalIcon: {
  width: 46,
  height: 46,
  borderRadius: 15,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgba(212,175,55,0.09)",
  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.17)",
},

festivalInfo: {
  flex: 1,
  justifyContent: "center",
  gap: 8,
},

festivalName: {
  color: "#F1F5F9",
  fontSize: 14,
  lineHeight: 20,
  fontWeight: "700",
},

festivalDateRow: {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 7,
},

dateDot: {
  width: 6,
  height: 6,
  borderRadius: 3,
  backgroundColor: GOLD,
  marginTop: 5,
},

festivalDate: {
  flex: 1,
  color: "#9AA7B8",
  fontSize: 11,
  lineHeight: 16,
},

festivalIndex: {
  alignItems: "center",
  justifyContent: "center",
  gap: 4,
  paddingLeft: 3,
},

festivalIndexText: {
  color: "#687589",
  fontSize: 10,
  fontWeight: "800",
  letterSpacing: 0.5,
},

festivalFooter: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  marginTop: 16,
  paddingTop: 13,
  borderTopWidth: 1,
  borderTopColor: "#1B2736",
},

festivalFooterText: {
  color: "#8D99A9",
  fontSize: 11,
  fontWeight: "500",
},
  festivalArrow: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.08)",
    marginLeft: 8,
  },
  servicesGrid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  serviceCard: {
    width: "48%",
    flexGrow: 1,
    minHeight: 106,
    padding: 13,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: CARD,
  },
  serviceIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.09)",
  },
  serviceName: {
    color: WHITE,
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 17,
    marginTop: 10,
    paddingRight: 12,
  },
  serviceArrow: {
    position: "absolute",
    right: 9,
    bottom: 11,
  },
  emptyText: {
    color: MUTED,
    paddingHorizontal: 17,
    fontSize: 12,
  },
  expertCard: {
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: CARD,
  },
  expertIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.10)",
  },
  expertName: {
    color: WHITE,
    fontSize: 13,
    fontWeight: "800",
  },
  expertDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  horizontalList: {
    paddingHorizontal: 16,
    gap: 12,
    paddingBottom: 5,
  },
  reviewCard: {
    width: 260,
    minHeight: 175,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: CARD,
  },
  starsRow: {
    flexDirection: "row",
    gap: 3,
  },
  reviewText: {
    color: "#D5DCE5",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 13,
    flex: 1,
  },
  reviewName: {
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 13,
  },
  reviewCity: {
    color: MUTED,
    fontSize: 10,
    marginTop: 3,
  },
  faqCard: {
    marginHorizontal: 16,
    marginBottom: 9,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: CARD,
  },
  faqQuestionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  faqQuestion: {
    flex: 1,
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 19,
  },
  faqAnswer: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 11,
  },
  helpCard: {
    marginHorizontal: 16,
    marginTop: 29,
    padding: 20,
    borderRadius: 21,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(231,185,79,0.18)",
    backgroundColor: CARD,
  },
  helpIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.10)",
  },
  helpTitle: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 12,
  },
  helpText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 6,
  },
  outlineButton: {
    marginTop: 15,
    paddingHorizontal: 17,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(231,185,79,0.4)",
  },
  outlineButtonText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: "800",
  },
  whyCard: {
    marginHorizontal: 16,
    marginTop: 20,
    padding: 20,
    borderRadius: 21,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "#0B1928",
  },
  whyIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(231,185,79,0.10)",
  },
  whyTitle: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 12,
  },
  whyText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 7,
  },
  trustRow: {
    marginTop: 17,
    flexDirection: "row",
    justifyContent: "center",
    gap: 23,
  },
  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  trustText: {
    color: "#D8DEE7",
    fontSize: 10,
    fontWeight: "700",
  },
  footer: {
    alignItems: "center",
    paddingTop: 29,
    paddingBottom: 8,
  },
  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  footerBrandText: {
    color: GOLD,
    fontSize: 14,
    fontWeight: "900",
  },
  footerTagline: {
    color: MUTED,
    fontSize: 10,
    marginTop: 7,
  },
  footerCopyright: {
    color: "#657386",
    fontSize: 9,
    marginTop: 12,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 72,
    paddingTop: 10,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "#081522",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  navItem: {
    minWidth: 62,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  navText: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "700",
  },
});
