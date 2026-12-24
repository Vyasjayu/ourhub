import React, { useMemo } from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Linking,
  Pressable,
  Alert,
  useWindowDimensions,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import {
  ArrowUpRight,
  Clock3,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  ChevronRight,
  CheckCircle2,
  CreditCard,
  LifeBuoy,
  Sparkles,
} from "lucide-react-native";

// Global Language Context
import { useLanguage } from "../../src/context/LanguageContext";

// --------------------------------------------------
// COLORS - PREMIUM WHITE THEME
// --------------------------------------------------

const GOLD = "#C8952E";
const GOLD_LIGHT = "#DFAE45";

const BG = "#F6F8FC";
const CARD = "#FFFFFF";
const BORDER = "#E7ECF3";

const TEXT = "#172B45";
const MUTED = "#68778B";
const NAVY = "#10243A";

const SOFT_GOLD = "#FFF7E7";
const SOFT_BLUE = "#F2F6FB";

// CONTACT DETAILS
const PHONE_NUMBER = "+918878632431";
const DISPLAY_PHONE = "+91 8878632431";
const SUPPORT_EMAIL = "support@ourhubservices.com";

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  en: {
    brand: "OURHUB SUPPORT",
    availability: "SUPPORT INFORMATION",

    heroTitle: "We're here to",
    heroHighlight: "help you.",
    heroDescription:
      "Questions about bookings, payments, cancellations or our services? Reach out to the OurHub support team using the contact options below.",

    call: "Call Us",
    email: "Email Us",
    heroNote: "We're here to help with your service queries.",

    contactEyebrow: "GET IN TOUCH",
    contactTitle: "Contact Information",
    contactSubtitle:
      "Choose the most convenient way to reach us.",

    contacts: [
      {
        label: "Business / Owner",
        value: "Jayant Vyas",
        type: "info",
      },
      {
        label: "Support Email",
        value: SUPPORT_EMAIL,
        type: "email",
      },
      {
        label: "Phone",
        value: DISPLAY_PHONE,
        type: "phone",
      },
      {
        label: "Working Hours",
        value: "Monday – Saturday\n9:00 AM – 8:00 PM",
        type: "info",
      },
    ],

    tapCall: "Tap to call",
    tapEmail: "Tap to send an email",

    addressEyebrow: "BUSINESS ADDRESS",
    addressTitle: "OurHub Services",
    addressDescription:
      "Business address will be displayed here.",
    addressStatus: "Address details pending",

    supportEyebrow: "WE'RE HERE TO ASSIST",
    supportTitle: "How can we help?",
    supportSubtitle: "Find the type of assistance you need.",

    supportCardTitle: "Customer Support",
    supportCardSubtitle:
      "Support for your OurHub experience",
    supportDescription:
      "Contact us for assistance with service bookings, payments, provider information, technical issues, cancellations and refund requests.",

    topics: [
      "Service bookings",
      "Payment queries",
      "Cancellations & refunds",
      "Provider information",
      "Technical issues",
    ],

    supportEmailButton: "Contact Support by Email",

    paymentTitle: "Payment & Refund Support",
    paymentSubtitle:
      "Help with transaction-related questions",
    paymentDescription:
      "For payment failures, duplicate payments, cancellation requests or refund-related queries, contact us using the email or phone number above. Keep your booking details or payment reference available so we can assist you efficiently.",

    tipTitle: "For faster assistance",
    tipDescription:
      "Mention your booking ID or payment reference when contacting support. Never share your OTP, PIN or password.",

    finalTitle: "Need assistance?",
    finalDescription:
      "Reach out to OurHub Services through a call or email for support with your queries.",
    finalButton: "Contact Support",

    footerBrand: "OURHUB SERVICES",
    footerTagline: "ALL SERVICES. ONE HUB.",

    unableTitle: "Unable to open",
    unableMessage:
      "This action is not supported on your device.",
    errorTitle: "Something went wrong",
    errorMessage:
      "Please try again or contact support another way.",

    emailSubject: "OurHub Services Support Request",
  },

  hi: {
    brand: "OURHUB सहायता",
    availability: "सहायता संबंधी जानकारी",

    heroTitle: "हम यहाँ हैं",
    heroHighlight: "आपकी सहायता के लिए।",
    heroDescription:
      "बुकिंग, भुगतान, कैंसिलेशन या हमारी सेवाओं से संबंधित कोई सवाल है? नीचे दिए गए संपर्क विकल्पों के माध्यम से OurHub की सहायता टीम से जुड़ें।",

    call: "कॉल करें",
    email: "ईमेल करें",
    heroNote:
      "आपकी सेवाओं से जुड़े सवालों में सहायता के लिए हम यहाँ हैं।",

    contactEyebrow: "हमसे संपर्क करें",
    contactTitle: "संपर्क जानकारी",
    contactSubtitle:
      "हमसे जुड़ने का सबसे सुविधाजनक तरीका चुनें।",

    contacts: [
      {
        label: "व्यवसाय / संचालक",
        value: "जयंत व्यास",
        type: "info",
      },
      {
        label: "सहायता ईमेल",
        value: SUPPORT_EMAIL,
        type: "email",
      },
      {
        label: "फोन नंबर",
        value: DISPLAY_PHONE,
        type: "phone",
      },
      {
        label: "कार्य समय",
        value: "सोमवार – शनिवार\nसुबह 9:00 – रात 8:00 बजे",
        type: "info",
      },
    ],

    tapCall: "कॉल करने के लिए टैप करें",
    tapEmail: "ईमेल भेजने के लिए टैप करें",

    addressEyebrow: "व्यावसायिक पता",
    addressTitle: "OurHub Services",
    addressDescription:
      "व्यावसायिक पता यहाँ प्रदर्शित किया जाएगा।",
    addressStatus: "पते की जानकारी उपलब्ध होना बाकी है",

    supportEyebrow: "हम आपकी सहायता के लिए हैं",
    supportTitle: "हम आपकी कैसे मदद कर सकते हैं?",
    supportSubtitle:
      "अपनी आवश्यकता के अनुसार सहायता प्राप्त करें।",

    supportCardTitle: "ग्राहक सहायता",
    supportCardSubtitle:
      "आपके OurHub अनुभव के लिए सहायता",
    supportDescription:
      "सेवा बुकिंग, भुगतान, सेवा प्रदाता की जानकारी, तकनीकी समस्याओं, कैंसिलेशन और रिफंड से संबंधित सहायता के लिए हमसे संपर्क करें।",

    topics: [
      "सेवा बुकिंग",
      "भुगतान संबंधी सवाल",
      "कैंसिलेशन और रिफंड",
      "सेवा प्रदाता की जानकारी",
      "तकनीकी समस्याएँ",
    ],

    supportEmailButton: "ईमेल द्वारा सहायता प्राप्त करें",

    paymentTitle: "भुगतान और रिफंड सहायता",
    paymentSubtitle:
      "लेन-देन से संबंधित सवालों में सहायता",

    paymentDescription:
      "भुगतान असफल होने, एक से अधिक बार भुगतान होने, बुकिंग कैंसिलेशन या रिफंड से संबंधित सवालों के लिए ऊपर दिए गए ईमेल या फोन नंबर पर संपर्क करें। बेहतर सहायता के लिए अपनी बुकिंग जानकारी या पेमेंट रेफरेंस अपने पास रखें।",

    tipTitle: "जल्दी सहायता पाने के लिए",
    tipDescription:
      "सहायता टीम से संपर्क करते समय अपना बुकिंग ID या पेमेंट रेफरेंस बताएँ। अपना OTP, PIN या पासवर्ड कभी भी किसी के साथ साझा न करें।",

    finalTitle: "क्या आपको सहायता चाहिए?",
    finalDescription:
      "अपने सवालों और समस्याओं के समाधान के लिए OurHub Services से फोन या ईमेल के माध्यम से संपर्क करें।",

    finalButton: "सहायता के लिए संपर्क करें",

    footerBrand: "OURHUB SERVICES",
    footerTagline: "सभी सेवाएँ। एक ही प्लेटफॉर्म।",

    unableTitle: "लिंक नहीं खुल सका",
    unableMessage:
      "यह सुविधा आपके डिवाइस पर उपलब्ध नहीं है।",
    errorTitle: "कुछ समस्या हुई",
    errorMessage:
      "कृपया दोबारा प्रयास करें या किसी अन्य माध्यम से सहायता टीम से संपर्क करें।",

    emailSubject: "OurHub Services सहायता अनुरोध",
  },
};

// --------------------------------------------------
// OPEN EXTERNAL LINKS
// --------------------------------------------------

async function openExternalLink(
  url: string,
  language: "en" | "hi"
) {
  const t = translations[language];

  try {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert(t.unableTitle, t.unableMessage);
      return;
    }

    await Linking.openURL(url);
  } catch {
    Alert.alert(t.errorTitle, t.errorMessage);
  }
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
  size = 21,
}: {
  icon: any;
  size?: number;
}) {
  return (
    <View style={styles.iconTile}>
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

export default function ContactScreen() {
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

  // CALL ACTION
  const handleCall = () => {
    openExternalLink(
      `tel:${PHONE_NUMBER}`,
      language
    );
  };

  // EMAIL ACTION
  const handleEmail = () => {
    openExternalLink(
      `mailto:${SUPPORT_EMAIL}`,
      language
    );
  };

  // SUPPORT EMAIL WITH SUBJECT
  const openSupportEmail = () => {
    const subject = encodeURIComponent(t.emailSubject);

    openExternalLink(
      `mailto:${SUPPORT_EMAIL}?subject=${subject}`,
      language
    );
  };

  // CONTACT ITEM ACTION
  const handleContactItem = (type: string) => {
    if (type === "phone") {
      handleCall();
    } else if (type === "email") {
      handleEmail();
    }
  };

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
          colors={[
            "#FFFFFF",
            "#FFFCF5",
            "#FFF8E9",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroGlow} />

          <View style={styles.heroTopRow}>
            <View style={styles.heroIcon}>
              <Headphones
                size={29}
                color={GOLD}
                strokeWidth={1.7}
              />
            </View>

            <View style={styles.brandBadge}>
              <Sparkles
                size={13}
                color={GOLD}
              />

              <Text style={styles.brandBadgeText}>
                {t.brand}
              </Text>
            </View>
          </View>

          <View style={styles.availabilityBadge}>
            <View style={styles.availabilityDot} />

            <Text style={styles.availabilityText}>
              {t.availability}
            </Text>
          </View>

          <Text
            style={[
              styles.heroTitle,
              compact && styles.heroTitleCompact,
            ]}
          >
            {t.heroTitle}{"\n"}
            <Text style={styles.goldText}>
              {t.heroHighlight}
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t.heroDescription}
          </Text>

          {/* QUICK ACTIONS */}
          <View style={styles.quickActions}>
            <Pressable
              onPress={handleCall}
              accessibilityRole="button"
              accessibilityLabel={t.call}
              style={({ pressed }) => [
                styles.primaryAction,
                pressed && styles.pressed,
              ]}
            >
              <Phone
                size={17}
                color="#FFFFFF"
              />

              <Text style={styles.primaryActionText}>
                {t.call}
              </Text>

              <ArrowUpRight
                size={15}
                color="#FFFFFF"
              />
            </Pressable>

            <Pressable
              onPress={handleEmail}
              accessibilityRole="button"
              accessibilityLabel={t.email}
              style={({ pressed }) => [
                styles.secondaryAction,
                pressed && styles.pressed,
              ]}
            >
              <Mail
                size={17}
                color={GOLD}
              />

              <Text style={styles.secondaryActionText}>
                {t.email}
              </Text>
            </Pressable>
          </View>

          <View style={styles.heroBottomNote}>
            <ShieldCheck
              size={16}
              color={GOLD}
            />

            <Text style={styles.heroBottomText}>
              {t.heroNote}
            </Text>
          </View>
        </LinearGradient>

        {/* CONTACT INFORMATION */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.contactEyebrow}
            title={t.contactTitle}
            subtitle={t.contactSubtitle}
          />

          <View style={styles.contactList}>
            {t.contacts.map((item, index) => {
              const clickable =
                item.type === "phone" ||
                item.type === "email";

              const Icon =
                item.type === "phone"
                  ? Phone
                  : item.type === "email"
                    ? Mail
                    : index === 0
                      ? UserRound
                      : Clock3;

              return (
                <React.Fragment key={item.label}>
                  {clickable ? (
                    <Pressable
                      onPress={() =>
                        handleContactItem(item.type)
                      }
                      accessibilityRole="button"
                      style={({ pressed }) => [
                        pressed && styles.rowPressed,
                      ]}
                    >
                      <View style={styles.contactRow}>
                        <View style={styles.contactIcon}>
                          <Icon
                            size={20}
                            color={GOLD}
                            strokeWidth={1.8}
                          />
                        </View>

                        <View style={styles.contactInfo}>
                          <Text style={styles.contactLabel}>
                            {item.label}
                          </Text>

                          <Text style={styles.contactValue}>
                            {item.value}
                          </Text>

                          <Text style={styles.contactActionHint}>
                            {item.type === "phone"
                              ? t.tapCall
                              : t.tapEmail}
                          </Text>
                        </View>

                        <View style={styles.contactArrow}>
                          <ArrowUpRight
                            size={17}
                            color={GOLD}
                          />
                        </View>
                      </View>
                    </Pressable>
                  ) : (
                    <View style={styles.contactRow}>
                      <View style={styles.contactIcon}>
                        <Icon
                          size={20}
                          color={GOLD}
                          strokeWidth={1.8}
                        />
                      </View>

                      <View style={styles.contactInfo}>
                        <Text style={styles.contactLabel}>
                          {item.label}
                        </Text>

                        <Text style={styles.contactValue}>
                          {item.value}
                        </Text>
                      </View>
                    </View>
                  )}

                  {index !== t.contacts.length - 1 ? (
                    <View style={styles.rowDivider} />
                  ) : null}
                </React.Fragment>
              );
            })}
          </View>
        </View>

        {/* BUSINESS ADDRESS */}
        <View style={styles.section}>
          <View style={styles.addressCard}>
            <LinearGradient
              colors={["#FFFFFF", "#F7F9FD"]}
              style={styles.addressGradient}
            >
              <View style={styles.addressIcon}>
                <MapPin
                  size={22}
                  color={GOLD}
                  strokeWidth={1.8}
                />
              </View>

              <View style={styles.addressContent}>
                <Text style={styles.eyebrow}>
                  {t.addressEyebrow}
                </Text>

                <Text style={styles.addressTitle}>
                  {t.addressTitle}
                </Text>

                <Text style={styles.addressDescription}>
                  {t.addressDescription}
                </Text>

                <View style={styles.addressStatus}>
                  <View style={styles.addressStatusDot} />

                  <Text style={styles.addressStatusText}>
                    {t.addressStatus}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* CUSTOMER SUPPORT */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={t.supportEyebrow}
            title={t.supportTitle}
            subtitle={t.supportSubtitle}
          />

          <View style={styles.supportCard}>
            <View style={styles.supportTop}>
              <IconTile
                icon={LifeBuoy}
                size={24}
              />

              <View style={styles.supportTopText}>
                <Text style={styles.supportCardTitle}>
                  {t.supportCardTitle}
                </Text>

                <Text style={styles.supportCardSubtitle}>
                  {t.supportCardSubtitle}
                </Text>
              </View>
            </View>

            <Text style={styles.supportDescription}>
              {t.supportDescription}
            </Text>

            <View style={styles.topicsWrap}>
              {t.topics.map((topic) => (
                <View
                  key={topic}
                  style={styles.topicChip}
                >
                  <CheckCircle2
                    size={13}
                    color={GOLD}
                  />

                  <Text style={styles.topicText}>
                    {topic}
                  </Text>
                </View>
              ))}
            </View>

            <Pressable
              onPress={openSupportEmail}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.supportEmailButton,
                pressed && styles.pressed,
              ]}
            >
              <Mail
                size={16}
                color={GOLD}
              />

              <Text style={styles.supportEmailText}>
                {t.supportEmailButton}
              </Text>

              <ChevronRight
                size={17}
                color={GOLD}
              />
            </Pressable>
          </View>
        </View>

        {/* PAYMENT & REFUND */}
        <View style={styles.section}>
          <View style={styles.paymentCard}>
            <View style={styles.paymentHeader}>
              <View style={styles.paymentIcon}>
                <CreditCard
                  size={22}
                  color={GOLD}
                  strokeWidth={1.8}
                />
              </View>

              <View style={styles.paymentHeaderText}>
                <Text style={styles.paymentTitle}>
                  {t.paymentTitle}
                </Text>

                <Text style={styles.paymentSubtitle}>
                  {t.paymentSubtitle}
                </Text>
              </View>
            </View>

            <Text style={styles.paymentDescription}>
              {t.paymentDescription}
            </Text>

            <View style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <ShieldCheck
                  size={17}
                  color={GOLD}
                />
              </View>

              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>
                  {t.tipTitle}
                </Text>

                <Text style={styles.tipDescription}>
                  {t.tipDescription}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* FINAL CTA */}
        <View style={styles.finalSection}>
          <LinearGradient
            colors={[
              "#FFFFFF",
              "#FFFCF5",
              "#FFF7E8",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.finalCard}
          >
            <View style={styles.finalGlow} />

            <View style={styles.finalIcon}>
              <Headphones
                size={25}
                color={GOLD}
                strokeWidth={1.8}
              />
            </View>

            <Text style={styles.finalTitle}>
              {t.finalTitle}
            </Text>

            <Text style={styles.finalDescription}>
              {t.finalDescription}
            </Text>

            <Pressable
              onPress={handleCall}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.finalButton,
                pressed && styles.pressed,
              ]}
            >
              <Phone
                size={17}
                color="#FFFFFF"
              />

              <Text style={styles.finalButtonText}>
                {t.finalButton}
              </Text>

              <ArrowUpRight
                size={16}
                color="#FFFFFF"
              />
            </Pressable>

            <Pressable
              onPress={handleEmail}
              accessibilityRole="button"
              style={styles.finalEmailLink}
            >
              <Mail
                size={14}
                color={GOLD}
              />

              <Text style={styles.finalEmailText}>
                {SUPPORT_EMAIL}
              </Text>
            </Pressable>

            <View style={styles.finalDivider} />

            <Text style={styles.footerBrand}>
              {t.footerBrand}
            </Text>

            <Text style={styles.footerTagline}>
              {t.footerTagline}
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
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
    padding: 21,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: "#F0E4CA",
    shadowColor: "#26364A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
  },

  heroGlow: {
    position: "absolute",
    top: -70,
    right: -55,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0DFBA",
  },

  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#EEDDBB",
    backgroundColor: "#FFFAEF",
  },

  brandBadgeText: {
    color: NAVY,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  availabilityBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 23,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#CDEBDD",
    backgroundColor: "#EFFAF4",
  },

  availabilityDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#25A56A",
  },

  availabilityText: {
    color: "#25865A",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  heroTitle: {
    color: NAVY,
    fontSize: 32,
    lineHeight: 43,
    fontWeight: "900",
    letterSpacing: -0.5,
    marginTop: 19,
  },

  heroTitleCompact: {
    fontSize: 27,
    lineHeight: 38,
  },

  goldText: {
    color: GOLD,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 23,
    marginTop: 14,
  },

  quickActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 23,
  },

  primaryAction: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: GOLD,
  },

  primaryActionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  secondaryAction: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E8D6B2",
    backgroundColor: "#FFFFFF",
  },

  secondaryActionText: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "800",
  },

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },

  heroBottomNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 19,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#EDE6D9",
  },

  heroBottomText: {
    flex: 1,
    color: MUTED,
    fontSize: 10,
    lineHeight: 19,
  },

  // SECTION

  section: {
    marginTop: 31,
  },

  sectionHeading: {
    marginBottom: 16,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  eyebrowLine: {
    width: 18,
    height: 2,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.9,
  },

  sectionTitle: {
    color: NAVY,
    fontSize: 22,
    lineHeight: 34,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 21,
    marginTop: 5,
  },

  // CONTACT INFORMATION

  contactList: {
    overflow: "hidden",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    shadowColor: "#25364A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },

  contactIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F0E2C5",
    backgroundColor: SOFT_GOLD,
  },

  contactInfo: {
    flex: 1,
    minWidth: 0,
  },

  contactLabel: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  contactValue: {
    color: NAVY,
    fontSize: 12,
    lineHeight: 21,
    fontWeight: "700",
    marginTop: 5,
  },

  contactActionHint: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "700",
    marginTop: 4,
  },

  contactArrow: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
  },

  rowDivider: {
    height: 1,
    marginLeft: 72,
    backgroundColor: BORDER,
  },

  rowPressed: {
    backgroundColor: "#F7F9FC",
  },

  // BUSINESS ADDRESS

  addressCard: {
    overflow: "hidden",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    shadowColor: "#25364A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  addressGradient: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 18,
  },

  addressIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
  },

  addressContent: {
    flex: 1,
  },

  addressTitle: {
    color: NAVY,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 9,
  },

  addressDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 21,
    marginTop: 6,
  },

  addressStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
  },

  addressStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
  },

  addressStatusText: {
    color: "#9A742D",
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 18,
  },

  // CUSTOMER SUPPORT

  supportCard: {
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    shadowColor: "#25364A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  supportTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  iconTile: {
    width: 49,
    height: 49,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F0E2C5",
  },

  supportTopText: {
    flex: 1,
  },

  supportCardTitle: {
    color: NAVY,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "800",
  },

  supportCardSubtitle: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 18,
    marginTop: 5,
  },

  supportDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 22,
    marginTop: 17,
  },

  topicsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
  },

  topicChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: SOFT_BLUE,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },

  topicText: {
    color: NAVY,
    fontSize: 10,
    fontWeight: "600",
  },

  supportEmailButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EBDAB8",
    backgroundColor: SOFT_GOLD,
  },

  supportEmailText: {
    flex: 1,
    color: NAVY,
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
  },

  // PAYMENT & REFUND

  paymentCard: {
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    shadowColor: "#25364A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  paymentHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  paymentIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
  },

  paymentHeaderText: {
    flex: 1,
  },

  paymentTitle: {
    color: NAVY,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: "800",
  },

  paymentSubtitle: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 18,
    marginTop: 4,
  },

  paymentDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 22,
    marginTop: 17,
  },

  tipCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
    padding: 13,
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EDE0C5",
    backgroundColor: "#FFFAF0",
  },

  tipIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: "#9A742D",
    fontSize: 11,
    lineHeight: 19,
    fontWeight: "800",
  },

  tipDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 20,
    marginTop: 5,
  },

  // FINAL CTA

  finalSection: {
    marginTop: 31,
  },

  finalCard: {
    position: "relative",
    overflow: "hidden",
    alignItems: "center",
    padding: 23,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#EEDDBB",
    shadowColor: "#25364A",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.06,
    shadowRadius: 15,
    elevation: 3,
  },

  finalGlow: {
    position: "absolute",
    top: -70,
    right: -35,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(223,174,69,0.12)",
  },

  finalIcon: {
    width: 57,
    height: 57,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#EEDDBB",
    backgroundColor: SOFT_GOLD,
  },

  finalTitle: {
    color: NAVY,
    fontSize: 22,
    lineHeight: 32,
    fontWeight: "900",
    marginTop: 17,
    textAlign: "center",
  },

  finalDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 9,
  },

  finalButton: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 15,
    backgroundColor: GOLD,
  },

  finalButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  finalEmailLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 16,
    paddingHorizontal: 4,
  },

  finalEmailText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "700",
  },

  finalDivider: {
    height: 1,
    alignSelf: "stretch",
    backgroundColor: BORDER,
    marginTop: 22,
    marginBottom: 17,
  },

  footerBrand: {
    color: NAVY,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 2,
  },

  footerTagline: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginTop: 7,
    textAlign: "center",
  },

  bottomSpace: {
    height: 18,
  },
});