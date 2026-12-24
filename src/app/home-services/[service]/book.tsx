
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Linking,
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
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Brush,
  Hammer,
  Paintbrush,
  WashingMachine,
} from "lucide-react-native";
import { useLanguage } from "@/context/LanguageContext";

/* -------------------------------------------------------------------------- */
/* THEME */
/* -------------------------------------------------------------------------- */

const GOLD = "#D6A52A";
const GOLD_LIGHT = "#B88916";

const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const BORDER = "#E6EAF0";

const WHITE = "#172337";
const MUTED = "#718096";
const GREEN = "#20B86A";
const WHATSAPP = "#25D366";

const LOCAL_IMAGES = {
  electrician: require("../../../../assets/images/home-service/electrician.jpg"),
  plumbing: require("../../../../assets/images/home-service/plumbing.jpg"),
  acRepair: require("../../../../assets/images/home-service/ac.jpg"),
  cleaning: require("../../../../assets/images/home-service/cleaning.jpg"),
  carpenter: require("../../../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../../../assets/images/home-service/painting.jpg"),
  applianceRepair: require("../../../../assets/images/home-service/appliance.jpg"),
  sanitization: require("../../../../assets/images/home-service/sanitization.jpg"),
};

type ServiceOption = {
  id: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  price: number;
};

type ProblemOption = {
  en: string;
  hi: string;
};

type ServiceConfig = {
  slug: string;
  title: string;
  hindiTitle: string;
  description: string;
  descriptionHi: string;
  image: ImageSourcePropType;
  rating: string;
  reviews: string;
  response: string;
  responseHi: string;
  startingPrice: number;
  visitCharge: number;
  badge: string;
  badgeHi: string;
  icon: React.ReactNode;
  services: ServiceOption[];
  problems: ProblemOption[];
};

/* -------------------------------------------------------------------------- */
/* SERVICE DATA */
/* -------------------------------------------------------------------------- */

const SERVICE_DATA: Record<string, ServiceConfig> = {
  electrician: {
    slug: "electrician",
    title: "Electrician",
    hindiTitle: "इलेक्ट्रीशियन",
    description: "Professional electrician at your doorstep",
    descriptionHi: "आपके घर पर अनुभवी इलेक्ट्रीशियन",
    image: LOCAL_IMAGES.electrician,
    rating: "4.8",
    reviews: "2.4K+",
    response: "15–30 min",
    responseHi: "15–30 मिनट",
    startingPrice: 199,
    visitCharge: 150,
    badge: "VERIFIED ELECTRICIANS",
    badgeHi: "सत्यापित इलेक्ट्रीशियन",
    icon: <Zap size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "repair",
        title: "Electrical Repair",
        titleHi: "इलेक्ट्रिकल रिपेयर",
        subtitle: "Switch, socket, wiring & more",
        subtitleHi: "स्विच, सॉकेट, वायरिंग आदि",
        price: 199,
      },
      {
        id: "installation",
        title: "Installation",
        titleHi: "इंस्टॉलेशन",
        subtitle: "Fan, light, switch & appliances",
        subtitleHi: "पंखा, लाइट, स्विच और उपकरण",
        price: 249,
      },
      {
        id: "wiring",
        title: "Wiring & Rewiring",
        titleHi: "नई वायरिंग / रिपेयर",
        subtitle: "New wiring or replacement",
        subtitleHi: "नई वायरिंग या पुरानी बदलना",
        price: 499,
      },
      {
        id: "inspection",
        title: "Electrical Inspection",
        titleHi: "इलेक्ट्रिकल जांच",
        subtitle: "Find faults & safety issues",
        subtitleHi: "खराबी और सुरक्षा की जांच",
        price: 299,
      },
    ],
    problems: [
      { en: "Fan not working", hi: "पंखा काम नहीं कर रहा" },
      { en: "Light not working", hi: "लाइट काम नहीं कर रही" },
      { en: "Switch / socket issue", hi: "स्विच / सॉकेट की समस्या" },
      { en: "MCB / power issue", hi: "MCB / बिजली की समस्या" },
      { en: "Wiring problem", hi: "वायरिंग की समस्या" },
      { en: "New installation", hi: "नया इंस्टॉलेशन" },
      { en: "Short circuit", hi: "शॉर्ट सर्किट" },
      { en: "Other electrical issue", hi: "अन्य इलेक्ट्रिकल समस्या" },
    ],
  },

  plumber: {
    slug: "plumber",
    title: "Plumber",
    hindiTitle: "प्लंबर",
    description: "Trusted plumbing experts at your doorstep",
    descriptionHi: "आपके घर पर भरोसेमंद प्लंबर",
    image: LOCAL_IMAGES.plumbing,
    rating: "4.8",
    reviews: "1.8K+",
    response: "20–35 min",
    responseHi: "20–35 मिनट",
    startingPrice: 199,
    visitCharge: 150,
    badge: "VERIFIED PLUMBERS",
    badgeHi: "सत्यापित प्लंबर",
    icon: <Droplets size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "repair",
        title: "Plumbing Repair",
        titleHi: "प्लंबिंग रिपेयर",
        subtitle: "Leakage, tap, pipe & more",
        subtitleHi: "लीकेज, नल, पाइप आदि",
        price: 199,
      },
      {
        id: "installation",
        title: "Installation",
        titleHi: "फिटिंग / इंस्टॉलेशन",
        subtitle: "Tap, sink, shower & fittings",
        subtitleHi: "नल, सिंक, शॉवर और फिटिंग",
        price: 249,
      },
      {
        id: "pipe",
        title: "Pipe Work",
        titleHi: "पाइप का काम",
        subtitle: "Pipe replacement & fitting",
        subtitleHi: "पाइप बदलना और फिटिंग",
        price: 399,
      },
      {
        id: "inspection",
        title: "Leakage Inspection",
        titleHi: "लीकेज की जांच",
        subtitle: "Find hidden leakage problems",
        subtitleHi: "छिपे हुए लीकेज की जांच",
        price: 199,
      },
    ],
    problems: [
      { en: "Tap leakage", hi: "नल से पानी टपकना" },
      { en: "Pipe leakage", hi: "पाइप में लीकेज" },
      { en: "Water blockage", hi: "पानी की रुकावट" },
      { en: "Wash basin issue", hi: "वॉश बेसिन की समस्या" },
      { en: "Toilet / flush issue", hi: "टॉयलेट / फ्लश की समस्या" },
      { en: "Shower issue", hi: "शॉवर की समस्या" },
      { en: "New fitting", hi: "नई फिटिंग" },
      { en: "Other plumbing issue", hi: "अन्य प्लंबिंग समस्या" },
    ],
  },

  "ac-repair": {
    slug: "ac-repair",
    title: "AC Repair",
    hindiTitle: "एसी रिपेयर",
    description: "Expert AC service and repair at home",
    descriptionHi: "घर पर विशेषज्ञ एसी सर्विस और रिपेयर",
    image: LOCAL_IMAGES.acRepair,
    rating: "4.8",
    reviews: "3.1K+",
    response: "20–40 min",
    responseHi: "20–40 मिनट",
    startingPrice: 299,
    visitCharge: 450,
    badge: "AC EXPERTS",
    badgeHi: "एसी विशेषज्ञ",
    icon: <Wind size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "repair",
        title: "AC Repair",
        titleHi: "एसी रिपेयर",
        subtitle: "Cooling, noise & technical issues",
        subtitleHi: "कूलिंग, आवाज और तकनीकी समस्या",
        price: 299,
      },
      {
        id: "service",
        title: "AC Service",
        titleHi: "एसी सर्विस",
        subtitle: "Complete AC cleaning & service",
        subtitleHi: "एसी की पूरी सफाई और सर्विस",
        price: 399,
      },
      {
        id: "installation",
        title: "AC Installation",
        titleHi: "एसी इंस्टॉलेशन",
        subtitle: "New AC installation",
        subtitleHi: "नया एसी लगवाएं",
        price: 799,
      },
      {
        id: "gas",
        title: "Gas Check",
        titleHi: "गैस चेक",
        subtitle: "Gas pressure & leakage check",
        subtitleHi: "गैस प्रेशर और लीकेज की जांच",
        price: 299,
      },
    ],
    problems: [
      { en: "AC not cooling", hi: "एसी ठंडा नहीं कर रहा" },
      { en: "Water leakage", hi: "पानी का लीकेज" },
      { en: "AC making noise", hi: "एसी से आवाज आना" },
      { en: "AC not starting", hi: "एसी चालू नहीं हो रहा" },
      { en: "Bad smell", hi: "खराब गंध आना" },
      { en: "Gas / cooling issue", hi: "गैस / कूलिंग की समस्या" },
      { en: "New installation", hi: "नया इंस्टॉलेशन" },
      { en: "Other AC issue", hi: "अन्य एसी समस्या" },
    ],
  },

  cleaning: {
    slug: "cleaning",
    title: "Home Cleaning",
    hindiTitle: "होम क्लीनिंग",
    description: "Professional home cleaning service",
    descriptionHi: "प्रोफेशनल होम क्लीनिंग सर्विस",
    image: LOCAL_IMAGES.cleaning,
    rating: "4.9",
    reviews: "2.7K+",
    response: "30–60 min",
    responseHi: "30–60 मिनट",
    startingPrice: 399,
    visitCharge: 0,
    badge: "CLEANING EXPERTS",
    badgeHi: "क्लीनिंग विशेषज्ञ",
    icon: <Brush size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "home",
        title: "Home Cleaning",
        titleHi: "घर की सफाई",
        subtitle: "Complete home cleaning",
        subtitleHi: "पूरे घर की सफाई",
        price: 399,
      },
      {
        id: "deep",
        title: "Deep Cleaning",
        titleHi: "डीप क्लीनिंग",
        subtitle: "Detailed deep cleaning",
        subtitleHi: "गहराई से सफाई",
        price: 799,
      },
      {
        id: "kitchen",
        title: "Kitchen Cleaning",
        titleHi: "किचन क्लीनिंग",
        subtitle: "Kitchen deep cleaning",
        subtitleHi: "रसोई की गहरी सफाई",
        price: 499,
      },
      {
        id: "bathroom",
        title: "Bathroom Cleaning",
        titleHi: "बाथरूम क्लीनिंग",
        subtitle: "Bathroom deep cleaning",
        subtitleHi: "बाथरूम की गहरी सफाई",
        price: 299,
      },
    ],
    problems: [
      { en: "Full home cleaning", hi: "पूरे घर की सफाई" },
      { en: "Deep cleaning", hi: "डीप क्लीनिंग" },
      { en: "Kitchen cleaning", hi: "किचन की सफाई" },
      { en: "Bathroom cleaning", hi: "बाथरूम की सफाई" },
      { en: "Sofa cleaning", hi: "सोफा क्लीनिंग" },
      { en: "Floor cleaning", hi: "फर्श की सफाई" },
      { en: "Move-in cleaning", hi: "नए घर की सफाई" },
      { en: "Other cleaning", hi: "अन्य सफाई" },
    ],
  },

  carpenter: {
    slug: "carpenter",
    title: "Carpenter",
    hindiTitle: "बढ़ई",
    description: "Skilled carpenter for your home",
    descriptionHi: "आपके घर के लिए कुशल बढ़ई",
    image: LOCAL_IMAGES.carpenter,
    rating: "4.8",
    reviews: "1.2K+",
    response: "30–60 min",
    responseHi: "30–60 मिनट",
    startingPrice: 249,
    visitCharge: 200,
    badge: "SKILLED CARPENTERS",
    badgeHi: "कुशल बढ़ई",
    icon: <Hammer size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "repair",
        title: "Furniture Repair",
        titleHi: "फर्नीचर रिपेयर",
        subtitle: "Repair existing furniture",
        subtitleHi: "पुराने फर्नीचर की मरम्मत",
        price: 249,
      },
      {
        id: "installation",
        title: "Furniture Installation",
        titleHi: "फर्नीचर इंस्टॉलेशन",
        subtitle: "Assembly & installation",
        subtitleHi: "फर्नीचर जोड़ना और लगाना",
        price: 299,
      },
      {
        id: "door",
        title: "Door Repair",
        titleHi: "दरवाजे की मरम्मत",
        subtitle: "Door lock, hinge & alignment",
        subtitleHi: "लॉक, कब्जे और फिटिंग",
        price: 249,
      },
      {
        id: "custom",
        title: "Custom Work",
        titleHi: "कस्टम काम",
        subtitle: "Custom furniture work",
        subtitleHi: "कस्टम फर्नीचर का काम",
        price: 499,
      },
    ],
    problems: [
      { en: "Furniture repair", hi: "फर्नीचर की मरम्मत" },
      { en: "Door issue", hi: "दरवाजे की समस्या" },
      { en: "Drawer issue", hi: "दराज की समस्या" },
      { en: "Bed / sofa repair", hi: "बेड / सोफा रिपेयर" },
      { en: "Cupboard issue", hi: "अलमारी की समस्या" },
      { en: "Furniture assembly", hi: "फर्नीचर जोड़ना" },
      { en: "New furniture work", hi: "नया फर्नीचर बनवाना" },
      { en: "Other carpentry", hi: "अन्य बढ़ई का काम" },
    ],
  },

  painting: {
    slug: "painting",
    title: "Painting",
    hindiTitle: "पेंटिंग",
    description: "Professional painting services",
    descriptionHi: "प्रोफेशनल पेंटिंग सर्विस",
    image: LOCAL_IMAGES.painting,
    rating: "4.8",
    reviews: "1.5K+",
    response: "Same day",
    responseHi: "उसी दिन",
    startingPrice: 499,
    visitCharge: 200,
    badge: "PAINTING EXPERTS",
    badgeHi: "पेंटिंग विशेषज्ञ",
    icon: <Paintbrush size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "room",
        title: "Room Painting",
        titleHi: "कमरे की पेंटिंग",
        subtitle: "Single room painting",
        subtitleHi: "एक कमरे की पेंटिंग",
        price: 499,
      },
      {
        id: "home",
        title: "Full Home Painting",
        titleHi: "पूरे घर की पेंटिंग",
        subtitle: "Complete home painting",
        subtitleHi: "पूरे घर की पेंटिंग",
        price: 1499,
      },
      {
        id: "touchup",
        title: "Paint Touch-up",
        titleHi: "पेंट टच-अप",
        subtitle: "Small repair & touch-up",
        subtitleHi: "छोटी मरम्मत और टच-अप",
        price: 299,
      },
      {
        id: "consultation",
        title: "Painting Consultation",
        titleHi: "पेंटिंग सलाह",
        subtitle: "Color & paint consultation",
        subtitleHi: "रंग और पेंट की सलाह",
        price: 199,
      },
    ],
    problems: [
      { en: "Room painting", hi: "कमरे की पेंटिंग" },
      { en: "Full home painting", hi: "पूरे घर की पेंटिंग" },
      { en: "Wall repainting", hi: "दीवारों को दोबारा पेंट करना" },
      { en: "Paint touch-up", hi: "पेंट टच-अप" },
      { en: "Water damage painting", hi: "सीलन वाली दीवार की पेंटिंग" },
      { en: "Exterior painting", hi: "बाहरी पेंटिंग" },
      { en: "Color consultation", hi: "रंग चुनने की सलाह" },
      { en: "Other painting work", hi: "अन्य पेंटिंग कार्य" },
    ],
  },

  "appliance-repair": {
    slug: "appliance-repair",
    title: "Appliance Repair",
    hindiTitle: "अप्लायंस रिपेयर",
    description: "Expert repair for home appliances",
    descriptionHi: "घरेलू उपकरणों की विशेषज्ञ मरम्मत",
    image: LOCAL_IMAGES.applianceRepair,
    rating: "4.7",
    reviews: "1.4K+",
    response: "30–60 min",
    responseHi: "30–60 मिनट",
    startingPrice: 249,
    visitCharge: 250,
    badge: "APPLIANCE EXPERTS",
    badgeHi: "उपकरण रिपेयर विशेषज्ञ",
    icon: <WashingMachine size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "washing",
        title: "Washing Machine",
        titleHi: "वॉशिंग मशीन",
        subtitle: "Repair & service",
        subtitleHi: "रिपेयर और सर्विस",
        price: 249,
      },
      {
        id: "refrigerator",
        title: "Refrigerator",
        titleHi: "रेफ्रिजरेटर",
        subtitle: "Repair & service",
        subtitleHi: "रिपेयर और सर्विस",
        price: 299,
      },
      {
        id: "microwave",
        title: "Microwave",
        titleHi: "माइक्रोवेव",
        subtitle: "Repair & service",
        subtitleHi: "रिपेयर और सर्विस",
        price: 249,
      },
      {
        id: "other",
        title: "Other Appliance",
        titleHi: "अन्य उपकरण",
        subtitle: "Other home appliances",
        subtitleHi: "अन्य घरेलू उपकरण",
        price: 249,
      },
    ],
    problems: [
      { en: "Washing machine issue", hi: "वॉशिंग मशीन की समस्या" },
      { en: "Refrigerator issue", hi: "फ्रिज की समस्या" },
      { en: "Microwave issue", hi: "माइक्रोवेव की समस्या" },
      { en: "Water purifier issue", hi: "वॉटर प्यूरीफायर की समस्या" },
      { en: "Geyser issue", hi: "गीजर की समस्या" },
      { en: "Appliance not working", hi: "उपकरण काम नहीं कर रहा" },
      { en: "Installation", hi: "इंस्टॉलेशन" },
      { en: "Other appliance issue", hi: "अन्य उपकरण की समस्या" },
    ],
  },

  sanitization: {
    slug: "sanitization",
    title: "Sanitization",
    hindiTitle: "सैनिटाइजेशन",
    description: "Professional home sanitization",
    descriptionHi: "प्रोफेशनल होम सैनिटाइजेशन",
    image: LOCAL_IMAGES.sanitization,
    rating: "4.8",
    reviews: "900+",
    response: "30–60 min",
    responseHi: "30–60 मिनट",
    startingPrice: 499,
    visitCharge: 250,
    badge: "SANITIZATION EXPERTS",
    badgeHi: "सैनिटाइजेशन विशेषज्ञ",
    icon: <Sparkles size={21} color={GOLD_LIGHT} />,
    services: [
      {
        id: "home",
        title: "Home Sanitization",
        titleHi: "घर का सैनिटाइजेशन",
        subtitle: "Complete home sanitization",
        subtitleHi: "पूरे घर का सैनिटाइजेशन",
        price: 499,
      },
      {
        id: "office",
        title: "Office Sanitization",
        titleHi: "ऑफिस सैनिटाइजेशन",
        subtitle: "Office & workspace",
        subtitleHi: "ऑफिस और कार्यस्थल",
        price: 799,
      },
      {
        id: "deep",
        title: "Deep Sanitization",
        titleHi: "डीप सैनिटाइजेशन",
        subtitle: "Detailed sanitization",
        subtitleHi: "गहराई से सैनिटाइजेशन",
        price: 999,
      },
      {
        id: "custom",
        title: "Custom Sanitization",
        titleHi: "कस्टम सैनिटाइजेशन",
        subtitle: "Based on your requirement",
        subtitleHi: "आपकी जरूरत के अनुसार",
        price: 599,
      },
    ],
    problems: [
      { en: "Home sanitization", hi: "घर का सैनिटाइजेशन" },
      { en: "Office sanitization", hi: "ऑफिस सैनिटाइजेशन" },
      { en: "Deep sanitization", hi: "डीप सैनिटाइजेशन" },
      { en: "Post-event cleaning", hi: "कार्यक्रम के बाद सफाई" },
      { en: "Move-in sanitization", hi: "नए घर का सैनिटाइजेशन" },
      { en: "Regular sanitization", hi: "नियमित सैनिटाइजेशन" },
      { en: "Commercial sanitization", hi: "व्यावसायिक सैनिटाइजेशन" },
      { en: "Other requirement", hi: "अन्य जरूरत" },
    ],
  },
};

const DEFAULT_SERVICE: ServiceConfig = {
  slug: "home-service",
  title: "Home Service",
  hindiTitle: "होम सर्विस",
  description: "Professional service at your doorstep",
  descriptionHi: "आपके घर पर प्रोफेशनल सर्विस",
  image: LOCAL_IMAGES.electrician,
  rating: "4.8",
  reviews: "1K+",
  response: "30–60 min",
  responseHi: "30–60 मिनट",
  startingPrice: 249,
  visitCharge: 250,
  badge: "VERIFIED PROFESSIONALS",
  badgeHi: "सत्यापित प्रोफेशनल",
  icon: <Wrench size={21} color={GOLD_LIGHT} />,
  services: [
    {
      id: "service",
      title: "Professional Service",
      titleHi: "प्रोफेशनल सर्विस",
      subtitle: "Expert service at your doorstep",
      subtitleHi: "आपके घर पर विशेषज्ञ सेवा",
      price: 249,
    },
    {
      id: "repair",
      title: "Repair Service",
      titleHi: "रिपेयर सर्विस",
      subtitle: "Quick repair by professionals",
      subtitleHi: "प्रोफेशनल द्वारा तुरंत रिपेयर",
      price: 299,
    },
  ],
  problems: [
    { en: "Service required", hi: "सर्विस चाहिए" },
    { en: "Repair required", hi: "रिपेयर चाहिए" },
    { en: "Installation", hi: "इंस्टॉलेशन" },
    { en: "Maintenance", hi: "मेंटेनेंस" },
    { en: "Inspection", hi: "जांच" },
    { en: "Urgent issue", hi: "तत्काल समस्या" },
    { en: "Regular service", hi: "नियमित सर्विस" },
    { en: "Other requirement", hi: "अन्य जरूरत" },
  ],
};

const TIME_SLOTS = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
  "6:00 PM - 8:00 PM",
];

/* -------------------------------------------------------------------------- */
/* HELPERS */
/* -------------------------------------------------------------------------- */

function getDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getNextDates(isHindi: boolean) {
  const today = new Date();

  return Array.from({ length: 5 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    return {
      key: getDateKey(date),
      day:
        index === 0
          ? isHindi
            ? "आज"
            : "Today"
          : index === 1
            ? isHindi
              ? "कल"
              : "Tomorrow"
            : date.toLocaleDateString(isHindi ? "hi-IN" : "en-IN", {
                weekday: "short",
              }),
      date: date.getDate().toString(),
      month: date.toLocaleDateString(isHindi ? "hi-IN" : "en-IN", {
        month: "short",
      }),
      full: date.toLocaleDateString(isHindi ? "hi-IN" : "en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };
  });
}

function formatSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/* -------------------------------------------------------------------------- */
/* SCREEN */
/* -------------------------------------------------------------------------- */

export default function DynamicHomeServiceBooking() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = (en: string, hi: string) => (isHindi ? hi : en);

  const params = useLocalSearchParams<{
    service?: string | string[];
  }>();

  const serviceSlug = Array.isArray(params.service)
    ? params.service[0]
    : params.service;

  const service = useMemo(() => {
    if (!serviceSlug) return DEFAULT_SERVICE;

    const slug = serviceSlug.toLowerCase();

    return (
      SERVICE_DATA[slug] ?? {
        ...DEFAULT_SERVICE,
        slug,
        title: formatSlug(slug),
        hindiTitle: formatSlug(slug),
      }
    );
  }, [serviceSlug]);

  const dates = useMemo(() => getNextDates(isHindi), [isHindi]);

  const [selectedService, setSelectedService] = useState(
    service.services[0]?.id ?? ""
  );

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedProblem, setSelectedProblem] =
    useState<ProblemOption | null>(null);

  const [selectedDate, setSelectedDate] = useState(
    getDateKey(new Date())
  );

  const [selectedTime, setSelectedTime] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isOpeningWhatsApp, setIsOpeningWhatsApp] = useState(false);

  useEffect(() => {
    setSelectedService(service.services[0]?.id ?? "");
    setSelectedProblem(null);
  }, [service]);

  const selectedServiceData =
    service.services.find((item) => item.id === selectedService) ??
    service.services[0];

  const servicePrice =
    selectedServiceData?.price ?? service.startingPrice;

  const estimatedTotal = servicePrice + service.visitCharge;

  const selectedDateInfo = dates.find(
    (item) => item.key === selectedDate
  );

  const displayTitle = isHindi
    ? service.hindiTitle
    : service.title;

  const displayServiceName = selectedServiceData
    ? isHindi
      ? selectedServiceData.titleHi
      : selectedServiceData.title
    : displayTitle;

  /* ------------------------------------------------------------------------ */
  /* WHATSAPP BOOKING */
  /* ------------------------------------------------------------------------ */

  const handleBooking = async () => {
    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName || trimmedName.length < 2) {
      Alert.alert(
        t("Customer Name Required", "ग्राहक का नाम जरूरी है"),
        t(
          "Please enter the customer's full name.",
          "कृपया ग्राहक का पूरा नाम दर्ज करें।"
        )
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      Alert.alert(
        t("Invalid Mobile Number", "गलत मोबाइल नंबर"),
        t(
          "Please enter a valid 10-digit Indian mobile number.",
          "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर दर्ज करें।"
        )
      );
      return;
    }

    if (!selectedProblem) {
      Alert.alert(
        t("Select Problem", "समस्या चुनें"),
        t(
          "Please select your service problem first.",
          "कृपया पहले अपनी समस्या चुनें।"
        )
      );
      return;
    }

    if (!selectedDate) {
      Alert.alert(
        t("Select Date", "तारीख चुनें"),
        t(
          "Please select your preferred service date.",
          "कृपया अपनी पसंदीदा सर्विस तारीख चुनें।"
        )
      );
      return;
    }

    if (!selectedTime) {
      Alert.alert(
        t("Select Time", "समय चुनें"),
        t(
          "Please select your preferred time slot.",
          "कृपया अपना पसंदीदा समय चुनें।"
        )
      );
      return;
    }

    if (trimmedAddress.length < 6) {
      Alert.alert(
        t("Add Complete Address", "पूरा पता दर्ज करें"),
        t(
          "Please enter your house number, street, area and city.",
          "कृपया मकान नंबर, गली, क्षेत्र और शहर सहित पूरा पता दर्ज करें।"
        )
      );
      return;
    }

    if (isOpeningWhatsApp) return;

    const whatsappNumber = "918878632431";
    const problemText = isHindi
      ? selectedProblem.hi
      : selectedProblem.en;

    const message = isHindi
      ? [
          "🙏 *OURHUB SERVICES — बुकिंग अनुरोध*",
          "━━━━━━━━━━━━━━━━━━━━",
          "",
          "👤 *ग्राहक की जानकारी*",
          `ग्राहक का नाम: ${trimmedName}`,
          `मोबाइल नंबर: +91 ${trimmedPhone}`,
          "",
          "🛠️ *सर्विस की जानकारी*",
          `मुख्य सर्विस: ${displayTitle}`,
          `चुनी गई सर्विस: ${displayServiceName}`,
          `समस्या / जरूरत: ${problemText}`,
          "",
          "📅 *बुकिंग का समय*",
          `तारीख: ${selectedDateInfo?.full ?? selectedDate}`,
          `समय: ${selectedTime}`,
          "",
          "📍 *सर्विस का पता*",
          trimmedAddress,
          "",
          "📝 *अतिरिक्त जानकारी*",
          notes.trim() || "कोई अतिरिक्त जानकारी नहीं",
          "",
          "💰 *कीमत का अनुमान*",
          `सर्विस शुल्क (शुरुआती): ₹${servicePrice}`,
          `विज़िट शुल्क: ₹${service.visitCharge}`,
          `अनुमानित कुल: ₹${estimatedTotal}`,
          "",
          "━━━━━━━━━━━━━━━━━━━━",
          "कृपया बुकिंग, उपलब्धता और अंतिम कीमत की पुष्टि करें।",
          "",
          "धन्यवाद!",
          "*OurHub Services — All Services, One Hub*",
        ].join("\n")
      : [
          "🙏 *OURHUB SERVICES — BOOKING REQUEST*",
          "━━━━━━━━━━━━━━━━━━━━",
          "",
          "👤 *CUSTOMER DETAILS*",
          `Customer Name: ${trimmedName}`,
          `Customer Mobile: +91 ${trimmedPhone}`,
          "",
          "🛠️ *SERVICE DETAILS*",
          `Main Service: ${displayTitle}`,
          `Selected Service: ${displayServiceName}`,
          `Problem / Requirement: ${problemText}`,
          "",
          "📅 *BOOKING SCHEDULE*",
          `Preferred Date: ${selectedDateInfo?.full ?? selectedDate}`,
          `Preferred Time: ${selectedTime}`,
          "",
          "📍 *SERVICE ADDRESS*",
          trimmedAddress,
          "",
          "📝 *ADDITIONAL DETAILS*",
          notes.trim() || "Not provided",
          "",
          "💰 *PRICE ESTIMATE*",
          `Service charge (starting): ₹${servicePrice}`,
          `Visit charge: ₹${service.visitCharge}`,
          `Estimated starting total: ₹${estimatedTotal}`,
          "",
          "━━━━━━━━━━━━━━━━━━━━",
          "Please confirm the booking, availability and final charges.",
          "",
          "Thank you!",
          "*OurHub Services — All Services, One Hub*",
        ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    try {
      setIsOpeningWhatsApp(true);
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert(
        t("WhatsApp could not open", "WhatsApp नहीं खुल पाया"),
        t(
          "Please check your internet connection and try again.",
          "कृपया इंटरनेट कनेक्शन जांचें और दोबारा कोशिश करें।"
        )
      );
    } finally {
      setIsOpeningWhatsApp(false);
    }
  };

  const openSupport = () => {
    Alert.alert(
      t("OurHub Support", "OurHub सहायता"),
      t(
        "Need help with your booking? Contact our support team on WhatsApp.",
        "बुकिंग में सहायता चाहिए? WhatsApp पर हमारी सपोर्ट टीम से संपर्क करें।"
      ),
      [
        {
          text: t("Cancel", "रद्द करें"),
          style: "cancel",
        },
        {
          text: t("Open WhatsApp", "WhatsApp खोलें"),
          onPress: () =>
            Linking.openURL(
              "https://wa.me/918878632431?text=" +
                encodeURIComponent(
                  t(
                    "Hello OurHub, I need help with a booking.",
                    "नमस्ते OurHub, मुझे बुकिंग में सहायता चाहिए।"
                  )
                )
            ).catch(() =>
              Alert.alert(
                t("Error", "त्रुटि"),
                t(
                  "Unable to open WhatsApp.",
                  "WhatsApp नहीं खुल पाया।"
                )
              )
            ),
        },
      ]
    );
  };

  /* ------------------------------------------------------------------------ */
  /* UI */
  /* ------------------------------------------------------------------------ */

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar
  barStyle="dark-content"
/>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("Go back", "वापस जाएं")}
            style={styles.iconButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={21} color={WHITE} />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {t(
                `Book ${service.title}`,
                `${service.hindiTitle} बुक करें`
              )}
            </Text>

            <View style={styles.headerOnline}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>
                {t(
                  "Booking request available",
                  "बुकिंग अनुरोध उपलब्ध है"
                )}
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t(
              "Contact support",
              "सपोर्ट से संपर्क करें"
            )}
            style={styles.iconButton}
            onPress={openSupport}
          >
            <MessageCircle size={20} color={GOLD_LIGHT} />
          </Pressable>
        </View>

        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HERO */}

          <View style={styles.heroCard}>
            <Image
              source={service.image}
              style={styles.heroImage}
              resizeMode="cover"
            />

            <LinearGradient
              colors={[
                "rgba(3,8,18,0.02)",
                "rgba(3,8,18,0.20)",
                "rgba(3,8,18,0.96)",
              ]}
              locations={[0, 0.4, 1]}
              style={styles.heroOverlay}
            />

            <View style={styles.heroBadge}>
              <View style={styles.heroBadgeIcon}>
                {service.icon}
              </View>

              <Text style={styles.heroBadgeText}>
                {isHindi ? service.badgeHi : service.badge}
              </Text>
            </View>

            <View style={styles.heroContent}>
              <View style={styles.heroTitleRow}>
                <View style={styles.heroTitleContainer}>
                  <Text style={styles.heroTitle}>
                    {isHindi
                      ? `${service.hindiTitle} सर्विस`
                      : `${service.title} Service`}
                  </Text>

                  <Text style={styles.heroDescription}>
                    {isHindi
                      ? service.descriptionHi
                      : service.description}
                  </Text>

                  <View style={styles.verifiedRow}>
                    <BadgeCheck size={15} color={GOLD_LIGHT} />
                    <Text style={styles.verifiedText}>
                      {t(
                        "Verified professionals",
                        "सत्यापित प्रोफेशनल"
                      )}
                    </Text>
                  </View>
                </View>

                <View style={styles.ratingBox}>
                  <Star
                    size={13}
                    color={GOLD_LIGHT}
                    fill={GOLD_LIGHT}
                  />
                  <Text style={styles.ratingText}>
                    {service.rating}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* QUICK INFO */}

          <View style={styles.quickInfo}>
            <QuickInfo
              icon={<Star size={15} color={GOLD_LIGHT} />}
              value={service.rating}
              label={t(
                `${service.reviews} reviews`,
                `${service.reviews} रिव्यू`
              )}
            />

            <View style={styles.quickDivider} />

            <QuickInfo
              icon={<Clock3 size={15} color="#2788D8" />}
              value={isHindi ? service.responseHi : service.response}
              label={t("Response time", "जवाब का समय")}
            />

            <View style={styles.quickDivider} />

            <QuickInfo
              icon={<ShieldCheck size={15} color={GREEN} />}
              value={t("Verified", "सत्यापित")}
              label={t("Professionals", "प्रोफेशनल")}
            />
          </View>

          {/* SERVICE OPTIONS */}

          <SectionHeader
            number="01"
            title={t(
              `Choose ${service.title} service`,
              `${service.hindiTitle} सेवा चुनें`
            )}
            subtitle={t(
              "Select the service you need",
              "अपनी जरूरत के अनुसार सेवा चुनें"
            )}
          />

          <View style={styles.serviceGrid}>
            {service.services.map((item) => {
              const active = selectedService === item.id;

              return (
                <Pressable
                  key={item.id}
                  onPress={() => setSelectedService(item.id)}
                  style={[
                    styles.serviceCard,
                    active && styles.serviceCardActive,
                  ]}
                >
                  <View
                    style={[
                      styles.serviceIcon,
                      active && styles.serviceIconActive,
                    ]}
                  >
                    {service.icon}
                  </View>

                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle}>
                      {isHindi ? item.titleHi : item.title}
                    </Text>

                    <Text
                      style={styles.serviceSubtitle}
                      numberOfLines={2}
                    >
                      {isHindi
                        ? item.subtitleHi
                        : item.subtitle}
                    </Text>

                    <Text style={styles.servicePrice}>
                      {t("Starting", "शुरुआती")} ₹{item.price}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.radio,
                      active && styles.radioActive,
                    ]}
                  >
                    {active && <View style={styles.radioInner} />}
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* PROBLEM */}

          <SectionHeader
            number="02"
            title={t(
              "What do you need help with?",
              "आपको किस समस्या में सहायता चाहिए?"
            )}
            subtitle={t(
              "Choose the closest matching problem",
              "अपनी समस्या चुनें"
            )}
          />

          <View style={styles.problemWrap}>
            {service.problems.map((problem) => {
              const active = selectedProblem?.en === problem.en;

              return (
                <Pressable
                  key={problem.en}
                  onPress={() => setSelectedProblem(problem)}
                  style={[
                    styles.problemChip,
                    active && styles.problemChipActive,
                  ]}
                >
                  {active && (
                    <Check size={13} color="#392B09" />
                  )}

                  <Text
                    style={[
                      styles.problemText,
                      active && styles.problemTextActive,
                    ]}
                  >
                    {isHindi ? problem.hi : problem.en}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* DATE */}

          <SectionHeader
            number="03"
            title={t("Choose date", "तारीख चुनें")}
            subtitle={t(
              "Select your preferred service date",
              "अपनी पसंदीदा सर्विस तारीख चुनें"
            )}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dateScroll}
          >
            {dates.map((item) => {
              const active = selectedDate === item.key;

              return (
                <Pressable
                  key={item.key}
                  onPress={() => setSelectedDate(item.key)}
                  style={[
                    styles.dateCard,
                    active && styles.dateCardActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.dateDay,
                      active && styles.dateDayActive,
                    ]}
                  >
                    {item.day}
                  </Text>

                  <Text
                    style={[
                      styles.dateNumber,
                      active && styles.dateNumberActive,
                    ]}
                  >
                    {item.date}
                  </Text>

                  <Text
                    style={[
                      styles.dateMonth,
                      active && styles.dateMonthActive,
                    ]}
                  >
                    {item.month}
                  </Text>

                  {active && (
                    <View style={styles.dateCheck}>
                      <Check size={10} color="#392B09" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>

          {/* TIME */}

          <SectionHeader
            number="04"
            title={t("Choose time slot", "समय चुनें")}
            subtitle={t(
              "When should the professional visit?",
              "प्रोफेशनल किस समय आएं?"
            )}
          />

          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((time) => {
              const active = selectedTime === time;

              return (
                <Pressable
                  key={time}
                  onPress={() => setSelectedTime(time)}
                  style={[
                    styles.timeCard,
                    active && styles.timeCardActive,
                  ]}
                >
                  <Clock3
                    size={16}
                    color={active ? "#392B09" : MUTED}
                  />

                  <Text
                    style={[
                      styles.timeText,
                      active && styles.timeTextActive,
                    ]}
                  >
                    {time}
                  </Text>

                  {active && (
                    <Check size={16} color="#392B09" />
                  )}
                </Pressable>
              );
            })}
          </View>

          {/* CUSTOMER DETAILS */}

          <SectionHeader
            number="05"
            title={t("Your details", "आपकी जानकारी")}
            subtitle={t(
              "Share your name and mobile number",
              "अपना नाम और मोबाइल नंबर दर्ज करें"
            )}
          />

          <View style={styles.locationCard}>
            <View style={styles.locationContent}>
              <Text style={styles.locationLabel}>
                {t("Customer Name *", "ग्राहक का नाम *")}
              </Text>

              <TextInput
                value={customerName}
                onChangeText={setCustomerName}
                placeholder={t(
                  "Enter customer full name",
                  "ग्राहक का पूरा नाम दर्ज करें"
                )}
                placeholderTextColor="#9AA6B5"
                autoCapitalize="words"
                style={styles.customerInput}
              />

              <View style={styles.inputDivider} />

              <Text
                style={[
                  styles.locationLabel,
                  { marginTop: 12 },
                ]}
              >
                {t(
                  "Customer Mobile Number *",
                  "ग्राहक का मोबाइल नंबर *"
                )}
              </Text>

              <View style={styles.phoneInputRow}>
                <Text style={styles.countryCode}>+91</Text>

                <TextInput
                  value={customerPhone}
                  onChangeText={(value) =>
                    setCustomerPhone(
                      value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  placeholder={t(
                    "Enter 10-digit mobile number",
                    "10 अंकों का मोबाइल नंबर दर्ज करें"
                  )}
                  placeholderTextColor="#9AA6B5"
                  keyboardType="phone-pad"
                  maxLength={10}
                  style={styles.phoneInput}
                />
              </View>

              <Text style={styles.notesHint}>
                {t(
                  "Name and mobile number are mandatory for booking.",
                  "बुकिंग के लिए नाम और मोबाइल नंबर जरूरी हैं।"
                )}
              </Text>
            </View>
          </View>

          {/* ADDRESS */}

          <SectionHeader
            number="06"
            title={t("Service location", "सेवा का पता")}
            subtitle={t(
              "Enter the complete address for your visit",
              "अपना पूरा पता दर्ज करें"
            )}
          />

          <View style={styles.locationCard}>
            <View style={styles.locationIcon}>
              <MapPin size={20} color={GOLD_LIGHT} />
            </View>

            <View style={styles.locationContent}>
              <Text style={styles.locationLabel}>
                {t("Your address", "आपका पता")}
              </Text>

              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder={t(
                  "House no., street, area, city",
                  "मकान नंबर, गली, क्षेत्र और शहर"
                )}
                placeholderTextColor="#9AA6B5"
                multiline
                textAlignVertical="top"
                style={styles.addressInput}
              />

              <Pressable
                onPress={() =>
                  setAddress("Ujjain, Madhya Pradesh")
                }
                style={styles.currentLocationButton}
              >
                <Navigation size={14} color={GOLD_LIGHT} />

                <Text style={styles.currentLocationText}>
                  {t(
                    "Use Ujjain as address",
                    "उज्जैन को पता चुनें"
                  )}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* NOTES */}

          <SectionHeader
            number="07"
            title={t("Additional details", "अतिरिक्त जानकारी")}
            subtitle={t(
              "Optional — add more information",
              "वैकल्पिक — अतिरिक्त जानकारी दें"
            )}
          />

          <View style={styles.notesCard}>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder={t(
                `Describe your ${service.title.toLowerCase()} requirement...`,
                `${service.hindiTitle} से जुड़ी अपनी जरूरत बताएं...`
              )}
              placeholderTextColor="#9AA6B5"
              multiline
              textAlignVertical="top"
              style={styles.notesInput}
            />

            <Text style={styles.notesHint}>
              {t(
                "These details will also be included in your WhatsApp request.",
                "यह जानकारी आपके WhatsApp बुकिंग अनुरोध में भी शामिल होगी।"
              )}
            </Text>
          </View>

          {/* BENEFITS */}

          <View style={styles.benefitsCard}>
            <View style={styles.benefitHeader}>
              <View style={styles.benefitHeaderIcon}>
                <Sparkles size={17} color={GOLD_LIGHT} />
              </View>

              <View style={styles.benefitHeaderText}>
                <Text style={styles.benefitTitle}>
                  {t(
                    "Why book with OurHub?",
                    "OurHub से बुकिंग क्यों करें?"
                  )}
                </Text>

                <Text style={styles.benefitSubtitle}>
                  {t(
                    "Reliable service at your doorstep",
                    "आपके घर पर भरोसेमंद सर्विस"
                  )}
                </Text>
              </View>
            </View>

            <BenefitRow
              icon={<BadgeCheck size={17} color={GREEN} />}
              text={t(
                `Verified ${service.title.toLowerCase()} professionals`,
                `सत्यापित ${service.hindiTitle} प्रोफेशनल`
              )}
            />

            <BenefitRow
              icon={<ShieldCheck size={17} color={GOLD_LIGHT} />}
              text={t(
                "Transparent estimated pricing",
                "पारदर्शी अनुमानित कीमत"
              )}
            />

            <BenefitRow
              icon={<Clock3 size={17} color="#2788D8" />}
              text={t(
                "Convenient appointment time slots",
                "सुविधाजनक अपॉइंटमेंट समय"
              )}
            />

            <BenefitRow
              icon={<CheckCircle2 size={17} color="#8B65D6" />}
              text={t(
                "Booking support through WhatsApp",
                "WhatsApp के जरिए बुकिंग सहायता"
              )}
            />
          </View>

          {/* PRICE SUMMARY */}

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View style={styles.summaryHeaderText}>
                <Text style={styles.summaryTitle}>
                  {t("Booking summary", "बुकिंग का विवरण")}
                </Text>

                <Text style={styles.summarySubtitle}>
                  {t(
                    "Final charges may vary after inspection",
                    "जांच के बाद अंतिम कीमत बदल सकती है"
                  )}
                </Text>
              </View>

              <View style={styles.summaryIcon}>
                {service.icon}
              </View>
            </View>

            <View style={styles.summaryDivider} />

            <SummaryRow
              label={displayServiceName}
              value={`₹${servicePrice}`}
            />

            {service.visitCharge > 0 && (
              <SummaryRow
                label={t("Visit charge", "विज़िट शुल्क")}
                value={`₹${service.visitCharge}`}
              />
            )}

            <View style={styles.summaryDivider} />

            <View style={styles.totalRow}>
              <View style={styles.totalTextContainer}>
                <Text style={styles.totalLabel}>
                  {t(
                    "Estimated starting total",
                    "अनुमानित शुरुआती कुल राशि"
                  )}
                </Text>

                <Text style={styles.totalHint}>
                  {t(
                    "Parts/taxes may vary",
                    "पार्ट्स / टैक्स अलग हो सकते हैं"
                  )}
                </Text>
              </View>

              <Text style={styles.totalPrice}>
                ₹{estimatedTotal}
              </Text>
            </View>

            <View style={styles.whatsappNote}>
              <MessageCircle size={15} color={WHATSAPP} />

              <Text style={styles.whatsappNoteText}>
                {t(
                  "Your selected details will be pre-filled in WhatsApp.",
                  "आपकी चुनी हुई जानकारी WhatsApp में अपने आप जुड़ जाएगी।"
                )}
              </Text>
            </View>
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>

        {/* STICKY BOOKING BAR */}

        <View style={styles.bottomBar}>
          <View style={styles.bottomPrice}>
            <Text style={styles.bottomPriceLabel}>
              {t("Estimated from", "अनुमानित कीमत")}
            </Text>

            <Text style={styles.bottomPriceValue}>
              ₹{estimatedTotal}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t(
              "Send booking request on WhatsApp",
              "WhatsApp पर बुकिंग अनुरोध भेजें"
            )}
            onPress={handleBooking}
            disabled={isOpeningWhatsApp}
            style={[
              styles.bookButton,
              isOpeningWhatsApp && styles.bookButtonLoading,
            ]}
          >
            <LinearGradient
              colors={["#2BE477", "#25D366", "#128C7E"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.bookButtonGradient}
            >
              <MessageCircle size={19} color="#FFFFFF" />

              <Text style={styles.bookButtonText}>
                {isOpeningWhatsApp
                  ? t(
                      "Opening WhatsApp...",
                      "WhatsApp खुल रहा है..."
                    )
                  : t(
                      "Request Booking",
                      "बुकिंग अनुरोध भेजें"
                    )}
              </Text>

              {!isOpeningWhatsApp && (
                <ArrowRight size={18} color="#FFFFFF" />
              )}
            </LinearGradient>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* -------------------------------------------------------------------------- */
/* REUSABLE COMPONENTS */
/* -------------------------------------------------------------------------- */

function SectionHeader({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionNumber}>
        <Text style={styles.sectionNumberText}>
          {number}
        </Text>
      </View>

      <View style={styles.sectionHeaderText}>
        <Text style={styles.sectionTitle}>
          {title}
        </Text>

        <Text style={styles.sectionSubtitle}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

function QuickInfo({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <View style={styles.quickItem}>
      {icon}

      <Text style={styles.quickValue}>
        {value}
      </Text>

      <Text style={styles.quickLabel}>
        {label}
      </Text>
    </View>
  );
}

function BenefitRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <View style={styles.benefitRow}>
      <View style={styles.benefitIcon}>
        {icon}
      </View>

      <Text style={styles.benefitText}>
        {text}
      </Text>

      <CheckCircle2 size={15} color="#CBD5E1" />
    </View>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryRowLabel}>
        {label}
      </Text>

      <Text style={styles.summaryRowValue}>
        {value}
      </Text>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLES */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  flex: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
  },

  /* HEADER */

  header: {
    minHeight: 68,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0F4",
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F8FB",
    borderWidth: 1,
    borderColor: "#E6EAF0",
  },

  headerCenter: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 8,
  },

  headerTitle: {
    color: "#172337",
    fontSize: 16,
    fontWeight: "800",
  },

  headerOnline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#20B86A",
  },

  onlineText: {
    color: "#718096",
    fontSize: 10,
    fontWeight: "600",
  },

  /* HERO */

  heroCard: {
    height: 230,
    borderRadius: 22,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#E8EDF3",
    borderWidth: 1,
    borderColor: "#E6EAF0",
    marginBottom: 12,
  },

  heroImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },

  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  heroBadge: {
    position: "absolute",
    left: 13,
    top: 13,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E9D49B",
  },

  heroBadgeIcon: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: "#FFF5D9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },

  heroBadgeText: {
    color: "#9B7418",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.6,
  },

  heroContent: {
    position: "absolute",
    left: 15,
    right: 15,
    bottom: 14,
  },

  heroTitleRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },

  heroTitleContainer: {
    flex: 1,
    paddingRight: 8,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  heroDescription: {
    color: "#F0F3F7",
    fontSize: 11,
    marginTop: 4,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },

  verifiedText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "600",
  },

  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(15,23,42,0.85)",
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#D6A52A",
  },

  ratingText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  /* QUICK INFO */

  quickInfo: {
    minHeight: 67,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6EAF0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginBottom: 28,
  },

  quickItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },

  quickValue: {
    color: "#172337",
    fontSize: 11,
    fontWeight: "900",
    marginTop: 4,
  },

  quickLabel: {
    color: "#718096",
    fontSize: 8,
    marginTop: 2,
  },

  quickDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#E6EAF0",
  },

  /* SECTION HEADER */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionNumber: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: "#FFF7E2",
    borderWidth: 1,
    borderColor: "#F0DEAC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  sectionNumberText: {
    color: "#A77A0C",
    fontSize: 10,
    fontWeight: "900",
  },

  sectionHeaderText: {
    flex: 1,
  },

  sectionTitle: {
    color: "#172337",
    fontSize: 15,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: "#718096",
    fontSize: 10.5,
    marginTop: 3,
    lineHeight: 15,
  },

  /* SERVICE CARDS */

  serviceGrid: {
    gap: 10,
    marginBottom: 28,
  },

  serviceCard: {
    minHeight: 91,
    borderRadius: 18,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6EAF0",
  },

  serviceCardActive: {
    backgroundColor: "#FFFAEC",
    borderColor: "#D6A52A",
  },

  serviceIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F8FB",
    borderWidth: 1,
    borderColor: "#E6EAF0",
    marginRight: 11,
  },

  serviceIconActive: {
    backgroundColor: "#FFF0C5",
    borderColor: "#E9D49B",
  },

  serviceInfo: {
    flex: 1,
  },

  serviceTitle: {
    color: "#172337",
    fontSize: 13,
    fontWeight: "800",
  },

  serviceSubtitle: {
    color: "#718096",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },

  servicePrice: {
    color: "#A77A0C",
    fontSize: 10.5,
    fontWeight: "800",
    marginTop: 4,
  },

  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#C5CED9",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  radioActive: {
    borderColor: "#D6A52A",
    backgroundColor: "#D6A52A",
  },

  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },

  /* PROBLEM */

  problemWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 28,
  },

  problemChip: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E2E7EE",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  problemChipActive: {
    backgroundColor: "#F3C84D",
    borderColor: "#D6A52A",
  },

  problemText: {
    color: "#536174",
    fontSize: 10.5,
    fontWeight: "700",
  },

  problemTextActive: {
    color: "#392B09",
    fontWeight: "900",
  },

  /* DATE */

  dateScroll: {
    gap: 10,
    paddingBottom: 2,
    marginBottom: 28,
  },

  dateCard: {
    width: 68,
    height: 88,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    position: "relative",
  },

  dateCardActive: {
    backgroundColor: "#F3C84D",
    borderColor: "#D6A52A",
  },

  dateDay: {
    color: "#718096",
    fontSize: 9.5,
    fontWeight: "700",
  },

  dateDayActive: {
    color: "#59440D",
  },

  dateNumber: {
    color: "#172337",
    fontSize: 23,
    fontWeight: "900",
    marginVertical: 2,
  },

  dateNumberActive: {
    color: "#392B09",
  },

  dateMonth: {
    color: "#718096",
    fontSize: 10,
    fontWeight: "700",
  },

  dateMonthActive: {
    color: "#59440D",
  },

  dateCheck: {
    position: "absolute",
    right: 6,
    top: 6,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  /* TIME */

  timeGrid: {
    gap: 9,
    marginBottom: 28,
  },

  timeCard: {
    minHeight: 49,
    borderRadius: 15,
    paddingHorizontal: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  timeCardActive: {
    backgroundColor: "#F3C84D",
    borderColor: "#D6A52A",
  },

  timeText: {
    flex: 1,
    color: "#536174",
    fontSize: 11.5,
    fontWeight: "700",
  },

  timeTextActive: {
    color: "#392B09",
    fontWeight: "900",
  },

  /* CUSTOMER AND ADDRESS */

  locationCard: {
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    padding: 14,
    flexDirection: "row",
    marginBottom: 28,
  },

  locationIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFF7E2",
    borderWidth: 1,
    borderColor: "#F0DEAC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  locationContent: {
    flex: 1,
  },

  locationLabel: {
    color: "#172337",
    fontSize: 12,
    fontWeight: "800",
  },

  customerInput: {
    minHeight: 46,
    color: "#172337",
    fontSize: 14,
    paddingVertical: 10,
  },

  inputDivider: {
    height: 1,
    backgroundColor: "#E6EAF0",
    marginTop: 4,
  },

  phoneInputRow: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E6EAF0",
  },

  countryCode: {
    color: "#A77A0C",
    fontSize: 14,
    fontWeight: "800",
    paddingRight: 12,
  },

  phoneInput: {
    flex: 1,
    minHeight: 46,
    color: "#172337",
    fontSize: 14,
    paddingVertical: 8,
  },

  addressInput: {
    minHeight: 64,
    color: "#172337",
    fontSize: 12,
    lineHeight: 19,
    paddingVertical: 8,
    paddingHorizontal: 0,
  },

  currentLocationButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 3,
    paddingVertical: 5,
  },

  currentLocationText: {
    color: "#A77A0C",
    fontSize: 10.5,
    fontWeight: "800",
  },

  /* NOTES */

  notesCard: {
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    padding: 13,
    marginBottom: 28,
  },

  notesInput: {
    minHeight: 100,
    color: "#172337",
    fontSize: 12,
    lineHeight: 19,
    padding: 0,
  },

  notesHint: {
    color: "#8592A3",
    fontSize: 9.5,
    lineHeight: 14,
    marginTop: 7,
  },

  /* BENEFITS */

  benefitsCard: {
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    padding: 15,
    marginBottom: 16,
  },

  benefitHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },

  benefitHeaderIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#FFF7E2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  benefitHeaderText: {
    flex: 1,
  },

  benefitTitle: {
    color: "#172337",
    fontSize: 13,
    fontWeight: "800",
  },

  benefitSubtitle: {
    color: "#718096",
    fontSize: 10,
    marginTop: 3,
  },

  benefitRow: {
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EDF0F4",
  },

  benefitIcon: {
    width: 28,
    alignItems: "flex-start",
  },

  benefitText: {
    flex: 1,
    color: "#536174",
    fontSize: 10.5,
    fontWeight: "600",
  },

  /* PRICE SUMMARY */

  summaryCard: {
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7EE",
    padding: 16,
  },

  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  summaryHeaderText: {
    flex: 1,
    paddingRight: 10,
  },

  summaryTitle: {
    color: "#172337",
    fontSize: 15,
    fontWeight: "800",
  },

  summarySubtitle: {
    color: "#718096",
    fontSize: 9.5,
    lineHeight: 14,
    marginTop: 4,
  },

  summaryIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#FFF7E2",
    alignItems: "center",
    justifyContent: "center",
  },

  summaryDivider: {
    height: 1,
    backgroundColor: "#E6EAF0",
    marginVertical: 13,
  },

  summaryRow: {
    minHeight: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  summaryRowLabel: {
    flex: 1,
    color: "#64748B",
    fontSize: 11,
    fontWeight: "600",
  },

  summaryRowValue: {
    color: "#172337",
    fontSize: 12,
    fontWeight: "800",
  },

  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  totalTextContainer: {
    flex: 1,
  },

  totalLabel: {
    color: "#172337",
    fontSize: 12,
    fontWeight: "800",
  },

  totalHint: {
    color: "#718096",
    fontSize: 9.5,
    marginTop: 4,
  },

  totalPrice: {
    color: "#A77A0C",
    fontSize: 23,
    fontWeight: "900",
  },

  whatsappNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    padding: 10,
    borderRadius: 12,
    backgroundColor: "#F0FBF5",
    borderWidth: 1,
    borderColor: "#D4F3E0",
    marginTop: 14,
  },

  whatsappNoteText: {
    flex: 1,
    color: "#43835E",
    fontSize: 10,
    lineHeight: 15,
  },

  /* BOTTOM BAR */

  bottomSpace: {
    height: 24,
  },

  bottomBar: {
    minHeight: 80,
    paddingHorizontal: 15,
    paddingTop: 9,
    paddingBottom: Platform.OS === "ios" ? 10 : 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E6EAF0",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  bottomPrice: {
    flex: 0.72,
  },

  bottomPriceLabel: {
    color: "#718096",
    fontSize: 9,
  },

  bottomPriceValue: {
    color: "#172337",
    fontSize: 19,
    fontWeight: "900",
    marginTop: 3,
  },

  bookButton: {
    flex: 1.5,
    height: 52,
    borderRadius: 16,
    overflow: "hidden",
  },

  bookButtonLoading: {
    opacity: 0.75,
  },

  bookButtonGradient: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 8,
  },

  bookButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
});
