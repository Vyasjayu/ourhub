import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  Wallet,
  X,
} from "lucide-react-native";
import { router } from "expo-router";

import Footer from "@/components/Footer";
import Header from "@/components/pooja/Header";
import HelpCard from "@/components/pooja/HelpCard";
import HeroSlider from "@/components/pooja/HeroSlider";
import PopularPooja from "@/components/pooja/PopularPooja";
import SearchBar from "@/components/pooja/SearchBar";
import TrendingSection from "@/components/pooja/TrendingSection";
import WhyChooseUs from "@/components/pooja/WhyChooseUs";
import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// THEME - WHITE & PREMIUM GOLD
// --------------------------------------------------

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const GOLD = "#C28B2C";
const MUTED = "#64748B";
const BORDER = "#E5E7EB";
const DARK = "#172B45";
const LIGHT_BG = "#F8FAFC";

type PoojaType = "online" | "offline";

type PoojaItem = {
  id: string;
  name: string;
  hindi: string;
  icon: string;
  type: PoojaType;
};

// --------------------------------------------------
// ALL 50 POOJAS
// --------------------------------------------------

const ALL_POOJAS: PoojaItem[] = [
  { id: "ganesh-pooja", name: "Ganesh Pooja", hindi: "गणेश पूजा", icon: "🙏", type: "online" },
  { id: "lakshmi-pooja", name: "Lakshmi Pooja", hindi: "लक्ष्मी पूजा", icon: "🪔", type: "offline" },
  { id: "saraswati-pooja", name: "Saraswati Pooja", hindi: "सरस्वती पूजा", icon: "📚", type: "offline" },
  { id: "shiv-pooja", name: "Shiv Pooja", hindi: "शिव पूजा", icon: "🔱", type: "online" },
  { id: "rudrabhishek", name: "Rudrabhishek", hindi: "रुद्राभिषेक", icon: "🔱", type: "online" },
  { id: "mahamrityunjaya-jaap", name: "Mahamrityunjaya Jaap", hindi: "महामृत्युंजय जाप", icon: "📿", type: "online" },
  { id: "hanuman-pooja", name: "Hanuman Pooja", hindi: "हनुमान पूजा", icon: "🚩", type: "offline" },
  { id: "sunderkand", name: "Sunderkand Path", hindi: "सुंदरकांड पाठ", icon: "📖", type: "offline" },
  { id: "durga-pooja", name: "Durga Pooja", hindi: "दुर्गा पूजा", icon: "🌺", type: "offline" },
  { id: "navratri-pooja", name: "Navratri Pooja", hindi: "नवरात्रि पूजा", icon: "🌸", type: "offline" },
  { id: "satyanarayan-pooja", name: "Satyanarayan Pooja", hindi: "सत्यनारायण पूजा", icon: "📿", type: "online" },
  { id: "satyanarayan-katha", name: "Satyanarayan Katha", hindi: "सत्यनारायण कथा", icon: "📖", type: "offline" },
  { id: "griha-pravesh", name: "Griha Pravesh", hindi: "गृह प्रवेश", icon: "🏡", type: "offline" },
  { id: "vastu-pooja", name: "Vastu Pooja", hindi: "वास्तु पूजा", icon: "🏠", type: "offline" },
  { id: "vastu-shanti", name: "Vastu Shanti", hindi: "वास्तु शांति", icon: "🏡", type: "offline" },
  { id: "navgraha-pooja", name: "Navgraha Pooja", hindi: "नवग्रह पूजा", icon: "☀️", type: "online" },
  { id: "navgraha-shanti", name: "Navgraha Shanti", hindi: "नवग्रह शांति", icon: "🌞", type: "offline" },
  { id: "mangal-dosh", name: "Mangal Dosh Pooja", hindi: "मंगल दोष पूजा", icon: "🔴", type: "online" },
  { id: "kaal-sarp-dosh", name: "Kaal Sarp Dosh Pooja", hindi: "काल सर्प दोष पूजा", icon: "🐍", type: "offline" },
  { id: "pitru-dosh", name: "Pitru Dosh Pooja", hindi: "पितृ दोष पूजा", icon: "🪔", type: "offline" },
  { id: "shani-pooja", name: "Shani Pooja", hindi: "शनि पूजा", icon: "🪐", type: "online" },
  { id: "shani-shanti", name: "Shani Shanti Pooja", hindi: "शनि शांति पूजा", icon: "🪔", type: "offline" },
  { id: "surya-pooja", name: "Surya Pooja", hindi: "सूर्य पूजा", icon: "☀️", type: "online" },
  { id: "chandra-pooja", name: "Chandra Pooja", hindi: "चंद्र पूजा", icon: "🌙", type: "online" },
  { id: "mangal-pooja", name: "Mangal Pooja", hindi: "मंगल पूजा", icon: "🔴", type: "offline" },
  { id: "budh-pooja", name: "Budh Pooja", hindi: "बुध पूजा", icon: "🌿", type: "online" },
  { id: "guru-pooja", name: "Guru Pooja", hindi: "गुरु पूजा", icon: "🟡", type: "online" },
  { id: "shukra-pooja", name: "Shukra Pooja", hindi: "शुक्र पूजा", icon: "✨", type: "online" },
  { id: "ketu-pooja", name: "Ketu Pooja", hindi: "केतु पूजा", icon: "🌑", type: "online" },
  { id: "rahu-pooja", name: "Rahu Pooja", hindi: "राहु पूजा", icon: "🌑", type: "online" },
  { id: "ekadashi-pooja", name: "Ekadashi Pooja", hindi: "एकादशी पूजा", icon: "🌿", type: "online" },
  { id: "shivratri-pooja", name: "Mahashivratri Pooja", hindi: "महाशिवरात्रि पूजा", icon: "🔱", type: "offline" },
  { id: "janmashtami-pooja", name: "Janmashtami Pooja", hindi: "जन्माष्टमी पूजा", icon: "🦚", type: "offline" },
  { id: "ram-navami", name: "Ram Navami Pooja", hindi: "राम नवमी पूजा", icon: "🏹", type: "offline" },
  { id: "krishna-pooja", name: "Krishna Pooja", hindi: "कृष्ण पूजा", icon: "🦚", type: "online" },
  { id: "radha-krishna", name: "Radha Krishna Pooja", hindi: "राधा कृष्ण पूजा", icon: "💐", type: "offline" },
  { id: "santoshi-mata", name: "Santoshi Mata Pooja", hindi: "संतोषी माता पूजा", icon: "🌺", type: "offline" },
  { id: "gayatri-mantra", name: "Gayatri Mantra Jaap", hindi: "गायत्री मंत्र जाप", icon: "📿", type: "online" },
  { id: "vishnu-pooja", name: "Vishnu Pooja", hindi: "विष्णु पूजा", icon: "🪷", type: "online" },
  { id: "narayan-pooja", name: "Narayan Pooja", hindi: "नारायण पूजा", icon: "🪷", type: "offline" },
  { id: "lakshmi-narayan", name: "Lakshmi Narayan Pooja", hindi: "लक्ष्मी नारायण पूजा", icon: "🪔", type: "offline" },
  { id: "kubera-pooja", name: "Kuber Pooja", hindi: "कुबेर पूजा", icon: "💰", type: "online" },
  { id: "dhanvantari-pooja", name: "Dhanvantari Pooja", hindi: "धन्वंतरि पूजा", icon: "🌿", type: "online" },
  { id: "annapurna-pooja", name: "Annapurna Pooja", hindi: "अन्नपूर्णा पूजा", icon: "🌾", type: "offline" },
  { id: "kalabhairav-pooja", name: "Kal Bhairav Pooja", hindi: "काल भैरव पूजा", icon: "🔱", type: "offline" },
  { id: "batuk-bhairav", name: "Batuk Bhairav Pooja", hindi: "बटुक भैरव पूजा", icon: "🔱", type: "online" },
  { id: "kaamakhya-pooja", name: "Kaamakhya Pooja", hindi: "कामाख्या पूजा", icon: "🌺", type: "online" },
  { id: "lakshmi-havan", name: "Lakshmi Havan", hindi: "लक्ष्मी हवन", icon: "🔥", type: "offline" },
  { id: "navgraha-havan", name: "Navgraha Havan", hindi: "नवग्रह हवन", icon: "🔥", type: "offline" },
  { id: "maha-havan", name: "Maha Havan", hindi: "महाहवन", icon: "🔥", type: "offline" },
];

const BOOKING_ROUTE = "/pooja/booking" as const;

// --------------------------------------------------
// HOW IT WORKS
// --------------------------------------------------

const HOW_STEPS = [
  {
    icon: "search",
    number: "01",
    title: "Choose Your Pooja",
    hindi: "अपनी पूजा चुनें",
    description: "Explore 50 pooja services and select the ritual you need.",
    hindiDescription: "50 पूजा सेवाओं में से अपनी आवश्यकता के अनुसार पूजा चुनें।",
  },
  {
    icon: "calendar",
    number: "02",
    title: "Share Your Details",
    hindi: "बुकिंग की जानकारी दें",
    description: "Choose online or home service, date, time and location.",
    hindiDescription: "ऑनलाइन या घर पर पूजा, तारीख, समय और स्थान चुनें।",
  },
  {
    icon: "pandit",
    number: "03",
    title: "Confirm With OurHub",
    hindi: "OurHub से पुष्टि करें",
    description: "Submit your request and coordinate the details with our team.",
    hindiDescription: "अपनी रिक्वेस्ट भेजें और टीम के साथ जानकारी तय करें।",
  },
  {
    icon: "pooja",
    number: "04",
    title: "Complete Your Pooja",
    hindi: "पूजा संपन्न करें",
    description: "Join online or welcome the pandit at your chosen location.",
    hindiDescription: "ऑनलाइन पूजा में जुड़ें या अपने स्थान पर पंडित बुलाएँ।",
  },
];

// --------------------------------------------------
// FAQ
// --------------------------------------------------

const FAQS = [
  {
    question: "Can I book a pooja online?",
    hindiQuestion: "क्या मैं ऑनलाइन पूजा बुक कर सकता हूँ?",
    answer: "Yes. Select an online-enabled pooja and choose the online option on the booking page.",
    hindiAnswer: "हाँ। ऑनलाइन उपलब्ध पूजा चुनें और बुकिंग पेज पर ऑनलाइन विकल्प चुनें।",
  },
  {
    question: "Can I book a pandit at my home?",
    hindiQuestion: "क्या घर पर पंडित बुक कर सकते हैं?",
    answer: "Yes. Choose the home or offline option and provide your location and preferred date.",
    hindiAnswer: "हाँ। घर पर पूजा का विकल्प चुनें और अपना स्थान व पसंदीदा तारीख भरें।",
  },
  {
    question: "How will my booking be confirmed?",
    hindiQuestion: "मेरी बुकिंग की पुष्टि कैसे होगी?",
    answer: "After submitting the request, follow the WhatsApp instructions to coordinate your booking. A request submission alone is not a confirmed appointment.",
    hindiAnswer: "रिक्वेस्ट भेजने के बाद WhatsApp पर बुकिंग की जानकारी तय करें। रिक्वेस्ट भेजना अपने आप में कन्फर्म बुकिंग नहीं है।",
  },
  {
    question: "What is the pooja price?",
    hindiQuestion: "पूजा का मूल्य कितना है?",
    answer: "Pricing can depend on the ritual, location, samagri and requirements. Confirm the final details before proceeding with payment.",
    hindiAnswer: "मूल्य पूजा, स्थान, सामग्री और आवश्यकताओं के अनुसार बदल सकता है। भुगतान से पहले अंतिम जानकारी की पुष्टि करें।",
  },
];

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function PoojaScreen() {
  const { language } = useLanguage();

  const [searchQuery, setSearchQuery] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<PoojaType | "all">("all");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const hi = language === "hi";

  const t = {
    title: hi ? "पूजा सेवाएँ" : "Pooja Services",
    subtitle: hi
      ? "हर शुभ अवसर के लिए सही पूजा"
      : "The right pooja for every auspicious occasion",
    verified: hi ? "सत्यापित" : "Verified",
    trusted: hi ? "विश्वसनीय" : "Trusted",
    rated: hi ? "बेहतरीन अनुभव" : "Quality Focused",
    choose: hi ? "अपनी पूजा चुनें" : "Choose Your Pooja",
    online: hi ? "ऑनलाइन पूजा" : "Online Pooja",
    offline: hi ? "घर पर पूजा" : "Pooja at Home",
    onlineDesc: hi ? "घर बैठे पूजा में शामिल हों" : "Join sacred rituals from anywhere",
    offlineDesc: hi ? "अपने स्थान पर पंडित बुलाएँ" : "Request a pandit at your location",
    search: hi ? "पूजा का नाम खोजें..." : "Search pooja services...",
    all: hi ? "सभी 50 पूजाएँ" : "All 50 Poojas",
    onlineShort: hi ? "ऑनलाइन" : "Online",
    offlineShort: hi ? "घर पर" : "At Home",
    noResults: hi ? "कोई पूजा नहीं मिली" : "No pooja found",
    tryAgain: hi ? "दूसरे नाम से खोजकर देखें।" : "Try another pooja name.",
    clear: hi ? "खोज हटाएँ" : "Clear Search",
    bookNow: hi ? "बुक करें" : "Book Now",
    directBooking: hi
      ? "पूजा चुनें और बुकिंग की जानकारी भरें"
      : "Choose a ritual and submit your booking request",
    brand: "OURHUB POOJA",
    tagline: hi ? "पवित्र पल। विश्वसनीय सेवाएँ।" : "Sacred moments. Trusted services.",
    howTitle: hi ? "बुकिंग कैसे काम करती है?" : "How It Works",
    howSubtitle: hi
      ? "सिर्फ चार आसान स्टेप्स में पूजा की रिक्वेस्ट भेजें।"
      : "Plan your sacred ritual in four simple steps.",
    optionsTitle: hi ? "अपनी सुविधा चुनें" : "Choose Your Experience",
    optionsSubtitle: hi
      ? "आप ऑनलाइन या अपने स्थान पर पूजा की रिक्वेस्ट कर सकते हैं।"
      : "Request an online ritual or a pandit at your location.",
    faqTitle: hi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions",
    faqSubtitle: hi ? "बुकिंग से जुड़ी जरूरी जानकारी" : "Helpful answers before you book",
    explore: hi ? "सभी पूजा देखें" : "Explore All Poojas",
  };

  const filteredPoojas = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ALL_POOJAS.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.hindi.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);

      const matchesType =
        selectedType === "all" || item.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  const openAllPoojas = () => {
    setSelectedType("all");
    setSearchQuery("");
    setSheetOpen(true);
  };

  const openTypePoojas = (type: PoojaType) => {
    setSelectedType(type);
    setSearchQuery("");
    setSheetOpen(true);
  };

  const closeSheet = () => setSheetOpen(false);

  const openBooking = (item: PoojaItem) => {
    setSheetOpen(false);

    const params = {
      poojaId: item.id,
      slug: item.id,
      pooja: item.name,
      hindi: item.hindi,
      type: item.type,
    };

    requestAnimationFrame(() => {
      router.push({
        pathname: BOOKING_ROUTE,
        params,
      } as any);
    });
  };

  const handlePopularClick = (item: {
    id: string;
    name: string;
    hindi: string;
    type: PoojaType;
    image: string;
  }) => {
    openBooking({
      id: item.id,
      name: item.name,
      hindi: item.hindi,
      icon: "🙏",
      type: item.type,
    });
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setSelectedType("all");
    setSheetOpen(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Header language={language} />

          {/* HERO INTRO */}
          <View style={styles.intro}>
            <View style={styles.eyebrowRow}>
              <Sparkles size={14} color={GOLD} />
              <Text style={styles.eyebrow}>
                {hi ? "आपका आध्यात्मिक साथी" : "YOUR SPIRITUAL COMPANION"}
              </Text>
            </View>

            <Text style={styles.heading}>{t.title}</Text>
            <Text style={styles.subtitle}>{t.subtitle}</Text>

            <View style={styles.heroPill}>
              <ShieldCheck size={14} color={GOLD} />
              <Text style={styles.heroPillText}>
                {hi
                  ? "ऑनलाइन और घर पर पूजा की रिक्वेस्ट"
                  : "Online & at-home pooja requests"}
              </Text>
            </View>
          </View>

          <SearchBar
            language={language}
            onChangeText={setSearchQuery}
            onSearch={handleSearch}
          />

          <HeroSlider
            language={language}
            onOpenPoojaSheet={openAllPoojas}
          />

          {/* TRUST STRIP */}
          <View style={styles.trustStrip}>
            <TrustItem icon="shield" label={t.verified} />
            <View style={styles.trustDivider} />
            <TrustItem icon="sparkles" label={t.trusted} />
            <View style={styles.trustDivider} />
            <TrustItem icon="star" label={t.rated} />
          </View>

          {/* SERVICE COUNTS */}
          <View style={styles.statsRow}>
            <StatCard
              icon="pooja"
              value="50"
              label={hi ? "पूजा सेवाएँ" : "Pooja Services"}
            />
            <StatCard
              icon="online"
              value="Online"
              label={hi ? "ऑनलाइन विकल्प" : "Remote Rituals"}
            />
            <StatCard
              icon="home"
              value="Home"
              label={hi ? "घर पर पूजा" : "At-home Requests"}
            />
          </View>

          {/* SERVICE TYPE CHOICES */}
          <SectionHeading
            eyebrow={hi ? "अपनी सुविधा के अनुसार" : "YOUR WAY, YOUR RITUAL"}
            title={t.optionsTitle}
            subtitle={t.optionsSubtitle}
          />

          <View style={styles.experienceRow}>
            <ExperienceCard
              icon="online"
              title={t.online}
              description={t.onlineDesc}
              points={
                hi
                  ? ["घर बैठे शामिल हों", "तारीख और समय चुनें"]
                  : ["Join from your home", "Choose a preferred date"]
              }
              onPress={() => openTypePoojas("online")}
            />

            <ExperienceCard
              icon="offline"
              title={t.offline}
              description={t.offlineDesc}
              points={
                hi
                  ? ["अपने स्थान पर पूजा", "स्थान और तारीख दें"]
                  : ["Pooja at your location", "Share address and date"]
              }
              onPress={() => openTypePoojas("offline")}
            />
          </View>

          <Pressable
            onPress={openAllPoojas}
            style={({ pressed }) => [
              styles.exploreButton,
              pressed && styles.pressed,
            ]}
          >
            <Sparkles size={17} color="#FFFFFF" />
            <Text style={styles.exploreButtonText}>{t.explore}</Text>
            <ArrowRight size={17} color="#FFFFFF" />
          </Pressable>

          {/* POPULAR POOJAS */}
          <View style={styles.existingSection}>
            <PopularPooja
              language={language}
              onMoreClick={openAllPoojas}
              onPoojaClick={handlePopularClick}
            />
          </View>

          {/* HOW IT WORKS */}
          <SectionHeading
            eyebrow={hi ? "आसान बुकिंग प्रक्रिया" : "SIMPLE BOOKING PROCESS"}
            title={t.howTitle}
            subtitle={t.howSubtitle}
          />

          <View style={styles.howCard}>
            <View style={styles.howTimeline} />

            {HOW_STEPS.map((step, index) => (
              <View key={step.number} style={styles.stepRow}>
                <View style={styles.stepIconColumn}>
                  <View style={styles.stepIconCircle}>
                    {step.icon === "search" && (
                      <Search size={19} color={GOLD} />
                    )}
                    {step.icon === "calendar" && (
                      <CalendarCheck size={19} color={GOLD} />
                    )}
                    {step.icon === "pandit" && (
                      <Users size={19} color={GOLD} />
                    )}
                    {step.icon === "pooja" && (
                      <Sparkles size={19} color={GOLD} />
                    )}
                  </View>
                </View>

                <View style={styles.stepContent}>
                  <View style={styles.stepTopRow}>
                    <Text style={styles.stepNumber}>{step.number}</Text>

                    {index === 0 && (
                      <View style={styles.recommendedPill}>
                        <Text style={styles.recommendedPillText}>
                          {hi ? "शुरू करें" : "START HERE"}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text style={styles.stepTitle}>
                    {hi ? step.hindi : step.title}
                  </Text>

                  <Text style={styles.stepDescription}>
                    {hi ? step.hindiDescription : step.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* BOOKING ASSURANCE */}
          <View style={styles.assuranceCard}>
            <View style={styles.assuranceIcon}>
              <HeartHandshake size={24} color={GOLD} />
            </View>

            <View style={styles.assuranceCopy}>
              <Text style={styles.assuranceTitle}>
                {hi
                  ? "आपकी सुविधा, हमारी प्राथमिकता"
                  : "Your Ritual, Your Requirements"}
              </Text>

              <Text style={styles.assuranceText}>
                {hi
                  ? "पूजा की तारीख, स्थान, सामग्री और अन्य आवश्यकताओं पर बुकिंग से पहले चर्चा करें।"
                  : "Discuss your preferred date, location, samagri and other requirements before confirming."}
              </Text>
            </View>
          </View>

          {/* EXISTING SECTIONS */}
          <View style={styles.existingSection}>
            <TrendingSection language={language} />
          </View>

          <View style={styles.existingSection}>
            <WhyChooseUs language={language} />
          </View>

          {/* WHAT TO EXPECT */}
          <SectionHeading
            eyebrow={hi ? "भरोसे के साथ बुक करें" : "BOOK WITH CLARITY"}
            title={hi ? "OurHub क्यों चुनें?" : "A Simpler Way to Arrange Pooja"}
            subtitle={
              hi
                ? "पूजा की रिक्वेस्ट से लेकर जरूरी जानकारी तक, सब कुछ एक जगह।"
                : "Keep your pooja request and essential details in one place."
            }
          />

          <View style={styles.benefitsGrid}>
            <BenefitCard
              icon="verified"
              title={hi ? "सत्यापन प्रक्रिया" : "Verification Focus"}
              description={
                hi
                  ? "पंडित की उपलब्धता और जानकारी की पुष्टि करें।"
                  : "Confirm the pandit's details and availability before booking."
              }
            />

            <BenefitCard
              icon="calendar"
              title={hi ? "अपनी तारीख चुनें" : "Flexible Scheduling"}
              description={
                hi
                  ? "अपनी पसंद की तारीख और समय की रिक्वेस्ट दें।"
                  : "Request a date and time that suits your plans."
              }
            />

            <BenefitCard
              icon="wallet"
              title={hi ? "मूल्य की स्पष्टता" : "Pricing Clarity"}
              description={
                hi
                  ? "पूजा की जरूरतों के अनुसार अंतिम मूल्य पूछें।"
                  : "Confirm the final price based on your requirements."
              }
            />

            <BenefitCard
              icon="message"
              title={hi ? "सीधी बातचीत" : "Direct Coordination"}
              description={
                hi
                  ? "WhatsApp पर बुकिंग की जानकारी साझा करें।"
                  : "Coordinate your request through WhatsApp."
              }
            />
          </View>

          {/* FAQ */}
          <SectionHeading
            eyebrow={hi ? "आपकी मदद के लिए" : "NEED TO KNOW"}
            title={t.faqTitle}
            subtitle={t.faqSubtitle}
          />

          <View style={styles.faqCard}>
            {FAQS.map((faq, index) => {
              const expanded = expandedFaq === index;

              return (
                <View
                  key={faq.question}
                  style={[
                    styles.faqItem,
                    index === FAQS.length - 1 && styles.faqItemLast,
                  ]}
                >
                  <Pressable
                    onPress={() => setExpandedFaq(expanded ? null : index)}
                    style={styles.faqQuestionRow}
                    accessibilityRole="button"
                    accessibilityState={{ expanded }}
                  >
                    <View style={styles.faqNumber}>
                      <Text style={styles.faqNumberText}>
                        {String(index + 1).padStart(2, "0")}
                      </Text>
                    </View>

                    <Text style={styles.faqQuestion}>
                      {hi ? faq.hindiQuestion : faq.question}
                    </Text>

                    <ChevronDown
                      size={18}
                      color={GOLD}
                      style={expanded ? styles.faqChevronOpen : undefined}
                    />
                  </Pressable>

                  {expanded && (
                    <Text style={styles.faqAnswer}>
                      {hi ? faq.hindiAnswer : faq.answer}
                    </Text>
                  )}
                </View>
              );
            })}
          </View>

          {/* FINAL CTA */}
          <View style={styles.finalCta}>
            <View style={styles.finalCtaIcon}>
              <Sparkles size={23} color={GOLD} />
            </View>

            <Text style={styles.finalCtaEyebrow}>
              {hi ? "आपकी पूजा, आपकी सुविधा" : "MAKE YOUR NEXT STEP"}
            </Text>

            <Text style={styles.finalCtaTitle}>
              {hi
                ? "अपनी पूजा की रिक्वेस्ट आज भेजें"
                : "Ready to Arrange Your Pooja?"}
            </Text>

            <Text style={styles.finalCtaDescription}>
              {hi
                ? "पूजा चुनें और बुकिंग की जानकारी भरना शुरू करें।"
                : "Choose your pooja and start with your booking details."}
            </Text>

            <Pressable
              onPress={openAllPoojas}
              style={({ pressed }) => [
                styles.finalCtaButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.finalCtaButtonText}>{t.explore}</Text>
              <ArrowRight size={18} color="#FFFFFF" />
            </Pressable>

            <View style={styles.finalCtaTrust}>
              <ShieldCheck size={13} color={GOLD} />
              <Text style={styles.finalCtaTrustText}>
                {hi
                  ? "बुकिंग से पहले विवरण की पुष्टि करें"
                  : "Confirm availability and details before final booking"}
              </Text>
            </View>
          </View>

          <HelpCard language={language} />
          <Footer language={language} />

          <View style={styles.bottomSpace} />
        </ScrollView>

        {/* ALL POOJAS BOTTOM SHEET */}
        <Modal
          visible={sheetOpen}
          transparent
          animationType="slide"
          statusBarTranslucent
          onRequestClose={closeSheet}
        >
          <View style={styles.modalBackdrop}>
            <Pressable style={styles.backdropTouch} onPress={closeSheet} />

            <KeyboardAvoidingView
              style={styles.sheetKeyboard}
              behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
              <View style={styles.sheet}>
                <View style={styles.sheetHandle} />

                <View style={styles.sheetHeader}>
                  <View style={styles.sheetHeadingCopy}>
                    <View style={styles.sheetEyebrowRow}>
                      <Sparkles size={13} color={GOLD} />
                      <Text style={styles.sheetEyebrow}>{t.brand}</Text>
                    </View>

                    <Text style={styles.sheetTitle}>{t.choose}</Text>
                    <Text style={styles.sheetSubtitle}>
                      {t.directBooking}
                    </Text>
                  </View>

                  <Pressable
                    onPress={closeSheet}
                    style={styles.closeButton}
                    accessibilityRole="button"
                    accessibilityLabel="Close pooja list"
                  >
                    <X color={DARK} size={20} />
                  </Pressable>
                </View>

                {/* SEARCH */}
                <View style={styles.sheetSearch}>
                  <Search size={18} color={GOLD} />

                  <TextInput
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder={t.search}
                    placeholderTextColor="#94A3B8"
                    style={styles.sheetSearchInput}
                    returnKeyType="search"
                    autoCorrect={false}
                    accessibilityLabel={t.search}
                  />

                  {searchQuery.length > 0 && (
                    <Pressable
                      onPress={() => setSearchQuery("")}
                      hitSlop={10}
                      accessibilityRole="button"
                      accessibilityLabel="Clear search"
                    >
                      <X size={17} color={MUTED} />
                    </Pressable>
                  )}
                </View>

                {/* TYPE CARDS */}
                <View style={styles.typeCardsRow}>
                  <TypeCard
                    icon="online"
                    title={t.online}
                    description={t.onlineDesc}
                    active={selectedType === "online"}
                    onPress={() => setSelectedType("online")}
                  />

                  <TypeCard
                    icon="offline"
                    title={t.offline}
                    description={t.offlineDesc}
                    active={selectedType === "offline"}
                    onPress={() => setSelectedType("offline")}
                  />
                </View>

                {/* LIST HEADER */}
                <View style={styles.listHeader}>
                  <View>
                    <Text style={styles.listTitle}>
                      {selectedType === "online"
                        ? t.online
                        : selectedType === "offline"
                          ? t.offline
                          : t.all}
                    </Text>

                    <Text style={styles.listSubtitle}>
                      {filteredPoojas.length}{" "}
                      {hi ? "पूजा उपलब्ध" : "poojas available"}
                    </Text>
                  </View>

                  <Text style={styles.resultCount}>
                    {filteredPoojas.length}
                  </Text>
                </View>

                {/* FILTERS */}
                <View style={styles.filterRow}>
                  <FilterChip
                    label={t.all}
                    active={selectedType === "all"}
                    onPress={() => setSelectedType("all")}
                  />

                  <FilterChip
                    label={t.onlineShort}
                    active={selectedType === "online"}
                    onPress={() => setSelectedType("online")}
                  />

                  <FilterChip
                    label={t.offlineShort}
                    active={selectedType === "offline"}
                    onPress={() => setSelectedType("offline")}
                  />
                </View>

                {/* POOJA LIST */}
                <ScrollView
                  style={styles.sheetList}
                  contentContainerStyle={styles.sheetListContent}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {filteredPoojas.length > 0 ? (
                    filteredPoojas.map((item, index) => (
                      <Pressable
                        key={item.id}
                        onPress={() => openBooking(item)}
                        style={({ pressed }) => [
                          styles.poojaItem,
                          pressed && styles.poojaItemPressed,
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`Book ${item.name}`}
                      >
                        <View style={styles.itemNumber}>
                          <Text style={styles.itemNumberText}>
                            {String(index + 1).padStart(2, "0")}
                          </Text>
                        </View>

                        <View style={styles.poojaItemIcon}>
                          <Text style={styles.poojaEmoji}>{item.icon}</Text>
                        </View>

                        <View style={styles.poojaItemCopy}>
                          <Text
                            style={styles.poojaItemTitle}
                            numberOfLines={2}
                          >
                            {hi ? item.hindi : item.name}
                          </Text>

                          <View style={styles.itemTypeRow}>
                            {item.type === "online" ? (
                              <Video size={12} color={GOLD} />
                            ) : (
                              <MapPin size={12} color={GOLD} />
                            )}

                            <Text style={styles.itemTypeText}>
                              {item.type === "online" ? t.online : t.offline}
                            </Text>

                            <View style={styles.itemDot} />

                            <Text style={styles.bookNowMini}>
                              {t.bookNow}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.bookingArrow}>
                          <ChevronRight size={19} color={GOLD} />
                        </View>
                      </Pressable>
                    ))
                  ) : (
                    <View style={styles.emptyState}>
                      <View style={styles.emptyIcon}>
                        <Search size={24} color={GOLD} />
                      </View>

                      <Text style={styles.emptyTitle}>{t.noResults}</Text>
                      <Text style={styles.emptyDescription}>
                        {t.tryAgain}
                      </Text>

                      <Pressable
                        onPress={() => {
                          setSearchQuery("");
                          setSelectedType("all");
                        }}
                        style={styles.clearButton}
                      >
                        <Text style={styles.clearButtonText}>{t.clear}</Text>
                      </Pressable>
                    </View>
                  )}

                  {filteredPoojas.length > 0 && (
                    <View style={styles.bookingInfoCard}>
                      <View style={styles.bookingInfoIcon}>
                        <CheckCircle2 size={17} color={GOLD} />
                      </View>

                      <View style={styles.bookingInfoCopy}>
                        <Text style={styles.bookingInfoTitle}>
                          {hi
                            ? "सीधी बुकिंग रिक्वेस्ट"
                            : "Direct Booking Request"}
                        </Text>

                        <Text style={styles.bookingInfoText}>
                          {hi
                            ? "किसी भी पूजा पर क्लिक करें और उसी पूजा के बुकिंग पेज पर जाएँ।"
                            : "Tap any pooja to open its individual booking page."}
                        </Text>
                      </View>
                    </View>
                  )}

                  <Text style={styles.sheetFooter}>{t.tagline}</Text>
                </ScrollView>
              </View>
            </KeyboardAvoidingView>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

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
  subtitle: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.sectionEyebrowRow}>
        <Sparkles size={13} color={GOLD} />
        <Text style={styles.sectionEyebrow}>{eyebrow}</Text>
      </View>

      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );
}

// --------------------------------------------------
// TRUST ITEM
// --------------------------------------------------

function TrustItem({
  icon,
  label,
}: {
  icon: "shield" | "sparkles" | "star";
  label: string;
}) {
  return (
    <View style={styles.trustItem}>
      {icon === "shield" && <ShieldCheck size={16} color={GOLD} />}
      {icon === "sparkles" && <Sparkles size={16} color={GOLD} />}
      {icon === "star" && <Star size={16} color={GOLD} fill={GOLD} />}

      <Text numberOfLines={1} style={styles.trustLabel}>
        {label}
      </Text>
    </View>
  );
}

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({
  icon,
  value,
  label,
}: {
  icon: "pooja" | "online" | "home";
  value: string;
  label: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statIcon}>
        {icon === "pooja" && <Sparkles size={17} color={GOLD} />}
        {icon === "online" && <Video size={17} color={GOLD} />}
        {icon === "home" && <MapPin size={17} color={GOLD} />}
      </View>

      <Text style={styles.statValue}>{value}</Text>

      <Text numberOfLines={2} style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );
}

// --------------------------------------------------
// EXPERIENCE CARD
// --------------------------------------------------

function ExperienceCard({
  icon,
  title,
  description,
  points,
  onPress,
}: {
  icon: "online" | "offline";
  title: string;
  description: string;
  points: string[];
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.experienceCard,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.experienceCardTop}>
        <View style={styles.experienceIcon}>
          {icon === "online" ? (
            <Video size={23} color={GOLD} />
          ) : (
            <MapPin size={23} color={GOLD} />
          )}
        </View>

        <View style={styles.experienceArrow}>
          <ArrowRight size={16} color={GOLD} />
        </View>
      </View>

      <Text style={styles.experienceTitle}>{title}</Text>
      <Text style={styles.experienceDescription}>{description}</Text>

      {points.map((point) => (
        <View key={point} style={styles.experiencePoint}>
          <CheckCircle2 size={13} color={GOLD} />
          <Text style={styles.experiencePointText}>{point}</Text>
        </View>
      ))}

      <View style={styles.experienceCta}>
        <Text style={styles.experienceCtaText}>Explore</Text>
        <ChevronRight size={15} color={GOLD} />
      </View>
    </Pressable>
  );
}

// --------------------------------------------------
// BENEFIT CARD
// --------------------------------------------------

function BenefitCard({
  icon,
  title,
  description,
}: {
  icon: "verified" | "calendar" | "wallet" | "message";
  title: string;
  description: string;
}) {
  return (
    <View style={styles.benefitCard}>
      <View style={styles.benefitIcon}>
        {icon === "verified" && <BadgeCheck size={20} color={GOLD} />}
        {icon === "calendar" && <CalendarCheck size={20} color={GOLD} />}
        {icon === "wallet" && <Wallet size={20} color={GOLD} />}
        {icon === "message" && <MessageCircle size={20} color={GOLD} />}
      </View>

      <Text style={styles.benefitTitle}>{title}</Text>
      <Text style={styles.benefitDescription}>{description}</Text>
    </View>
  );
}

// --------------------------------------------------
// TYPE CARD
// --------------------------------------------------

function TypeCard({
  icon,
  title,
  description,
  active,
  onPress,
}: {
  icon: "online" | "offline";
  title: string;
  description: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.typeCard,
        active && styles.typeCardActive,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.typeCardTop}>
        <View style={[styles.typeIcon, active && styles.typeIconActive]}>
          {icon === "online" ? (
            <Video size={21} color={GOLD} />
          ) : (
            <MapPin size={21} color={GOLD} />
          )}
        </View>

        <ChevronRight size={17} color={GOLD} />
      </View>

      <Text style={styles.typeCardTitle}>{title}</Text>

      <Text style={styles.typeCardDescription} numberOfLines={2}>
        {description}
      </Text>
    </Pressable>
  );
}

// --------------------------------------------------
// FILTER CHIP
// --------------------------------------------------

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.filterChip, active && styles.filterChipActive]}
    >
      <Text
        style={[
          styles.filterChipText,
          active && styles.filterChipTextActive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

// --------------------------------------------------
// STYLES - WHITE PREMIUM THEME
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  screen: {
    flex: 1,
    backgroundColor: BG,
    overflow: "hidden",
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },

  // HERO

  intro: {
    marginTop: 12,
    marginBottom: 20,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  eyebrow: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginLeft: 6,
  },

  heading: {
    color: DARK,
    fontSize: 31,
    fontWeight: "900",
    marginTop: 10,
  },

  subtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },

  heroPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 13,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: "#F0DDB8",
  },

  heroPillText: {
    color: "#94651D",
    fontSize: 10,
    fontWeight: "700",
    marginLeft: 7,
  },

  // TRUST STRIP

  trustStrip: {
    width: "100%",
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    paddingHorizontal: 8,
    paddingVertical: 12,
    marginTop: 14,
    marginBottom: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },

  trustDivider: {
    width: 1,
    height: 27,
    backgroundColor: "#E8D8B8",
  },

  trustItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },

  trustLabel: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "700",
    flexShrink: 1,
    marginLeft: 5,
  },

  // STATS

  statsRow: {
    flexDirection: "row",
    marginHorizontal: -4,
    marginBottom: 10,
  },

  statCard: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 4,
    paddingHorizontal: 7,
    paddingVertical: 13,
    alignItems: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },

  statIcon: {
    width: 33,
    height: 33,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    marginBottom: 8,
  },

  statValue: {
    color: DARK,
    fontSize: 15,
    fontWeight: "900",
  },

  statLabel: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 13,
    textAlign: "center",
    marginTop: 4,
  },

  // SECTION HEADINGS

  sectionHeading: {
    marginTop: 28,
    marginBottom: 15,
  },

  sectionEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
  },

  sectionEyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
    marginLeft: 6,
  },

  sectionTitle: {
    color: DARK,
    fontSize: 23,
    fontWeight: "900",
    lineHeight: 30,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  // EXPERIENCE CARDS

  experienceRow: {
    flexDirection: "row",
    marginHorizontal: -4,
  },

  experienceCard: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 4,
    padding: 13,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },

  experienceCardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  experienceIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    borderWidth: 1,
    borderColor: "#F1E2C5",
  },

  experienceArrow: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8EC",
  },

  experienceTitle: {
    color: DARK,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "900",
  },

  experienceDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
    minHeight: 45,
  },

  experiencePoint: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 8,
  },

  experiencePointText: {
    flex: 1,
    color: "#64748B",
    fontSize: 9,
    lineHeight: 14,
    marginLeft: 5,
  },

  experienceCta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: BORDER,
    marginTop: 13,
    paddingTop: 11,
  },

  experienceCtaText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "900",
  },

  // EXPLORE BUTTON

  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 49,
    backgroundColor: GOLD,
    borderRadius: 15,
    marginTop: 15,
    paddingHorizontal: 15,
  },

  exploreButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
    marginHorizontal: 10,
  },

  existingSection: {
    marginTop: 10,
  },

  // HOW IT WORKS

  howCard: {
    position: "relative",
    padding: 17,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },

  howTimeline: {
    position: "absolute",
    left: 36,
    top: 55,
    bottom: 55,
    width: 1,
    backgroundColor: "#E9D5AD",
  },

  stepRow: {
    flexDirection: "row",
    marginBottom: 23,
  },

  stepIconColumn: {
    width: 40,
    alignItems: "center",
    marginRight: 13,
  },

  stepIconCircle: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8EA",
    borderWidth: 1,
    borderColor: "#EEDDBD",
  },

  stepContent: {
    flex: 1,
    paddingTop: 1,
  },

  stepTopRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  stepNumber: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  recommendedPill: {
    marginLeft: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: "#FFF5DF",
  },

  recommendedPillText: {
    color: GOLD,
    fontSize: 8,
    fontWeight: "900",
  },

  stepTitle: {
    color: DARK,
    fontSize: 13,
    fontWeight: "900",
    lineHeight: 19,
  },

  stepDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  // ASSURANCE

  assuranceCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    marginTop: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EAD8B6",
    backgroundColor: "#FFFCF5",
  },

  assuranceIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF3D9",
  },

  assuranceCopy: {
    flex: 1,
    marginLeft: 12,
  },

  assuranceTitle: {
    color: DARK,
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 18,
  },

  assuranceText: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  // BENEFITS

  benefitsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -4,
  },

  benefitCard: {
    width: "48%",
    flexGrow: 1,
    flexBasis: "44%",
    margin: 4,
    padding: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
  },

  benefitIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    marginBottom: 11,
  },

  benefitTitle: {
    color: DARK,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "900",
  },

  benefitDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  // FAQ

  faqCard: {
    paddingHorizontal: 14,
    paddingVertical: 2,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
  },

  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#EEF0F3",
    paddingVertical: 14,
  },

  faqItemLast: {
    borderBottomWidth: 0,
  },

  faqQuestionRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  faqNumber: {
    width: 29,
    height: 29,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
  },

  faqNumberText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
  },

  faqQuestion: {
    flex: 1,
    color: DARK,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: "800",
    marginHorizontal: 10,
  },

  faqChevronOpen: {
    transform: [{ rotate: "180deg" }],
  },

  faqAnswer: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 10,
    marginLeft: 39,
    marginRight: 7,
  },

  // FINAL CTA

  finalCta: {
    position: "relative",
    alignItems: "center",
    overflow: "hidden",
    paddingHorizontal: 19,
    paddingVertical: 24,
    marginTop: 27,
    marginBottom: 12,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "#E8D4AD",
    backgroundColor: "#FFFCF5",
  },

  finalCtaIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF4DC",
    borderWidth: 1,
    borderColor: "#EAD9B9",
  },

  finalCtaEyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginTop: 15,
  },

  finalCtaTitle: {
    color: DARK,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 8,
  },

  finalCtaDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
  },

  finalCtaButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: 14,
    paddingHorizontal: 17,
    minHeight: 47,
    marginTop: 17,
  },

  finalCtaButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
    marginRight: 9,
  },

  finalCtaTrust: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 13,
  },

  finalCtaTrustText: {
    color: MUTED,
    fontSize: 9,
    marginLeft: 5,
    textAlign: "center",
    flexShrink: 1,
  },

  bottomSpace: {
    height: 70,
  },

  // MODAL BACKDROP

  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(15,23,42,0.45)",
  },

  backdropTouch: {
    flex: 1,
  },

  sheetKeyboard: {
    width: "100%",
    maxHeight: "94%",
    justifyContent: "flex-end",
  },

  // BOTTOM SHEET

  sheet: {
    height: "94%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 26 : 12,
    borderTopWidth: 1,
    borderColor: "#E8D7B6",
  },

  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#CBD5E1",
    alignSelf: "center",
    marginBottom: 17,
  },

  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  sheetHeadingCopy: {
    flex: 1,
    paddingRight: 12,
  },

  sheetEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  sheetEyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginLeft: 5,
  },

  sheetTitle: {
    color: DARK,
    fontSize: 21,
    fontWeight: "900",
  },

  sheetSubtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },

  // SHEET SEARCH

  sheetSearch: {
    minHeight: 47,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: LIGHT_BG,
    marginBottom: 14,
  },

  sheetSearchInput: {
    flex: 1,
    color: DARK,
    fontSize: 13,
    paddingVertical: 10,
    marginLeft: 10,
  },

  // TYPE CARDS

  typeCardsRow: {
    flexDirection: "row",
    alignItems: "stretch",
    marginHorizontal: -4,
    marginBottom: 17,
  },

  typeCard: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
  },

  typeCardActive: {
    borderColor: GOLD,
    backgroundColor: "#FFFCF5",
  },

  typeCardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
  },

  typeIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    borderWidth: 1,
    borderColor: "#F1E2C5",
  },

  typeIconActive: {
    backgroundColor: "#FFF1D4",
    borderColor: "#E7C98F",
  },

  typeCardTitle: {
    color: DARK,
    fontSize: 12,
    fontWeight: "900",
  },

  typeCardDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    minHeight: 30,
    marginTop: 5,
  },

  // LIST HEADER

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  listTitle: {
    color: DARK,
    fontSize: 15,
    fontWeight: "900",
  },

  listSubtitle: {
    color: MUTED,
    fontSize: 9,
    marginTop: 3,
  },

  resultCount: {
    color: GOLD,
    backgroundColor: "#FFF5DF",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 10,
    fontWeight: "900",
    overflow: "hidden",
  },

  // FILTERS

  filterRow: {
    flexDirection: "row",
    marginBottom: 12,
  },

  filterChip: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
  },

  filterChipActive: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  filterChipText: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "800",
  },

  filterChipTextActive: {
    color: "#FFFFFF",
  },

  // POOJA LIST

  sheetList: {
    flex: 1,
    minHeight: 0,
  },

  sheetListContent: {
    paddingBottom: 14,
  },

  poojaItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
  },

  poojaItemPressed: {
    opacity: 0.72,
    borderColor: GOLD,
    transform: [{ scale: 0.99 }],
  },

  itemNumber: {
    width: 27,
    height: 27,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    marginRight: 6,
  },

  itemNumberText: {
    color: "#94A3B8",
    fontSize: 9,
    fontWeight: "800",
  },

  poojaItemIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7E8",
    borderWidth: 1,
    borderColor: "#F1E2C5",
  },

  poojaEmoji: {
    fontSize: 21,
  },

  poojaItemCopy: {
    flex: 1,
    marginLeft: 10,
    marginRight: 8,
  },

  poojaItemTitle: {
    color: DARK,
    fontSize: 12,
    fontWeight: "800",
  },

  itemTypeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  itemTypeText: {
    color: GOLD,
    fontSize: 10,
    marginLeft: 5,
  },

  itemDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#94A3B8",
    marginHorizontal: 6,
  },

  bookNowMini: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "700",
  },

  bookingArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF8EA",
    borderWidth: 1,
    borderColor: "#F0E0C0",
  },

  // EMPTY STATE

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 12,
  },

  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: "#FFF7E8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  emptyTitle: {
    color: DARK,
    fontSize: 14,
    fontWeight: "900",
  },

  emptyDescription: {
    color: MUTED,
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },

  clearButton: {
    marginTop: 12,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "#FFF7E8",
    borderWidth: 1,
    borderColor: "#EAD8B6",
  },

  clearButtonText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "800",
  },

  // BOOKING INFO

  bookingInfoCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginTop: 4,
    marginBottom: 6,
    borderRadius: 14,
    backgroundColor: "#FFFCF5",
    borderWidth: 1,
    borderColor: "#EAD8B6",
  },

  bookingInfoIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF3D9",
  },

  bookingInfoCopy: {
    flex: 1,
    marginLeft: 10,
  },

  bookingInfoTitle: {
    color: DARK,
    fontSize: 11,
    fontWeight: "900",
  },

  bookingInfoText: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 2,
  },

  sheetFooter: {
    color: MUTED,
    fontSize: 10,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 5,
  },

  pressed: {
    opacity: 0.76,
  },
});