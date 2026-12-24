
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
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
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

import { useLanguage } from "../../src/context/LanguageContext";

// --------------------------------------------------
// PREMIUM WHITE THEME
// --------------------------------------------------

const C = {
  bg: "#F5F7FA",
  white: "#FFFFFF",
  navy: "#14263D",
  gold: "#C99532",
  text: "#596779",
  muted: "#8A96A5",
  border: "#E9EDF2",
  goldBorder: "#EBD9B4",
  green: "#199B70",
  red: "#DC5555",
  softGold: "#FFF8EA",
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

// --------------------------------------------------
// ENGLISH TERMS
// --------------------------------------------------

const EN_SECTIONS: TermsSection[] = [
  {
    number: "01",
    title: "Acceptance of Terms",
    icon: FileCheck2,
    paragraphs: [
      "By accessing, browsing, or using the OurHub Services website or application, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.",
      "If you do not agree with any part of these terms, please do not use the platform or its services.",
    ],
    bullets: [
      "You agree to provide accurate information when using the platform.",
      "You are responsible for reviewing these terms before making a booking.",
      "Your continued use of OurHub Services constitutes acceptance of applicable updates.",
    ],
  },
  {
    number: "02",
    title: "About OurHub Services",
    icon: Globe2,
    paragraphs: [
      "OurHub Services is an online service discovery and booking platform that helps customers connect with available service providers across different service categories.",
      "The platform may facilitate service requests, booking communication, information sharing, and coordination between customers and service providers.",
    ],
    bullets: [
      "OurHub may introduce new service categories from time to time.",
      "Service availability may vary by city, location, and provider.",
      "A booking request does not automatically guarantee confirmation.",
    ],
  },
  {
    number: "03",
    title: "Customer Eligibility",
    icon: Users,
    paragraphs: [
      "Customers must be legally capable of entering into a binding agreement under applicable Indian laws to use the platform independently.",
      "Users must provide correct contact details and other information required for service requests.",
    ],
    bullets: [
      "You must provide genuine and updated information.",
      "You must not impersonate another person or misrepresent your identity.",
      "Where required, a parent or legal guardian must supervise a minor's use of the platform.",
    ],
  },
  {
    number: "04",
    title: "Service Booking",
    icon: CalendarCheck2,
    paragraphs: [
      "Customers can browse available services and submit booking requests through the OurHub platform or other communication channels made available by OurHub.",
      "Booking confirmation depends on service availability, provider acceptance, location, scheduling, and other applicable conditions.",
    ],
    bullets: [
      "Customers should provide accurate service requirements and location details.",
      "A submitted request may require additional confirmation from the provider.",
      "Estimated service times are subject to availability and operational conditions.",
      "OurHub may contact customers to clarify booking details.",
    ],
    callout: {
      title: "Booking confirmation",
      text: "A booking is considered confirmed only after the applicable confirmation has been communicated to the customer.",
    },
  },
  {
    number: "05",
    title: "Service Pricing",
    icon: WalletCards,
    paragraphs: [
      "Service prices may vary depending on the type of service, work requirements, location, materials, time, and provider assessment.",
      "Where a fixed price is not displayed, customers may receive a quotation before the service is performed.",
    ],
    bullets: [
      "Customers should review the quotation before approving the work.",
      "Additional work or materials may involve additional charges.",
      "Any applicable charges should be communicated before the additional work is undertaken.",
    ],
  },
  {
    number: "06",
    title: "Payments",
    icon: WalletCards,
    paragraphs: [
      "Payments may be collected through payment methods made available by OurHub or the relevant service provider.",
      "The applicable payment amount, payment timing, and payment method may depend on the selected service and booking arrangement.",
    ],
    bullets: [
      "Customers must ensure that payment details are accurate.",
      "Payment confirmation may be subject to the payment provider's processing.",
      "Customers should retain payment receipts or transaction references.",
      "Any payment-related concern should be reported to the support team.",
    ],
  },
  {
    number: "07",
    title: "Service Delivery",
    icon: Clock3,
    paragraphs: [
      "Service delivery is subject to provider availability, customer cooperation, location access, and the nature of the requested work.",
      "OurHub may assist with coordination, but the actual service is generally performed by the relevant service provider.",
    ],
    bullets: [
      "Service schedules may change due to unforeseen circumstances.",
      "Customers should ensure reasonable access to the service location.",
      "Any delay or service concern should be communicated promptly.",
    ],
  },
  {
    number: "08",
    title: "Service Provider Responsibility",
    icon: BriefcaseBusiness,
    paragraphs: [
      "Service providers are responsible for carrying out the services accepted by them with reasonable care, skill, and professionalism.",
      "Providers must comply with applicable laws and maintain appropriate conduct while interacting with customers.",
    ],
    bullets: [
      "Providers should communicate service requirements clearly.",
      "Providers must not misrepresent their qualifications or capabilities.",
      "Providers should respect customer property and privacy.",
      "Providers are responsible for their own professional conduct and service execution.",
    ],
  },
  {
    number: "09",
    title: "Customer Responsibility",
    icon: UserCheck,
    paragraphs: [
      "Customers are expected to cooperate with service providers and provide the information reasonably required to complete the requested service.",
    ],
    bullets: [
      "Provide accurate contact and service location details.",
      "Ensure safe and reasonable access to the service location.",
      "Communicate any special requirements before the service begins.",
      "Treat service providers and support representatives respectfully.",
      "Make payments according to the agreed booking terms.",
    ],
  },
  {
    number: "10",
    title: "Cancellation Policy",
    icon: RefreshCcw,
    paragraphs: [
      "Customers may request cancellation of a booking through the available communication channels.",
      "Cancellation eligibility and any applicable charges may depend on the service category, booking status, provider arrangements, and work already performed.",
    ],
    bullets: [
      "Customers should request cancellation as early as possible.",
      "A cancellation request may require confirmation.",
      "Charges may apply where work, travel, or other costs have already been incurred, subject to applicable law and disclosed terms.",
    ],
  },
  {
    number: "11",
    title: "Refunds",
    icon: WalletCards,
    paragraphs: [
      "Refund requests will be reviewed according to the applicable Refund Policy and the circumstances of the booking.",
      "Approved refunds may be processed through the original payment method or another suitable method, subject to payment provider procedures.",
    ],
    bullets: [
      "Customers may be asked to provide transaction details.",
      "Refund processing time may vary by payment provider.",
      "A refund is not guaranteed for every cancellation or service dispute.",
      "Applicable consumer rights remain unaffected.",
    ],
  },
  {
    number: "12",
    title: "Acceptable Use",
    icon: ShieldCheck,
    paragraphs: [
      "Users must use OurHub Services lawfully and responsibly. The platform must not be used for fraudulent, misleading, harmful, or unauthorized activities.",
    ],
    bullets: [
      "Do not submit false or misleading booking requests.",
      "Do not misuse the contact details of customers or providers.",
      "Do not attempt to disrupt platform operations or security.",
      "Do not upload unlawful, abusive, or infringing content.",
      "Do not use the platform to facilitate illegal activities.",
    ],
    warning: true,
  },
  {
    number: "13",
    title: "Website and App Content",
    icon: BookOpenCheck,
    paragraphs: [
      "Content available on OurHub Services, including text, graphics, logos, layouts, descriptions, and other materials, is provided for general platform and service information.",
      "We make reasonable efforts to keep information accurate, but service details and availability may change.",
    ],
    bullets: [
      "Users must not copy or misuse protected platform content.",
      "Service descriptions may be updated without prior notice.",
      "Images and illustrations may be representative and may not depict the exact service outcome.",
    ],
  },
  {
    number: "14",
    title: "Limitation of Liability",
    icon: Scale,
    paragraphs: [
      "To the extent permitted by applicable law, OurHub Services shall not be responsible for indirect or consequential losses arising from circumstances beyond its reasonable control.",
      "Where a service is performed by an independent provider, responsibility for the actual performance of that service may rest with the relevant provider, subject to applicable law.",
    ],
    bullets: [
      "Nothing in these terms excludes liability that cannot legally be excluded.",
      "Nothing in these terms limits statutory consumer rights.",
      "Users should report service issues through the available support channels.",
    ],
  },
  {
    number: "15",
    title: "Third-Party Services",
    icon: Handshake,
    paragraphs: [
      "OurHub may work with third-party service providers, payment processors, communication platforms, or other external services to facilitate platform operations.",
      "Such services may be governed by their own terms, conditions, and privacy policies.",
    ],
    bullets: [
      "Third-party availability may be outside OurHub's control.",
      "Users should review relevant third-party terms where applicable.",
      "External services may have separate processing and support timelines.",
    ],
  },
  {
    number: "16",
    title: "Dispute Handling",
    icon: AlertCircle,
    paragraphs: [
      "Customers are encouraged to contact OurHub support first if they have a concern regarding a booking, payment, or platform-related matter.",
      "We may review the information provided by the customer and relevant service provider to help resolve the concern.",
    ],
    bullets: [
      "Provide accurate booking and transaction references.",
      "Share relevant details and supporting information.",
      "Allow reasonable time for the matter to be reviewed.",
    ],
  },
  {
    number: "17",
    title: "Privacy and Personal Information",
    icon: ShieldCheck,
    paragraphs: [
      "Personal information submitted through OurHub Services is handled in accordance with our Privacy Policy and applicable data protection laws.",
      "Users should avoid sharing unnecessary sensitive information through public or unsecured communication channels.",
    ],
    bullets: [
      "Contact details may be used for booking communication.",
      "Information may be shared where necessary to facilitate a requested service.",
      "Users can review our Privacy Policy for further details.",
    ],
  },
  {
    number: "18",
    title: "Changes to These Terms",
    icon: FileCheck2,
    paragraphs: [
      "OurHub Services may update these Terms & Conditions from time to time to reflect changes in services, platform operations, or applicable legal requirements.",
      "Updated terms will be published on the relevant platform page. Users are encouraged to review them periodically.",
    ],
    bullets: [
      "Changes will apply from the date specified or when published, as applicable.",
      "Continued use of the platform after an update constitutes acceptance where legally applicable.",
    ],
  },
  {
    number: "19",
    title: "Governing Law and Jurisdiction",
    icon: Landmark,
    paragraphs: [
      "These Terms & Conditions are governed by the laws of India. Subject to applicable law, courts having jurisdiction in India shall have jurisdiction over disputes arising in connection with these terms.",
    ],
  },
];

// --------------------------------------------------
// HINDI TERMS
// --------------------------------------------------

const HI_SECTIONS: TermsSection[] = [
  {
    number: "01",
    title: "नियमों की स्वीकृति",
    icon: FileCheck2,
    paragraphs: [
      "OurHub Services की वेबसाइट या एप्लिकेशन को एक्सेस करने, ब्राउज़ करने या उपयोग करने का अर्थ है कि आपने इन नियमों एवं शर्तों को पढ़ और समझ लिया है तथा इनसे सहमत हैं।",
      "यदि आप इन नियमों के किसी भी हिस्से से सहमत नहीं हैं, तो कृपया प्लेटफॉर्म या इसकी सेवाओं का उपयोग न करें।",
    ],
    bullets: [
      "प्लेटफॉर्म का उपयोग करते समय सही जानकारी प्रदान करें।",
      "बुकिंग करने से पहले इन नियमों को पढ़ें।",
      "नियमों में लागू अपडेट के बाद प्लेटफॉर्म का उपयोग जारी रखना उनकी स्वीकृति माना जा सकता है।",
    ],
  },
  {
    number: "02",
    title: "OurHub Services के बारे में",
    icon: Globe2,
    paragraphs: [
      "OurHub Services एक ऑनलाइन सर्विस डिस्कवरी और बुकिंग प्लेटफॉर्म है, जो ग्राहकों को विभिन्न श्रेणियों के उपलब्ध सर्विस प्रोवाइडर्स से जोड़ने में सहायता करता है।",
      "यह प्लेटफॉर्म सर्विस रिक्वेस्ट, बुकिंग कम्युनिकेशन, जानकारी साझा करने और ग्राहक एवं प्रोवाइडर के बीच समन्वय में सहायता कर सकता है।",
    ],
    bullets: [
      "OurHub समय-समय पर नई सर्विस कैटेगरी जोड़ सकता है।",
      "सेवा की उपलब्धता शहर, स्थान और प्रोवाइडर के अनुसार अलग हो सकती है।",
      "बुकिंग रिक्वेस्ट भेजने मात्र से बुकिंग की पुष्टि नहीं होती।",
    ],
  },
  {
    number: "03",
    title: "ग्राहक की पात्रता",
    icon: Users,
    paragraphs: [
      "प्लेटफॉर्म का स्वतंत्र रूप से उपयोग करने के लिए ग्राहक को लागू भारतीय कानूनों के तहत कानूनी रूप से सक्षम होना चाहिए।",
      "यूज़र को सर्विस रिक्वेस्ट के लिए सही संपर्क विवरण और आवश्यक जानकारी देनी होगी।",
    ],
    bullets: [
      "सही और अपडेटेड जानकारी प्रदान करें।",
      "किसी अन्य व्यक्ति की पहचान का गलत उपयोग न करें।",
      "जहाँ आवश्यक हो, नाबालिग का उपयोग माता-पिता या कानूनी अभिभावक की निगरानी में होना चाहिए।",
    ],
  },
  {
    number: "04",
    title: "सेवा की बुकिंग",
    icon: CalendarCheck2,
    paragraphs: [
      "ग्राहक OurHub प्लेटफॉर्म या उपलब्ध अन्य कम्युनिकेशन माध्यमों के जरिए सेवाएँ देख सकते हैं और बुकिंग रिक्वेस्ट भेज सकते हैं।",
      "बुकिंग की पुष्टि सेवा की उपलब्धता, प्रोवाइडर की स्वीकृति, स्थान, समय और अन्य लागू शर्तों पर निर्भर करती है।",
    ],
    bullets: [
      "सर्विस की आवश्यकता और लोकेशन की सही जानकारी दें।",
      "बुकिंग रिक्वेस्ट के बाद प्रोवाइडर से अतिरिक्त पुष्टि आवश्यक हो सकती है।",
      "सेवा का अनुमानित समय उपलब्धता और परिस्थितियों के अनुसार बदल सकता है।",
      "बुकिंग से जुड़ी अतिरिक्त जानकारी के लिए OurHub आपसे संपर्क कर सकता है।",
    ],
    callout: {
      title: "बुकिंग की पुष्टि",
      text: "बुकिंग तभी कन्फर्म मानी जाएगी जब ग्राहक को संबंधित पुष्टि की जानकारी दे दी जाए।",
    },
  },
  {
    number: "05",
    title: "सेवा का मूल्य",
    icon: WalletCards,
    paragraphs: [
      "सेवा की कीमत उसके प्रकार, काम की आवश्यकता, लोकेशन, सामग्री, समय और प्रोवाइडर के आकलन के अनुसार अलग हो सकती है।",
      "जहाँ निश्चित कीमत उपलब्ध नहीं है, वहाँ काम शुरू होने से पहले ग्राहक को कोटेशन दिया जा सकता है।",
    ],
    bullets: [
      "काम की स्वीकृति देने से पहले कोटेशन जाँच लें।",
      "अतिरिक्त काम या सामग्री के लिए अतिरिक्त शुल्क लग सकता है।",
      "अतिरिक्त काम शुरू करने से पहले लागू शुल्क की जानकारी दी जानी चाहिए।",
    ],
  },
  {
    number: "06",
    title: "भुगतान",
    icon: WalletCards,
    paragraphs: [
      "भुगतान OurHub या संबंधित सर्विस प्रोवाइडर द्वारा उपलब्ध कराए गए पेमेंट माध्यमों से किया जा सकता है।",
      "भुगतान की राशि, समय और तरीका चुनी गई सेवा तथा बुकिंग व्यवस्था पर निर्भर कर सकता है।",
    ],
    bullets: [
      "भुगतान विवरण सही दर्ज करें।",
      "पेमेंट की पुष्टि पेमेंट प्रोवाइडर की प्रक्रिया पर निर्भर हो सकती है।",
      "भुगतान की रसीद या ट्रांजैक्शन रेफरेंस सुरक्षित रखें।",
      "भुगतान से जुड़ी समस्या होने पर सपोर्ट टीम से संपर्क करें।",
    ],
  },
  {
    number: "07",
    title: "सेवा प्रदान करना",
    icon: Clock3,
    paragraphs: [
      "सेवा प्रदान करना प्रोवाइडर की उपलब्धता, ग्राहक के सहयोग, लोकेशन तक पहुँच और काम की प्रकृति पर निर्भर करता है।",
      "OurHub समन्वय में सहायता कर सकता है, लेकिन वास्तविक सेवा सामान्यतः संबंधित सर्विस प्रोवाइडर द्वारा प्रदान की जाती है।",
    ],
    bullets: [
      "अनपेक्षित परिस्थितियों के कारण सेवा का समय बदल सकता है।",
      "ग्राहक को सर्विस लोकेशन तक उचित पहुँच सुनिश्चित करनी चाहिए।",
      "देरी या सेवा संबंधी समस्या की जानकारी जल्द दें।",
    ],
  },
  {
    number: "08",
    title: "सर्विस प्रोवाइडर की जिम्मेदारी",
    icon: Handshake,
    paragraphs: [
      "सर्विस प्रोवाइडर द्वारा स्वीकार की गई सेवाओं को उचित सावधानी, कौशल और प्रोफेशनल तरीके से पूरा करना उसकी जिम्मेदारी है।",
      "प्रोवाइडर को लागू कानूनों का पालन करना और ग्राहकों के साथ उचित व्यवहार करना चाहिए।",
    ],
    bullets: [
      "सेवा की आवश्यकताओं की स्पष्ट जानकारी दें।",
      "अपनी योग्यता या क्षमता के बारे में गलत जानकारी न दें।",
      "ग्राहक की संपत्ति और निजता का सम्मान करें।",
      "अपने पेशेवर व्यवहार और सेवा निष्पादन की जिम्मेदारी लें।",
    ],
  },
  {
    number: "09",
    title: "ग्राहक की जिम्मेदारी",
    icon: Users,
    paragraphs: [
      "ग्राहक से अपेक्षा की जाती है कि वह सर्विस प्रोवाइडर के साथ सहयोग करे और सेवा पूरी करने के लिए आवश्यक जानकारी उपलब्ध कराए।",
    ],
    bullets: [
      "सही संपर्क और सर्विस लोकेशन विवरण दें।",
      "सर्विस लोकेशन तक सुरक्षित और उचित पहुँच सुनिश्चित करें।",
      "काम शुरू होने से पहले विशेष आवश्यकताओं की जानकारी दें।",
      "प्रोवाइडर और सपोर्ट टीम के साथ सम्मानजनक व्यवहार करें।",
      "तय शर्तों के अनुसार भुगतान करें।",
    ],
  },
  {
    number: "10",
    title: "कैंसिलेशन नीति",
    icon: RefreshCcw,
    paragraphs: [
      "ग्राहक उपलब्ध कम्युनिकेशन माध्यमों से बुकिंग कैंसिल करने का अनुरोध कर सकते हैं।",
      "कैंसिलेशन की पात्रता और लागू शुल्क सेवा की श्रेणी, बुकिंग की स्थिति, प्रोवाइडर की व्यवस्था और पहले से किए गए काम पर निर्भर कर सकते हैं।",
    ],
    bullets: [
      "कैंसिलेशन का अनुरोध जल्द से जल्द करें।",
      "कैंसिलेशन रिक्वेस्ट की पुष्टि आवश्यक हो सकती है।",
      "पहले से किए गए काम, यात्रा या अन्य खर्चों के लिए लागू कानून और बताई गई शर्तों के अनुसार शुल्क लग सकता है।",
    ],
  },
  {
    number: "11",
    title: "रिफंड",
    icon: WalletCards,
    paragraphs: [
      "रिफंड रिक्वेस्ट की समीक्षा लागू Refund Policy और बुकिंग की परिस्थितियों के अनुसार की जाएगी।",
      "स्वीकृत रिफंड मूल भुगतान माध्यम या किसी अन्य उपयुक्त माध्यम से किया जा सकता है। यह पेमेंट प्रोवाइडर की प्रक्रिया पर निर्भर करेगा।",
    ],
    bullets: [
      "ग्राहक से ट्रांजैक्शन विवरण माँगा जा सकता है।",
      "रिफंड का समय पेमेंट प्रोवाइडर के अनुसार अलग हो सकता है।",
      "हर कैंसिलेशन या सेवा विवाद में रिफंड की गारंटी नहीं है।",
      "ग्राहक के लागू कानूनी अधिकार सुरक्षित रहेंगे।",
    ],
  },
  {
    number: "12",
    title: "प्लेटफॉर्म का उचित उपयोग",
    icon: ShieldCheck,
    paragraphs: [
      "यूज़र को OurHub Services का उपयोग कानूनी और जिम्मेदारीपूर्ण तरीके से करना चाहिए। प्लेटफॉर्म का उपयोग धोखाधड़ी, गलत जानकारी, नुकसान पहुँचाने या अनधिकृत गतिविधियों के लिए नहीं किया जाना चाहिए।",
    ],
    bullets: [
      "झूठी या भ्रामक बुकिंग रिक्वेस्ट न भेजें।",
      "ग्राहक या प्रोवाइडर के संपर्क विवरण का गलत उपयोग न करें।",
      "प्लेटफॉर्म की सुरक्षा या संचालन में बाधा डालने का प्रयास न करें।",
      "गैरकानूनी, अपमानजनक या कॉपीराइट का उल्लंघन करने वाली सामग्री अपलोड न करें।",
      "प्लेटफॉर्म का उपयोग गैरकानूनी गतिविधियों के लिए न करें।",
    ],
    warning: true,
  },
  {
    number: "13",
    title: "वेबसाइट और ऐप की सामग्री",
    icon: BookOpenCheck,
    paragraphs: [
      "OurHub Services पर उपलब्ध टेक्स्ट, ग्राफिक्स, लोगो, लेआउट, विवरण और अन्य सामग्री प्लेटफॉर्म एवं सेवाओं की सामान्य जानकारी के लिए उपलब्ध कराई जाती है।",
      "हम जानकारी को सही रखने का उचित प्रयास करते हैं, लेकिन सेवा का विवरण और उपलब्धता बदल सकती है।",
    ],
    bullets: [
      "प्लेटफॉर्म की सुरक्षित सामग्री को बिना अनुमति कॉपी या गलत तरीके से उपयोग न करें।",
      "सेवा के विवरण में बिना पूर्व सूचना बदलाव हो सकता है।",
      "दिखाई गई तस्वीरें उदाहरण के लिए हो सकती हैं और वास्तविक सेवा परिणाम से अलग हो सकती हैं।",
    ],
  },
  {
    number: "14",
    title: "दायित्व की सीमा",
    icon: Scale,
    paragraphs: [
      "लागू कानूनों द्वारा अनुमति की सीमा तक, OurHub Services अपने उचित नियंत्रण से बाहर की परिस्थितियों के कारण होने वाले अप्रत्यक्ष या परिणामी नुकसान के लिए जिम्मेदार नहीं होगा।",
      "यदि सेवा किसी स्वतंत्र प्रोवाइडर द्वारा दी जाती है, तो वास्तविक सेवा के निष्पादन की जिम्मेदारी संबंधित प्रोवाइडर की हो सकती है, जो लागू कानूनों के अधीन होगी।",
    ],
    bullets: [
      "इन नियमों से ऐसी कानूनी जिम्मेदारी समाप्त नहीं होती जिसे कानूनन समाप्त नहीं किया जा सकता।",
      "ग्राहकों के वैधानिक अधिकार सीमित नहीं होंगे।",
      "सेवा संबंधी समस्या की जानकारी उपलब्ध सपोर्ट माध्यमों से दें।",
    ],
  },
  {
    number: "15",
    title: "थर्ड-पार्टी सेवाएँ",
    icon: Handshake,
    paragraphs: [
      "OurHub प्लेटफॉर्म के संचालन में सहायता के लिए थर्ड-पार्टी सर्विस प्रोवाइडर्स, पेमेंट प्रोसेसर, कम्युनिकेशन प्लेटफॉर्म या अन्य बाहरी सेवाओं के साथ काम कर सकता है।",
      "ऐसी सेवाएँ अपनी अलग नियम एवं शर्तों और प्राइवेसी पॉलिसी के अधीन हो सकती हैं।",
    ],
    bullets: [
      "थर्ड-पार्टी सेवाओं की उपलब्धता OurHub के नियंत्रण से बाहर हो सकती है।",
      "जहाँ लागू हो, संबंधित थर्ड-पार्टी की शर्तें पढ़ें।",
      "बाहरी सेवाओं की प्रक्रिया और सपोर्ट समय अलग हो सकता है।",
    ],
  },
  {
    number: "16",
    title: "विवादों का समाधान",
    icon: AlertCircle,
    paragraphs: [
      "बुकिंग, भुगतान या प्लेटफॉर्म से संबंधित समस्या होने पर ग्राहक पहले OurHub सपोर्ट टीम से संपर्क कर सकते हैं।",
      "समस्या के समाधान में सहायता के लिए हम ग्राहक और संबंधित सर्विस प्रोवाइडर द्वारा दी गई जानकारी की समीक्षा कर सकते हैं।",
    ],
    bullets: [
      "बुकिंग और ट्रांजैक्शन रेफरेंस सही दें।",
      "समस्या का विवरण और उपलब्ध प्रमाण साझा करें।",
      "समीक्षा के लिए उचित समय दें।",
    ],
  },
  {
    number: "17",
    title: "प्राइवेसी और व्यक्तिगत जानकारी",
    icon: ShieldCheck,
    paragraphs: [
      "OurHub Services के माध्यम से दी गई व्यक्तिगत जानकारी हमारी Privacy Policy और लागू डेटा सुरक्षा कानूनों के अनुसार संभाली जाएगी।",
      "यूज़र को सार्वजनिक या असुरक्षित कम्युनिकेशन माध्यमों पर अनावश्यक संवेदनशील जानकारी साझा करने से बचना चाहिए।",
    ],
    bullets: [
      "बुकिंग कम्युनिकेशन के लिए संपर्क विवरण का उपयोग किया जा सकता है।",
      "अनुरोधित सेवा पूरी करने के लिए आवश्यक जानकारी साझा की जा सकती है।",
      "अधिक जानकारी के लिए हमारी Privacy Policy पढ़ें।",
    ],
  },
  {
    number: "18",
    title: "नियमों में बदलाव",
    icon: FileCheck2,
    paragraphs: [
      "OurHub Services समय-समय पर सेवाओं, प्लेटफॉर्म संचालन या लागू कानूनी आवश्यकताओं में बदलाव के अनुसार इन नियमों एवं शर्तों को अपडेट कर सकता है।",
      "अपडेट किए गए नियम संबंधित प्लेटफॉर्म पेज पर प्रकाशित किए जाएंगे। यूज़र को समय-समय पर इन्हें पढ़ना चाहिए।",
    ],
    bullets: [
      "बदलाव बताई गई तारीख या प्रकाशन के समय से लागू हो सकते हैं।",
      "अपडेट के बाद प्लेटफॉर्म का उपयोग जारी रखना, जहाँ कानूनी रूप से लागू हो, नियमों की स्वीकृति माना जा सकता है।",
    ],
  },
  {
    number: "19",
    title: "लागू कानून और न्याय क्षेत्र",
    icon: Landmark,
    paragraphs: [
      "ये नियम एवं शर्तें भारत के कानूनों के अनुसार संचालित होंगी। लागू कानूनों के अधीन, इन नियमों से जुड़े विवादों के लिए भारत में अधिकार क्षेत्र रखने वाले न्यायालयों का क्षेत्राधिकार होगा।",
    ],
  },
];

// --------------------------------------------------
// TEXT CONTENT
// --------------------------------------------------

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
    hint: "Tap a section to expand its details. You can open multiple sections at once.",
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
    pageError: "This policy page is not available in the app yet.",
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
    hint: "विस्तार से पढ़ने के लिए किसी सेक्शन पर टैप करें। आप एक साथ कई सेक्शन खोल सकते हैं।",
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
    pageError: "यह पॉलिसी पेज अभी ऐप में उपलब्ध नहीं है।",
  },
};

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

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
        <Icon size={19} color={C.gold} strokeWidth={1.9} />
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
}: {
  section: TermsSection;
  expanded: boolean;
  onPress: () => void;
  sectionLabel: string;
}) {
  const Icon = section.icon;

  return (
    <View
      style={[
        styles.sectionCard,
        expanded && styles.sectionCardActive,
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        style={({ pressed }) => [
          styles.sectionHeader,
          pressed && styles.pressed,
        ]}
      >
        <View
          style={[
            styles.sectionIcon,
            expanded && styles.sectionIconActive,
          ]}
        >
          <Icon size={19} color={C.gold} strokeWidth={1.8} />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionNumber}>
            {sectionLabel} {section.number}
          </Text>
          <Text style={styles.sectionTitle}>
            {section.title}
          </Text>
        </View>

        <View
          style={[
            styles.chevronBox,
            expanded && styles.chevronBoxActive,
          ]}
        >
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

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function TermsAndConditionsScreen() {
  const [expandedSections, setExpandedSections] =
    useState<string[]>(["01"]);

  const router = useRouter();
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
    router.push(route as any);
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <StatusBar barStyle="dark-content"  />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <LinearGradient
              colors={["#FFF4D9", "#FFFFFF"]}
              style={styles.heroIcon}
            >
              <ScrollText size={28} color={C.gold} strokeWidth={1.8} />
            </LinearGradient>

            <View style={styles.heroBadge}>
              <ShieldCheck size={14} color={C.green} />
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
        </View>

        {/* INTRODUCTION */}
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
          <Text style={[styles.bodyText, { marginTop: 12 }]}>
            {t.intro2}
          </Text>
        </View>

        {/* QUICK OVERVIEW */}
        <View style={styles.block}>
          <Text style={styles.eyebrow}>{t.glance}</Text>
          <Text style={styles.blockTitle}>{t.glanceTitle}</Text>

          <View style={styles.quickGrid}>
            {[
              { icon: CalendarCheck2, index: 0 },
              { icon: WalletCards, index: 1 },
              { icon: RefreshCcw, index: 2 },
              { icon: Users, index: 3 },
            ].map(({ icon, index }) => (
              <View key={index} style={styles.quickGridItem}>
                <InfoTile
                  icon={icon}
                  title={t.glanceTiles[index][0]}
                  subtitle={t.glanceTiles[index][1]}
                />
              </View>
            ))}
          </View>
        </View>

        {/* FULL TERMS */}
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
                expanded={expandedSections.includes(section.number)}
                onPress={() => toggleSection(section.number)}
              />
            ))}
          </View>
        </View>

        {/* LEGAL NOTE */}
        <LinearGradient
          colors={["#FFFFFF", "#FFF9EF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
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

            <BadgeCheck size={24} color={C.gold} />
          </View>

          <Text style={styles.bodyText}>{t.legal1}</Text>
          <Text style={[styles.bodyText, { marginTop: 10 }]}>
            {t.legal2}
          </Text>
        </LinearGradient>

        {/* GOVERNING LAW */}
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
            {sections[18]?.paragraphs?.[0]}
          </Text>
        </View>

        {/* SUPPORT */}
        <LinearGradient
          colors={["#FFFFFF", "#F7F9FC"]}
          style={styles.supportCard}
        >
          <View style={styles.supportIcon}>
            <Handshake size={25} color={C.gold} strokeWidth={1.8} />
          </View>

          <Text style={[styles.eyebrow, { marginTop: 18 }]}>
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
              <Mail size={16} color={C.navy} />
              <Text style={styles.emailButtonText}>
                {t.emailButton}
              </Text>
            </Pressable>

            <Pressable
              onPress={openPhone}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
            >
              <Phone size={16} color="#FFFFFF" />
              <Text style={styles.callButtonText}>
                {t.callButton}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.supportContact}>{EMAIL}</Text>
          <Text style={styles.supportContact}>{PHONE}</Text>
        </LinearGradient>

        {/* RELATED POLICIES */}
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

          {[
            { title: t.privacy, route: "/privacy-policy" },
            { title: t.refund, route: "/refund-policy" },
            { title: t.cancellation, route: "/cancellation-policy" },
          ].map((item) => (
            <Pressable
              key={item.route}
              onPress={() => navigateToPolicy(item.route)}
              style={({ pressed }) => [
                styles.policyLink,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.policyLinkText}>{item.title}</Text>
              <ArrowRight size={16} color={C.gold} />
            </Pressable>
          ))}
        </View>

        {/* BRAND FOOTER */}
        <View style={styles.brandCard}>
          <LinearGradient
            colors={["#FFF2D5", "#FFFFFF"]}
            style={styles.brandIcon}
          >
            <Globe2 size={23} color={C.gold} />
          </LinearGradient>

          <Text style={styles.brandName}>OurHub Services</Text>
          <Text style={styles.brandTagline}>{t.brandTagline}</Text>
          <View style={styles.brandDivider} />
          <Text style={styles.brandCaption}>{t.brandCaption}</Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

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
    paddingBottom: 30,
  },
  hero: {
    padding: 21,
    borderRadius: 27,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: "#18304D",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.055,
    shadowRadius: 18,
    elevation: 3,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
  },
  heroIcon: {
    width: 57,
    height: 57,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.goldBorder,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#D8EEE5",
    backgroundColor: "#F0FAF5",
  },
  heroBadgeText: {
    color: C.green,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  eyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  heroTitle: {
    marginTop: 11,
    color: C.navy,
    fontSize: 31,
    lineHeight: 40,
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
    marginTop: 23,
  },
  infoTile: {
    flex: 1,
    minWidth: 0,
    minHeight: 103,
    paddingHorizontal: 5,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "#FAFBFD",
  },
  infoTileIcon: {
    width: 37,
    height: 37,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#FFF5E2",
  },
  infoTileTitle: {
    marginTop: 9,
    color: C.navy,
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
    marginTop: 20,
    padding: 19,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.white,
    shadowColor: "#18304D",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.035,
    shadowRadius: 12,
    elevation: 2,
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
    backgroundColor: "#FFF5E3",
  },
  headingTextWrap: {
    flex: 1,
  },
  introTitle: {
    marginTop: 4,
    color: C.navy,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "800",
  },
  bodyText: {
    color: C.text,
    fontSize: 12,
    lineHeight: 22,
  },
  block: {
    marginTop: 29,
  },
  blockTitle: {
    marginTop: 7,
    color: C.navy,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.35,
  },
  sectionHint: {
    marginTop: 7,
    marginBottom: 16,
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
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.white,
    shadowColor: "#18304D",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 9,
    elevation: 1,
  },
  sectionCardActive: {
    borderColor: C.goldBorder,
    backgroundColor: "#FFFEFC",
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
    opacity: 0.72,
  },
  sectionIcon: {
    width: 43,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#F0E3CA",
    backgroundColor: "#FFF9EF",
  },
  sectionIconActive: {
    backgroundColor: "#FFF1D6",
    borderColor: "#E8D2A8",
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
    color: C.navy,
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "800",
  },
  chevronBox: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#F5F7FA",
  },
  chevronBoxActive: {
    backgroundColor: "#FFF2D9",
  },
  sectionContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 19,
    borderTopWidth: 1,
    borderTopColor: "#F0F1F3",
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
    color: C.text,
    fontSize: 12,
    lineHeight: 21,
  },
  callout: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.goldBorder,
    backgroundColor: C.softGold,
  },
  calloutHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  calloutTitle: {
    flex: 1,
    color: C.navy,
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
    color: C.navy,
    fontSize: 17,
    fontWeight: "900",
  },
  governingCard: {
    marginTop: 15,
    padding: 18,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.white,
  },
  supportCard: {
    marginTop: 27,
    padding: 21,
    alignItems: "flex-start",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
  },
  supportIcon: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "#FFF4DE",
  },
  supportTitle: {
    marginTop: 7,
    color: C.navy,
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
    borderColor: "#DDE4EC",
    backgroundColor: "#FFFFFF",
  },
  emailButtonText: {
    color: C.navy,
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
    backgroundColor: C.navy,
  },
  callButtonText: {
    color: "#FFFFFF",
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
    backgroundColor: C.white,
  },
  relatedTitle: {
    color: C.navy,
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
    borderColor: C.border,
    backgroundColor: "#FAFBFD",
  },
  policyLinkText: {
    color: C.navy,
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
    backgroundColor: C.white,
  },
  brandIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.goldBorder,
  },
  brandName: {
    marginTop: 13,
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
  },
  brandTagline: {
    marginTop: 6,
    color: C.gold,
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
