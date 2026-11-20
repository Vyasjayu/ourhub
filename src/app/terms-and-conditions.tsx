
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
import { useRouter } from "expo-router";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Ban,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copyright,
  FileCheck2,
  Gavel,
  Globe2,
  Handshake,
  Info,
  Landmark,
  Mail,
  Phone,
  RefreshCcw,
  Scale,
  ScrollText,
  ShieldCheck,
  UserCheck,
  Users,
  WalletCards,
} from "lucide-react-native";

// Change the import path if your file is in a different folder.
import { useLanguage } from "../../src/context/LanguageContext";

const C = {
  bg: "#071321",
  card: "#0C1623",
  card2: "#111D2B",
  gold: "#DFAE45",
  goldLight: "#E7B94F",
  white: "#FFFFFF",
  text: "#A2ADBB",
  muted: "#687586",
  border: "rgba(255,255,255,0.075)",
  goldBorder: "rgba(223,174,69,0.23)",
  green: "#42D99A",
  red: "#F87171",
};

const EMAIL = "support@ourhubservices.com";
const PHONE = "+918878632431";

type TermsSection = {
  number: string;
  title: string;
  icon: React.ComponentType<any>;
  paragraphs?: string[];
  bullets?: string[];
  warning?: boolean;
  callout?: {
    title: string;
    text: string;
  };
};

const EN_SECTIONS: TermsSection[] = [
  {
    number: "01",
    icon: CheckCircle2,
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using OurHub Services, you confirm that you have read, understood, and agreed to these Terms & Conditions, along with our Privacy Policy, Refund Policy, and Cancellation Policy.",
      "If you do not agree with any part of these terms, please do not use the website or book services through OurHub Services.",
    ],
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "About OurHub Services",
    paragraphs: [
      "OurHub Services provides an online service marketplace through which customers can explore and book available services.",
      "Depending on availability, services may include religious services, household services, professional services, digital services, events, and other service categories listed on the platform.",
      "OurHub Services facilitates the booking process and coordinates between customers and applicable service providers. Service availability, pricing, timing, and delivery may vary depending on the selected service and provider.",
    ],
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Customer Eligibility",
    bullets: [
      "Customers must provide accurate and complete information when using the platform.",
      "Customers must have the legal capacity to enter into a service transaction.",
      "Customers must use the platform only for lawful purposes.",
      "Customers are responsible for maintaining the accuracy of their contact and booking information.",
    ],
  },
  {
    number: "04",
    icon: CalendarCheck2,
    title: "Service Booking",
    bullets: [
      "Customers can select and request available services through the OurHub Services platform.",
      "Service bookings are subject to availability and confirmation.",
      "Customers must provide accurate name, contact, service location, date, time, and other information required for the selected service.",
      "A booking may not be considered confirmed until the applicable confirmation process has been completed.",
      "OurHub Services may contact the customer to verify booking details when necessary.",
    ],
  },
  {
    number: "05",
    icon: WalletCards,
    title: "Service Pricing",
    paragraphs: [
      "Service prices displayed on OurHub Services may vary depending on the type of service, location, provider, service requirements, and other applicable factors.",
      "The applicable amount payable by the customer will be communicated during the booking or payment process. Customers should review the applicable service details and charges before making a payment.",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Payments",
    paragraphs: [
      "Payments for applicable services may be processed through secure third-party payment gateways supported by OurHub Services.",
    ],
    bullets: [
      "Customers agree to pay the applicable amount for the selected service.",
      "Payment information may be processed by the applicable payment gateway according to its terms and policies.",
      "OurHub Services does not intentionally store complete card numbers, CVV numbers, or other sensitive payment credentials.",
      "A payment confirmation does not guarantee service delivery if the service subsequently becomes unavailable or cannot be fulfilled.",
    ],
  },
  {
    number: "07",
    icon: Handshake,
    title: "Service Delivery",
    paragraphs: [
      "Services will be delivered according to the selected booking details, including the applicable service date, time, location, and service requirements.",
      "Actual service availability and delivery may depend on provider availability, customer-provided information, location, circumstances at the service location, and other factors beyond reasonable control.",
      "If a confirmed service cannot be delivered, OurHub Services may attempt to arrange an alternative provider or reschedule the service. Where applicable, refunds will be handled according to our Refund Policy.",
    ],
  },
  {
    number: "08",
    icon: Users,
    title: "Service Provider Responsibility",
    bullets: [
      "Service providers are expected to provide the booked service according to the agreed booking details.",
      "Providers are responsible for communicating relevant service requirements and availability.",
      "Providers should maintain professional and respectful conduct while interacting with customers.",
      "If a provider is unable to fulfil a confirmed booking, they should inform OurHub Services as soon as reasonably possible.",
    ],
  },
  {
    number: "09",
    icon: UserCheck,
    title: "Customer Responsibility",
    bullets: [
      "Provide accurate personal, contact, booking, and service location information.",
      "Be available at the agreed service location and time where required.",
      "Treat service providers respectfully and professionally.",
      "Inform OurHub Services as early as possible if booking details need to be changed or cancelled.",
      "Do not use the platform for fraudulent, unlawful, abusive, or misleading activities.",
    ],
  },
  {
    number: "10",
    icon: Ban,
    title: "Cancellation",
    paragraphs: [
      "Customers may cancel bookings according to the applicable cancellation conditions. Generally, cancellations made 24 hours or more before the scheduled service may be eligible for a full refund, while cancellations made less than 24 hours before the scheduled service may be subject to applicable cancellation charges.",
      "Provider cancellations and service unavailability will be handled according to the applicable service conditions and our Cancellation and Refund Policies.",
      "Customers should review the cancellation conditions before making a payment.",
    ],
  },
  {
    number: "11",
    icon: RefreshCcw,
    title: "Refunds",
    paragraphs: [
      "Refunds are handled according to the OurHub Services Refund Policy. Where a refund is approved, it will generally be initiated to the original payment method used for the transaction.",
    ],
    callout: {
      title: "Typical Refund Timeline",
      text: "Approved refunds are generally processed within 5–10 business days. Actual reflection time may depend on the payment gateway, bank, card issuer, or other financial institution.",
    },
  },
  {
    number: "12",
    icon: ShieldCheck,
    title: "Acceptable Use",
    paragraphs: [
      "Customers and service providers must not use OurHub Services for the following activities:",
    ],
    bullets: [
      "Fraudulent or deceptive activities.",
      "Illegal activities or transactions.",
      "Harassment, abuse, or threats against other users.",
      "Attempting to interfere with or compromise the security of the platform.",
      "Providing false information or misusing another person's identity or account.",
    ],
    warning: true,
  },
  {
    number: "13",
    icon: Copyright,
    title: "Website Content",
    paragraphs: [
      "Unless otherwise stated, the content, branding, logos, design, graphics, text, and other materials available on OurHub Services are owned by or used with permission by OurHub Services.",
      "Users may not reproduce, copy, modify, distribute, or commercially exploit website content without prior written permission.",
    ],
  },
  {
    number: "14",
    icon: Scale,
    title: "Limitation of Liability",
    paragraphs: [
      "OurHub Services makes reasonable efforts to provide a reliable platform and facilitate service bookings. However, we cannot guarantee uninterrupted availability or that every service will always be available at the requested time.",
      "To the extent permitted by applicable law, OurHub Services will not be responsible for delays, interruptions, service-provider actions, customer actions, technical failures, or circumstances beyond our reasonable control.",
    ],
  },
  {
    number: "15",
    icon: Globe2,
    title: "Third-Party Services",
    paragraphs: [
      "OurHub Services may use third-party providers such as payment gateways, hosting providers, communication services, or other technology providers to operate the platform.",
      "Third-party services may have their own terms, policies, and processing timelines. Customers should review those policies where applicable.",
    ],
  },
  {
    number: "16",
    icon: Gavel,
    title: "Dispute Handling",
    paragraphs: [
      "If a customer has a concern regarding a booking, payment, service, cancellation, or refund, the customer should first contact the OurHub Services support team so that the matter can be reviewed and resolved.",
      "We will make reasonable efforts to investigate and resolve genuine disputes based on the available booking, payment, and service information.",
      "Nothing in these Terms & Conditions limits any rights or remedies available to customers under applicable laws.",
    ],
  },
  {
    number: "17",
    icon: FileCheck2,
    title: "Privacy",
    paragraphs: [
      "Information collected through the OurHub Services platform is handled according to our Privacy Policy. Customers should review the Privacy Policy to understand how personal and booking information may be collected, used, and protected.",
    ],
  },
  {
    number: "18",
    icon: RefreshCcw,
    title: "Changes to These Terms",
    paragraphs: [
      "OurHub Services reserves the right to update or modify these Terms & Conditions when necessary. Updated terms will be published on this page and will become effective from the date of publication unless otherwise stated.",
      "Customers are encouraged to review this page periodically for any changes.",
    ],
  },
  {
    number: "19",
    icon: Landmark,
    title: "Governing Law",
    paragraphs: [
      "These Terms & Conditions will be interpreted and applied in accordance with the applicable laws of India. Any legal proceedings will be subject to the jurisdiction of the appropriate courts, subject to applicable law.",
    ],
  },
];

const HI_SECTIONS: TermsSection[] = [
  {
    number: "01",
    icon: CheckCircle2,
    title: "नियमों की स्वीकृति",
    paragraphs: [
      "OurHub Services को एक्सेस या उपयोग करके आप पुष्टि करते हैं कि आपने इन नियमों एवं शर्तों के साथ हमारी गोपनीयता नीति, रिफंड नीति और कैंसिलेशन नीति को पढ़ और समझ लिया है तथा उनसे सहमत हैं।",
      "यदि आप इन नियमों के किसी भी भाग से सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग न करें और OurHub Services के माध्यम से सेवाएँ बुक न करें।",
    ],
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "OurHub Services के बारे में",
    paragraphs: [
      "OurHub Services एक ऑनलाइन सर्विस मार्केटप्लेस प्रदान करता है, जहाँ ग्राहक उपलब्ध सेवाओं को देख सकते हैं और बुक कर सकते हैं।",
      "उपलब्धता के आधार पर सेवाओं में धार्मिक सेवाएँ, घरेलू सेवाएँ, प्रोफेशनल सेवाएँ, डिजिटल सेवाएँ, इवेंट्स और प्लेटफॉर्म पर सूचीबद्ध अन्य सर्विस कैटेगरी शामिल हो सकती हैं।",
      "OurHub Services बुकिंग प्रक्रिया को आसान बनाता है और ग्राहकों तथा संबंधित सर्विस प्रोवाइडर्स के बीच समन्वय करता है। सेवा की उपलब्धता, कीमत, समय और डिलीवरी चुनी गई सेवा तथा प्रोवाइडर के अनुसार अलग-अलग हो सकती है।",
    ],
  },
  {
    number: "03",
    icon: UserCheck,
    title: "ग्राहक की पात्रता",
    bullets: [
      "प्लेटफॉर्म का उपयोग करते समय ग्राहकों को सही और पूरी जानकारी देनी होगी।",
      "ग्राहकों के पास सेवा लेन-देन करने की कानूनी क्षमता होनी चाहिए।",
      "प्लेटफॉर्म का उपयोग केवल वैध उद्देश्यों के लिए किया जाना चाहिए।",
      "अपने संपर्क और बुकिंग की जानकारी सही रखने की जिम्मेदारी ग्राहक की होगी।",
    ],
  },
  {
    number: "04",
    icon: CalendarCheck2,
    title: "सेवा बुकिंग",
    bullets: [
      "ग्राहक OurHub Services प्लेटफॉर्म के माध्यम से उपलब्ध सेवाओं को चुनकर अनुरोध कर सकते हैं।",
      "सभी बुकिंग सेवा की उपलब्धता और पुष्टि के अधीन होंगी।",
      "ग्राहक को अपना सही नाम, संपर्क नंबर, सेवा का पता, तारीख, समय और चुनी गई सेवा के लिए आवश्यक अन्य जानकारी देनी होगी।",
      "आवश्यक पुष्टि प्रक्रिया पूरी होने तक किसी बुकिंग को कन्फर्म नहीं माना जा सकता है।",
      "आवश्यकता पड़ने पर OurHub Services बुकिंग की जानकारी सत्यापित करने के लिए ग्राहक से संपर्क कर सकता है।",
    ],
  },
  {
    number: "05",
    icon: WalletCards,
    title: "सेवा की कीमत",
    paragraphs: [
      "OurHub Services पर दिखाई गई सेवा की कीमत सेवा के प्रकार, लोकेशन, प्रोवाइडर, सेवा की आवश्यकताओं और अन्य लागू परिस्थितियों के अनुसार बदल सकती है।",
      "ग्राहक द्वारा भुगतान की जाने वाली अंतिम लागू राशि बुकिंग या भुगतान प्रक्रिया के दौरान बताई जाएगी। भुगतान करने से पहले ग्राहकों को सेवा का विवरण और शुल्क जाँच लेना चाहिए।",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "भुगतान",
    paragraphs: [
      "लागू सेवाओं के भुगतान OurHub Services द्वारा समर्थित सुरक्षित थर्ड-पार्टी पेमेंट गेटवे के माध्यम से प्रोसेस किए जा सकते हैं।",
    ],
    bullets: [
      "ग्राहक चुनी गई सेवा की लागू राशि का भुगतान करने के लिए सहमत हैं।",
      "भुगतान की जानकारी संबंधित पेमेंट गेटवे की शर्तों और नीतियों के अनुसार प्रोसेस की जा सकती है।",
      "OurHub Services जानबूझकर कार्ड के पूरे नंबर, CVV या अन्य संवेदनशील भुगतान क्रेडेंशियल स्टोर नहीं करता है।",
      "भुगतान की पुष्टि होने के बाद भी यदि सेवा उपलब्ध नहीं रहती या पूरी नहीं हो पाती, तो इससे सेवा डिलीवरी की गारंटी नहीं मिलती।",
    ],
  },
  {
    number: "07",
    icon: Handshake,
    title: "सेवा की डिलीवरी",
    paragraphs: [
      "सेवाएँ चुनी गई बुकिंग की जानकारी के अनुसार प्रदान की जाएँगी, जिसमें सेवा की तारीख, समय, लोकेशन और आवश्यकताएँ शामिल हैं।",
      "वास्तविक सेवा उपलब्धता और डिलीवरी प्रोवाइडर की उपलब्धता, ग्राहक द्वारा दी गई जानकारी, लोकेशन की परिस्थितियों और अन्य ऐसे कारणों पर निर्भर कर सकती है जो हमारे उचित नियंत्रण से बाहर हों।",
      "यदि कन्फर्म की गई सेवा प्रदान नहीं की जा सकती, तो OurHub Services वैकल्पिक प्रोवाइडर की व्यवस्था या सेवा को रीशेड्यूल करने का प्रयास कर सकता है। जहाँ लागू हो, रिफंड हमारी रिफंड नीति के अनुसार किया जाएगा।",
    ],
  },
  {
    number: "08",
    icon: Users,
    title: "सर्विस प्रोवाइडर की जिम्मेदारी",
    bullets: [
      "सर्विस प्रोवाइडर्स से अपेक्षा की जाती है कि वे सहमत बुकिंग विवरण के अनुसार सेवा प्रदान करें।",
      "प्रोवाइडर्स सेवा की आवश्यकताओं और उपलब्धता के बारे में सही जानकारी देने के लिए जिम्मेदार हैं।",
      "प्रोवाइडर्स को ग्राहकों के साथ प्रोफेशनल और सम्मानजनक व्यवहार रखना चाहिए।",
      "यदि कोई प्रोवाइडर कन्फर्म बुकिंग पूरी नहीं कर सकता, तो उसे यथाशीघ्र OurHub Services को सूचित करना चाहिए।",
    ],
  },
  {
    number: "09",
    icon: UserCheck,
    title: "ग्राहक की जिम्मेदारी",
    bullets: [
      "सही व्यक्तिगत जानकारी, संपर्क विवरण, बुकिंग और सेवा लोकेशन की जानकारी देना।",
      "जहाँ आवश्यक हो, तय समय पर सेवा की लोकेशन पर उपलब्ध रहना।",
      "सर्विस प्रोवाइडर्स के साथ सम्मानजनक और प्रोफेशनल व्यवहार करना।",
      "बुकिंग में बदलाव या कैंसिलेशन की आवश्यकता होने पर जल्द से जल्द OurHub Services को सूचित करना।",
      "प्लेटफॉर्म का उपयोग धोखाधड़ी, गैर-कानूनी, अपमानजनक या भ्रामक गतिविधियों के लिए न करना।",
    ],
  },
  {
    number: "10",
    icon: Ban,
    title: "बुकिंग कैंसिलेशन",
    paragraphs: [
      "ग्राहक लागू कैंसिलेशन शर्तों के अनुसार बुकिंग रद्द कर सकते हैं। सामान्यतः निर्धारित सेवा से 24 घंटे या उससे अधिक पहले कैंसिलेशन करने पर पूरा रिफंड मिल सकता है, जबकि 24 घंटे से कम समय पहले कैंसिलेशन करने पर लागू कैंसिलेशन शुल्क लगाया जा सकता है।",
      "प्रोवाइडर द्वारा कैंसिलेशन या सेवा उपलब्ध न होने की स्थिति में संबंधित सेवा की शर्तों तथा हमारी कैंसिलेशन और रिफंड नीतियों के अनुसार कार्रवाई की जाएगी।",
      "भुगतान करने से पहले ग्राहकों को कैंसिलेशन की शर्तें ध्यान से पढ़नी चाहिए।",
    ],
  },
  {
    number: "11",
    icon: RefreshCcw,
    title: "रिफंड नीति",
    paragraphs: [
      "रिफंड OurHub Services की रिफंड नीति के अनुसार किए जाते हैं। रिफंड स्वीकृत होने पर सामान्यतः उसी मूल भुगतान माध्यम में राशि वापस भेजने की प्रक्रिया शुरू की जाएगी, जिसका उपयोग भुगतान के लिए किया गया था।",
    ],
    callout: {
      title: "रिफंड में लगने वाला सामान्य समय",
      text: "स्वीकृत रिफंड सामान्यतः 5–10 कार्यदिवसों के भीतर प्रोसेस किए जाते हैं। राशि खाते में दिखने का वास्तविक समय पेमेंट गेटवे, बैंक, कार्ड जारी करने वाली संस्था या अन्य वित्तीय संस्थान पर निर्भर कर सकता है।",
    },
  },
  {
    number: "12",
    icon: ShieldCheck,
    title: "प्लेटफॉर्म का उचित उपयोग",
    paragraphs: [
      "ग्राहक और सर्विस प्रोवाइडर्स OurHub Services का उपयोग निम्नलिखित गतिविधियों के लिए नहीं कर सकते:",
    ],
    bullets: [
      "धोखाधड़ी या किसी को गुमराह करने वाली गतिविधियाँ।",
      "गैर-कानूनी गतिविधियाँ या लेन-देन।",
      "अन्य उपयोगकर्ताओं को परेशान करना, अपमानित करना या धमकी देना।",
      "प्लेटफॉर्म की सुरक्षा में हस्तक्षेप करने या उसे नुकसान पहुँचाने का प्रयास करना।",
      "गलत जानकारी देना या किसी अन्य व्यक्ति की पहचान अथवा अकाउंट का गलत उपयोग करना।",
    ],
    warning: true,
  },
  {
    number: "13",
    icon: Copyright,
    title: "वेबसाइट की सामग्री",
    paragraphs: [
      "जब तक अलग से उल्लेख न किया गया हो, OurHub Services पर उपलब्ध सामग्री, ब्रांडिंग, लोगो, डिजाइन, ग्राफिक्स, टेक्स्ट और अन्य सामग्री OurHub Services के स्वामित्व में है या अनुमति के साथ उपयोग की जाती है।",
      "पूर्व लिखित अनुमति के बिना उपयोगकर्ता वेबसाइट की सामग्री को कॉपी, संशोधित, वितरित या व्यावसायिक रूप से उपयोग नहीं कर सकते।",
    ],
  },
  {
    number: "14",
    icon: Scale,
    title: "दायित्व की सीमा",
    paragraphs: [
      "OurHub Services एक विश्वसनीय प्लेटफॉर्म उपलब्ध कराने और सेवा बुकिंग को आसान बनाने के लिए उचित प्रयास करता है। हालाँकि, हम बिना रुकावट प्लेटफॉर्म उपलब्ध रहने या हर सेवा के अनुरोधित समय पर उपलब्ध होने की गारंटी नहीं देते।",
      "लागू कानून द्वारा अनुमत सीमा तक, OurHub Services उन देरी, रुकावटों, सर्विस प्रोवाइडर के कार्यों, ग्राहक के कार्यों, तकनीकी समस्याओं या ऐसी परिस्थितियों के लिए जिम्मेदार नहीं होगा जो हमारे उचित नियंत्रण से बाहर हैं।",
    ],
  },
  {
    number: "15",
    icon: Globe2,
    title: "थर्ड-पार्टी सेवाएँ",
    paragraphs: [
      "प्लेटफॉर्म को संचालित करने के लिए OurHub Services पेमेंट गेटवे, होस्टिंग प्रदाता, कम्युनिकेशन सेवाओं या अन्य टेक्नोलॉजी प्रदाताओं जैसी थर्ड-पार्टी सेवाओं का उपयोग कर सकता है।",
      "थर्ड-पार्टी सेवाओं की अपनी शर्तें, नीतियाँ और प्रोसेसिंग समय हो सकते हैं। जहाँ लागू हो, ग्राहकों को उन नीतियों को पढ़ना चाहिए।",
    ],
  },
  {
    number: "16",
    icon: Gavel,
    title: "विवाद का समाधान",
    paragraphs: [
      "यदि किसी ग्राहक को बुकिंग, भुगतान, सेवा, कैंसिलेशन या रिफंड से संबंधित कोई समस्या है, तो उसे पहले OurHub Services की सपोर्ट टीम से संपर्क करना चाहिए, ताकि मामले की जाँच और समाधान किया जा सके।",
      "उपलब्ध बुकिंग, भुगतान और सेवा संबंधी जानकारी के आधार पर हम वास्तविक विवादों की जाँच और समाधान के लिए उचित प्रयास करेंगे।",
      "इन नियमों एवं शर्तों की कोई भी बात लागू कानून के तहत ग्राहकों को मिलने वाले अधिकारों या कानूनी उपायों को सीमित नहीं करती है।",
    ],
  },
  {
    number: "17",
    icon: FileCheck2,
    title: "गोपनीयता",
    paragraphs: [
      "OurHub Services प्लेटफॉर्म के माध्यम से एकत्र की गई जानकारी हमारी गोपनीयता नीति के अनुसार संभाली जाती है। व्यक्तिगत और बुकिंग संबंधी जानकारी कैसे एकत्र, उपयोग और सुरक्षित की जाती है, यह समझने के लिए ग्राहकों को गोपनीयता नीति पढ़नी चाहिए।",
    ],
  },
  {
    number: "18",
    icon: RefreshCcw,
    title: "नियमों में बदलाव",
    paragraphs: [
      "OurHub Services आवश्यकता पड़ने पर इन नियमों एवं शर्तों को अपडेट या संशोधित करने का अधिकार रखता है। अपडेट किए गए नियम इस पेज पर प्रकाशित किए जाएँगे और अलग से उल्लेख न होने पर प्रकाशन की तारीख से प्रभावी होंगे।",
      "ग्राहकों को किसी भी बदलाव की जानकारी के लिए समय-समय पर इस पेज को देखना चाहिए।",
    ],
  },
  {
    number: "19",
    icon: Landmark,
    title: "लागू कानून",
    paragraphs: [
      "इन नियमों एवं शर्तों की व्याख्या और उनका पालन भारत के लागू कानूनों के अनुसार किया जाएगा। किसी भी कानूनी कार्यवाही पर लागू कानून के अधीन संबंधित सक्षम न्यायालयों का अधिकार क्षेत्र होगा।",
    ],
  },
];

const TEXT = {
  en: {
    badge: "TRANSPARENT",
    legalInfo: "LEGAL INFORMATION",
    heroTitle: "Terms that keep",
    heroHighlight: "OurHub clear.",
    heroDescription:
      "Please review these Terms & Conditions before booking, purchasing, or using any service available through OurHub Services.",
    tiles: [
      ["Clear Terms", "Easy to review"],
      ["Protection", "User focused"],
      ["Fair Use", "Clear standards"],
    ],
    welcome: "WELCOME TO OURHUB",
    beforeBook: "Before you book",
    intro1:
      "Welcome to OurHub Services. OurHub Services is an online platform that enables customers to discover, request, and book various services from available service providers.",
    intro2:
      "By accessing our website or using our services, you agree to comply with these Terms & Conditions, our Privacy Policy, Refund Policy, and Cancellation Policy.",
    glance: "AT A GLANCE",
    glanceTitle: "What these terms cover",
    glanceTiles: [
      ["Bookings", "Availability & confirmation"],
      ["Payments", "Charges & processing"],
      ["Refunds", "Cancellation & refunds"],
      ["Users", "Customer & provider duties"],
    ],
    fullTerms: "FULL TERMS",
    termsTitle: "Terms & Conditions",
    hint:
      "Tap a section to expand its details. You can open multiple sections at once.",
    sectionLabel: "SECTION",
    legalEyebrow: "YOUR RIGHTS",
    legalTitle: "Fair & applicable",
    legal1:
      "Nothing in these Terms & Conditions limits any rights or remedies available to customers under applicable laws.",
    legal2:
      "These terms explain how the OurHub Services platform, bookings, payments, providers, and customer responsibilities work.",
    jurisdiction: "LEGAL JURISDICTION",
    lawsIndia: "Laws of India",
    supportEyebrow: "NEED CLARIFICATION?",
    supportTitle: "We're here to help",
    supportDescription:
      "If you have questions, concerns, or complaints regarding these Terms & Conditions, contact the OurHub Services support team.",
    emailButton: "Email Support",
    callButton: "Call Support",
    relatedTitle: "Related Policies",
    relatedSubtitle: "Explore other OurHub policies.",
    privacy: "Privacy Policy",
    refund: "Refund Policy",
    cancellation: "Cancellation Policy",
    brandTagline: "ALL SERVICES. ONE HUB.",
    brandCaption: "Built around trust. Focused on service.",
    emailErrorTitle: "Unable to open",
    emailError: `Please contact us at ${EMAIL}`,
    phoneError: `Please call ${PHONE}`,
    pageErrorTitle: "Page unavailable",
    pageError:
      "This policy page is not available in the app yet.",
  },

  hi: {
    badge: "पारदर्शी नियम",
    legalInfo: "कानूनी जानकारी",
    heroTitle: "स्पष्ट नियमों के साथ",
    heroHighlight: "OurHub का भरोसा।",
    heroDescription:
      "OurHub Services के माध्यम से कोई भी सेवा बुक करने, खरीदने या उपयोग करने से पहले कृपया इन नियमों एवं शर्तों को पढ़ें।",
    tiles: [
      ["स्पष्ट नियम", "आसानी से समझें"],
      ["सुरक्षा", "यूज़र की प्राथमिकता"],
      ["उचित उपयोग", "स्पष्ट मानक"],
    ],
    welcome: "OURHUB में आपका स्वागत है",
    beforeBook: "बुकिंग से पहले",
    intro1:
      "OurHub Services में आपका स्वागत है। OurHub Services एक ऑनलाइन प्लेटफॉर्म है, जहाँ ग्राहक उपलब्ध सर्विस प्रोवाइडर्स की विभिन्न सेवाओं को देख, अनुरोध और बुक कर सकते हैं।",
    intro2:
      "हमारी वेबसाइट एक्सेस करने या सेवाओं का उपयोग करने का अर्थ है कि आप इन नियमों एवं शर्तों, हमारी गोपनीयता नीति, रिफंड नीति और कैंसिलेशन नीति का पालन करने के लिए सहमत हैं।",
    glance: "एक नज़र में",
    glanceTitle: "इन नियमों में क्या शामिल है",
    glanceTiles: [
      ["बुकिंग", "उपलब्धता और पुष्टि"],
      ["भुगतान", "शुल्क और प्रक्रिया"],
      ["रिफंड", "कैंसिलेशन और वापसी"],
      ["यूज़र", "ग्राहक और प्रोवाइडर की जिम्मेदारी"],
    ],
    fullTerms: "पूरे नियम",
    termsTitle: "नियम एवं शर्तें",
    hint:
      "विस्तार से पढ़ने के लिए किसी सेक्शन पर टैप करें। आप एक साथ कई सेक्शन खोल सकते हैं।",
    sectionLabel: "सेक्शन",
    legalEyebrow: "आपके अधिकार",
    legalTitle: "उचित और लागू नियम",
    legal1:
      "इन नियमों एवं शर्तों की कोई भी बात लागू कानूनों के तहत ग्राहकों को मिलने वाले अधिकारों या कानूनी उपायों को सीमित नहीं करती है।",
    legal2:
      "ये नियम बताते हैं कि OurHub Services प्लेटफॉर्म, बुकिंग, भुगतान, सर्विस प्रोवाइडर्स और ग्राहकों की जिम्मेदारियाँ कैसे काम करती हैं।",
    jurisdiction: "कानूनी अधिकार क्षेत्र",
    lawsIndia: "भारत के कानून",
    supportEyebrow: "कोई सवाल है?",
    supportTitle: "हम आपकी सहायता के लिए हैं",
    supportDescription:
      "इन नियमों एवं शर्तों से संबंधित किसी सवाल, चिंता या शिकायत के लिए OurHub Services की सपोर्ट टीम से संपर्क करें।",
    emailButton: "ईमेल सहायता",
    callButton: "कॉल सहायता",
    relatedTitle: "संबंधित नीतियाँ",
    relatedSubtitle: "OurHub की अन्य नीतियाँ देखें।",
    privacy: "गोपनीयता नीति",
    refund: "रिफंड नीति",
    cancellation: "कैंसिलेशन नीति",
    brandTagline: "सभी सेवाएँ। एक ही हब।",
    brandCaption: "विश्वास के साथ निर्मित। सेवा के लिए समर्पित।",
    emailErrorTitle: "खोलना संभव नहीं",
    emailError: `कृपया इस ईमेल पर संपर्क करें: ${EMAIL}`,
    phoneError: `कृपया इस नंबर पर कॉल करें: ${PHONE}`,
    pageErrorTitle: "पेज उपलब्ध नहीं है",
    pageError:
      "यह पॉलिसी पेज अभी ऐप में उपलब्ध नहीं है।",
  },
};

function InfoTile({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.infoTile}>
      <View style={styles.infoTileIcon}>
        <Icon size={19} color={C.gold} strokeWidth={1.8} />
      </View>
      <Text style={styles.infoTileTitle}>{title}</Text>
      <Text style={styles.infoTileSubtitle}>{subtitle}</Text>
    </View>
  );
}

function SectionCard({
  section,
  expanded,
  onPress,
  sectionLabel,
  refundLabel,
}: {
  section: TermsSection;
  expanded: boolean;
  onPress: () => void;
  sectionLabel: string;
  refundLabel: string;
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
          <Icon size={19} color={C.gold} strokeWidth={1.8} />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionNumber}>
            {sectionLabel} {section.number}
          </Text>
          <Text style={styles.sectionTitle}>{section.title}</Text>
        </View>

        <View style={[styles.chevronBox, expanded && styles.chevronBoxActive]}>
          <ChevronDown
            size={17}
            color={expanded ? C.gold : C.muted}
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

          {section.callout && (
            <View style={styles.callout}>
              <View style={styles.calloutHeading}>
                <Clock3 size={18} color={C.gold} />
                <Text style={styles.calloutTitle}>
                  {section.callout.title}
                </Text>
              </View>
              <Text style={styles.calloutText}>
                {section.callout.text}
              </Text>
            </View>
          )}

          {section.bullets?.map((item, index) => (
            <View key={`b-${index}`} style={styles.bulletRow}>
              {section.warning ? (
                <AlertCircle
                  size={16}
                  color={C.red}
                  style={styles.bulletIcon}
                />
              ) : (
                <CheckCircle2
                  size={16}
                  color={C.gold}
                  style={styles.bulletIcon}
                />
              )}
              <Text style={styles.bodyTextBullet}>{item}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function TermsAndConditionsScreen() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["01"]);
  const router = useRouter();

  // Global language from LanguageContext
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = isHindi ? TEXT.hi : TEXT.en;
  const sections = isHindi ? HI_SECTIONS : EN_SECTIONS;

  const toggleSection = (number: string) => {
    setExpandedSections((current) =>
      current.includes(number)
        ? current.filter((item) => item !== number)
        : [...current, number]
    );
  };

  const openLink = async (url: string, fallback: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(t.emailErrorTitle, fallback);
    }
  };

  const openEmail = () =>
    openLink(
      `mailto:${EMAIL}?subject=${encodeURIComponent(
        isHindi
          ? "OurHub Services - नियम एवं शर्तें"
          : "OurHub Services - Terms & Conditions"
      )}`,
      t.emailError
    );

  const openPhone = () =>
    openLink(`tel:${PHONE}`, t.phoneError);

  const navigateToPolicy = (route: string) => {
    try {
      router.push(route as any);
    } catch {
      Alert.alert(t.pageErrorTitle, t.pageError);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View pointerEvents="none" style={styles.ambientGold} />
        <View pointerEvents="none" style={styles.ambientBlue} />

        {/* Hero */}
        <LinearGradient
          colors={["#172333", "#0C1724", "#080F18"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <View style={styles.heroIcon}>
              <ScrollText size={28} color={C.gold} strokeWidth={1.8} />
            </View>

            <View style={styles.heroBadge}>
              <ShieldCheck size={13} color={C.green} />
              <Text style={styles.heroBadgeText}>{t.badge}</Text>
            </View>
          </View>

          <Text style={styles.eyebrow}>{t.legalInfo}</Text>

          <Text style={styles.heroTitle}>
            {t.heroTitle}{"\n"}
            <Text style={styles.goldText}>{t.heroHighlight}</Text>
          </Text>

          <Text style={styles.heroDescription}>
            {t.heroDescription}
          </Text>

          <View style={styles.heroStats}>
            <InfoTile
              icon={BookOpenCheck}
              title={t.tiles[0][0]}
              subtitle={t.tiles[0][1]}
            />
            <InfoTile
              icon={ShieldCheck}
              title={t.tiles[1][0]}
              subtitle={t.tiles[1][1]}
            />
            <InfoTile
              icon={Scale}
              title={t.tiles[2][0]}
              subtitle={t.tiles[2][1]}
            />
          </View>
        </LinearGradient>

        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.headingRow}>
            <View style={styles.smallIcon}>
              <Info size={21} color={C.gold} />
            </View>
            <View style={styles.headingTextWrap}>
              <Text style={styles.eyebrow}>{t.welcome}</Text>
              <Text style={styles.introTitle}>{t.beforeBook}</Text>
            </View>
          </View>

          <Text style={styles.bodyText}>{t.intro1}</Text>
          <Text style={[styles.bodyText, { marginTop: 11 }]}>
            {t.intro2}
          </Text>
        </View>

        {/* At a glance */}
        <View style={styles.block}>
          <Text style={styles.eyebrow}>{t.glance}</Text>
          <Text style={styles.blockTitle}>{t.glanceTitle}</Text>

          <View style={styles.quickGrid}>
            <View style={styles.quickGridItem}>
              <InfoTile
                icon={CalendarCheck2}
                title={t.glanceTiles[0][0]}
                subtitle={t.glanceTiles[0][1]}
              />
            </View>
            <View style={styles.quickGridItem}>
              <InfoTile
                icon={WalletCards}
                title={t.glanceTiles[1][0]}
                subtitle={t.glanceTiles[1][1]}
              />
            </View>
            <View style={styles.quickGridItem}>
              <InfoTile
                icon={RefreshCcw}
                title={t.glanceTiles[2][0]}
                subtitle={t.glanceTiles[2][1]}
              />
            </View>
            <View style={styles.quickGridItem}>
              <InfoTile
                icon={Users}
                title={t.glanceTiles[3][0]}
                subtitle={t.glanceTiles[3][1]}
              />
            </View>
          </View>
        </View>

        {/* Full Terms */}
        <View style={styles.block}>
          <Text style={styles.eyebrow}>{t.fullTerms}</Text>
          <Text style={styles.blockTitle}>{t.termsTitle}</Text>
          <Text style={styles.sectionHint}>{t.hint}</Text>

          <View style={styles.accordionList}>
            {sections.map((section) => (
              <SectionCard
                key={section.number}
                section={section}
                sectionLabel={t.sectionLabel}
                refundLabel={t.refund}
                expanded={expandedSections.includes(section.number)}
                onPress={() => toggleSection(section.number)}
              />
            ))}
          </View>
        </View>

        {/* Legal note */}
        <LinearGradient
          colors={["#172230", "#0D1621", "#0A111A"]}
          style={styles.legalCard}
        >
          <View style={styles.legalHeader}>
            <View style={styles.smallIcon}>
              <Scale size={21} color={C.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{t.legalEyebrow}</Text>
              <Text style={styles.legalTitle}>{t.legalTitle}</Text>
            </View>
            <BadgeCheck size={22} color={C.gold} />
          </View>

          <Text style={styles.bodyText}>{t.legal1}</Text>
          <Text style={[styles.bodyText, { marginTop: 11 }]}>
            {t.legal2}
          </Text>
        </LinearGradient>

        {/* Governing law */}
        <View style={styles.governingCard}>
          <View style={styles.headingRow}>
            <View style={styles.smallIcon}>
              <Landmark size={20} color={C.gold} />
            </View>
            <View style={styles.headingTextWrap}>
              <Text style={styles.eyebrow}>{t.jurisdiction}</Text>
              <Text style={styles.introTitle}>{t.lawsIndia}</Text>
            </View>
          </View>

          <Text style={styles.bodyText}>
            {sections[18].paragraphs?.[0]}
          </Text>
        </View>

        {/* Support */}
        <LinearGradient
          colors={["#172333", "#0D1621", "#080F17"]}
          style={styles.supportCard}
        >
          <View style={styles.supportIcon}>
            <Handshake size={25} color={C.gold} strokeWidth={1.8} />
          </View>

          <Text style={[styles.eyebrow, { marginTop: 19 }]}>
            {t.supportEyebrow}
          </Text>
          <Text style={styles.supportTitle}>{t.supportTitle}</Text>

          <Text style={styles.supportDescription}>
            {t.supportDescription}
          </Text>

          <View style={styles.supportButtons}>
            <Pressable
              onPress={openEmail}
              style={({ pressed }) => [
                styles.emailButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
            >
              <Mail size={16} color={C.gold} />
              <Text style={styles.emailButtonText}>{t.emailButton}</Text>
            </Pressable>

            <Pressable
              onPress={openPhone}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
            >
              <Phone size={16} color="#111111" />
              <Text style={styles.callButtonText}>{t.callButton}</Text>
            </Pressable>
          </View>

          <Text style={styles.supportContact}>{EMAIL}</Text>
          <Text style={styles.supportContact}>{PHONE}</Text>
        </LinearGradient>

        {/* Related policies */}
        <View style={styles.relatedCard}>
          <View style={styles.headingRow}>
            <View style={styles.smallIcon}>
              <FileCheck2 size={20} color={C.gold} />
            </View>
            <View style={styles.headingTextWrap}>
              <Text style={styles.relatedTitle}>{t.relatedTitle}</Text>
              <Text style={styles.relatedSubtitle}>
                {t.relatedSubtitle}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => navigateToPolicy("/privacy-policy")}
            style={({ pressed }) => [
              styles.policyLink,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.policyLinkText}>{t.privacy}</Text>
            <ArrowRight size={15} color={C.gold} />
          </Pressable>

          <Pressable
            onPress={() => navigateToPolicy("/refund-policy")}
            style={({ pressed }) => [
              styles.policyLink,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.policyLinkText}>{t.refund}</Text>
            <ArrowRight size={15} color={C.gold} />
          </Pressable>

          <Pressable
            onPress={() => navigateToPolicy("/cancellation-policy")}
            style={({ pressed }) => [
              styles.policyLink,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.policyLinkText}>{t.cancellation}</Text>
            <ArrowRight size={15} color={C.gold} />
          </Pressable>
        </View>

        {/* Brand footer */}
        <View style={styles.brandCard}>
          <LinearGradient
            colors={["rgba(223,174,69,0.17)", "rgba(223,174,69,0.035)"]}
            style={styles.brandIcon}
          >
            <Globe2 size={22} color={C.gold} />
          </LinearGradient>

          <Text style={styles.brandName}>OurHub Services</Text>
          <Text style={styles.brandTagline}>{t.brandTagline}</Text>

          <View style={styles.brandDivider} />

          <Text style={styles.brandCaption}>{t.brandCaption}</Text>
        </View>

        <View style={{ height: 25 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.bg,
  },
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 25,
  },
  ambientGold: {
    position: "absolute",
    top: -55,
    right: -100,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(223,174,69,0.045)",
  },
  ambientBlue: {
    position: "absolute",
    top: 690,
    left: -120,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(59,130,246,0.035)",
  },

  hero: {
    padding: 21,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: C.goldBorder,
    overflow: "hidden",
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 23,
  },
  heroIcon: {
    width: 57,
    height: 57,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.27)",
    backgroundColor: "rgba(223,174,69,0.10)",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(66,217,154,0.18)",
    backgroundColor: "rgba(66,217,154,0.045)",
  },
  heroBadgeText: {
    color: C.green,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  eyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  heroTitle: {
    marginTop: 11,
    color: C.white,
    fontSize: 31,
    lineHeight: 39,
    fontWeight: "900",
    letterSpacing: -0.7,
  },
  goldText: {
    color: C.gold,
  },
  heroDescription: {
    marginTop: 13,
    color: C.text,
    fontSize: 12,
    lineHeight: 22,
  },
  heroStats: {
    flexDirection: "row",
    gap: 9,
    marginTop: 22,
  },
  infoTile: {
    flex: 1,
    minWidth: 0,
    minHeight: 102,
    paddingHorizontal: 5,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "rgba(255,255,255,0.025)",
  },
  infoTileIcon: {
    width: 37,
    height: 37,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.09)",
  },
  infoTileTitle: {
    marginTop: 9,
    color: "#EDF1F6",
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "800",
    textAlign: "center",
  },
  infoTileSubtitle: {
    marginTop: 4,
    color: C.muted,
    fontSize: 8,
    lineHeight: 12,
    textAlign: "center",
  },

  introCard: {
    marginTop: 22,
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 15,
  },
  smallIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.10)",
  },
  headingTextWrap: {
    flex: 1,
  },
  introTitle: {
    marginTop: 4,
    color: C.white,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "800",
  },
  bodyText: {
    color: "#9CA8B7",
    fontSize: 12,
    lineHeight: 21,
  },
  block: {
    marginTop: 29,
  },
  blockTitle: {
    marginTop: 7,
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.35,
  },
  sectionHint: {
    marginTop: 7,
    marginBottom: 15,
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 16,
  },
  quickGridItem: {
    width: "48%",
  },

  accordionList: {
    gap: 11,
    marginTop: 4,
  },
  sectionCard: {
    overflow: "hidden",
    borderRadius: 21,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  sectionCardActive: {
    borderColor: "rgba(223,174,69,0.30)",
    backgroundColor: "#0E1927",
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
    opacity: 0.78,
  },
  sectionIcon: {
    width: 43,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.17)",
    backgroundColor: "rgba(223,174,69,0.085)",
  },
  sectionHeading: {
    flex: 1,
  },
  sectionNumber: {
    marginBottom: 5,
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  sectionTitle: {
    color: "#F2F5F9",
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
    backgroundColor: "rgba(255,255,255,0.025)",
  },
  chevronBoxActive: {
    backgroundColor: "rgba(223,174,69,0.09)",
  },
  sectionContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
    gap: 12,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  bulletIcon: {
    marginTop: 3,
  },
  bodyTextBullet: {
    flex: 1,
    color: "#9CA8B7",
    fontSize: 12,
    lineHeight: 21,
  },
  callout: {
    padding: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.19)",
    backgroundColor: "rgba(223,174,69,0.055)",
  },
  calloutHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  calloutTitle: {
    flex: 1,
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },
  calloutText: {
    marginTop: 10,
    color: C.text,
    fontSize: 11,
    lineHeight: 19,
  },

  legalCard: {
    marginTop: 27,
    padding: 19,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.goldBorder,
    gap: 13,
  },
  legalHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 3,
  },
  legalTitle: {
    marginTop: 5,
    color: C.white,
    fontSize: 17,
    fontWeight: "900",
  },
  governingCard: {
    marginTop: 15,
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },

  supportCard: {
    marginTop: 27,
    padding: 21,
    alignItems: "flex-start",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: C.goldBorder,
    overflow: "hidden",
  },
  supportIcon: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "rgba(223,174,69,0.10)",
  },
  supportTitle: {
    marginTop: 7,
    color: C.white,
    fontSize: 23,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  supportDescription: {
    marginTop: 11,
    color: C.text,
    fontSize: 12,
    lineHeight: 22,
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
    paddingHorizontal: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "rgba(255,255,255,0.035)",
  },
  emailButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },
  callButton: {
    flex: 1,
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: C.gold,
  },
  callButtonText: {
    color: "#101010",
    fontSize: 11,
    fontWeight: "900",
  },
  supportContact: {
    alignSelf: "center",
    marginTop: 13,
    color: C.muted,
    fontSize: 10,
    fontWeight: "600",
  },

  relatedCard: {
    marginTop: 20,
    padding: 17,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "#0A111A",
  },
  relatedTitle: {
    color: C.white,
    fontSize: 14,
    fontWeight: "800",
  },
  relatedSubtitle: {
    marginTop: 4,
    color: C.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  policyLink: {
    minHeight: 47,
    marginTop: 9,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.055)",
    backgroundColor: "rgba(255,255,255,0.02)",
  },
  policyLinkText: {
    color: "#C3CCD7",
    fontSize: 11,
    fontWeight: "700",
  },

  brandCard: {
    marginTop: 21,
    padding: 22,
    alignItems: "center",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "#0A111A",
  },
  brandIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.16)",
  },
  brandName: {
    marginTop: 13,
    color: C.white,
    fontSize: 14,
    fontWeight: "900",
  },
  brandTagline: {
    marginTop: 6,
    color: "#7B8797",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    textAlign: "center",
  },
  brandDivider: {
    width: 43,
    height: 2,
    marginTop: 16,
    borderRadius: 2,
    backgroundColor: C.gold,
    opacity: 0.75,
  },
  brandCaption: {
    marginTop: 12,
    color: C.muted,
    fontSize: 10,
    textAlign: "center",
  },
});
