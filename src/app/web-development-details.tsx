
import React from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2,
  ChevronRight, Code2, Globe, Layers3, MessageCircle,
  MonitorSmartphone, Phone, Rocket, Share2, ShieldCheck,
  Smartphone, Sparkles, Users, Zap, type LucideIcon,
} from "lucide-react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useLanguage } from "../context/LanguageContext";

// --------------------------------------------------
// PREMIUM WHITE + GOLD THEME
// --------------------------------------------------

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CARD2 = "#FFFCF6";
const GOLD = "#DFAE45";
const GOLD_LIGHT = "#C18A25";
const TEXT = "#172033";
const MUTED = "#737F90";
const BORDER = "#E9EDF3";
const BORDER_GOLD = "#EBD9AE";
const GREEN = "#16A36A";
const SOFT_GOLD = "#FFF8E9";

const PHONE = "918878632431";
const WHATSAPP_URL = `https://wa.me/${PHONE}`;

type L = { en: string; hi: string };
const l = (en: string, hi: string): L => ({ en, hi });

type ServiceDetail = {
  title: L;
  subtitle: L;
  price: string;
  icon: LucideIcon;
  description: L;
  overview: L;
  features: L[];
  benefits: L[];
  tech: string[];
  process: L[];
  timeline: L;
};

const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  website: {
    title: l("Business Website", "बिज़नेस वेबसाइट"),
    subtitle: l("Your Business. Your Digital Identity.", "आपका बिज़नेस, आपकी डिजिटल पहचान।"),
    price: "₹4,999",
    icon: Globe,
    description: l(
      "A premium, responsive website designed to build trust, showcase your business and generate more customer enquiries.",
      "एक प्रीमियम और मोबाइल-फ्रेंडली वेबसाइट, जो आपके बिज़नेस पर भरोसा बढ़ाए, आपकी सेवाएँ दिखाए और ग्राहक पूछताछ प्राप्त करने में मदद करे।"
    ),
    overview: l(
      "Give your business a professional online identity. We develop websites with modern design, mobile responsiveness, enquiry forms and WhatsApp integration.",
      "अपने बिज़नेस को ऑनलाइन प्रोफेशनल पहचान दें। हम आधुनिक डिज़ाइन, मोबाइल सपोर्ट, पूछताछ फॉर्म और WhatsApp इंटीग्रेशन के साथ वेबसाइट बनाते हैं।"
    ),
    features: [
      l("Premium responsive website design", "प्रीमियम और रिस्पॉन्सिव वेबसाइट डिज़ाइन"),
      l("Home, About, Services & Contact pages", "होम, अबाउट, सर्विसेज़ और कॉन्टैक्ट पेज"),
      l("WhatsApp enquiry integration", "WhatsApp पूछताछ इंटीग्रेशन"),
      l("Contact form and lead capture", "कॉन्टैक्ट फॉर्म और लीड कलेक्शन"),
      l("Basic SEO-friendly structure", "बेसिक SEO-फ्रेंडली स्ट्रक्चर"),
      l("Google Maps and social links", "Google Maps और सोशल मीडिया लिंक"),
      l("Fast loading and performance optimization", "फास्ट लोडिंग और परफॉर्मेंस ऑप्टिमाइज़ेशन"),
      l("Mobile, tablet and desktop support", "मोबाइल, टैबलेट और डेस्कटॉप सपोर्ट"),
    ],
    benefits: [
      l("Professional brand identity", "प्रोफेशनल ब्रांड पहचान"),
      l("More customer enquiries", "अधिक ग्राहक पूछताछ"),
      l("Better online visibility", "बेहतर ऑनलाइन विज़िबिलिटी"),
      l("Accessible 24/7", "24/7 उपलब्धता"),
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "MongoDB"],
    process: [
      l("Requirement discussion", "ज़रूरतों पर चर्चा"),
      l("UI design and approval", "UI डिज़ाइन और अप्रूवल"),
      l("Website development", "वेबसाइट डेवलपमेंट"),
      l("Testing and improvements", "टेस्टिंग और सुधार"),
      l("Final launch", "वेबसाइट लॉन्च"),
    ],
    timeline: l("5–10 working days", "5–10 कार्यदिवस"),
  },

  mobile: {
    title: l("Mobile App", "मोबाइल ऐप"),
    subtitle: l("Your Idea. In Their Hands.", "आपका आइडिया, ग्राहकों के हाथों में।"),
    price: "₹9,999",
    icon: Smartphone,
    description: l(
      "Modern mobile applications with smooth user experience, custom features and scalable architecture.",
      "बेहतरीन यूज़र एक्सपीरियंस, कस्टम फीचर्स और स्केलेबल आर्किटेक्चर के साथ आधुनिक मोबाइल एप्लिकेशन।"
    ),
    overview: l(
      "Get a mobile application for your business, startup or service marketplace. Login, APIs, notifications, payment integration and custom screens can be added according to project scope.",
      "अपने बिज़नेस, स्टार्टअप या सर्विस मार्केटप्लेस के लिए मोबाइल ऐप बनवाएँ। प्रोजेक्ट के अनुसार लॉगिन, API, नोटिफिकेशन, पेमेंट इंटीग्रेशन और कस्टम स्क्रीन जोड़ी जा सकती हैं।"
    ),
    features: [
      l("Android app development", "Android ऐप डेवलपमेंट"),
      l("iOS support based on project scope", "प्रोजेक्ट के अनुसार iOS सपोर्ट"),
      l("Premium mobile UI", "प्रीमियम मोबाइल UI"),
      l("Login and user profiles", "लॉगिन और यूज़र प्रोफाइल"),
      l("API and database integration", "API और डेटाबेस इंटीग्रेशन"),
      l("Push notifications where required", "ज़रूरत के अनुसार पुश नोटिफिकेशन"),
      l("Payment integration where required", "ज़रूरत के अनुसार पेमेंट इंटीग्रेशन"),
      l("Testing and release assistance", "टेस्टिंग और रिलीज़ में सहायता"),
    ],
    benefits: [
      l("Reach mobile customers", "मोबाइल ग्राहकों तक पहुँचें"),
      l("Convenient user experience", "आसान यूज़र एक्सपीरियंस"),
      l("Custom business workflows", "कस्टम बिज़नेस वर्कफ़्लो"),
      l("Scalable app architecture", "स्केलेबल ऐप आर्किटेक्चर"),
    ],
    tech: ["React Native", "Expo", "Node.js", "Firebase"],
    process: [
      l("App requirement planning", "ऐप की ज़रूरतों की योजना"),
      l("Screen design", "स्क्रीन डिज़ाइन"),
      l("App development", "ऐप डेवलपमेंट"),
      l("Integration and testing", "इंटीग्रेशन और टेस्टिंग"),
      l("Build and release support", "बिल्ड और रिलीज़ सपोर्ट"),
    ],
    timeline: l("Depends on project features", "फीचर्स के अनुसार समय तय होगा"),
  },

  webapp: {
    title: l("Web Application", "वेब एप्लिकेशन"),
    subtitle: l("Powerful Tools for Your Business.", "आपके बिज़नेस के लिए शक्तिशाली टूल्स।"),
    price: "₹14,999",
    icon: MonitorSmartphone,
    description: l(
      "Custom web platforms, dashboards and management systems built around your business requirements.",
      "आपके बिज़नेस की ज़रूरतों के अनुसार कस्टम वेब प्लेटफॉर्म, डैशबोर्ड और मैनेजमेंट सिस्टम।"
    ),
    overview: l(
      "When a simple website is not enough, a custom web application can help. Manage admin dashboards, user accounts, databases, reports and business workflows in one platform.",
      "जब साधारण वेबसाइट पर्याप्त न हो, तब कस्टम वेब एप्लिकेशन उपयोगी होती है। एडमिन डैशबोर्ड, यूज़र अकाउंट, डेटाबेस, रिपोर्ट और बिज़नेस वर्कफ़्लो एक ही प्लेटफॉर्म पर मैनेज करें।"
    ),
    features: [
      l("Custom application interface", "कस्टम एप्लिकेशन इंटरफेस"),
      l("Admin dashboard", "एडमिन डैशबोर्ड"),
      l("User authentication", "यूज़र ऑथेंटिकेशन"),
      l("Database integration", "डेटाबेस इंटीग्रेशन"),
      l("API integrations", "API इंटीग्रेशन"),
      l("Role-based access where required", "ज़रूरत के अनुसार रोल-बेस्ड एक्सेस"),
      l("Reports and analytics screens", "रिपोर्ट और एनालिटिक्स स्क्रीन"),
      l("Responsive interface", "रिस्पॉन्सिव इंटरफेस"),
    ],
    benefits: [
      l("Simplify daily operations", "रोज़मर्रा के काम आसान करें"),
      l("Centralize business data", "बिज़नेस डेटा एक जगह रखें"),
      l("Automate repetitive tasks", "बार-बार होने वाले काम ऑटोमेट करें"),
      l("Expand as your business grows", "बिज़नेस के साथ आगे बढ़ें"),
    ],
    tech: ["Next.js", "React", "Node.js", "MongoDB"],
    process: [
      l("Business workflow analysis", "बिज़नेस वर्कफ़्लो का विश्लेषण"),
      l("Application architecture", "एप्लिकेशन आर्किटेक्चर"),
      l("UI and development", "UI और डेवलपमेंट"),
      l("Testing and integration", "टेस्टिंग और इंटीग्रेशन"),
      l("Deployment", "डिप्लॉयमेंट"),
    ],
    timeline: l("Depends on project scope", "प्रोजेक्ट के दायरे के अनुसार"),
  },

  ecommerce: {
    title: l("E-Commerce Store", "ई-कॉमर्स स्टोर"),
    subtitle: l("Take Your Products Online.", "अपने प्रोडक्ट्स ऑनलाइन बेचें।"),
    price: "₹9,999",
    icon: Layers3,
    description: l(
      "An online store with product listings, shopping cart, checkout and order management features.",
      "प्रोडक्ट लिस्टिंग, शॉपिंग कार्ट, चेकआउट और ऑर्डर मैनेजमेंट फीचर्स वाला ऑनलाइन स्टोर।"
    ),
    overview: l(
      "Showcase and sell your products online with an e-commerce store. Product management, payments, customer accounts and order tracking can be added according to the required scope.",
      "ई-कॉमर्स स्टोर के ज़रिए अपने प्रोडक्ट्स ऑनलाइन दिखाएँ और बेचें। ज़रूरत के अनुसार प्रोडक्ट मैनेजमेंट, पेमेंट, कस्टमर अकाउंट और ऑर्डर ट्रैकिंग जोड़ी जा सकती हैं।"
    ),
    features: [
      l("Product listing and categories", "प्रोडक्ट लिस्टिंग और कैटेगरी"),
      l("Product detail pages", "प्रोडक्ट डिटेल पेज"),
      l("Shopping cart", "शॉपिंग कार्ट"),
      l("Checkout flow", "चेकआउट प्रक्रिया"),
      l("Payment gateway integration", "पेमेंट गेटवे इंटीग्रेशन"),
      l("Order management", "ऑर्डर मैनेजमेंट"),
      l("Admin product management", "एडमिन प्रोडक्ट मैनेजमेंट"),
      l("Mobile-friendly shopping experience", "मोबाइल-फ्रेंडली शॉपिंग अनुभव"),
    ],
    benefits: [
      l("Sell online anytime", "कभी भी ऑनलाइन बिक्री करें"),
      l("Manage products centrally", "प्रोडक्ट्स एक जगह मैनेज करें"),
      l("Simplify order handling", "ऑर्डर मैनेजमेंट आसान करें"),
      l("Reach more customers", "अधिक ग्राहकों तक पहुँचें"),
    ],
    tech: ["Next.js", "React", "Node.js", "MongoDB"],
    process: [
      l("Store planning", "स्टोर की योजना"),
      l("Product and UI structure", "प्रोडक्ट और UI स्ट्रक्चर"),
      l("Store development", "स्टोर डेवलपमेंट"),
      l("Checkout and payment testing", "चेकआउट और पेमेंट टेस्टिंग"),
      l("Launch preparation", "लॉन्च की तैयारी"),
    ],
    timeline: l("Depends on store features", "स्टोर के फीचर्स के अनुसार"),
  },

  landing: {
    title: l("Landing Page", "लैंडिंग पेज"),
    subtitle: l("Turn Visitors Into Enquiries.", "विज़िटर्स को ग्राहक पूछताछ में बदलें।"),
    price: "₹2,999",
    icon: Rocket,
    description: l(
      "A focused, fast and conversion-oriented landing page for campaigns, products and services.",
      "कैंपेन, प्रोडक्ट और सर्विस के लिए तेज़ और कन्वर्ज़न-फोकस्ड लैंडिंग पेज।"
    ),
    overview: l(
      "Get a focused landing page for ads, new products or special offers. Clear messaging, strong calls to action and enquiry flows help visitors take the next step.",
      "विज्ञापन, नए प्रोडक्ट या खास ऑफर के लिए लैंडिंग पेज बनवाएँ। स्पष्ट जानकारी, प्रभावी बटन और पूछताछ प्रक्रिया विज़िटर्स को अगला कदम उठाने में मदद करती है।"
    ),
    features: [
      l("Modern single-page design", "आधुनिक सिंगल-पेज डिज़ाइन"),
      l("Mobile responsive layout", "मोबाइल-रिस्पॉन्सिव लेआउट"),
      l("Clear call-to-action buttons", "स्पष्ट कॉल-टू-एक्शन बटन"),
      l("WhatsApp enquiry integration", "WhatsApp पूछताछ इंटीग्रेशन"),
      l("Lead capture form", "लीड कलेक्शन फॉर्म"),
      l("SEO-friendly structure", "SEO-फ्रेंडली स्ट्रक्चर"),
      l("Analytics integration if required", "ज़रूरत के अनुसार एनालिटिक्स इंटीग्रेशन"),
      l("Performance optimization", "परफॉर्मेंस ऑप्टिमाइज़ेशन"),
    ],
    benefits: [
      l("Launch campaigns faster", "कैंपेन जल्दी लॉन्च करें"),
      l("Focus visitor attention", "विज़िटर का ध्यान केंद्रित करें"),
      l("Capture customer enquiries", "ग्राहक पूछताछ प्राप्त करें"),
      l("Promote a specific offer", "खास ऑफर का प्रचार करें"),
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Analytics"],
    process: [
      l("Campaign discussion", "कैंपेन पर चर्चा"),
      l("Content and layout planning", "कंटेंट और लेआउट की योजना"),
      l("Landing page design", "लैंडिंग पेज डिज़ाइन"),
      l("Development and testing", "डेवलपमेंट और टेस्टिंग"),
      l("Launch", "लॉन्च"),
    ],
    timeline: l("2–5 working days", "2–5 कार्यदिवस"),
  },
};

const COPY = {
  en: {
    back: "Go back", share: "Share service",
    open: "PROJECT ENQUIRIES OPEN", tag: "OURHUB DIGITAL SOLUTIONS",
    starting: "STARTING PRICE", finalQuote: "Final quote depends on requirements",
    freeQuote: "Get Free Quote", custom: "Custom Built", modern: "Modern UI", quality: "Quality Focus",
    overview: "SERVICE OVERVIEW", made: "Made for your business",
    overviewSub: "A digital solution planned around your goals and requirements.",
    designed: "Designed around your business needs",
    included: "WHAT'S INCLUDED", everything: "Everything you need",
    featureSub: "Features can be customized according to project scope.",
    advantage: "THE ADVANTAGE", why: "Why choose this service?",
    technology: "TECHNOLOGY", powered: "Powered by modern tech",
    techSub: "The technology stack will be selected according to your project requirements.",
    stack: "Development Stack", flexible: "Modern · Flexible · Scalable",
    workflow: "OUR WORKFLOW", idea: "From idea to launch",
    workflowSub: "A clear process to keep your project organized.",
    processDesc: [
      "We understand your goals, requirements and project scope.",
      "The structure and user experience are planned before development.",
      "The approved concept is turned into a working product.",
      "The product is reviewed for quality and functionality.",
      "The final deliverable is prepared for launch.",
    ],
    timeline: "ESTIMATED TIMELINE",
    timelineNote: "Final delivery schedule will be confirmed after discussing scope.",
    ctaEyebrow: "LET'S BUILD SOMETHING GREAT",
    ctaTitle: "Ready to start your project?",
    ctaDescription: "Share your requirements. OurHub team will help you discuss the next steps, pricing and project scope.",
    discuss: "Discuss on WhatsApp", call: "Or call our team",
    explore: "EXPLORE MORE", other: "Other digital services",
    startingAt: "Starting", footer: "All Services, One Hub.",
    waError: "WhatsApp could not be opened. Please try again.",
    callError: "The calling app could not be opened.",
    quoteMessage: "Hi OurHub Services! I am interested in",
    quoteRequest: "Please share the complete details, pricing and project timeline.",
    shareText: "Contact OurHub Services for a project quote.",
  },
  hi: {
    back: "वापस जाएँ", share: "सर्विस शेयर करें",
    open: "प्रोजेक्ट पूछताछ शुरू है", tag: "OURHUB डिजिटल सॉल्यूशंस",
    starting: "शुरुआती कीमत", finalQuote: "अंतिम कीमत आपकी ज़रूरतों पर निर्भर करेगी",
    freeQuote: "मुफ़्त कोटेशन पाएँ", custom: "कस्टम डेवलपमेंट", modern: "आधुनिक UI", quality: "क्वालिटी पर फोकस",
    overview: "सर्विस की जानकारी", made: "आपके बिज़नेस के लिए",
    overviewSub: "आपके लक्ष्य और ज़रूरतों के अनुसार तैयार डिजिटल समाधान।",
    designed: "आपके बिज़नेस की ज़रूरतों के अनुसार डिज़ाइन",
    included: "इसमें क्या शामिल है", everything: "आपकी ज़रूरत की सभी सुविधाएँ",
    featureSub: "प्रोजेक्ट के अनुसार फीचर्स कस्टमाइज़ किए जा सकते हैं।",
    advantage: "हमारा फायदा", why: "यह सर्विस क्यों चुनें?",
    technology: "टेक्नोलॉजी", powered: "आधुनिक टेक्नोलॉजी के साथ",
    techSub: "टेक्नोलॉजी का चयन आपके प्रोजेक्ट की ज़रूरतों के अनुसार होगा।",
    stack: "डेवलपमेंट स्टैक", flexible: "आधुनिक · लचीला · स्केलेबल",
    workflow: "हमारी प्रक्रिया", idea: "आइडिया से लॉन्च तक",
    workflowSub: "आपके प्रोजेक्ट को व्यवस्थित रखने के लिए स्पष्ट प्रक्रिया।",
    processDesc: [
      "हम आपके लक्ष्य, ज़रूरतों और प्रोजेक्ट के दायरे को समझते हैं।",
      "डेवलपमेंट से पहले स्ट्रक्चर और यूज़र एक्सपीरियंस की योजना बनाते हैं।",
      "अप्रूव किए गए डिज़ाइन को काम करने वाले प्रोडक्ट में बदलते हैं।",
      "प्रोडक्ट की क्वालिटी और सभी फीचर्स की जाँच करते हैं।",
      "अंतिम प्रोडक्ट को लॉन्च के लिए तैयार करते हैं।",
    ],
    timeline: "अनुमानित समय",
    timelineNote: "प्रोजेक्ट के दायरे पर चर्चा के बाद अंतिम समय बताया जाएगा।",
    ctaEyebrow: "आइए कुछ शानदार बनाएँ",
    ctaTitle: "क्या आप अपना प्रोजेक्ट शुरू करना चाहते हैं?",
    ctaDescription: "अपनी ज़रूरतें साझा करें। OurHub टीम आपको अगले चरण, कीमत और प्रोजेक्ट की जानकारी समझने में मदद करेगी।",
    discuss: "WhatsApp पर चर्चा करें", call: "या हमारी टीम को कॉल करें",
    explore: "और देखें", other: "अन्य डिजिटल सर्विसेज़",
    startingAt: "शुरुआती कीमत", footer: "सभी सेवाएँ, एक ही हब।",
    waError: "WhatsApp नहीं खुल पाया। कृपया दोबारा कोशिश करें।",
    callError: "कॉलिंग ऐप नहीं खुल पाया।",
    quoteMessage: "नमस्ते OurHub Services! मुझे इस सर्विस में रुचि है:",
    quoteRequest: "कृपया पूरी जानकारी, कीमत और प्रोजेक्ट का समय साझा करें।",
    shareText: "प्रोजेक्ट कोटेशन के लिए OurHub Services से संपर्क करें।",
  },
};

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function SectionHeading({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      {!!subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );
}

function FeatureRow({ text }: { text: string }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureCheck}>
        <Check size={14} color={GOLD_LIGHT} strokeWidth={3} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

// --------------------------------------------------
// SCREEN
// --------------------------------------------------

export default function WebDevelopmentDetailsScreen() {
  const router = useRouter();
  const { language } = useLanguage();
  const isHindi = language === "hi";
  const c = isHindi ? COPY.hi : COPY.en;
  const get = (value: L) => isHindi ? value.hi : value.en;

  const params = useLocalSearchParams<{ serviceId?: string | string[] }>();
  const paramId = params.serviceId;

  const serviceId =
    typeof paramId === "string"
      ? paramId
      : Array.isArray(paramId)
        ? paramId[0]
        : "website";

  const service = SERVICE_DETAILS[serviceId] ?? SERVICE_DETAILS.website;
  const ServiceIcon = service.icon;

  const contactWhatsApp = async () => {
    const message =
      `${c.quoteMessage} ${get(service.title)}.\n\n${c.quoteRequest}`;

    try {
      await Linking.openURL(
        `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
      );
    } catch {
      Alert.alert("WhatsApp", c.waError);
    }
  };

  const callTeam = async () => {
    try {
      await Linking.openURL(`tel:+${PHONE}`);
    } catch {
      Alert.alert(isHindi ? "कॉल" : "Call", c.callError);
    }
  };

  const shareService = async () => {
    try {
      await Share.share({
        title: get(service.title),
        message:
          `${get(service.title)} | OurHub Services\n\n` +
          `${get(service.description)}\n\n` +
          `${c.starting}: ${service.price}\n${c.shareText}`,
      });
    } catch {
      // Sharing cancelled by user.
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={c.back}
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace("/web-development/web-development");
            }}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={21} color={TEXT} />
          </Pressable>

          <View style={styles.brand}>
            <View style={styles.brandIcon}>
              <Sparkles size={16} color="#FFFFFF" fill="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.brandName}>OurHub</Text>
              <Text style={styles.brandCaption}>DIGITAL SERVICES</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={c.share}
            onPress={shareService}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <Share2 size={19} color={TEXT} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HERO */}
        <View style={styles.hero}>
          <LinearGradient
            colors={["#FFF3D6", "#F8FBFF", "#FFFFFF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.heroTop}>
            <View style={styles.heroIconBox}>
              <ServiceIcon size={32} color={GOLD_LIGHT} />
            </View>

            <View style={styles.availabilityBadge}>
              <View style={styles.availabilityDot} />
              <Text style={styles.availabilityText}>{c.open}</Text>
            </View>
          </View>

          <View style={styles.heroTag}>
            <Sparkles size={13} color={GOLD_LIGHT} />
            <Text style={styles.heroTagText}>{c.tag}</Text>
          </View>

          <Text style={styles.heroTitle}>{get(service.title)}</Text>
          <Text style={styles.heroSubtitle}>{get(service.subtitle)}</Text>
          <Text style={styles.heroDescription}>
            {get(service.description)}
          </Text>

          <View style={styles.priceCard}>
            <View style={styles.priceLeft}>
              <Text style={styles.priceLabel}>{c.starting}</Text>
              <Text style={styles.priceValue}>{service.price}</Text>
              <Text style={styles.priceNote}>{c.finalQuote}</Text>
            </View>
            <View style={styles.priceIcon}>
              <BadgeCheck size={27} color={GOLD_LIGHT} />
            </View>
          </View>

          <View style={styles.heroButtons}>
            <Pressable
              onPress={contactWhatsApp}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <MessageCircle size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>{c.freeQuote}</Text>
              <ArrowRight size={17} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={callTeam}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.pressed,
              ]}
            >
              <Phone size={18} color={GOLD_LIGHT} />
            </Pressable>
          </View>

          <View style={styles.trustStrip}>
            <View style={styles.trustItem}>
              <ShieldCheck size={15} color={GOLD_LIGHT} />
              <Text style={styles.trustText}>{c.custom}</Text>
            </View>
            <View style={styles.trustItem}>
              <Zap size={15} color={GOLD_LIGHT} />
              <Text style={styles.trustText}>{c.modern}</Text>
            </View>
            <View style={styles.trustItem}>
              <CheckCircle2 size={15} color={GOLD_LIGHT} />
              <Text style={styles.trustText}>{c.quality}</Text>
            </View>
          </View>
        </View>

        {/* OVERVIEW */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={c.overview}
            title={c.made}
            subtitle={c.overviewSub}
          />

          <View style={styles.overviewCard}>
            <View style={styles.overviewAccent} />
            <Text style={styles.overviewText}>{get(service.overview)}</Text>

            <View style={styles.overviewFooter}>
              <View style={styles.overviewFooterIcon}>
                <Sparkles size={16} color={GOLD_LIGHT} />
              </View>
              <Text style={styles.overviewFooterText}>{c.designed}</Text>
            </View>
          </View>
        </View>

        {/* FEATURES */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={c.included}
            title={c.everything}
            subtitle={c.featureSub}
          />

          <View style={styles.featuresCard}>
            {service.features.map((feature, index) => (
              <View key={index}>
                <FeatureRow text={get(feature)} />
                {index < service.features.length - 1 && (
                  <View style={styles.rowDivider} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* BENEFITS */}
        <View style={styles.section}>
          <SectionHeading eyebrow={c.advantage} title={c.why} />

          <View style={styles.benefitGrid}>
            {service.benefits.map((benefit, index) => {
              const icons: LucideIcon[] = [Globe, Zap, Users, ShieldCheck];
              const BenefitIcon = icons[index % icons.length];

              return (
                <View key={index} style={styles.benefitCard}>
                  <LinearGradient
                    colors={["#FFF8E9", "#FFFFFF"]}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.benefitIcon}>
                    <BenefitIcon size={21} color={GOLD_LIGHT} />
                  </View>
                  <Text style={styles.benefitTitle}>{get(benefit)}</Text>
                  <View style={styles.benefitArrow}>
                    <ArrowRight size={14} color={GOLD_LIGHT} />
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* TECHNOLOGY */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={c.technology}
            title={c.powered}
            subtitle={c.techSub}
          />

          <View style={styles.techCard}>
            <View style={styles.techHeader}>
              <View style={styles.techHeaderIcon}>
                <Code2 size={20} color={GOLD_LIGHT} />
              </View>

              <View style={styles.techHeaderCopy}>
                <Text style={styles.techTitle}>{c.stack}</Text>
                <Text style={styles.techSubtitle}>{c.flexible}</Text>
              </View>
            </View>

            <View style={styles.techList}>
              {service.tech.map((tech) => (
                <View key={tech} style={styles.techChip}>
                  <View style={styles.techDot} />
                  <Text style={styles.techText}>{tech}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* PROCESS */}
        <View style={styles.section}>
          <SectionHeading
            eyebrow={c.workflow}
            title={c.idea}
            subtitle={c.workflowSub}
          />

          <View style={styles.processCard}>
            {service.process.map((step, index) => {
              const isLast = index === service.process.length - 1;

              return (
                <View key={index} style={styles.processRow}>
                  <View style={styles.processTimeline}>
                    <View
                      style={[
                        styles.processNumber,
                        isLast && styles.processNumberLast,
                      ]}
                    >
                      {isLast ? (
                        <Check size={16} color="#FFFFFF" strokeWidth={3} />
                      ) : (
                        <Text style={styles.processNumberText}>
                          {String(index + 1).padStart(2, "0")}
                        </Text>
                      )}
                    </View>

                    {!isLast && <View style={styles.processLine} />}
                  </View>

                  <View style={styles.processContent}>
                    <Text style={styles.processTitle}>{get(step)}</Text>
                    <Text style={styles.processDescription}>
                      {c.processDesc[index]}
                    </Text>
                  </View>

                  <ChevronRight size={17} color={MUTED} />
                </View>
              );
            })}
          </View>
        </View>

        {/* TIMELINE */}
        <View style={styles.timelineCard}>
          <View style={styles.timelineIcon}>
            <Rocket size={23} color={GOLD_LIGHT} />
          </View>

          <View style={styles.timelineContent}>
            <Text style={styles.timelineLabel}>{c.timeline}</Text>
            <Text style={styles.timelineValue}>
              {get(service.timeline)}
            </Text>
            <Text style={styles.timelineNote}>{c.timelineNote}</Text>
          </View>
        </View>

        {/* FINAL CTA */}
        <View style={styles.finalCta}>
          <LinearGradient
            colors={["#FFF3D8", "#F8FBFF", "#FFFFFF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.ctaSparkle}>
            <Sparkles size={24} color={GOLD_LIGHT} />
          </View>

          <Text style={styles.ctaEyebrow}>{c.ctaEyebrow}</Text>
          <Text style={styles.ctaTitle}>{c.ctaTitle}</Text>
          <Text style={styles.ctaDescription}>
            {c.ctaDescription}
          </Text>

          <Pressable
            onPress={contactWhatsApp}
            style={({ pressed }) => [
              styles.ctaButton,
              pressed && styles.pressed,
            ]}
          >
            <MessageCircle size={19} color="#FFFFFF" />
            <Text style={styles.ctaButtonText}>{c.discuss}</Text>
            <ArrowRight size={17} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={callTeam}
            style={({ pressed }) => [
              styles.ctaCall,
              pressed && styles.pressed,
            ]}
          >
            <Phone size={15} color={GOLD_LIGHT} />
            <Text style={styles.ctaCallText}>{c.call}</Text>
          </Pressable>
        </View>

        {/* OTHER SERVICES */}
        <View style={styles.section}>
          <SectionHeading eyebrow={c.explore} title={c.other} />

          <View style={styles.otherServices}>
            {Object.entries(SERVICE_DETAILS)
              .filter(([id]) => id !== serviceId)
              .map(([id, item], index, arr) => {
                const OtherIcon = item.icon;

                return (
                  <Pressable
                    key={id}
                    onPress={() =>
                      router.replace({
                        pathname: "/web-development-details",
                        params: { serviceId: id },
                      })
                    }
                    style={({ pressed }) => [
                      styles.otherServiceRow,
                      index === arr.length - 1 && styles.lastOtherService,
                      pressed && styles.pressed,
                    ]}
                  >
                    <View style={styles.otherServiceIcon}>
                      <OtherIcon size={20} color={GOLD_LIGHT} />
                    </View>

                    <View style={styles.otherServiceCopy}>
                      <Text style={styles.otherServiceTitle}>
                        {get(item.title)}
                      </Text>
                      <Text style={styles.otherServicePrice}>
                        {c.startingAt} {item.price}
                      </Text>
                    </View>

                    <ArrowRight size={17} color={MUTED} />
                  </Pressable>
                );
              })}
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerBrand}>
            <View style={styles.brandIcon}>
              <Sparkles size={14} color="#FFFFFF" fill="#FFFFFF" />
            </View>
            <Text style={styles.footerBrandText}>OurHub Services</Text>
          </View>

          <Text style={styles.footerText}>{c.footer}</Text>
          <Text style={styles.copyright}>
            © {new Date().getFullYear()} OurHub Services
          </Text>
        </View>

        <View style={{ height: 26 }} />
      </ScrollView>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  safeArea: {
    backgroundColor: BG,
  },

  header: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F4",
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 7,
    elevation: 2,
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  brandIcon: {
    width: 33,
    height: 33,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
  },

  brandName: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "900",
  },

  brandCaption: {
    color: GOLD_LIGHT,
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginTop: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },

  hero: {
    padding: 19,
    borderRadius: 27,
    overflow: "hidden",
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    shadowColor: "#9B742D",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  heroIconBox: {
    width: 61,
    height: 61,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  availabilityBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#ECFDF5",
    borderWidth: 1,
    borderColor: "#C8F0DB",
    flexShrink: 1,
  },

  availabilityDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: GREEN,
  },

  availabilityText: {
    color: GREEN,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.3,
    flexShrink: 1,
  },

  heroTag: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 22,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#FFF8E9",
    borderWidth: 1,
    borderColor: "#F4E6C6",
  },

  heroTagText: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 32,
    lineHeight: 39,
    fontWeight: "900",
    letterSpacing: -0.8,
    marginTop: 12,
  },

  heroSubtitle: {
    color: GOLD_LIGHT,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 13,
  },

  priceCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    padding: 14,
    borderRadius: 17,
    backgroundColor: "#FFFAEF",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  priceLeft: {
    flex: 1,
  },

  priceLabel: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  priceValue: {
    color: GOLD_LIGHT,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 3,
  },

  priceNote: {
    color: MUTED,
    fontSize: 9,
    marginTop: 4,
  },

  priceIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#FFF2D5",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },

  heroButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  primaryButton: {
    flex: 1,
    minHeight: 49,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 3,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  callButton: {
    width: 51,
    height: 49,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  trustStrip: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 5,
  },

  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  trustText: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "700",
  },

  section: {
    marginTop: 32,
  },

  sectionHeading: {
    marginBottom: 15,
  },

  eyebrow: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 7,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    letterSpacing: -0.45,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },

  overviewCard: {
    padding: 17,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    overflow: "hidden",
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  overviewAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: GOLD,
  },

  overviewText: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 22,
  },

  overviewFooter: {
    marginTop: 17,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  overviewFooterIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: SOFT_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  overviewFooterText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: "700",
    flex: 1,
  },

  featuresCard: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  featureRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  featureCheck: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: SOFT_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  featureText: {
    flex: 1,
    color: TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "600",
  },

  rowDivider: {
    height: 1,
    backgroundColor: "#F0F2F5",
  },

  benefitGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  benefitCard: {
    width: "48%",
    minHeight: 135,
    padding: 14,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    overflow: "hidden",
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 9,
    elevation: 2,
  },

  benefitIcon: {
    width: 41,
    height: 41,
    borderRadius: 13,
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: "#F3E5C7",
    alignItems: "center",
    justifyContent: "center",
  },

  benefitTitle: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "800",
    marginTop: 12,
  },

  benefitArrow: {
    position: "absolute",
    right: 12,
    top: 14,
  },

  techCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  techHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  techHeaderIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: SOFT_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  techHeaderCopy: {
    flex: 1,
  },

  techTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: "800",
  },

  techSubtitle: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
  },

  techList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  techChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: "#FFFCF6",
    borderWidth: 1,
    borderColor: BORDER,
  },

  techDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: GOLD,
  },

  techText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: "700",
  },

  processCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  processRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    minHeight: 82,
  },

  processTimeline: {
    width: 39,
    alignItems: "center",
  },

  processNumber: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  processNumberLast: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  processNumberText: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "900",
  },

  processLine: {
    width: 1,
    flex: 1,
    minHeight: 42,
    backgroundColor: BORDER,
    marginVertical: 5,
  },

  processContent: {
    flex: 1,
    paddingHorizontal: 9,
    paddingTop: 2,
    paddingBottom: 18,
  },

  processTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  processDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  timelineCard: {
    marginTop: 22,
    padding: 16,
    borderRadius: 19,
    backgroundColor: "#FFFCF6",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 9,
    elevation: 2,
  },

  timelineIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: "#FFF2D5",
    alignItems: "center",
    justifyContent: "center",
  },

  timelineContent: {
    flex: 1,
  },

  timelineLabel: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  timelineValue: {
    color: GOLD_LIGHT,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 4,
  },

  timelineNote: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  finalCta: {
    marginTop: 30,
    padding: 21,
    borderRadius: 24,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#9B742D",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 3,
  },

  ctaSparkle: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: SOFT_GOLD,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  ctaEyebrow: {
    color: GOLD_LIGHT,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
    textAlign: "center",
    marginTop: 16,
  },

  ctaTitle: {
    color: TEXT,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 8,
  },

  ctaDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 9,
  },

  ctaButton: {
    width: "100%",
    minHeight: 50,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 19,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },

  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  ctaCall: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    padding: 12,
    marginTop: 4,
  },

  ctaCallText: {
    color: GOLD_LIGHT,
    fontSize: 11,
    fontWeight: "700",
  },

  otherServices: {
    borderRadius: 19,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 13,
    shadowColor: "#18243A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  otherServiceRow: {
    minHeight: 73,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2F5",
  },

  lastOtherService: {
    borderBottomWidth: 0,
  },

  otherServiceIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: SOFT_GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  otherServiceCopy: {
    flex: 1,
  },

  otherServiceTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
  },

  otherServicePrice: {
    color: GOLD_LIGHT,
    fontSize: 10,
    marginTop: 5,
  },

  footer: {
    alignItems: "center",
    marginTop: 32,
    paddingTop: 23,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  footerBrandText: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  footerText: {
    color: MUTED,
    fontSize: 11,
    marginTop: 9,
  },

  copyright: {
    color: "#A0A8B5",
    fontSize: 9,
    marginTop: 12,
  },

  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.985 }],
  },
});
