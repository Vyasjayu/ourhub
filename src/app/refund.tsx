
import React from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  Pressable,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Mail,
  Phone,
  RefreshCcw,
  ShieldCheck,
  UserRoundX,
  WalletCards,
  XCircle,
} from "lucide-react-native";

import { useLanguage } from "../../src/context/LanguageContext";

const COLORS = {
  background: "#050B14",
  card: "#0C1623",
  cardLight: "#101B29",
  gold: "#DFAE45",
  goldLight: "#E7B94F",
  white: "#FFFFFF",
  muted: "#929BA8",
  mutedDark: "#647080",
  border: "rgba(255,255,255,0.075)",
  green: "#4ADE80",
  red: "#F87171",
};

const EMAIL = "support@ourhubservices.com";
const PHONE = "+918878632431";

const translations = {
  en: {
    badge: "CLEAR & TRANSPARENT",
    heroLine1: "Refunds made",
    heroLine2: "simple.",
    heroDescription:
      "Understand cancellation eligibility, refund conditions and how approved refunds are processed with OurHub Services.",

    stat1Title: "24H Rule",
    stat1Caption: "Cancellation",
    stat2Title: "Secure",
    stat2Caption: "Refunds",
    stat3Title: "Fair",
    stat3Caption: "Assessment",

    introEyebrow: "OUR POLICY",
    introTitle: "Customer-first cancellation",
    introDescription:
      "At OurHub Services, customer satisfaction and transparent service policies are our priorities. This policy explains the conditions under which customers may cancel a booking and receive a refund.",

    cancellationEyebrow: "CANCELLATION",
    cancellationTitle: "When can you cancel?",
    cancellationSubtitle:
      "Cancellation eligibility depends on when you cancel and the terms of your booking.",

    rules: [
      {
        title: "24+ Hours Before Service",
        label: "FULL REFUND",
        description:
          "Eligible customers may receive a full refund of the amount paid.",
      },
      {
        title: "Less Than 24 Hours",
        label: "CONDITIONAL",
        description:
          "A cancellation charge may apply depending on the service and booking conditions.",
      },
      {
        title: "After Scheduled Time",
        label: "MAY NOT REFUND",
        description:
          "Refunds may not be available when the customer is unavailable without prior notice.",
      },
    ],

    providerEyebrow: "PROVIDER CANCELLATION",
    providerTitle: "If your provider cancels",
    providerText1:
      "If a service provider cancels a confirmed booking and the service cannot be rescheduled or a suitable replacement is unavailable, the customer will be eligible for a full refund of the amount paid for that booking.",
    providerText2:
      "Where possible, OurHub Services may offer an alternative service provider or a rescheduled appointment instead of a refund, subject to the customer's agreement.",

    unavailableTitle: "Service Unavailable",
    unavailableDescription:
      "If a booked service cannot be delivered due to circumstances attributable to OurHub Services or the assigned service provider, the customer may be offered a rescheduled service, replacement provider, or a full refund where the service cannot be fulfilled.",

    paymentTitle: "Incorrect or Duplicate Payment",
    paymentDescription:
      "If a customer is charged incorrectly or a duplicate payment is successfully processed due to a technical or payment processing issue, the excess or incorrect amount will be reviewed and, where verified, refunded to the original payment method.",

    importantEyebrow: "IMPORTANT",
    nonRefundTitle: "Non-refundable situations",
    nonRefundSubtitle:
      "A refund may not be available in the following circumstances.",

    nonRefundable: [
      "Incorrect or incomplete booking details prevent successful service delivery.",
      "Customer is unavailable at the confirmed service time or location without prior notice.",
      "Cancellation is made less than 24 hours before the scheduled service and applicable conditions do not allow a full refund.",
      "The service has already been successfully completed.",
      "The applicable service-specific terms exclude a refund.",
    ],

    eligibilityEyebrow: "REFUND ELIGIBILITY",
    eligibilityTitle: "Every request is reviewed",
    eligibilityText1:
      "Refund eligibility is determined based on booking details, cancellation time, service status, reason for cancellation, and applicable service terms.",
    eligibilityText2:
      "If a service has specific cancellation or refund conditions, those conditions will be displayed before or during the booking process.",

    processEyebrow: "HOW IT WORKS",
    processTitle: "Refund process",
    processSubtitle:
      "Here's what happens after you contact our support team.",

    steps: [
      {
        step: "01",
        title: "Contact Support",
        text: "Share your booking details and payment information with our support team.",
      },
      {
        step: "02",
        title: "Request Review",
        text: "Our team reviews the booking, cancellation time and applicable conditions.",
      },
      {
        step: "03",
        title: "Refund Initiated",
        text: "Once approved, the eligible refund is initiated to the original payment method.",
      },
    ],

    timelineEyebrow: "REFUND TIMELINE",
    timelineTitle: "5–10 Business Days",
    timelineDescription:
      "Approved refunds are generally initiated within 5–10 business days. The actual time taken for the amount to reflect in the customer's account may vary depending on the payment gateway, bank, card issuer, or other financial institution.",

    beforeBookingTitle: "Before you make a booking",
    beforeBookingText1:
      "Customers are advised to review the service details, scheduled date and time, service location, and applicable cancellation conditions before making a payment.",
    beforeBookingText2:
      "Service-specific terms, where applicable, will take precedence over general refund conditions.",

    supportEyebrow: "NEED HELP?",
    supportTitle: "We're here to help",
    supportDescription:
      "Think you're eligible for a refund? Contact our support team with your booking details and we'll help you understand the next steps.",
    emailButton: "Email Support",
    callButton: "Call Support",

    footerTagline: "ALL SERVICES. ONE HUB.",
    footerNote: "Fair service. Clear policies. Better experiences.",

    alertTitle: "Unable to open",
    alertMessage:
      "Please try contacting OurHub Services using another method.",
    errorTitle: "Something went wrong",
    errorMessage:
      "Please try again or contact support directly.",
  },

  hi: {
    badge: "स्पष्ट और पारदर्शी",
    heroLine1: "रिफंड प्रक्रिया",
    heroLine2: "अब आसान।",
    heroDescription:
      "OurHub Services में कैंसलेशन की पात्रता, रिफंड की शर्तें और स्वीकृत रिफंड की प्रक्रिया को समझें।",

    stat1Title: "24 घंटे",
    stat1Caption: "कैंसलेशन नियम",
    stat2Title: "सुरक्षित",
    stat2Caption: "रिफंड",
    stat3Title: "निष्पक्ष",
    stat3Caption: "समीक्षा",

    introEyebrow: "हमारी पॉलिसी",
    introTitle: "ग्राहक प्राथमिकता के साथ कैंसलेशन",
    introDescription:
      "OurHub Services में ग्राहकों की संतुष्टि और पारदर्शी सेवा नीतियां हमारी प्राथमिकता हैं। यह पॉलिसी बताती है कि ग्राहक किन परिस्थितियों में बुकिंग कैंसिल करके रिफंड प्राप्त कर सकते हैं।",

    cancellationEyebrow: "कैंसलेशन",
    cancellationTitle: "आप कब कैंसिल कर सकते हैं?",
    cancellationSubtitle:
      "कैंसलेशन की पात्रता इस बात पर निर्भर करती है कि आप कब कैंसिल करते हैं और आपकी बुकिंग की शर्तें क्या हैं।",

    rules: [
      {
        title: "सेवा से 24 घंटे या अधिक पहले",
        label: "पूरा रिफंड",
        description:
          "पात्र ग्राहकों को भुगतान की गई पूरी राशि का रिफंड मिल सकता है।",
      },
      {
        title: "24 घंटे से कम समय पहले",
        label: "शर्तों के अनुसार",
        description:
          "सेवा और बुकिंग की शर्तों के आधार पर कैंसलेशन शुल्क लागू हो सकता है।",
      },
      {
        title: "निर्धारित समय के बाद",
        label: "रिफंड नहीं भी मिल सकता",
        description:
          "बिना पूर्व सूचना के ग्राहक के उपलब्ध न होने पर रिफंड उपलब्ध नहीं हो सकता है।",
      },
    ],

    providerEyebrow: "प्रोवाइडर द्वारा कैंसलेशन",
    providerTitle: "यदि आपका प्रोवाइडर कैंसिल करता है",
    providerText1:
      "यदि कोई सर्विस प्रोवाइडर कन्फर्म बुकिंग कैंसिल कर देता है और सेवा को दोबारा निर्धारित करना संभव नहीं है या कोई उपयुक्त दूसरा प्रोवाइडर उपलब्ध नहीं है, तो ग्राहक उस बुकिंग के लिए भुगतान की गई पूरी राशि के रिफंड का पात्र होगा।",
    providerText2:
      "जहां संभव हो, OurHub Services रिफंड के बजाय वैकल्पिक सर्विस प्रोवाइडर या नई अपॉइंटमेंट की सुविधा दे सकता है। इसके लिए ग्राहक की सहमति आवश्यक होगी।",

    unavailableTitle: "सेवा उपलब्ध नहीं है",
    unavailableDescription:
      "यदि OurHub Services या नियुक्त सर्विस प्रोवाइडर से संबंधित परिस्थितियों के कारण बुक की गई सेवा प्रदान नहीं की जा सकती है, तो ग्राहक को नई तारीख, दूसरा प्रोवाइडर या सेवा पूरी न हो पाने की स्थिति में पूरा रिफंड दिया जा सकता है।",

    paymentTitle: "गलत या दोहरा भुगतान",
    paymentDescription:
      "यदि तकनीकी या पेमेंट प्रोसेसिंग समस्या के कारण ग्राहक से गलत राशि ली जाती है या एक ही भुगतान दो बार सफलतापूर्वक हो जाता है, तो अतिरिक्त या गलत राशि की जांच की जाएगी और पुष्टि होने पर मूल भुगतान माध्यम में वापस की जाएगी।",

    importantEyebrow: "महत्वपूर्ण",
    nonRefundTitle: "जिन परिस्थितियों में रिफंड नहीं मिलेगा",
    nonRefundSubtitle:
      "निम्नलिखित परिस्थितियों में रिफंड उपलब्ध नहीं हो सकता है।",

    nonRefundable: [
      "गलत या अधूरी बुकिंग जानकारी के कारण सेवा सफलतापूर्वक प्रदान नहीं की जा सकती।",
      "बिना पूर्व सूचना के ग्राहक कन्फर्म सेवा समय या स्थान पर उपलब्ध नहीं होता है।",
      "निर्धारित सेवा से 24 घंटे से कम समय पहले कैंसलेशन किया जाता है और लागू शर्तों के अनुसार पूरा रिफंड उपलब्ध नहीं होता है।",
      "सेवा पहले ही सफलतापूर्वक पूरी की जा चुकी है।",
      "संबंधित सेवा की विशेष शर्तों में रिफंड की अनुमति नहीं है।",
    ],

    eligibilityEyebrow: "रिफंड की पात्रता",
    eligibilityTitle: "हर अनुरोध की समीक्षा की जाती है",
    eligibilityText1:
      "रिफंड की पात्रता बुकिंग की जानकारी, कैंसलेशन के समय, सेवा की स्थिति, कैंसलेशन के कारण और लागू सेवा शर्तों के आधार पर निर्धारित की जाती है।",
    eligibilityText2:
      "यदि किसी सेवा के लिए विशेष कैंसलेशन या रिफंड शर्तें हैं, तो उन्हें बुकिंग प्रक्रिया से पहले या उसके दौरान दिखाया जाएगा।",

    processEyebrow: "प्रक्रिया कैसे काम करती है",
    processTitle: "रिफंड की प्रक्रिया",
    processSubtitle:
      "हमारी सपोर्ट टीम से संपर्क करने के बाद आगे की प्रक्रिया इस प्रकार होगी।",

    steps: [
      {
        step: "01",
        title: "सपोर्ट से संपर्क करें",
        text: "अपनी बुकिंग की जानकारी और भुगतान का विवरण हमारी सपोर्ट टीम के साथ साझा करें।",
      },
      {
        step: "02",
        title: "अनुरोध की समीक्षा",
        text: "हमारी टीम बुकिंग, कैंसलेशन का समय और लागू शर्तों की जांच करेगी।",
      },
      {
        step: "03",
        title: "रिफंड शुरू होगा",
        text: "अनुरोध स्वीकृत होने के बाद पात्र रिफंड मूल भुगतान माध्यम में भेजा जाएगा।",
      },
    ],

    timelineEyebrow: "रिफंड का समय",
    timelineTitle: "5–10 कार्य दिवस",
    timelineDescription:
      "स्वीकृत रिफंड सामान्यतः 5–10 कार्य दिवसों के भीतर शुरू किए जाते हैं। ग्राहक के खाते में राशि आने का वास्तविक समय पेमेंट गेटवे, बैंक, कार्ड जारीकर्ता या अन्य वित्तीय संस्थान पर निर्भर कर सकता है।",

    beforeBookingTitle: "बुकिंग करने से पहले",
    beforeBookingText1:
      "ग्राहकों को भुगतान करने से पहले सेवा का विवरण, निर्धारित तारीख और समय, सेवा का स्थान तथा लागू कैंसलेशन शर्तों को ध्यानपूर्वक जांचने की सलाह दी जाती है।",
    beforeBookingText2:
      "जहां लागू हों, वहां सेवा की विशेष शर्तों को सामान्य रिफंड शर्तों पर प्राथमिकता दी जाएगी।",

    supportEyebrow: "मदद चाहिए?",
    supportTitle: "हम आपकी सहायता के लिए हैं",
    supportDescription:
      "क्या आपको लगता है कि आप रिफंड के पात्र हैं? अपनी बुकिंग की जानकारी के साथ हमारी सपोर्ट टीम से संपर्क करें। हम आपको आगे की प्रक्रिया समझाने में मदद करेंगे।",
    emailButton: "ईमेल सपोर्ट",
    callButton: "कॉल सपोर्ट",

    footerTagline: "हर सेवा। एक ही हब।",
    footerNote: "निष्पक्ष सेवा। स्पष्ट नीतियां। बेहतर अनुभव।",

    alertTitle: "लिंक नहीं खुल सका",
    alertMessage:
      "कृपया किसी अन्य माध्यम से OurHub Services से संपर्क करने का प्रयास करें।",
    errorTitle: "कुछ समस्या हुई",
    errorMessage:
      "कृपया दोबारा प्रयास करें या सीधे सपोर्ट टीम से संपर्क करें।",
  },
};

type RuleType = "positive" | "warning" | "negative";

const ruleIcons = [CheckCircle2, Clock3, XCircle];
const ruleTypes: RuleType[] = ["positive", "warning", "negative"];

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  danger?: boolean;
};

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  danger = false,
}: SectionHeadingProps) {
  return (
    <View style={styles.sectionHeading}>
      <Text
        style={[
          styles.eyebrow,
          danger && { color: COLORS.red },
        ]}
      >
        {eyebrow}
      </Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle ? (
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

function IconTile({
  children,
  color = COLORS.gold,
  size = 46,
}: {
  children: React.ReactNode;
  color?: string;
  size?: number;
}) {
  return (
    <View
      style={[
        styles.iconTile,
        {
          width: size,
          height: size,
          borderColor: `${color}25`,
          backgroundColor: `${color}12`,
          borderRadius: size > 46 ? 18 : 14,
        },
      ]}
    >
      {children}
    </View>
  );
}

function PolicyCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.policyCard}>
      <IconTile>
        <Icon size={20} color={COLORS.gold} strokeWidth={1.8} />
      </IconTile>
      <View style={styles.policyCardText}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.bodyText}>{description}</Text>
      </View>
    </View>
  );
}

export default function RefundPolicyScreen() {
  const { language } = useLanguage();
  const isHindi = language === "hi";
  const t = isHindi ? translations.hi : translations.en;

  const openSupportLink = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert(t.alertTitle, t.alertMessage);
        return;
      }

      await Linking.openURL(url);
    } catch {
      Alert.alert(t.errorTitle, t.errorMessage);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <LinearGradient
          colors={["#172435", "#0C1724", "#080E17"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroGlow} />

          <IconTile size={58}>
            <RefreshCcw
              size={27}
              color={COLORS.gold}
              strokeWidth={1.8}
            />
          </IconTile>

          <View style={styles.heroBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.heroBadgeText}>{t.badge}</Text>
          </View>

          <Text style={styles.heroTitle}>
            {t.heroLine1}{"\n"}
            <Text style={styles.goldText}>{t.heroLine2}</Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t.heroDescription}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <CalendarClock size={20} color={COLORS.gold} />
              <Text style={styles.statTitle}>{t.stat1Title}</Text>
              <Text style={styles.statCaption}>{t.stat1Caption}</Text>
            </View>

            <View style={styles.statCard}>
              <WalletCards size={20} color={COLORS.gold} />
              <Text style={styles.statTitle}>{t.stat2Title}</Text>
              <Text style={styles.statCaption}>{t.stat2Caption}</Text>
            </View>

            <View style={styles.statCard}>
              <ShieldCheck size={20} color={COLORS.gold} />
              <Text style={styles.statTitle}>{t.stat3Title}</Text>
              <Text style={styles.statCaption}>{t.stat3Caption}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.rowStart}>
            <IconTile>
              <FileCheck2 size={20} color={COLORS.gold} />
            </IconTile>
            <View style={styles.flexOne}>
              <Text style={styles.eyebrow}>{t.introEyebrow}</Text>
              <Text style={styles.cardHeading}>{t.introTitle}</Text>
            </View>
          </View>

          <Text style={[styles.bodyText, styles.introDescription]}>
            {t.introDescription}
          </Text>
        </View>

        {/* Cancellation Rules */}
        <SectionHeading
          eyebrow={t.cancellationEyebrow}
          title={t.cancellationTitle}
          subtitle={t.cancellationSubtitle}
        />

        <View style={styles.stack}>
          {t.rules.map((rule, index) => {
            const type = ruleTypes[index];
            const color =
              type === "positive"
                ? COLORS.green
                : type === "warning"
                  ? COLORS.gold
                  : COLORS.red;

            const Icon = ruleIcons[index];

            return (
              <View key={rule.title} style={styles.ruleCard}>
                <IconTile color={color} size={44}>
                  <Icon size={20} color={color} strokeWidth={1.8} />
                </IconTile>

                <View style={styles.ruleContent}>
                  <View style={styles.ruleTitleRow}>
                    <Text style={styles.ruleTitle}>{rule.title}</Text>
                    <Text style={[styles.ruleLabel, { color }]}>
                      {rule.label}
                    </Text>
                  </View>
                  <Text style={styles.bodyText}>{rule.description}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Provider Cancellation */}
        <View style={styles.providerCard}>
          <View style={styles.rowStart}>
            <IconTile color={COLORS.green}>
              <UserRoundX
                size={20}
                color={COLORS.green}
                strokeWidth={1.8}
              />
            </IconTile>
            <View style={styles.flexOne}>
              <Text style={[styles.eyebrow, { color: COLORS.green }]}>
                {t.providerEyebrow}
              </Text>
              <Text style={styles.cardHeading}>{t.providerTitle}</Text>
            </View>
          </View>

          <Text style={[styles.bodyText, styles.paragraphGap]}>
            {t.providerText1}
          </Text>

          <Text style={styles.bodyText}>{t.providerText2}</Text>
        </View>

        {/* Service Unavailable */}
        <PolicyCard
          icon={AlertCircle}
          title={t.unavailableTitle}
          description={t.unavailableDescription}
        />

        {/* Incorrect Payment */}
        <PolicyCard
          icon={WalletCards}
          title={t.paymentTitle}
          description={t.paymentDescription}
        />

        {/* Non-refundable Situations */}
        <SectionHeading
          eyebrow={t.importantEyebrow}
          title={t.nonRefundTitle}
          subtitle={t.nonRefundSubtitle}
          danger
        />

        <View style={styles.nonRefundCard}>
          {t.nonRefundable.map((item, index) => (
            <View key={item} style={styles.nonRefundRow}>
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>
              <Text style={[styles.bodyText, styles.nonRefundText]}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        {/* Eligibility */}
        <View style={styles.eligibilityCard}>
          <View style={styles.rowStart}>
            <IconTile>
              <BadgeCheck
                size={21}
                color={COLORS.gold}
                strokeWidth={1.8}
              />
            </IconTile>
            <View style={styles.flexOne}>
              <Text style={styles.eyebrow}>{t.eligibilityEyebrow}</Text>
              <Text style={styles.cardHeading}>{t.eligibilityTitle}</Text>
            </View>
          </View>

          <Text style={[styles.bodyText, styles.paragraphGap]}>
            {t.eligibilityText1}
          </Text>

          <Text style={styles.bodyText}>{t.eligibilityText2}</Text>
        </View>

        {/* Refund Process */}
        <SectionHeading
          eyebrow={t.processEyebrow}
          title={t.processTitle}
          subtitle={t.processSubtitle}
        />

        <View style={styles.stepsContainer}>
          {t.steps.map((item, index) => (
            <View key={item.step} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{item.step}</Text>
              </View>

              <View style={styles.flexOne}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={[styles.bodyText, styles.stepDescription]}>
                  {item.text}
                </Text>
              </View>

              {index === t.steps.length - 1 ? (
                <CheckCircle2 size={18} color={COLORS.green} />
              ) : (
                <ArrowRight size={17} color={COLORS.mutedDark} />
              )}
            </View>
          ))}
        </View>

        {/* Refund Timeline */}
        <LinearGradient
          colors={["#1A2029", "#101721", "#0B131D"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.timelineCard}
        >
          <IconTile size={52}>
            <Clock3 size={23} color={COLORS.gold} strokeWidth={1.8} />
          </IconTile>

          <Text style={[styles.eyebrow, styles.timelineEyebrow]}>
            {t.timelineEyebrow}
          </Text>

          <Text style={styles.timelineTitle}>{t.timelineTitle}</Text>

          <Text style={styles.bodyText}>
            {t.timelineDescription}
          </Text>
        </LinearGradient>

        {/* Important Note */}
        <View style={styles.importantCard}>
          <View style={styles.rowStart}>
            <IconTile>
              <AlertCircle
                size={20}
                color={COLORS.gold}
                strokeWidth={1.8}
              />
            </IconTile>

            <View style={styles.flexOne}>
              <Text style={styles.cardHeading}>
                {t.beforeBookingTitle}
              </Text>

              <Text style={[styles.bodyText, styles.paragraphGap]}>
                {t.beforeBookingText1}
              </Text>

              <Text style={styles.bodyText}>
                {t.beforeBookingText2}
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Support */}
        <LinearGradient
          colors={["#172333", "#0C1521", "#090F17"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.supportCard}
        >
          <View style={styles.supportIcon}>
            <ShieldCheck
              size={25}
              color={COLORS.gold}
              strokeWidth={1.8}
            />
          </View>

          <Text style={[styles.eyebrow, styles.supportEyebrow]}>
            {t.supportEyebrow}
          </Text>

          <Text style={styles.supportTitle}>{t.supportTitle}</Text>

          <Text style={styles.supportDescription}>
            {t.supportDescription}
          </Text>

          <View style={styles.supportButtons}>
            <Pressable
              accessibilityRole="button"
              onPress={() => openSupportLink(`mailto:${EMAIL}`)}
              style={({ pressed }) => [
                styles.emailButton,
                pressed && styles.pressed,
              ]}
            >
              <Mail size={17} color={COLORS.gold} />
              <Text style={styles.emailButtonText}>
                {t.emailButton}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => openSupportLink(`tel:${PHONE}`)}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.pressed,
              ]}
            >
              <Phone size={17} color="#101010" />
              <Text style={styles.callButtonText}>
                {t.callButton}
              </Text>
            </Pressable>
          </View>

          <View style={styles.supportContact}>
            <Text style={styles.supportContactText}>{EMAIL}</Text>
            <View style={styles.contactDivider} />
            <Text style={styles.supportContactText}>+91 88786 32431</Text>
          </View>
        </LinearGradient>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <View style={styles.footerLogoMark}>
              <RefreshCcw size={17} color={COLORS.gold} />
            </View>
            <Text style={styles.footerBrand}>OurHub Services</Text>
          </View>

          <Text style={styles.footerTagline}>{t.footerTagline}</Text>
          <View style={styles.footerLine} />
          <Text style={styles.footerNote}>{t.footerNote}</Text>
        </View>

        <View style={{ height: 22 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 20,
  },
  flexOne: {
    flex: 1,
    minWidth: 0,
  },
  rowStart: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  hero: {
    overflow: "hidden",
    position: "relative",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    padding: 22,
    paddingTop: 24,
  },
  heroGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -90,
    right: -65,
    backgroundColor: "rgba(223,174,69,0.08)",
  },
  iconTile: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  heroBadge: {
    alignSelf: "flex-start",
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.18)",
    backgroundColor: "rgba(223,174,69,0.055)",
    borderRadius: 30,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
  },
  heroBadgeText: {
    color: COLORS.goldLight,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  heroTitle: {
    marginTop: 20,
    fontSize: 34,
    lineHeight: 41,
    fontWeight: "900",
    letterSpacing: -0.8,
    color: COLORS.white,
  },
  goldText: {
    color: COLORS.gold,
  },
  heroDescription: {
    marginTop: 13,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: "row",
    gap: 9,
    marginTop: 23,
  },
  statCard: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "rgba(255,255,255,0.035)",
  },
  statTitle: {
    marginTop: 10,
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },
  statCaption: {
    marginTop: 4,
    color: COLORS.mutedDark,
    fontSize: 9,
    textAlign: "center",
  },
  introCard: {
    marginTop: 24,
    padding: 18,
    borderRadius: 23,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  eyebrow: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  cardHeading: {
    marginTop: 4,
    color: COLORS.white,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "800",
  },
  introDescription: {
    marginTop: 15,
  },
  bodyText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    flexShrink: 1,
  },
  sectionHeading: {
    marginTop: 30,
    marginBottom: 14,
  },
  sectionTitle: {
    marginTop: 6,
    color: COLORS.white,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: "900",
    letterSpacing: -0.35,
  },
  sectionSubtitle: {
    marginTop: 7,
    color: COLORS.mutedDark,
    fontSize: 12,
    lineHeight: 19,
  },
  stack: {
    gap: 11,
  },
  ruleCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
    padding: 15,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  ruleContent: {
    flex: 1,
    minWidth: 0,
  },
  ruleTitleRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 7,
  },
  ruleTitle: {
    flex: 1,
    minWidth: 130,
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "800",
  },
  ruleLabel: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  providerCard: {
    marginTop: 26,
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.15)",
    backgroundColor: "rgba(74,222,128,0.035)",
  },
  paragraphGap: {
    marginTop: 14,
  },
  policyCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
    marginTop: 13,
    padding: 17,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  policyCardText: {
    flex: 1,
    minWidth: 0,
    gap: 9,
  },
  cardTitle: {
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "800",
  },
  nonRefundCard: {
    padding: 17,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(248,113,113,0.14)",
    backgroundColor: "rgba(248,113,113,0.025)",
    gap: 17,
  },
  nonRefundRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
  },
  numberBadge: {
    width: 23,
    height: 23,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(248,113,113,0.11)",
    marginTop: 1,
  },
  numberText: {
    color: COLORS.red,
    fontSize: 10,
    fontWeight: "900",
  },
  nonRefundText: {
    flex: 1,
  },
  eligibilityCard: {
    marginTop: 28,
    padding: 19,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardLight,
  },
  stepsContainer: {
    gap: 10,
  },
  stepCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  stepNumber: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: "#111C2A",
  },
  stepNumberText: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: "900",
  },
  stepDescription: {
    marginTop: 5,
  },
  timelineCard: {
    marginTop: 27,
    padding: 21,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
  },
  timelineEyebrow: {
    marginTop: 18,
  },
  timelineTitle: {
    marginTop: 7,
    marginBottom: 12,
    color: COLORS.white,
    fontSize: 26,
    lineHeight: 33,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  importantCard: {
    marginTop: 25,
    padding: 17,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: "rgba(223,174,69,0.045)",
  },
  supportCard: {
    marginTop: 28,
    alignItems: "center",
    padding: 22,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
  },
  supportIcon: {
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.2)",
    backgroundColor: "rgba(223,174,69,0.1)",
  },
  supportEyebrow: {
    marginTop: 17,
  },
  supportTitle: {
    marginTop: 7,
    color: COLORS.white,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    textAlign: "center",
  },
  supportDescription: {
    marginTop: 10,
    maxWidth: 310,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
  },
  supportButtons: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    marginTop: 21,
  },
  emailButton: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  emailButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },
  callButton: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: COLORS.gold,
  },
  callButtonText: {
    color: "#101010",
    fontSize: 11,
    fontWeight: "900",
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  supportContact: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 17,
  },
  supportContactText: {
    color: COLORS.mutedDark,
    fontSize: 9,
  },
  contactDivider: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.gold,
  },
  footer: {
    alignItems: "center",
    marginTop: 22,
    padding: 20,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    backgroundColor: "#0A111A",
  },
  footerLogo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  footerLogoMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.18)",
    backgroundColor: "rgba(223,174,69,0.08)",
  },
  footerBrand: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "900",
  },
  footerTagline: {
    marginTop: 10,
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },
  footerLine: {
    width: 42,
    height: 2,
    borderRadius: 1,
    marginTop: 15,
    backgroundColor: "rgba(223,174,69,0.5)",
  },
  footerNote: {
    marginTop: 12,
    color: COLORS.mutedDark,
    fontSize: 10,
    textAlign: "center",
  },
});
