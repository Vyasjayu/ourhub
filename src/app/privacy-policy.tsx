import React, { useState } from "react";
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
import {
  BadgeCheck,
  ChevronDown,
  CircleHelp,
  Cookie,
  Database,
  FileCheck2,
  Globe2,
  KeyRound,
  LockKeyhole,
  Mail,
  RefreshCw,
  Scale,
  ShieldCheck,
  UserRound,
} from "lucide-react-native";

import { useLanguage } from "../../src/context/LanguageContext";

// --------------------------------------------------
// COLORS - WHITE PREMIUM THEME
// --------------------------------------------------

const COLORS = {
  background: "#F5F7FB",
  card: "#FFFFFF",
  cardLight: "#F8FAFC",
  gold: "#C58D22",
  goldLight: "#D8A43B",
  white: "#FFFFFF",
  text: "#172B45",
  muted: "#68778B",
  border: "#E5EAF1",
  goldBorder: "#EBD9B5",
  green: "#159B68",
  navy: "#10243A",
  softGold: "#FFF8E9",
  softBlue: "#F1F5FA",
};

const SUPPORT_EMAIL = "support@ourhubservices.com";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type PolicySection = {
  number: string;
  title: string;
  icon: React.ComponentType<any>;
  paragraphs?: string[];
  bullets?: string[];
};

// --------------------------------------------------
// ENGLISH CONTENT
// --------------------------------------------------

const EN = {
  heroBadge: "YOUR PRIVACY MATTERS",
  heroTitle: "Privacy built around",
  heroHighlight: "trust.",
  heroDescription:
    "This Privacy Policy explains how OurHub Services collects, uses, protects, and manages information when you use our website and services.",

  highlights: [
    { title: "Secure", caption: "By design" },
    { title: "Protected", caption: "Your data" },
    { title: "Transparent", caption: "Clear policies" },
  ],

  introEyebrow: "INTRODUCTION",
  introTitle: "Our commitment to privacy",
  introText:
    "At OurHub Services, we respect your privacy and are committed to protecting your personal information. We aim to provide a transparent experience so you understand what information we collect and why we use it.",

  detailsEyebrow: "PRIVACY DETAILS",
  detailsTitle: "Your information",
  sectionHint: "Tap any section to read the details.",
  sectionLabel: "SECTION",

  supportEyebrow: "PRIVACY SUPPORT",
  supportTitle: "Have a privacy question?",
  supportDescription:
    "If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, our support team is available to assist you.",
  supportButton: "Contact Privacy Support",
  emailUnavailable: "Email app unavailable",
  emailError: "Please email us at",

  statusLabel: "POLICY STATUS",
  updatedText: "Last Updated: August 2026",
  activePolicy: "Active Policy",

  brandTagline: "ALL SERVICES. ONE HUB.",
  brandCaption: "Built around trust. Focused on service.",

  sections: [
    {
      number: "01",
      icon: Database,
      title: "Information We Collect",
      paragraphs: [
        "We may collect information that you provide directly when creating an account, making a booking, contacting us, or using our services.",
      ],
      bullets: [
        "Name, mobile number, and email address.",
        "Service booking details, preferences, and appointment information.",
        "Address, city, landmark, or location details when required.",
        "Payment-related information such as transaction status, reference, order details, and payment method.",
        "Device, browser, IP address, and basic technical information used for security and performance.",
      ],
    },
    {
      number: "02",
      icon: LockKeyhole,
      title: "Payment Information",
      paragraphs: [
        "Payments may be processed through authorized third-party payment gateways or payment service providers.",
        "Sensitive payment credentials such as your full card number, card security code, UPI PIN, OTP, or banking credentials are not stored by OurHub Services unless explicitly required and permitted by applicable law.",
        "We may receive limited transaction information such as payment status, transaction ID, order ID, payment method, and refund status for managing your booking.",
        "Payment transactions are also subject to the terms and privacy policies of the applicable payment service provider.",
      ],
    },
    {
      number: "03",
      icon: BadgeCheck,
      title: "How We Use Your Information",
      bullets: [
        "To create and manage your account.",
        "To process and manage service bookings.",
        "To coordinate with service professionals when necessary to fulfill your booking.",
        "To process and verify payments and refunds.",
        "To send booking confirmations, updates, and service-related communications.",
        "To provide customer support and resolve service issues.",
        "To improve our website, services, security, and customer experience.",
        "To detect, prevent, and investigate fraudulent or unauthorized activities.",
        "To comply with applicable legal, regulatory, and governmental requirements.",
      ],
    },
    {
      number: "04",
      icon: UserRound,
      title: "Sharing of Information",
      paragraphs: [
        "We do not sell or rent your personal information to third parties. Information may be shared only when reasonably necessary to provide the requested service or operate our platform.",
      ],
      bullets: [
        "With verified or assigned service professionals when required to fulfill your booking.",
        "With payment gateways or service providers for processing and verifying transactions.",
        "With technology, hosting, security, or support providers that help operate our platform.",
        "When required by applicable law, court order, government authority, or legal process.",
      ],
    },
    {
      number: "05",
      icon: ShieldCheck,
      title: "Data Security",
      paragraphs: [
        "We use reasonable technical and organizational security measures designed to protect your personal information from unauthorized access, misuse, alteration, loss, or disclosure.",
        "However, no internet-based service can guarantee absolute security. We continuously work to improve the security and reliability of our platform.",
      ],
    },
    {
      number: "06",
      icon: Database,
      title: "Data Retention",
      paragraphs: [
        "We retain personal and booking information only for as long as reasonably necessary to provide our services, maintain business records, resolve disputes, prevent fraud, and comply with applicable legal and regulatory requirements.",
      ],
    },
    {
      number: "07",
      icon: Cookie,
      title: "Cookies & Similar Technologies",
      paragraphs: [
        "Our website may use cookies and similar technologies to maintain functionality, remember preferences, understand website usage, improve performance, and enhance your browsing experience.",
        "You may be able to manage or disable cookies through your browser settings. Some website features may not function properly if certain cookies are disabled.",
      ],
    },
    {
      number: "08",
      icon: KeyRound,
      title: "Your Privacy Choices",
      paragraphs: [
        "Depending on applicable law, you may request access to, correction of, or deletion of certain personal information associated with your account. You may also contact us if you have questions about how your information is being used.",
      ],
    },
    {
      number: "09",
      icon: Globe2,
      title: "Third-Party Services & Links",
      paragraphs: [
        "Our website may contain links or integrations to third-party services, including payment and communication providers. We are not responsible for the privacy practices of third-party websites or services. We recommend reviewing their respective privacy policies before providing information.",
      ],
    },
    {
      number: "10",
      icon: RefreshCw,
      title: "Policy Updates",
      paragraphs: [
        "We may update this Privacy Policy from time to time to reflect changes in our services, technology, legal requirements, or business practices. Updated versions will be published on this page with the revised effective date where appropriate.",
      ],
    },
  ],
};

// --------------------------------------------------
// HINDI CONTENT
// --------------------------------------------------

const HI = {
  heroBadge: "आपकी गोपनीयता हमारे लिए महत्वपूर्ण है",
  heroTitle: "आपकी गोपनीयता की",
  heroHighlight: "विश्वास के साथ सुरक्षा।",
  heroDescription:
    "यह गोपनीयता नीति बताती है कि OurHub Services हमारी वेबसाइट और सेवाओं का उपयोग करते समय आपकी जानकारी कैसे एकत्र, उपयोग, सुरक्षित और प्रबंधित करता है।",

  highlights: [
    { title: "सुरक्षित", caption: "सुरक्षा के साथ" },
    { title: "संरक्षित", caption: "आपका डेटा" },
    { title: "पारदर्शी", caption: "स्पष्ट नीतियाँ" },
  ],

  introEyebrow: "परिचय",
  introTitle: "आपकी गोपनीयता के प्रति हमारी प्रतिबद्धता",
  introText:
    "OurHub Services में हम आपकी गोपनीयता का सम्मान करते हैं और आपकी व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध हैं। हमारा उद्देश्य आपको एक पारदर्शी अनुभव देना है, ताकि आप समझ सकें कि हम कौन-सी जानकारी एकत्र करते हैं और उसका उपयोग क्यों करते हैं।",

  detailsEyebrow: "गोपनीयता का विवरण",
  detailsTitle: "आपकी जानकारी",
  sectionHint: "विस्तार से पढ़ने के लिए किसी भी सेक्शन पर टैप करें।",
  sectionLabel: "सेक्शन",

  supportEyebrow: "गोपनीयता सहायता",
  supportTitle: "क्या आपको गोपनीयता से जुड़ा कोई सवाल है?",
  supportDescription:
    "इस गोपनीयता नीति या आपकी व्यक्तिगत जानकारी से संबंधित किसी सवाल, चिंता या अनुरोध के लिए हमारी सपोर्ट टीम आपकी सहायता के लिए उपलब्ध है।",
  supportButton: "गोपनीयता सहायता से संपर्क करें",
  emailUnavailable: "ईमेल ऐप उपलब्ध नहीं है",
  emailError: "कृपया हमें इस ईमेल पर लिखें:",

  statusLabel: "नीति की स्थिति",
  updatedText: "अंतिम अपडेट: अगस्त 2026",
  activePolicy: "सक्रिय नीति",

  brandTagline: "सभी सेवाएँ। एक ही हब।",
  brandCaption: "विश्वास के साथ निर्मित। सेवा के लिए समर्पित।",

  sections: [
    {
      number: "01",
      icon: Database,
      title: "हम कौन-सी जानकारी एकत्र करते हैं",
      paragraphs: [
        "जब आप अकाउंट बनाते हैं, बुकिंग करते हैं, हमसे संपर्क करते हैं या हमारी सेवाओं का उपयोग करते हैं, तब आपके द्वारा दी गई जानकारी हम एकत्र कर सकते हैं।",
      ],
      bullets: [
        "आपका नाम, मोबाइल नंबर और ईमेल पता।",
        "सेवा बुकिंग का विवरण, आपकी पसंद और अपॉइंटमेंट की जानकारी।",
        "आवश्यकता पड़ने पर पता, शहर, लैंडमार्क या लोकेशन की जानकारी।",
        "भुगतान से जुड़ी जानकारी, जैसे ट्रांजैक्शन की स्थिति, रेफरेंस, ऑर्डर विवरण और भुगतान का तरीका।",
        "डिवाइस, ब्राउज़र, IP एड्रेस और सुरक्षा व बेहतर प्रदर्शन के लिए आवश्यक तकनीकी जानकारी।",
      ],
    },
    {
      number: "02",
      icon: LockKeyhole,
      title: "भुगतान से जुड़ी जानकारी",
      paragraphs: [
        "भुगतान अधिकृत थर्ड-पार्टी पेमेंट गेटवे या भुगतान सेवा प्रदाताओं के माध्यम से प्रोसेस किए जा सकते हैं।",
        "आपके कार्ड का पूरा नंबर, कार्ड सिक्योरिटी कोड, UPI PIN, OTP या बैंकिंग पासवर्ड जैसी संवेदनशील जानकारी OurHub Services द्वारा स्टोर नहीं की जाती, जब तक लागू कानून के तहत इसकी स्पष्ट आवश्यकता और अनुमति न हो।",
        "आपकी बुकिंग को मैनेज करने के लिए हमें भुगतान की स्थिति, ट्रांजैक्शन ID, ऑर्डर ID, भुगतान का तरीका और रिफंड की स्थिति जैसी सीमित जानकारी प्राप्त हो सकती है।",
        "भुगतान से जुड़े लेन-देन संबंधित पेमेंट सेवा प्रदाता की शर्तों और गोपनीयता नीति के अधीन भी होते हैं।",
      ],
    },
    {
      number: "03",
      icon: BadgeCheck,
      title: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
      bullets: [
        "आपका अकाउंट बनाने और मैनेज करने के लिए।",
        "सेवा बुकिंग को प्रोसेस और मैनेज करने के लिए।",
        "बुकिंग पूरी करने के लिए आवश्यक होने पर सर्विस प्रोफेशनल से समन्वय करने के लिए।",
        "भुगतान और रिफंड को प्रोसेस व सत्यापित करने के लिए।",
        "बुकिंग कन्फर्मेशन, अपडेट और सेवा से संबंधित संदेश भेजने के लिए।",
        "ग्राहक सहायता देने और सेवा संबंधी समस्याओं को हल करने के लिए।",
        "हमारी वेबसाइट, सेवाओं, सुरक्षा और ग्राहक अनुभव को बेहतर बनाने के लिए।",
        "धोखाधड़ी या अनधिकृत गतिविधियों की पहचान करने और उन्हें रोकने के लिए।",
        "लागू कानूनी, नियामक और सरकारी आवश्यकताओं का पालन करने के लिए।",
      ],
    },
    {
      number: "04",
      icon: UserRound,
      title: "जानकारी किसके साथ साझा की जाती है",
      paragraphs: [
        "हम आपकी व्यक्तिगत जानकारी किसी तीसरे पक्ष को बेचते या किराए पर नहीं देते। जानकारी केवल तभी साझा की जा सकती है, जब अनुरोधित सेवा प्रदान करने या हमारे प्लेटफॉर्म को संचालित करने के लिए इसकी उचित आवश्यकता हो।",
      ],
      bullets: [
        "आपकी बुकिंग पूरी करने के लिए आवश्यक होने पर सत्यापित या नियुक्त सर्विस प्रोफेशनल के साथ।",
        "भुगतान प्रोसेस और सत्यापित करने के लिए पेमेंट गेटवे या सेवा प्रदाताओं के साथ।",
        "हमारे प्लेटफॉर्म को चलाने में सहायता करने वाले टेक्नोलॉजी, होस्टिंग, सुरक्षा या सपोर्ट प्रदाताओं के साथ।",
        "लागू कानून, न्यायालय के आदेश, सरकारी प्राधिकरण या कानूनी प्रक्रिया के तहत आवश्यक होने पर।",
      ],
    },
    {
      number: "05",
      icon: ShieldCheck,
      title: "डेटा की सुरक्षा",
      paragraphs: [
        "हम आपकी व्यक्तिगत जानकारी को अनधिकृत पहुँच, गलत उपयोग, बदलाव, नुकसान या सार्वजनिक होने से बचाने के लिए उचित तकनीकी और संगठनात्मक सुरक्षा उपाय अपनाते हैं।",
        "हालाँकि, इंटरनेट पर आधारित कोई भी सेवा पूरी सुरक्षा की गारंटी नहीं दे सकती। हम अपने प्लेटफॉर्म की सुरक्षा और विश्वसनीयता को लगातार बेहतर बनाने का प्रयास करते हैं।",
      ],
    },
    {
      number: "06",
      icon: Database,
      title: "डेटा कितने समय तक रखा जाता है",
      paragraphs: [
        "हम आपकी व्यक्तिगत और बुकिंग संबंधी जानकारी केवल उतने समय तक रखते हैं, जितना हमारी सेवाएँ प्रदान करने, व्यावसायिक रिकॉर्ड बनाए रखने, विवादों को हल करने, धोखाधड़ी रोकने और लागू कानूनी आवश्यकताओं का पालन करने के लिए उचित रूप से आवश्यक हो।",
      ],
    },
    {
      number: "07",
      icon: Cookie,
      title: "कुकीज़ और समान तकनीकें",
      paragraphs: [
        "हमारी वेबसाइट की कार्यक्षमता बनाए रखने, आपकी पसंद याद रखने, वेबसाइट के उपयोग को समझने, प्रदर्शन बेहतर बनाने और ब्राउज़िंग अनुभव को बेहतर करने के लिए कुकीज़ और इसी तरह की तकनीकों का उपयोग किया जा सकता है।",
        "आप अपने ब्राउज़र की सेटिंग्स से कुकीज़ को मैनेज या बंद कर सकते हैं। कुछ कुकीज़ बंद करने पर वेबसाइट के कुछ फीचर्स सही तरीके से काम नहीं कर सकते हैं।",
      ],
    },
    {
      number: "08",
      icon: KeyRound,
      title: "आपके गोपनीयता संबंधी अधिकार",
      paragraphs: [
        "लागू कानून के अनुसार, आप अपने अकाउंट से जुड़ी कुछ व्यक्तिगत जानकारी को देखने, उसमें सुधार करने या उसे हटाने का अनुरोध कर सकते हैं। आपकी जानकारी का उपयोग कैसे किया जा रहा है, इस बारे में सवाल होने पर भी आप हमसे संपर्क कर सकते हैं।",
      ],
    },
    {
      number: "09",
      icon: Globe2,
      title: "थर्ड-पार्टी सेवाएँ और लिंक",
      paragraphs: [
        "हमारी वेबसाइट पर पेमेंट और कम्युनिकेशन सेवाओं सहित थर्ड-पार्टी सेवाओं के लिंक या इंटीग्रेशन हो सकते हैं। थर्ड-पार्टी वेबसाइट या सेवाओं की गोपनीयता संबंधी प्रक्रियाओं के लिए हम जिम्मेदार नहीं हैं। अपनी जानकारी देने से पहले उनकी संबंधित गोपनीयता नीति पढ़ने की सलाह दी जाती है।",
      ],
    },
    {
      number: "10",
      icon: RefreshCw,
      title: "नीति में बदलाव",
      paragraphs: [
        "हम अपनी सेवाओं, तकनीक, कानूनी आवश्यकताओं या व्यावसायिक प्रक्रियाओं में बदलाव के अनुसार समय-समय पर इस गोपनीयता नीति को अपडेट कर सकते हैं। जहाँ उचित होगा, अपडेट की गई नीति और संशोधित प्रभावी तिथि इसी पेज पर प्रकाशित की जाएगी।",
      ],
    },
  ],
};

// --------------------------------------------------
// SECTION CARD
// --------------------------------------------------

function SectionCard({
  section,
  expanded,
  onPress,
  sectionLabel,
}: {
  section: PolicySection;
  expanded: boolean;
  onPress: () => void;
  sectionLabel: string;
}) {
  const Icon = section.icon;

  return (
    <View style={[styles.sectionCard, expanded && styles.sectionCardActive]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        style={({ pressed }) => [
          styles.sectionHeader,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.sectionIcon}>
          <Icon size={19} color={COLORS.gold} strokeWidth={1.8} />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionNumber}>
            {sectionLabel} {section.number}
          </Text>

          <Text style={styles.sectionTitle}>{section.title}</Text>
        </View>

        <View
          style={[
            styles.chevronBox,
            expanded && styles.chevronBoxActive,
          ]}
        >
          <ChevronDown
            size={17}
            color={expanded ? COLORS.gold : COLORS.muted}
            style={
              expanded
                ? { transform: [{ rotate: "180deg" }] }
                : undefined
            }
          />
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.sectionContent}>
          {section.paragraphs?.map((paragraph, index) => (
            <Text key={`p-${index}`} style={styles.bodyText}>
              {paragraph}
            </Text>
          ))}

          {section.bullets?.map((bullet, index) => (
            <View key={`b-${index}`} style={styles.bulletRow}>
              <View style={styles.bulletDot} />

              <Text style={[styles.bodyText, styles.bulletText]}>
                {bullet}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function PrivacyPolicyScreen() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const { language } = useLanguage();
  const isHindi = language === "hi";
  const t = isHindi ? HI : EN;

  const openEmail = async () => {
    const subject = isHindi
      ? "OurHub Services - गोपनीयता सहायता"
      : "OurHub Services - Privacy Support";

    const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        t.emailUnavailable,
        `${t.emailError} ${SUPPORT_EMAIL}`
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle="dark-content"
        // backgroundColor={COLORS.background}
      />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Ambient background accents */}
        <View pointerEvents="none" style={styles.ambientGold} />
        <View pointerEvents="none" style={styles.ambientBlue} />

        {/* Hero */}
        <LinearGradient
          colors={["#FFFFFF", "#FFF9ED", "#F5F8FD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <View style={styles.heroIcon}>
              <ShieldCheck
                size={29}
                color={COLORS.gold}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.heroBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.heroBadgeText}>{t.heroBadge}</Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            {t.heroTitle}{"\n"}
            <Text style={styles.goldText}>{t.heroHighlight}</Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t.heroDescription}
          </Text>

          <View style={styles.highlightRow}>
            {t.highlights.map((item, index) => {
              const HighlightIcon =
                index === 0
                  ? LockKeyhole
                  : index === 1
                    ? ShieldCheck
                    : Scale;

              return (
                <View key={item.title} style={styles.highlightCard}>
                  <HighlightIcon size={19} color={COLORS.gold} />
                  <Text style={styles.highlightTitle}>{item.title}</Text>
                  <Text style={styles.highlightCaption}>{item.caption}</Text>
                </View>
              );
            })}
          </View>
        </LinearGradient>

        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.headingRow}>
            <View style={styles.smallIcon}>
              <FileCheck2 size={20} color={COLORS.gold} />
            </View>

            <View style={styles.headingTextWrap}>
              <Text style={styles.eyebrow}>{t.introEyebrow}</Text>
              <Text style={styles.introTitle}>{t.introTitle}</Text>
            </View>
          </View>

          <Text style={styles.bodyText}>{t.introText}</Text>
        </View>

        {/* Policy sections */}
        <View style={styles.policyArea}>
          <View style={styles.policyHeading}>
            <Text style={styles.eyebrow}>{t.detailsEyebrow}</Text>
            <Text style={styles.pageSectionTitle}>{t.detailsTitle}</Text>
            <Text style={styles.sectionHint}>{t.sectionHint}</Text>
          </View>

          <View style={styles.accordionList}>
            {t.sections.map((section) => (
              <SectionCard
                key={section.number}
                section={section}
                sectionLabel={t.sectionLabel}
                expanded={expandedSection === section.number}
                onPress={() =>
                  setExpandedSection((current) =>
                    current === section.number ? null : section.number
                  )
                }
              />
            ))}
          </View>
        </View>

        {/* Privacy support */}
        <LinearGradient
          colors={["#FFFFFF", "#FFF9EC", "#F8FAFD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.supportCard}
        >
          <View style={styles.supportIcon}>
            <CircleHelp size={25} color={COLORS.gold} strokeWidth={1.8} />
          </View>

          <Text style={[styles.eyebrow, styles.supportEyebrow]}>
            {t.supportEyebrow}
          </Text>

          <Text style={styles.supportTitle}>{t.supportTitle}</Text>

          <Text style={styles.supportDescription}>
            {t.supportDescription}
          </Text>

          <Pressable
            onPress={openEmail}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.emailButton,
              pressed && styles.emailButtonPressed,
            ]}
          >
            <Mail size={17} color="#FFFFFF" strokeWidth={2.2} />

            <Text style={styles.emailButtonText}>
              {t.supportButton}
            </Text>
          </Pressable>

          <Text style={styles.supportEmail}>{SUPPORT_EMAIL}</Text>
        </LinearGradient>

        {/* Policy status */}
        <View style={styles.statusRow}>
          <View>
            <Text style={styles.statusLabel}>{t.statusLabel}</Text>
            <Text style={styles.updatedText}>{t.updatedText}</Text>
          </View>

          <View style={styles.activeBadge}>
            <View style={styles.greenDot} />
            <Text style={styles.activeText}>{t.activePolicy}</Text>
          </View>
        </View>

        {/* Brand footer */}
        <View style={styles.brandCard}>
          <LinearGradient
            colors={["#FFF4D9", "#FFFDF8"]}
            style={styles.brandIcon}
          >
            <Globe2 size={22} color={COLORS.gold} strokeWidth={1.8} />
          </LinearGradient>

          <Text style={styles.brandName}>OurHub Services</Text>
          <Text style={styles.brandTagline}>{t.brandTagline}</Text>

          <View style={styles.brandDivider} />

          <Text style={styles.brandCaption}>{t.brandCaption}</Text>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES - LIGHT PREMIUM THEME
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },

  // Background accents
  ambientGold: {
    position: "absolute",
    top: -50,
    right: -95,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  ambientBlue: {
    position: "absolute",
    top: 570,
    left: -110,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "rgba(59,130,246,0.045)",
  },

  // Hero
  hero: {
    padding: 21,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#9A7B3E",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },

  heroTop: {
    alignItems: "flex-start",
    gap: 18,
  },

  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.softGold,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },

  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#CDEBDD",
    backgroundColor: "#EFFAF4",
  },

  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
  },

  heroBadgeText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
    flexShrink: 1,
  },

  heroTitle: {
    marginTop: 22,
    color: COLORS.text,
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 39,
    letterSpacing: -0.8,
  },

  goldText: {
    color: COLORS.gold,
  },

  heroDescription: {
    marginTop: 12,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 23,
  },

  highlightRow: {
    flexDirection: "row",
    gap: 9,
    marginTop: 22,
  },

  highlightCard: {
    flex: 1,
    minHeight: 104,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13,
    paddingHorizontal: 4,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "rgba(255,255,255,0.85)",
  },

  highlightTitle: {
    marginTop: 10,
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
  },

  highlightCaption: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 9,
    textAlign: "center",
  },

  // Introduction
  introCard: {
    marginTop: 22,
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    elevation: 2,
    shadowColor: "#24364B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.045,
    shadowRadius: 9,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },

  smallIcon: {
    width: 43,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: COLORS.softGold,
  },

  headingTextWrap: {
    flex: 1,
  },

  eyebrow: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  introTitle: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "800",
  },

  bodyText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 21,
  },

  // Policy sections
  policyArea: {
    marginTop: 28,
  },

  policyHeading: {
    marginBottom: 16,
  },

  pageSectionTitle: {
    marginTop: 7,
    color: COLORS.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  sectionHint: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
  },

  accordionList: {
    gap: 11,
  },

  sectionCard: {
    overflow: "hidden",
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    elevation: 1,
    shadowColor: "#24364B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 6,
  },

  sectionCardActive: {
    borderColor: COLORS.goldBorder,
    backgroundColor: "#FFFEFB",
  },

  sectionHeader: {
    minHeight: 79,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 14,
    gap: 11,
  },

  pressed: {
    opacity: 0.75,
  },

  sectionIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.softGold,
    borderWidth: 1,
    borderColor: "#F0E1C4",
  },

  sectionHeading: {
    flex: 1,
  },

  sectionNumber: {
    marginBottom: 5,
    color: COLORS.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "800",
  },

  chevronBox: {
    width: 29,
    height: 29,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: COLORS.softBlue,
  },

  chevronBoxActive: {
    backgroundColor: COLORS.softGold,
  },

  sectionContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },

  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    backgroundColor: COLORS.gold,
  },

  bulletText: {
    flex: 1,
  },

  // Support
  supportCard: {
    marginTop: 27,
    padding: 21,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#9A7B3E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },

  supportIcon: {
    width: 49,
    height: 49,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: COLORS.softGold,
  },

  supportEyebrow: {
    marginTop: 21,
  },

  supportTitle: {
    marginTop: 7,
    color: COLORS.text,
    fontSize: 22,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  supportDescription: {
    marginTop: 11,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 22,
  },

  emailButton: {
    minHeight: 51,
    marginTop: 20,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderRadius: 16,
    backgroundColor: COLORS.gold,
  },

  emailButtonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  emailButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center",
    flexShrink: 1,
  },

  supportEmail: {
    marginTop: 14,
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "600",
  },

  // Status
  statusRow: {
    marginTop: 23,
    paddingTop: 18,
    paddingBottom: 7,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  statusLabel: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.3,
  },

  updatedText: {
    marginTop: 7,
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "600",
  },

  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#CDEBDD",
    backgroundColor: "#EFFAF4",
  },

  activeText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: "800",
  },

  // Brand footer
  brandCard: {
    marginTop: 19,
    padding: 22,
    alignItems: "center",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    elevation: 2,
    shadowColor: "#24364B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },

  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },

  brandName: {
    marginTop: 13,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "900",
  },

  brandTagline: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    textAlign: "center",
  },

  brandDivider: {
    width: 45,
    height: 2,
    borderRadius: 2,
    marginTop: 16,
    backgroundColor: COLORS.gold,
    opacity: 0.75,
  },

  brandCaption: {
    marginTop: 12,
    color: COLORS.muted,
    fontSize: 10,
    textAlign: "center",
  },
});