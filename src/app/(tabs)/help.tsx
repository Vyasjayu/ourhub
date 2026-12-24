import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Linking,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import {
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Headset,
  ShieldCheck,
  ArrowUpRight,
  HelpCircle,
  Building2,
  FileText,
  LockKeyhole,
  ReceiptText,
  CalendarX,
  Contact,
  ChevronRight,
  Sparkles,
  Clock3,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// PREMIUM LIGHT THEME
// --------------------------------------------------

const C = {
  bg: "#F6F8FC",
  white: "#FFFFFF",
  card: "#FFFFFF",
  card2: "#F8FAFD",
  card3: "#EEF3F9",

  navy: "#142B45",
  navyDark: "#0D2036",

  gold: "#D5A52D",
  goldLight: "#F5D982",
  goldSoft: "#FFF7E4",

  text: "#192F49",
  muted: "#718096",
  lightMuted: "#94A3B8",

  border: "#E6EBF2",

  green: "#16A36A",
  softGreen: "#E9F8F0",

  blue: "#3975C6",
  softBlue: "#EDF4FF",
};

// --------------------------------------------------
// SUPPORT DETAILS
// --------------------------------------------------

const WHATSAPP_NUMBER = "918871522143";
const SUPPORT_EMAIL = "ourhubservices@gmail.com";
const SUPPORT_PHONE = "+918871522143";

// --------------------------------------------------
// LEGAL PAGES
// --------------------------------------------------

const LEGAL_PAGES = [
  {
    id: "about",
    title: "About Us",
    hindi: "हमारे बारे में",
    subtitle: "Know more about OurHub Services",
    hindiSubtitle: "OurHub Services के बारे में जानें",
    route: "/about",
    icon: Building2,
  },
  {
    id: "contact",
    title: "Contact Us",
    hindi: "संपर्क करें",
    subtitle: "Get in touch with our team",
    hindiSubtitle: "हमारी टीम से संपर्क करें",
    route: "/contact",
    icon: Contact,
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    hindi: "प्राइवेसी पॉलिसी",
    subtitle: "How we protect your information",
    hindiSubtitle: "हम आपकी जानकारी की सुरक्षा कैसे करते हैं",
    route: "/privacy-policy",
    icon: LockKeyhole,
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    hindi: "नियम और शर्तें",
    subtitle: "Read our terms of service",
    hindiSubtitle: "हमारी सेवाओं के नियम पढ़ें",
    route: "/terms-and-conditions",
    icon: FileText,
  },
  {
    id: "refund",
    title: "Refund Policy",
    hindi: "रिफंड पॉलिसी",
    subtitle: "Understand our refund process",
    hindiSubtitle: "हमारी रिफंड प्रक्रिया जानें",
    route: "/refund",
    icon: ReceiptText,
  },
  {
    id: "cancellation",
    title: "Cancellation Policy",
    hindi: "कैंसिलेशन पॉलिसी",
    subtitle: "Booking cancellation guidelines",
    hindiSubtitle: "बुकिंग कैंसिल करने के नियम",
    route: "/cancellation",
    icon: CalendarX,
  },
];

// --------------------------------------------------
// FAQS
// --------------------------------------------------

const FAQS = [
  {
    q: "How can I book a service?",
    h: "मैं सर्विस कैसे बुक कर सकता हूं?",
    a: "Open the Services tab, select your required service, fill in the booking details and submit your request.",
    ah: "Services टैब खोलें, अपनी सर्विस चुनें, बुकिंग की जानकारी भरें और रिक्वेस्ट सबमिट करें।",
  },
  {
    q: "How can I check my booking?",
    h: "मैं अपनी बुकिंग कैसे देख सकता हूं?",
    a: "Visit the Book tab to view your booking information. Booking history will be available once connected to your account.",
    ah: "अपनी बुकिंग देखने के लिए Book टैब पर जाएं। अकाउंट से कनेक्ट होने पर बुकिंग हिस्ट्री दिखाई देगी।",
  },
  {
    q: "How do I contact a service provider?",
    h: "सर्विस प्रोवाइडर से कैसे संपर्क करें?",
    a: "Submit a service request and our team can help coordinate with the relevant service provider.",
    ah: "सर्विस रिक्वेस्ट सबमिट करें। हमारी टीम संबंधित सर्विस प्रोवाइडर से संपर्क करने में सहायता करेगी।",
  },
  {
    q: "How can I cancel a booking?",
    h: "बुकिंग कैंसिल कैसे करें?",
    a: "Contact our support team with your booking details to request cancellation.",
    ah: "कैंसिलेशन के लिए अपनी बुकिंग की जानकारी के साथ हमारी सपोर्ट टीम से संपर्क करें।",
  },
  {
    q: "How are service prices decided?",
    h: "सर्विस की कीमत कैसे तय होती है?",
    a: "Prices may depend on the service, work requirements and provider. Confirm the final price before service begins.",
    ah: "कीमत सर्विस, काम और प्रोवाइडर पर निर्भर हो सकती है। काम शुरू होने से पहले अंतिम कीमत की पुष्टि करें।",
  },
];

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function HelpScreen() {
  const router = useRouter();

  const { language } = useLanguage();
  const hi = language === "hi";

  const [expanded, setExpanded] = useState<number | null>(0);

  // ------------------------------------------------
  // NAVIGATION
  // ------------------------------------------------

  const navigateToPage = (route: string) => {
    router.push(route as never);
  };

  // ------------------------------------------------
  // ERROR HANDLER
  // ------------------------------------------------

  const showLinkError = () => {
    Alert.alert(
      hi ? "लिंक नहीं खुल पाया" : "Unable to open link",
      hi
        ? "कृपया अपने डिवाइस की सेटिंग्स जांचें और दोबारा कोशिश करें।"
        : "Please check your device settings and try again."
    );
  };

  // ------------------------------------------------
  // WHATSAPP
  // ------------------------------------------------

  const openWhatsApp = async () => {
    const message = hi
      ? "नमस्ते OurHub टीम, मुझे सहायता चाहिए।"
      : "Hello OurHub Team, I need assistance.";

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    try {
      await Linking.openURL(url);
    } catch {
      showLinkError();
    }
  };

  // ------------------------------------------------
  // EMAIL
  // ------------------------------------------------

  const openEmail = async () => {
    const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      "OurHub Support"
    )}`;

    try {
      await Linking.openURL(url);
    } catch {
      showLinkError();
    }
  };

  // ------------------------------------------------
  // PHONE
  // ------------------------------------------------

  const openPhone = async () => {
    try {
      await Linking.openURL(`tel:${SUPPORT_PHONE}`);
    } catch {
      showLinkError();
    }
  };

  // ------------------------------------------------
  // CONTACT CARD
  // ------------------------------------------------

  const ContactCard = ({
    title,
    subtitle,
    onPress,
    icon,
    iconBackground,
    tag,
  }: {
    title: string;
    subtitle: string;
    onPress: () => void;
    icon: React.ReactNode;
    iconBackground: string;
    tag: string;
  }) => (
    <Pressable
      style={({ pressed }) => [
        styles.contactCard,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View
        style={[
          styles.contactIcon,
          { backgroundColor: iconBackground },
        ]}
      >
        {icon}
      </View>

      <View style={styles.contactInfo}>
        <View style={styles.contactTitleRow}>
          <Text style={styles.contactTitle}>{title}</Text>

          <View style={styles.recommendedTag}>
            <Text style={styles.recommendedText}>{tag}</Text>
          </View>
        </View>

        <Text style={styles.contactSubtitle}>{subtitle}</Text>
      </View>

      <View style={styles.contactArrow}>
        <ArrowUpRight color={C.navy} size={19} />
      </View>
    </Pressable>
  );

  // ------------------------------------------------
  // PAGE NAVIGATION CARD
  // ------------------------------------------------

  const PageCard = ({
    page,
  }: {
    page: (typeof LEGAL_PAGES)[number];
  }) => {
    const Icon = page.icon;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.pageCard,
          pressed && styles.pressed,
        ]}
        onPress={() => navigateToPage(page.route)}
        accessibilityRole="button"
      >
        <View style={styles.pageIcon}>
          <Icon color={C.gold} size={21} strokeWidth={1.9} />
        </View>

        <View style={styles.pageInfo}>
          <Text style={styles.pageTitle}>
            {hi ? page.hindi : page.title}
          </Text>

          <Text style={styles.pageSubtitle}>
            {hi ? page.hindiSubtitle : page.subtitle}
          </Text>
        </View>

        <View style={styles.pageArrow}>
          <ChevronRight color={C.muted} size={19} />
        </View>
      </Pressable>
    );
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right"]}
    >
      <StatusBar
        barStyle="dark-content"
        // backgroundColor={C.bg}
        // translucent={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.brandBadge}>
              <View style={styles.brandDot} />

              <Text style={styles.eyebrow}>
                OURHUB SUPPORT
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Headset color={C.gold} size={22} />
            </View>
          </View>

          <Text style={styles.title}>
            {hi ? "सहायता केंद्र" : "Help & Support"}
          </Text>

          <Text style={styles.subtitle}>
            {hi
              ? "हम आपकी सहायता के लिए यहां हैं"
              : "We're here to help you"}
          </Text>
        </View>

        {/* SUPPORT HERO */}

        <View style={styles.hero}>
          <View style={styles.heroGlow} />

          <View style={styles.heroTop}>
            <View style={styles.heroIcon}>
              <Headset
                color={C.gold}
                size={29}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.heroBadge}>
              <View style={styles.onlineDot} />

              <Text style={styles.heroBadgeText}>
                {hi ? "सपोर्ट उपलब्ध" : "HERE TO HELP"}
              </Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            {hi
              ? "हम आपकी कैसे मदद कर सकते हैं?"
              : "How Can We Help You?"}
          </Text>

          <Text style={styles.heroDescription}>
            {hi
              ? "बुकिंग, सर्विस या किसी अन्य समस्या के लिए हमारी टीम से संपर्क करें।"
              : "Get assistance with bookings, services or any other questions."}
          </Text>

          <View style={styles.heroDivider} />

          <View style={styles.onlineRow}>
            <Clock3 color={C.gold} size={16} />

            <Text style={styles.onlineText}>
              {hi
                ? "सपोर्ट समय: सुबह 9 बजे - रात 8 बजे"
                : "Support Hours: 9 AM - 8 PM"}
            </Text>
          </View>
        </View>

        {/* CONTACT SECTION */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              {hi ? "हमसे बात करें" : "GET IN TOUCH"}
            </Text>

            <Text style={styles.sectionTitle}>
              {hi ? "हमसे संपर्क करें" : "Contact Us"}
            </Text>

            <Text style={styles.sectionCaption}>
              {hi
                ? "अपनी सुविधा के अनुसार संपर्क का तरीका चुनें"
                : "Choose how you'd like to reach our team"}
            </Text>
          </View>
        </View>

        <ContactCard
          title="WhatsApp Support"
          subtitle={
            hi ? "हमसे सीधे चैट करें" : "Chat with our support team"
          }
          onPress={openWhatsApp}
          icon={<MessageCircle color={C.green} size={23} />}
          iconBackground={C.softGreen}
          tag={hi ? "तेज़" : "QUICK"}
        />

        <ContactCard
          title={hi ? "फोन सपोर्ट" : "Call Support"}
          subtitle={
            hi ? "हमसे फोन पर बात करें" : "Talk to our support team"
          }
          onPress={openPhone}
          icon={<Phone color={C.gold} size={22} />}
          iconBackground={C.goldSoft}
          tag={hi ? "कॉल" : "CALL"}
        />

        <ContactCard
          title={hi ? "ईमेल सपोर्ट" : "Email Support"}
          subtitle={SUPPORT_EMAIL}
          onPress={openEmail}
          icon={<Mail color={C.blue} size={22} />}
          iconBackground={C.softBlue}
          tag={hi ? "ईमेल" : "EMAIL"}
        />

        {/* FAQ SECTION */}

        <View style={styles.sectionHeader}>
          <View style={styles.sectionIcon}>
            <HelpCircle color={C.gold} size={21} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.sectionEyebrow}>
              {hi ? "सहायता और जानकारी" : "HELP CENTER"}
            </Text>

            <Text style={styles.sectionTitle}>
              {hi
                ? "अक्सर पूछे जाने वाले सवाल"
                : "Frequently Asked Questions"}
            </Text>

            <Text style={styles.sectionCaption}>
              {hi
                ? "अपने सवालों के जवाब यहां पाएं"
                : "Find answers to common questions"}
            </Text>
          </View>
        </View>

        {FAQS.map((faq, index) => {
          const isOpen = expanded === index;

          return (
            <View style={styles.faqCard} key={index}>
              <Pressable
                style={styles.faqQuestion}
                onPress={() =>
                  setExpanded(isOpen ? null : index)
                }
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
              >
                <View
                  style={[
                    styles.faqNumber,
                    isOpen && styles.faqNumberActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.faqNumberText,
                      isOpen && styles.faqNumberTextActive,
                    ]}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>

                <Text style={styles.questionText}>
                  {hi ? faq.h : faq.q}
                </Text>

                <View
                  style={[
                    styles.faqArrow,
                    isOpen && styles.faqArrowActive,
                  ]}
                >
                  {isOpen ? (
                    <ChevronUp color={C.white} size={17} />
                  ) : (
                    <ChevronDown color={C.muted} size={17} />
                  )}
                </View>
              </Pressable>

              {isOpen && (
                <View style={styles.answerContainer}>
                  <View style={styles.answerLine} />

                  <Text style={styles.answerText}>
                    {hi ? faq.ah : faq.a}
                  </Text>
                </View>
              )}
            </View>
          );
        })}

        {/* INFORMATION & LEGAL */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>
              {hi ? "हमारे बारे में" : "EXPLORE OURHUB"}
            </Text>

            <Text style={styles.sectionTitle}>
              {hi
                ? "जानकारी और कानूनी पेज"
                : "Information & Legal"}
            </Text>

            <Text style={styles.sectionCaption}>
              {hi
                ? "हमारी जानकारी और नीतियां पढ़ें"
                : "Explore OurHub information and policies"}
            </Text>
          </View>
        </View>

        <View style={styles.legalContainer}>
          {LEGAL_PAGES.map((page, index) => (
            <React.Fragment key={page.id}>
              <PageCard page={page} />

              {index !== LEGAL_PAGES.length - 1 && (
                <View style={styles.legalSpacer} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* TRUST CARD */}

        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <ShieldCheck size={27} color={C.gold} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.trustTitle}>
              {hi
                ? "OurHub पर भरोसा करें"
                : "Support You Can Trust"}
            </Text>

            <Text style={styles.trustDescription}>
              {hi
                ? "आपकी सुविधा और बेहतर अनुभव हमारी प्राथमिकता है।"
                : "Your convenience and experience are our priority."}
            </Text>
          </View>

          <Sparkles color={C.gold} size={17} />
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <View style={styles.footerLogoIcon}>
              <Sparkles color={C.white} size={17} />
            </View>

            <Text style={styles.footerTitle}>
              OurHub Services
            </Text>
          </View>

          <Text style={styles.footerText}>
            All Services, One Hub.
          </Text>

          <View style={styles.footerLine} />

          <View style={styles.footerLinks}>
            <Pressable onPress={() => navigateToPage("/about")}>
              <Text style={styles.footerLink}>
                {hi ? "हमारे बारे में" : "About"}
              </Text>
            </Pressable>

            <View style={styles.footerDivider} />

            <Pressable onPress={() => navigateToPage("/contact")}>
              <Text style={styles.footerLink}>
                {hi ? "संपर्क करें" : "Contact"}
              </Text>
            </Pressable>

            <View style={styles.footerDivider} />

            <Pressable
              onPress={() => navigateToPage("/privacy-policy")}
            >
              <Text style={styles.footerLink}>
                {hi ? "प्राइवेसी" : "Privacy"}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.footerCopyright}>
            © 2026 OurHub. All Rights Reserved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 35,
  },

  // HEADER

  header: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 22,
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 19,
  },

  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.gold,
  },

  eyebrow: {
    color: C.navy,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.7,
  },

  headerIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: C.navyDark,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -0.8,
  },

  subtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 7,
    fontWeight: "500",
  },

  // HERO

  hero: {
    marginHorizontal: 20,
    padding: 21,
    backgroundColor: C.white,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "#E9DFBF",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#B9A46D",
    shadowOpacity: 0.09,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
  },

  heroGlow: {
    position: "absolute",
    top: -75,
    right: -55,
    width: 180,
    height: 180,
    borderRadius: 100,
    backgroundColor: "#FFF6DC",
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 19,
  },

  heroIcon: {
    width: 57,
    height: 57,
    borderRadius: 18,
    backgroundColor: C.goldSoft,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E2B7",
  },

  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: C.softGreen,
    borderWidth: 1,
    borderColor: "#D2F0DE",
  },

  heroBadgeText: {
    color: "#168451",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  heroTitle: {
    color: C.navyDark,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  heroDescription: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },

  heroDivider: {
    height: 1,
    backgroundColor: C.border,
    marginTop: 18,
    marginBottom: 14,
  },

  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.green,
  },

  onlineText: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "800",
  },

  // SECTION HEADERS

  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  sectionEyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 5,
  },

  sectionTitle: {
    color: C.navyDark,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: -0.3,
  },

  sectionCaption: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
    lineHeight: 15,
  },

  sectionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E4C6",
    alignItems: "center",
    justifyContent: "center",
  },

  // CONTACT CARDS

  contactCard: {
    marginHorizontal: 20,
    marginTop: 11,
    padding: 14,
    borderRadius: 18,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 77,
    elevation: 2,
    shadowColor: "#142B45",
    shadowOpacity: 0.035,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  contactIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  contactInfo: {
    flex: 1,
  },

  contactTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 7,
  },

  contactTitle: {
    color: C.navy,
    fontWeight: "900",
    fontSize: 12,
  },

  contactSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 6,
  },

  recommendedTag: {
    backgroundColor: C.goldSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  recommendedText: {
    color: "#A77A14",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  contactArrow: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: C.card2,
    justifyContent: "center",
    alignItems: "center",
  },

  // FAQ

  faqCard: {
    marginHorizontal: 20,
    marginTop: 11,
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14,
    elevation: 1,
    shadowColor: C.navy,
    shadowOpacity: 0.025,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  faqQuestion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    minHeight: 37,
  },

  faqNumber: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: C.card3,
    alignItems: "center",
    justifyContent: "center",
  },

  faqNumberActive: {
    backgroundColor: C.goldSoft,
  },

  faqNumberText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
  },

  faqNumberTextActive: {
    color: "#A77A14",
  },

  questionText: {
    flex: 1,
    color: C.navy,
    fontSize: 11,
    fontWeight: "800",
    lineHeight: 18,
  },

  faqArrow: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.card2,
    alignItems: "center",
    justifyContent: "center",
  },

  faqArrowActive: {
    backgroundColor: C.navy,
  },

  answerContainer: {
    flexDirection: "row",
    marginTop: 13,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: C.border,
    gap: 11,
  },

  answerLine: {
    width: 3,
    borderRadius: 3,
    backgroundColor: C.gold,
  },

  answerText: {
    flex: 1,
    color: C.muted,
    fontSize: 11,
    lineHeight: 19,
  },

  // LEGAL CARDS

  legalContainer: {
    marginTop: 5,
  },

  pageCard: {
    marginHorizontal: 20,
    padding: 13,
    borderRadius: 17,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 72,
    elevation: 1,
    shadowColor: C.navy,
    shadowOpacity: 0.025,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  legalSpacer: {
    height: 9,
  },

  pageIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: C.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E5C8",
    justifyContent: "center",
    alignItems: "center",
  },

  pageInfo: {
    flex: 1,
  },

  pageTitle: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "900",
  },

  pageSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 5,
    lineHeight: 14,
  },

  pageArrow: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.card2,
    alignItems: "center",
    justifyContent: "center",
  },

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },

  // TRUST CARD

  trustCard: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 17,
    backgroundColor: C.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#E9DFBF",
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    elevation: 2,
    shadowColor: "#B9A46D",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },

  trustIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: C.goldSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  trustTitle: {
    color: C.navy,
    fontWeight: "900",
    fontSize: 12,
  },

  trustDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
    lineHeight: 16,
  },

  // FOOTER

  footer: {
    paddingHorizontal: 20,
    paddingTop: 29,
    paddingBottom: 15,
    alignItems: "center",
    marginTop: 10,
  },

  footerLogo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  footerLogoIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: C.gold,
    justifyContent: "center",
    alignItems: "center",
  },

  footerTitle: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: -0.3,
  },

  footerText: {
    color: C.muted,
    fontSize: 10,
    marginTop: 8,
    letterSpacing: 0.5,
  },

  footerLine: {
    height: 1,
    width: "100%",
    backgroundColor: C.border,
    marginTop: 21,
  },

  footerLinks: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginTop: 18,
  },

  footerLink: {
    color: C.navy,
    fontSize: 10,
    fontWeight: "700",
  },

  footerDivider: {
    width: 1,
    height: 12,
    backgroundColor: C.border,
  },

  footerCopyright: {
    color: C.lightMuted,
    fontSize: 9,
    marginTop: 17,
  },
});