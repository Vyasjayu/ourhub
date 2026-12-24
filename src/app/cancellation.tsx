import React from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FileCheck2,
  HelpCircle,
  Mail,
  MapPin,
  RefreshCcw,
  ShieldCheck,
  UserRoundX,
  WalletCards,
  XCircle,
} from "lucide-react-native";

import { useLanguage } from "../../src/context/LanguageContext";

// --------------------------------------------------
// COLORS - PREMIUM WHITE THEME
// --------------------------------------------------

const GOLD = "#C9962D";
const GOLD_LIGHT = "#E0B34D";

const BG = "#F5F7FB";
const CARD = "#FFFFFF";
const TEXT = "#172B45";
const MUTED = "#68778B";
const SUBTLE = "#8995A6";
const BORDER = "#E7ECF3";

const GREEN = "#159B69";
const RED = "#DC5555";
const BLUE = "#4778B8";

const EMAIL = "support@ourhubservices.com";
const PHONE = "+918878632431";

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  en: {
    trust: "CUSTOMER FIRST",
    heroEyebrow: "BOOKING POLICY",
    heroLine1: "Plans change.",
    heroLine2: "We understand.",
    heroDescription:
      "Our Cancellation Policy explains when you can cancel a booking, when cancellation charges may apply, and how eligible refunds are handled.",

    stat1: "24H WINDOW",
    stat2: "REFUND RULES",
    stat3: "TRANSPARENT",

    introEyebrow: "OUR POLICY",
    introTitle: "Cancellation made clear",
    introDescription:
      "At OurHub Services, we understand that plans may change. This Cancellation Policy explains the rules and conditions for cancelling service bookings made through our platform.",

    cancellationEyebrow: "CANCELLATION WINDOW",
    cancellationTitle: "When can you cancel?",
    cancellationSubtitle:
      "Your cancellation timing can affect refund eligibility.",

    rules: [
      {
        time: "24+ HOURS",
        title: "24 hours or more before service",
        badge: "FULL REFUND ELIGIBILITY",
        description:
          "Customers may cancel the booking and may be eligible for a full refund, subject to the applicable service terms.",
      },
      {
        time: "LESS THAN 24H",
        title: "Less than 24 hours before service",
        badge: "CONDITIONAL",
        description:
          "The booking may be cancelled, but an applicable cancellation charge may be deducted from the refundable amount.",
      },
      {
        time: "AFTER SERVICE TIME",
        title: "After the scheduled service time",
        badge: "REFUND MAY NOT APPLY",
        description:
          "Cancellation requests may not be eligible for a refund if the customer is unavailable or the provider has already arrived or started the service.",
      },
    ],

    rememberEyebrow: "REMEMBER",
    rememberTitle: "24 hours matters",
    rememberDescription:
      "Earlier cancellation generally gives better refund eligibility.",

    processEyebrow: "SIMPLE PROCESS",
    processTitle: "How to cancel a booking",

    steps: [
      {
        number: "01",
        title: "Contact Support",
        text: "Contact OurHub Services support as soon as possible with your booking details.",
      },
      {
        number: "02",
        title: "Booking Review",
        text: "We review the booking date, scheduled time, service status and applicable conditions.",
      },
      {
        number: "03",
        title: "Cancellation Confirmed",
        text: "Once reviewed, the cancellation status and applicable refund or charge will be communicated.",
      },
    ],

    providerEyebrow: "PROVIDER CANCELLATION",
    providerTitle: "If your provider cancels",
    providerText1:
      "If a service provider is unable to fulfil a confirmed booking due to unforeseen circumstances, OurHub Services will make reasonable efforts to arrange another verified provider or reschedule the service.",
    providerText2:
      "If a suitable replacement or rescheduled service is not available, the customer may be eligible for a full refund in accordance with our Refund Policy.",

    chargesEyebrow: "CHARGES",
    chargesTitle: "Cancellation Charges",
    chargesDescription:
      "Cancellation charges may apply when a customer cancels a booking less than 24 hours before the scheduled service time. The applicable charge may vary depending on the type of service, booking conditions, and service requirements.",
    chargesNotice:
      "Any applicable cancellation charge will be communicated to the customer during the cancellation process.",

    noShowEyebrow: "CUSTOMER NO-SHOW",
    noShowTitle: "Please be available",
    noShowText1:
      "If the customer is unavailable at the confirmed service location or fails to attend an agreed appointment without prior notice, the booking may be treated as a no-show.",
    noShowText2:
      "In such cases, the customer may not be eligible for a refund.",

    exceptionsEyebrow: "SPECIAL CIRCUMSTANCES",
    exceptionsTitle: "Exceptions",
    exceptionsSubtitle:
      "Certain situations may be reviewed on a case-by-case basis.",

    exceptions: [
      "Natural disasters or emergency situations.",
      "Technical issues affecting booking confirmation or payment.",
      "Situations where the service cannot be provided by the assigned provider.",
      "Other circumstances that prevent the service from being reasonably delivered.",
    ],

    refundEyebrow: "REFUND AFTER CANCELLATION",
    refundTitle: "What happens after cancellation?",
    refundDescription:
      "Where a cancellation qualifies for a refund, the eligible amount will be processed in accordance with the OurHub Services Refund Policy.",
    refundTimeline:
      "Approved refunds are generally initiated to the original payment method within 5–10 business days, subject to payment gateway and bank processing times.",
    businessDays: "5–10 business days",

    importantTitle: "Important",
    importantText1:
      "Customers should review the service details, scheduled date and time, and applicable cancellation conditions before making a payment.",
    importantText2:
      "If a particular service has different cancellation terms, those terms will be displayed to the customer before or during the booking process.",

    supportEyebrow: "NEED ASSISTANCE?",
    supportTitle: "We're here to help",
    supportDescription:
      "Need to cancel a booking or have questions about the cancellation process? Contact our support team with your booking details.",
    emailButton: "Email Support",
    callButton: "Call Support",

    relatedTitle: "Related Policies",
    relatedSubtitle: "Review other OurHub policies before booking.",
    termsLink: "Terms & Conditions",
    refundLink: "Refund Policy",

    footerTagline: "ALL SERVICES. ONE HUB.",
    footerCaption: "Cancellation Policy • OurHub Services",

    alertTitle: "Unable to open",
    alertMessage: "Please try again or contact support directly.",
  },

  hi: {
    trust: "ग्राहक हमारी प्राथमिकता",
    heroEyebrow: "बुकिंग पॉलिसी",
    heroLine1: "योजनाएं बदलती हैं।",
    heroLine2: "हम समझते हैं।",
    heroDescription:
      "हमारी कैंसलेशन पॉलिसी बताती है कि आप कब बुकिंग कैंसिल कर सकते हैं, कब कैंसलेशन शुल्क लागू हो सकता है और पात्र रिफंड कैसे दिए जाते हैं।",

    stat1: "24 घंटे की अवधि",
    stat2: "रिफंड नियम",
    stat3: "पारदर्शिता",

    introEyebrow: "हमारी पॉलिसी",
    introTitle: "कैंसलेशन के नियम स्पष्ट",
    introDescription:
      "OurHub Services में हम समझते हैं कि योजनाएं बदल सकती हैं। यह कैंसलेशन पॉलिसी हमारे प्लेटफॉर्म के माध्यम से की गई सर्विस बुकिंग को कैंसिल करने के नियम और शर्तें बताती है।",

    cancellationEyebrow: "कैंसलेशन की समय-सीमा",
    cancellationTitle: "आप कब कैंसिल कर सकते हैं?",
    cancellationSubtitle:
      "आपके कैंसलेशन का समय रिफंड की पात्रता को प्रभावित कर सकता है।",

    rules: [
      {
        time: "24 घंटे या अधिक",
        title: "सेवा से 24 घंटे या अधिक पहले",
        badge: "पूरे रिफंड की पात्रता",
        description:
          "ग्राहक बुकिंग कैंसिल कर सकते हैं और लागू सेवा शर्तों के अनुसार पूरे रिफंड के पात्र हो सकते हैं।",
      },
      {
        time: "24 घंटे से कम",
        title: "सेवा से 24 घंटे से कम पहले",
        badge: "शर्तों के अनुसार",
        description:
          "बुकिंग कैंसिल की जा सकती है, लेकिन लागू कैंसलेशन शुल्क रिफंड की जाने वाली राशि से काटा जा सकता है।",
      },
      {
        time: "सेवा के समय के बाद",
        title: "निर्धारित सेवा समय के बाद",
        badge: "रिफंड नहीं भी मिल सकता",
        description:
          "यदि ग्राहक उपलब्ध नहीं है या प्रोवाइडर पहले ही पहुंच चुका है अथवा सेवा शुरू कर चुका है, तो कैंसलेशन पर रिफंड नहीं मिल सकता है।",
      },
    ],

    rememberEyebrow: "ध्यान रखें",
    rememberTitle: "24 घंटे महत्वपूर्ण हैं",
    rememberDescription:
      "समय से पहले कैंसलेशन करने पर सामान्यतः रिफंड मिलने की बेहतर पात्रता होती है।",

    processEyebrow: "आसान प्रक्रिया",
    processTitle: "बुकिंग कैसे कैंसिल करें",

    steps: [
      {
        number: "01",
        title: "सपोर्ट से संपर्क करें",
        text: "अपनी बुकिंग की जानकारी के साथ जल्द से जल्द OurHub Services सपोर्ट टीम से संपर्क करें।",
      },
      {
        number: "02",
        title: "बुकिंग की समीक्षा",
        text: "हम बुकिंग की तारीख, निर्धारित समय, सेवा की स्थिति और लागू शर्तों की जांच करेंगे।",
      },
      {
        number: "03",
        title: "कैंसलेशन की पुष्टि",
        text: "समीक्षा के बाद कैंसलेशन की स्थिति और लागू रिफंड या शुल्क की जानकारी आपको दी जाएगी।",
      },
    ],

    providerEyebrow: "प्रोवाइडर द्वारा कैंसलेशन",
    providerTitle: "यदि आपका प्रोवाइडर कैंसिल करता है",
    providerText1:
      "यदि कोई सर्विस प्रोवाइडर अप्रत्याशित परिस्थितियों के कारण कन्फर्म बुकिंग पूरी नहीं कर पाता है, तो OurHub Services किसी अन्य सत्यापित प्रोवाइडर की व्यवस्था करने या सेवा को दोबारा निर्धारित करने का उचित प्रयास करेगा।",
    providerText2:
      "यदि उपयुक्त दूसरा प्रोवाइडर या नई अपॉइंटमेंट उपलब्ध नहीं होती है, तो ग्राहक हमारी Refund Policy के अनुसार पूरे रिफंड के पात्र हो सकते हैं।",

    chargesEyebrow: "शुल्क",
    chargesTitle: "कैंसलेशन शुल्क",
    chargesDescription:
      "यदि ग्राहक निर्धारित सेवा समय से 24 घंटे से कम पहले बुकिंग कैंसिल करता है, तो कैंसलेशन शुल्क लागू हो सकता है। यह शुल्क सेवा के प्रकार, बुकिंग की शर्तों और सेवा की आवश्यकताओं के आधार पर अलग-अलग हो सकता है।",
    chargesNotice:
      "यदि कोई कैंसलेशन शुल्क लागू होगा, तो कैंसलेशन प्रक्रिया के दौरान ग्राहक को इसकी जानकारी दी जाएगी।",

    noShowEyebrow: "ग्राहक की अनुपस्थिति",
    noShowTitle: "कृपया उपलब्ध रहें",
    noShowText1:
      "यदि ग्राहक कन्फर्म सेवा स्थान पर उपलब्ध नहीं होता है या बिना पूर्व सूचना के तय अपॉइंटमेंट पर नहीं पहुंचता है, तो बुकिंग को No-Show माना जा सकता है।",
    noShowText2:
      "ऐसी परिस्थितियों में ग्राहक रिफंड के पात्र नहीं भी हो सकते हैं।",

    exceptionsEyebrow: "विशेष परिस्थितियां",
    exceptionsTitle: "अपवाद",
    exceptionsSubtitle:
      "कुछ विशेष परिस्थितियों की समीक्षा अलग-अलग आधार पर की जा सकती है।",

    exceptions: [
      "प्राकृतिक आपदाएं या आपातकालीन परिस्थितियां।",
      "बुकिंग की पुष्टि या भुगतान को प्रभावित करने वाली तकनीकी समस्याएं।",
      "ऐसी परिस्थितियां जिनमें नियुक्त प्रोवाइडर सेवा प्रदान नहीं कर सकता है।",
      "अन्य ऐसी परिस्थितियां जिनके कारण सेवा प्रदान करना उचित रूप से संभव नहीं है।",
    ],

    refundEyebrow: "कैंसलेशन के बाद रिफंड",
    refundTitle: "कैंसलेशन के बाद क्या होगा?",
    refundDescription:
      "यदि कैंसलेशन रिफंड के लिए पात्र है, तो पात्र राशि OurHub Services की Refund Policy के अनुसार प्रोसेस की जाएगी।",
    refundTimeline:
      "स्वीकृत रिफंड सामान्यतः मूल भुगतान माध्यम में 5–10 कार्य दिवसों के भीतर शुरू किए जाते हैं। वास्तविक समय पेमेंट गेटवे और बैंक की प्रक्रिया पर निर्भर कर सकता है।",
    businessDays: "5–10 कार्य दिवस",

    importantTitle: "महत्वपूर्ण",
    importantText1:
      "ग्राहकों को भुगतान करने से पहले सेवा का विवरण, निर्धारित तारीख और समय तथा लागू कैंसलेशन शर्तों की समीक्षा करनी चाहिए।",
    importantText2:
      "यदि किसी विशेष सेवा के लिए अलग कैंसलेशन शर्तें हैं, तो उन्हें बुकिंग प्रक्रिया से पहले या उसके दौरान ग्राहक को दिखाया जाएगा।",

    supportEyebrow: "सहायता चाहिए?",
    supportTitle: "हम आपकी मदद के लिए हैं",
    supportDescription:
      "क्या आपको बुकिंग कैंसिल करनी है या कैंसलेशन प्रक्रिया के बारे में कोई सवाल है? अपनी बुकिंग की जानकारी के साथ हमारी सपोर्ट टीम से संपर्क करें।",
    emailButton: "ईमेल सपोर्ट",
    callButton: "कॉल सपोर्ट",

    relatedTitle: "संबंधित पॉलिसी",
    relatedSubtitle: "बुकिंग से पहले OurHub की अन्य पॉलिसी भी देखें।",
    termsLink: "नियम और शर्तें",
    refundLink: "रिफंड पॉलिसी",

    footerTagline: "हर सेवा। एक ही हब।",
    footerCaption: "कैंसलेशन पॉलिसी • OurHub Services",

    alertTitle: "लिंक नहीं खुल सका",
    alertMessage: "कृपया दोबारा प्रयास करें या सपोर्ट टीम से संपर्क करें।",
  },
};

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type Language = "en" | "hi";

type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
}>;

type Rule = (typeof translations.en.rules)[number];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

function SectionTitle({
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
      <Eyebrow>{eyebrow}</Eyebrow>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle ? (
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

function IconBox({
  icon: Icon,
  size = 21,
  color = GOLD,
  boxSize = 46,
}: {
  icon: IconComponent;
  size?: number;
  color?: string;
  boxSize?: number;
}) {
  return (
    <View
      style={[
        styles.iconBox,
        {
          width: boxSize,
          height: boxSize,
          borderRadius: 15,
        },
      ]}
    >
      <Icon size={size} color={color} strokeWidth={1.8} />
    </View>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return <Text style={styles.bodyText}>{children}</Text>;
}

function Panel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

function RuleCard({ rule }: { rule: Rule }) {
  const index = translations.en.rules.findIndex(
    (item) => item.time === rule.time
  );

  const icons = [CheckCircle2, Clock3, XCircle];
  const accents = [GREEN, GOLD, RED];

  const Icon = icons[index] || Clock3;
  const accent = accents[index] || GOLD;

  return (
    <View
      style={[
        styles.ruleCard,
        {
          borderColor: `${accent}35`,
          backgroundColor: CARD,
        },
      ]}
    >
      <View
        style={[
          styles.ruleIcon,
          {
            borderColor: `${accent}35`,
            backgroundColor: `${accent}12`,
          },
        ]}
      >
        <Icon size={22} color={accent} strokeWidth={1.8} />
      </View>

      <View style={styles.ruleContent}>
        <View style={styles.ruleMeta}>
          <Text style={styles.timeLabel}>{rule.time}</Text>

          <View
            style={[
              styles.badge,
              { backgroundColor: `${accent}15` },
            ]}
          >
            <Text style={[styles.badgeText, { color: accent }]}>
              {rule.badge}
            </Text>
          </View>
        </View>

        <Text style={styles.cardTitle}>{rule.title}</Text>
        <BodyText>{rule.description}</BodyText>
      </View>
    </View>
  );
}

function ProcessStep({
  number,
  title,
  text,
  last,
}: {
  number: string;
  title: string;
  text: string;
  last: boolean;
}) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepRail}>
        <View style={styles.stepNumber}>
          <Text style={styles.stepNumberText}>{number}</Text>
        </View>

        {!last && <View style={styles.stepLine} />}
      </View>

      <View style={styles.stepCard}>
        <Text style={styles.cardTitle}>{title}</Text>
        <BodyText>{text}</BodyText>
      </View>
    </View>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function CancellationPolicyScreen() {
  const router = useRouter();
  const { language } = useLanguage();

  const isHindi = language === "hi";
  const t = translations[isHindi ? "hi" : "en"];

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(t.alertTitle, t.alertMessage);
    }
  };

  const navigateTo = (
    path: "/terms-and-conditions" | "/refund"
  ) => {
    router.push(path);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar
        barStyle="dark-content"
        
      />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO */}

        <LinearGradient
          colors={["#FFFFFF", "#FFFCF4", "#FFF8E8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <IconBox
              icon={CalendarClock}
              size={27}
              boxSize={58}
            />

            <View style={styles.trustPill}>
              <ShieldCheck size={13} color={GREEN} />
              <Text style={styles.trustText}>{t.trust}</Text>
            </View>
          </View>

          <View style={styles.heroCopy}>
            <Eyebrow>{t.heroEyebrow}</Eyebrow>

            <Text style={styles.heroTitle}>
              {t.heroLine1}{"\n"}
              <Text style={styles.goldText}>{t.heroLine2}</Text>
            </Text>

            <Text style={styles.heroDescription}>
              {t.heroDescription}
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <CalendarClock size={19} color={GOLD} />
              <Text style={styles.statText}>{t.stat1}</Text>
            </View>

            <View style={styles.statCard}>
              <WalletCards size={19} color={GOLD} />
              <Text style={styles.statText}>{t.stat2}</Text>
            </View>

            <View style={styles.statCard}>
              <ShieldCheck size={19} color={GOLD} />
              <Text style={styles.statText}>{t.stat3}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* INTRODUCTION */}

        <Panel style={styles.introPanel}>
          <View style={styles.inlineHeading}>
            <IconBox icon={FileCheck2} />

            <View style={styles.flexOne}>
              <Eyebrow>{t.introEyebrow}</Eyebrow>
              <Text style={styles.cardHeading}>{t.introTitle}</Text>
            </View>
          </View>

          <Text style={styles.bodyText}>
            {t.introDescription}
          </Text>
        </Panel>

        {/* CANCELLATION TIMELINE */}

        <View style={styles.section}>
          <SectionTitle
            eyebrow={t.cancellationEyebrow}
            title={t.cancellationTitle}
            subtitle={t.cancellationSubtitle}
          />

          <View style={styles.ruleList}>
            {t.rules.map((rule) => (
              <RuleCard key={rule.time} rule={rule} />
            ))}
          </View>
        </View>

        {/* 24 HOUR HIGHLIGHT */}

        <LinearGradient
          colors={["#FFFDF8", "#FFF6E5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.highlightCard}
        >
          <IconBox icon={Clock3} size={25} boxSize={56} />

          <View style={styles.flexOne}>
            <Eyebrow>{t.rememberEyebrow}</Eyebrow>
            <Text style={styles.highlightTitle}>
              {t.rememberTitle}
            </Text>
            <Text style={styles.smallText}>
              {t.rememberDescription}
            </Text>
          </View>
        </LinearGradient>

        {/* HOW TO CANCEL */}

        <View style={styles.section}>
          <SectionTitle
            eyebrow={t.processEyebrow}
            title={t.processTitle}
          />

          <View style={styles.stepsList}>
            {t.steps.map((step, index) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                text={step.text}
                last={index === t.steps.length - 1}
              />
            ))}
          </View>
        </View>

        {/* PROVIDER CANCELLATION */}

        <Panel
          style={[
            styles.featurePanel,
            {
              borderColor: `${GREEN}35`,
              backgroundColor: "#F4FBF7",
            },
          ]}
        >
          <View style={styles.inlineHeading}>
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: `${GREEN}12`,
                  borderColor: `${GREEN}30`,
                },
              ]}
            >
              <UserRoundX
                size={21}
                color={GREEN}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.flexOne}>
              <Text style={[styles.eyebrow, { color: GREEN }]}>
                {t.providerEyebrow}
              </Text>

              <Text style={styles.cardHeading}>
                {t.providerTitle}
              </Text>
            </View>
          </View>

          <BodyText>{t.providerText1}</BodyText>

          <View style={styles.paragraphGap}>
            <BodyText>{t.providerText2}</BodyText>
          </View>
        </Panel>

        {/* CANCELLATION CHARGES */}

        <Panel style={styles.sectionPanel}>
          <View style={styles.inlineHeading}>
            <IconBox
              icon={WalletCards}
              boxSize={42}
              size={20}
            />

            <View style={styles.flexOne}>
              <Eyebrow>{t.chargesEyebrow}</Eyebrow>
              <Text style={styles.cardHeading}>
                {t.chargesTitle}
              </Text>
            </View>
          </View>

          <BodyText>{t.chargesDescription}</BodyText>

          <View style={styles.noticeBox}>
            <AlertCircle size={18} color={GOLD} />

            <View style={styles.flexOne}>
              <Text style={styles.smallText}>
                {t.chargesNotice}
              </Text>
            </View>
          </View>
        </Panel>

        {/* NO SHOW */}

        <Panel
          style={[
            styles.featurePanel,
            {
              borderColor: `${RED}30`,
              backgroundColor: "#FFF7F7",
            },
          ]}
        >
          <View style={styles.inlineHeading}>
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: `${RED}12`,
                  borderColor: `${RED}30`,
                },
              ]}
            >
              <MapPin
                size={21}
                color={RED}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.flexOne}>
              <Text style={[styles.eyebrow, { color: RED }]}>
                {t.noShowEyebrow}
              </Text>

              <Text style={styles.cardHeading}>
                {t.noShowTitle}
              </Text>
            </View>
          </View>

          <BodyText>{t.noShowText1}</BodyText>

          <View style={styles.paragraphGap}>
            <BodyText>{t.noShowText2}</BodyText>
          </View>
        </Panel>

        {/* EXCEPTIONS */}

        <View style={styles.section}>
          <SectionTitle
            eyebrow={t.exceptionsEyebrow}
            title={t.exceptionsTitle}
            subtitle={t.exceptionsSubtitle}
          />

          <Panel>
            {t.exceptions.map((item, index) => (
              <View key={item} style={styles.exceptionRow}>
                <View style={styles.exceptionNumber}>
                  <Text style={styles.exceptionNumberText}>
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.flexOne}>
                  <Text style={styles.bodyText}>{item}</Text>
                </View>
              </View>
            ))}
          </Panel>
        </View>

        {/* REFUND CONNECTION */}

        <LinearGradient
          colors={["#FFFFFF", "#F5F8FD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.refundPanel}
        >
          <View style={styles.inlineHeading}>
            <IconBox icon={RefreshCcw} />

            <View style={styles.flexOne}>
              <Eyebrow>{t.refundEyebrow}</Eyebrow>
              <Text style={styles.cardHeading}>
                {t.refundTitle}
              </Text>
            </View>
          </View>

          <Text style={styles.bodyText}>
            {t.refundDescription}
          </Text>

          <View style={styles.refundTimeBox}>
            <Clock3 size={20} color={GOLD} />

            <View style={styles.flexOne}>
              <Text style={styles.smallText}>
                {t.refundTimeline}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* IMPORTANT */}

        <Panel style={styles.importantPanel}>
          <View style={styles.inlineHeading}>
            <IconBox
              icon={AlertCircle}
              boxSize={42}
              size={20}
            />

            <Text style={styles.cardHeading}>
              {t.importantTitle}
            </Text>
          </View>

          <BodyText>{t.importantText1}</BodyText>

          <View style={styles.paragraphGap}>
            <BodyText>{t.importantText2}</BodyText>
          </View>
        </Panel>

        {/* SUPPORT CTA */}

        <LinearGradient
          colors={["#FFFFFF", "#FFF9ED", "#F8FAFD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.supportCard}
        >
          <View style={styles.supportIcon}>
            <HelpCircle
              size={27}
              color={GOLD}
              strokeWidth={1.8}
            />
          </View>

          <Eyebrow>{t.supportEyebrow}</Eyebrow>

          <Text style={styles.supportTitle}>
            {t.supportTitle}
          </Text>

          <Text style={styles.supportDescription}>
            {t.supportDescription}
          </Text>

          <View style={styles.supportButtons}>
            <Pressable
              onPress={() => openLink(`mailto:${EMAIL}`)}
              style={({ pressed }) => [
                styles.emailButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={t.emailButton}
            >
              <Mail size={17} color={GOLD} />

              <Text style={styles.emailButtonText}>
                {t.emailButton}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => openLink(`tel:${PHONE}`)}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={t.callButton}
            >
              <View style={styles.callButtonInner}>
                <Text style={styles.callButtonText}>
                  {t.callButton}
                </Text>

                <ArrowRight size={16} color="#FFFFFF" />
              </View>
            </Pressable>
          </View>

          <View style={styles.contactDetails}>
            <Mail size={13} color={MUTED} />
            <Text style={styles.contactText}>{EMAIL}</Text>
          </View>

          <View style={styles.contactDetails}>
            <Text style={styles.contactText}>
              +91 88786 32431
            </Text>
          </View>
        </LinearGradient>

        {/* RELATED POLICIES */}

        <Panel style={styles.relatedPanel}>
          <View style={styles.inlineHeading}>
            <IconBox
              icon={FileCheck2}
              boxSize={40}
              size={19}
            />

            <View style={styles.flexOne}>
              <Text style={styles.cardTitle}>
                {t.relatedTitle}
              </Text>

              <Text style={styles.miniText}>
                {t.relatedSubtitle}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => navigateTo("/terms-and-conditions")}
            style={({ pressed }) => [
              styles.policyLink,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.policyLinkText}>
              {t.termsLink}
            </Text>

            <ArrowRight size={16} color={GOLD} />
          </Pressable>

          <Pressable
            onPress={() => navigateTo("/refund")}
            style={({ pressed }) => [
              styles.policyLink,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.policyLinkText}>
              {t.refundLink}
            </Text>

            <ArrowRight size={16} color={GOLD} />
          </Pressable>
        </Panel>

        {/* BRAND FOOTER */}

        <View style={styles.footer}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>OH</Text>
          </View>

          <Text style={styles.brandName}>
            OurHub Services
          </Text>

          <Text style={styles.brandTagline}>
            {t.footerTagline}
          </Text>

          <View style={styles.footerDivider} />

          <Text style={styles.footerCaption}>
            {t.footerCaption}
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES - PREMIUM WHITE THEME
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },

  flexOne: {
    flex: 1,
    minWidth: 0,
  },

  // HERO

  hero: {
    padding: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: `${GOLD}45`,
    overflow: "hidden",
    backgroundColor: CARD,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.10,
    shadowRadius: 14,
    elevation: 3,
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  iconBox: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${GOLD}13`,
    borderWidth: 1,
    borderColor: `${GOLD}35`,
  },

  trustPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: `${GREEN}35`,
    backgroundColor: "#EFFAF4",
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  trustText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  heroCopy: {
    marginTop: 27,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
    lineHeight: 16,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 33,
    fontWeight: "900",
    lineHeight: 39,
    letterSpacing: -0.9,
    marginTop: 9,
  },

  goldText: {
    color: GOLD,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 21,
    marginTop: 14,
  },

  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 23,
  },

  statCard: {
    flex: 1,
    minHeight: 78,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 3,
    paddingVertical: 10,
  },

  statText: {
    color: TEXT,
    fontSize: 8,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.25,
  },

  // COMMON PANELS

  panel: {
    backgroundColor: CARD,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 17,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.055,
    shadowRadius: 9,
    elevation: 2,
  },

  introPanel: {
    marginTop: 22,
    padding: 18,
  },

  inlineHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 14,
  },

  cardHeading: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "800",
    lineHeight: 23,
    marginTop: 3,
  },

  cardTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },

  bodyText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 20,
  },

  whiteBold: {
    color: TEXT,
    fontWeight: "800",
  },

  goldBold: {
    color: GOLD,
    fontWeight: "800",
  },

  paragraphGap: {
    marginTop: 12,
  },

  // SECTION

  section: {
    marginTop: 30,
  },

  sectionHeading: {
    marginBottom: 15,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "800",
    marginTop: 4,
    letterSpacing: -0.4,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },

  // RULE CARDS

  ruleList: {
    gap: 11,
  },

  ruleCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
    padding: 14,
    borderRadius: 21,
    borderWidth: 1,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 7,
    elevation: 1,
  },

  ruleIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },

  ruleContent: {
    flex: 1,
    minWidth: 0,
  },

  ruleMeta: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 7,
  },

  timeLabel: {
    color: SUBTLE,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,
    paddingTop: 4,
  },

  badge: {
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  badgeText: {
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.35,
  },

  // HIGHLIGHT

  highlightCard: {
    marginTop: 24,
    padding: 17,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: `${GOLD}45`,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#B9A16E",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 9,
    elevation: 2,
  },

  highlightTitle: {
    color: TEXT,
    fontSize: 20,
    fontWeight: "900",
    marginTop: 4,
  },

  smallText: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 18,
  },

  // PROCESS STEPS

  stepsList: {
    gap: 10,
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 12,
  },

  stepRail: {
    width: 40,
    alignItems: "center",
  },

  stepNumber: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: `${GOLD}50`,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },

  stepNumberText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "900",
  },

  stepLine: {
    width: 1,
    flex: 1,
    minHeight: 20,
    backgroundColor: `${GOLD}50`,
  },

  stepCard: {
    flex: 1,
    backgroundColor: CARD,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
    marginBottom: 2,
    gap: 5,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 7,
    elevation: 1,
  },

  // FEATURE PANELS

  featurePanel: {
    marginTop: 23,
    padding: 18,
  },

  sectionPanel: {
    marginTop: 16,
  },

  noticeBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 15,
    padding: 13,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: `${GOLD}35`,
    backgroundColor: "#FFFAEF",
  },

  // EXCEPTIONS

  exceptionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 8,
  },

  exceptionNumber: {
    width: 25,
    height: 25,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: `${GOLD}45`,
    backgroundColor: "#FFF8E9",
  },

  exceptionNumberText: {
    color: GOLD,
    fontSize: 10,
    fontWeight: "900",
  },

  // REFUND PANEL

  refundPanel: {
    marginTop: 25,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 18,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.055,
    shadowRadius: 9,
    elevation: 2,
  },

  refundTimeBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 13,
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: `${GOLD}35`,
    backgroundColor: "#FFFAEF",
  },

  importantPanel: {
    marginTop: 23,
    borderColor: `${GOLD}45`,
    backgroundColor: "#FFFEFB",
  },

  // SUPPORT

  supportCard: {
    marginTop: 26,
    padding: 21,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: `${GOLD}45`,
    alignItems: "center",
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  supportIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#FFF5DE",
    borderWidth: 1,
    borderColor: `${GOLD}35`,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  supportTitle: {
    color: TEXT,
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 5,
  },

  supportDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 10,
    maxWidth: 310,
  },

  supportButtons: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },

  emailButton: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 9,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: `${GOLD}50`,
    backgroundColor: "#FFFFFF",
  },

  emailButtonText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: "800",
  },

  callButton: {
    flex: 1,
    minHeight: 49,
    borderRadius: 15,
    backgroundColor: GOLD,
    justifyContent: "center",
    paddingHorizontal: 13,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 2,
  },

  callButtonInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  callButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },

  contactDetails: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 14,
  },

  contactText: {
    color: MUTED,
    fontSize: 10,
  },

  // RELATED POLICIES

  relatedPanel: {
    marginTop: 20,
    backgroundColor: CARD,
  },

  miniText: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 3,
  },

  policyLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    minHeight: 47,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FAFBFD",
    marginTop: 9,
  },

  policyLinkText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: "700",
    flex: 1,
  },

  pressed: {
    opacity: 0.72,
  },

  // FOOTER

  footer: {
    alignItems: "center",
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 23,
    padding: 21,
    marginTop: 18,
    shadowColor: "#A7B1C2",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  brandMark: {
    width: 37,
    height: 37,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: `${GOLD}55`,
    backgroundColor: "#FFF8E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  brandMarkText: {
    color: GOLD,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  brandName: {
    color: TEXT,
    fontSize: 14,
    fontWeight: "900",
  },

  brandTagline: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 5,
  },

  footerDivider: {
    width: 43,
    height: 1,
    backgroundColor: `${GOLD}70`,
    marginTop: 16,
  },

  footerCaption: {
    color: MUTED,
    fontSize: 9,
    marginTop: 12,
    textAlign: "center",
  },

  bottomSpace: {
    height: 18,
  },
});