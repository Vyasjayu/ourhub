
import React, { useMemo, useState } from "react";
import {
  Alert,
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
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  Video,
} from "lucide-react-native";

const GOLD = "#D4AF37";
const GOLD_LIGHT = "#F2D675";
const BG = "#071321";
const CARD = "#0D1B2B";
const CARD_2 = "#081523";
const BORDER = "#223247";
const BORDER_GOLD = "#5A4A24";
const MUTED = "#93A4B8";
const WHITE = "#F7F8FA";

// IMPORTANT: WhatsApp number in international format.
// 8878632431 => India +91
const WHATSAPP_NUMBER = "918878632431";

type PoojaType = "online" | "offline";
type Language = "en" | "hi";

type Pooja = {
  slug: string;
  name: string;
  hindi: string;
  type: PoojaType;
  description: string;
  hindiDescription: string;
};

const POOJAS: Pooja[] = [
  {
    slug: "ganesh-pooja",
    name: "Ganesh Pooja",
    hindi: "गणेश पूजा",
    type: "online",
    description: "Seek blessings for new beginnings.",
    hindiDescription: "नई शुरुआत के लिए गणेश जी का आशीर्वाद लें।",
  },
  {
    slug: "lakshmi-pooja",
    name: "Lakshmi Pooja",
    hindi: "लक्ष्मी पूजा",
    type: "offline",
    description: "Pray for prosperity and abundance.",
    hindiDescription: "सुख-समृद्धि और धन-धान्य के लिए पूजा।",
  },
  {
    slug: "saraswati-pooja",
    name: "Saraswati Pooja",
    hindi: "सरस्वती पूजा",
    type: "offline",
    description: "A prayer for knowledge and wisdom.",
    hindiDescription: "ज्ञान, बुद्धि और विद्या के लिए पूजा।",
  },
  {
    slug: "shiv-pooja",
    name: "Shiv Pooja",
    hindi: "शिव पूजा",
    type: "online",
    description: "Offer prayers to Lord Shiva.",
    hindiDescription: "भगवान शिव की आराधना करें।",
  },
  {
    slug: "rudrabhishek",
    name: "Rudrabhishek",
    hindi: "रुद्राभिषेक",
    type: "online",
    description: "A sacred ritual dedicated to Lord Shiva.",
    hindiDescription: "भगवान शिव को समर्पित पवित्र अनुष्ठान।",
  },
  {
    slug: "mahamrityunjaya-jaap",
    name: "Mahamrityunjaya Jaap",
    hindi: "महामृत्युंजय जाप",
    type: "online",
    description: "Sacred Mahamrityunjaya mantra chanting.",
    hindiDescription: "महामृत्युंजय मंत्र का पवित्र जाप।",
  },
  {
    slug: "hanuman-pooja",
    name: "Hanuman Pooja",
    hindi: "हनुमान पूजा",
    type: "offline",
    description: "Prayer for strength and courage.",
    hindiDescription: "शक्ति, साहस और आशीर्वाद के लिए पूजा।",
  },
  {
    slug: "sunderkand",
    name: "Sunderkand Path",
    hindi: "सुंदरकांड पाठ",
    type: "offline",
    description: "Traditional Sunderkand recitation.",
    hindiDescription: "सुंदरकांड का पारंपरिक पाठ।",
  },
  {
    slug: "durga-pooja",
    name: "Durga Pooja",
    hindi: "दुर्गा पूजा",
    type: "offline",
    description: "Worship Goddess Durga.",
    hindiDescription: "माँ दुर्गा की आराधना।",
  },
  {
    slug: "navratri-pooja",
    name: "Navratri Pooja",
    hindi: "नवरात्रि पूजा",
    type: "offline",
    description: "Sacred Navratri worship and rituals.",
    hindiDescription: "नवरात्रि की विशेष पूजा और अनुष्ठान।",
  },
  {
    slug: "satyanarayan-pooja",
    name: "Satyanarayan Pooja",
    hindi: "सत्यनारायण पूजा",
    type: "online",
    description: "Prayer for peace and prosperity.",
    hindiDescription: "सुख, शांति और समृद्धि के लिए पूजा।",
  },
  {
    slug: "satyanarayan-katha",
    name: "Satyanarayan Katha",
    hindi: "सत्यनारायण कथा",
    type: "offline",
    description: "Traditional Satyanarayan Katha.",
    hindiDescription: "सत्यनारायण भगवान की पारंपरिक कथा।",
  },
  {
    slug: "griha-pravesh",
    name: "Griha Pravesh Pooja",
    hindi: "गृह प्रवेश पूजा",
    type: "offline",
    description: "Blessings for your new home.",
    hindiDescription: "नए घर में सुख-समृद्धि के लिए पूजा।",
  },
  {
    slug: "vastu-pooja",
    name: "Vastu Pooja",
    hindi: "वास्तु पूजा",
    type: "offline",
    description: "Traditional Vastu worship for your space.",
    hindiDescription: "घर या भवन के लिए वास्तु पूजा।",
  },
  {
    slug: "vastu-shanti",
    name: "Vastu Shanti Pooja",
    hindi: "वास्तु शांति पूजा",
    type: "offline",
    description: "Ritual for Vastu Shanti.",
    hindiDescription: "वास्तु शांति के लिए विशेष अनुष्ठान।",
  },
  {
    slug: "navgraha-pooja",
    name: "Navgraha Pooja",
    hindi: "नवग्रह पूजा",
    type: "online",
    description: "Worship the nine planetary deities.",
    hindiDescription: "नवग्रह देवताओं की पूजा।",
  },
  {
    slug: "navgraha-shanti",
    name: "Navgraha Shanti Pooja",
    hindi: "नवग्रह शांति पूजा",
    type: "offline",
    description: "Traditional Navgraha Shanti ritual.",
    hindiDescription: "नवग्रह शांति के लिए पारंपरिक पूजा।",
  },
  {
    slug: "mangal-dosh",
    name: "Mangal Dosh Pooja",
    hindi: "मंगल दोष पूजा",
    type: "online",
    description: "A traditional Mangal Dosh ritual.",
    hindiDescription: "मंगल दोष निवारण हेतु पारंपरिक पूजा।",
  },
  {
    slug: "kaal-sarp-dosh",
    name: "Kaal Sarp Dosh Pooja",
    hindi: "काल सर्प दोष पूजा",
    type: "offline",
    description: "Traditional Kaal Sarp Dosh worship.",
    hindiDescription: "काल सर्प दोष के लिए पारंपरिक पूजा।",
  },
  {
    slug: "pitru-dosh",
    name: "Pitru Dosh Pooja",
    hindi: "पितृ दोष पूजा",
    type: "offline",
    description: "Rituals dedicated to ancestors.",
    hindiDescription: "पितरों के निमित्त विशेष अनुष्ठान।",
  },
  {
    slug: "shani-pooja",
    name: "Shani Pooja",
    hindi: "शनि पूजा",
    type: "online",
    description: "Prayer dedicated to Shani Dev.",
    hindiDescription: "शनि देव की आराधना।",
  },
  {
    slug: "shani-shanti",
    name: "Shani Shanti Pooja",
    hindi: "शनि शांति पूजा",
    type: "offline",
    description: "Traditional Shani Shanti ritual.",
    hindiDescription: "शनि शांति के लिए विशेष पूजा।",
  },
  {
    slug: "surya-pooja",
    name: "Surya Pooja",
    hindi: "सूर्य पूजा",
    type: "online",
    description: "Worship Lord Surya.",
    hindiDescription: "भगवान सूर्य की आराधना।",
  },
  {
    slug: "chandra-pooja",
    name: "Chandra Pooja",
    hindi: "चंद्र पूजा",
    type: "online",
    description: "Prayer dedicated to Chandra Dev.",
    hindiDescription: "चंद्र देव की आराधना।",
  },
  {
    slug: "mangal-pooja",
    name: "Mangal Pooja",
    hindi: "मंगल पूजा",
    type: "offline",
    description: "Traditional worship of Mangal Dev.",
    hindiDescription: "मंगल देव की पारंपरिक पूजा।",
  },
  {
    slug: "budh-pooja",
    name: "Budh Pooja",
    hindi: "बुध पूजा",
    type: "online",
    description: "Prayer dedicated to Budh Dev.",
    hindiDescription: "बुध देव की आराधना।",
  },
  {
    slug: "guru-pooja",
    name: "Guru Pooja",
    hindi: "गुरु पूजा",
    type: "online",
    description: "Traditional Guru worship.",
    hindiDescription: "गुरु देव की पारंपरिक पूजा।",
  },
  {
    slug: "shukra-pooja",
    name: "Shukra Pooja",
    hindi: "शुक्र पूजा",
    type: "online",
    description: "Prayer dedicated to Shukra Dev.",
    hindiDescription: "शुक्र देव की आराधना।",
  },
  {
    slug: "ketu-pooja",
    name: "Ketu Pooja",
    hindi: "केतु पूजा",
    type: "online",
    description: "Traditional Ketu worship.",
    hindiDescription: "केतु देव की आराधना।",
  },
  {
    slug: "rahu-pooja",
    name: "Rahu Pooja",
    hindi: "राहु पूजा",
    type: "online",
    description: "Traditional Rahu worship.",
    hindiDescription: "राहु देव की आराधना।",
  },
  {
    slug: "ekadashi-pooja",
    name: "Ekadashi Pooja",
    hindi: "एकादशी पूजा",
    type: "online",
    description: "Observe sacred Ekadashi worship.",
    hindiDescription: "एकादशी की पवित्र पूजा।",
  },
  {
    slug: "shivratri-pooja",
    name: "Mahashivratri Pooja",
    hindi: "महाशिवरात्रि पूजा",
    type: "offline",
    description: "Special Mahashivratri worship.",
    hindiDescription: "महाशिवरात्रि की विशेष पूजा।",
  },
  {
    slug: "janmashtami-pooja",
    name: "Janmashtami Pooja",
    hindi: "जन्माष्टमी पूजा",
    type: "offline",
    description: "Celebrate the birth of Lord Krishna.",
    hindiDescription: "भगवान श्रीकृष्ण के जन्मोत्सव की पूजा।",
  },
  {
    slug: "ram-navami",
    name: "Ram Navami Pooja",
    hindi: "राम नवमी पूजा",
    type: "offline",
    description: "Worship Lord Ram on Ram Navami.",
    hindiDescription: "राम नवमी की विशेष पूजा।",
  },
  {
    slug: "krishna-pooja",
    name: "Krishna Pooja",
    hindi: "कृष्ण पूजा",
    type: "online",
    description: "Prayer dedicated to Lord Krishna.",
    hindiDescription: "भगवान श्रीकृष्ण की आराधना।",
  },
  {
    slug: "radha-krishna",
    name: "Radha Krishna Pooja",
    hindi: "राधा कृष्ण पूजा",
    type: "offline",
    description: "Worship Radha and Krishna.",
    hindiDescription: "राधा-कृष्ण की आराधना।",
  },
  {
    slug: "santoshi-mata",
    name: "Santoshi Mata Pooja",
    hindi: "संतोषी माता पूजा",
    type: "offline",
    description: "Prayer dedicated to Santoshi Mata.",
    hindiDescription: "संतोषी माता की आराधना।",
  },
  {
    slug: "gayatri-mantra",
    name: "Gayatri Mantra Jaap",
    hindi: "गायत्री मंत्र जाप",
    type: "online",
    description: "Sacred Gayatri mantra chanting.",
    hindiDescription: "गायत्री मंत्र का पवित्र जाप।",
  },
  {
    slug: "vishnu-pooja",
    name: "Vishnu Pooja",
    hindi: "विष्णु पूजा",
    type: "online",
    description: "Worship Lord Vishnu.",
    hindiDescription: "भगवान विष्णु की आराधना।",
  },
  {
    slug: "narayan-pooja",
    name: "Narayan Pooja",
    hindi: "नारायण पूजा",
    type: "offline",
    description: "Traditional Narayan worship.",
    hindiDescription: "भगवान नारायण की पारंपरिक पूजा।",
  },
  {
    slug: "lakshmi-narayan",
    name: "Lakshmi Narayan Pooja",
    hindi: "लक्ष्मी नारायण पूजा",
    type: "offline",
    description: "Worship Lakshmi Narayan.",
    hindiDescription: "लक्ष्मी-नारायण की आराधना।",
  },
  {
    slug: "kubera-pooja",
    name: "Kuber Pooja",
    hindi: "कुबेर पूजा",
    type: "online",
    description: "Prayer dedicated to Kuber Dev.",
    hindiDescription: "कुबेर देव की आराधना।",
  },
  {
    slug: "dhanvantari-pooja",
    name: "Dhanvantari Pooja",
    hindi: "धन्वंतरि पूजा",
    type: "online",
    description: "Traditional Dhanvantari worship.",
    hindiDescription: "भगवान धन्वंतरि की आराधना।",
  },
  {
    slug: "annapurna-pooja",
    name: "Annapurna Pooja",
    hindi: "अन्नपूर्णा पूजा",
    type: "offline",
    description: "Worship Goddess Annapurna.",
    hindiDescription: "माँ अन्नपूर्णा की आराधना।",
  },
  {
    slug: "kalabhairav-pooja",
    name: "Kal Bhairav Pooja",
    hindi: "काल भैरव पूजा",
    type: "offline",
    description: "Traditional Kal Bhairav worship.",
    hindiDescription: "काल भैरव की पारंपरिक पूजा।",
  },
  {
    slug: "batuk-bhairav",
    name: "Batuk Bhairav Pooja",
    hindi: "बटुक भैरव पूजा",
    type: "online",
    description: "Prayer dedicated to Batuk Bhairav.",
    hindiDescription: "बटुक भैरव की आराधना।",
  },
  {
    slug: "kaamakhya-pooja",
    name: "Kaamakhya Pooja",
    hindi: "कामाख्या पूजा",
    type: "online",
    description: "Traditional Kaamakhya worship.",
    hindiDescription: "माँ कामाख्या की पारंपरिक पूजा।",
  },
  {
    slug: "lakshmi-havan",
    name: "Lakshmi Havan",
    hindi: "लक्ष्मी हवन",
    type: "offline",
    description: "Sacred havan dedicated to Goddess Lakshmi.",
    hindiDescription: "माँ लक्ष्मी को समर्पित पवित्र हवन।",
  },
  {
    slug: "navgraha-havan",
    name: "Navgraha Havan",
    hindi: "नवग्रह हवन",
    type: "offline",
    description: "Traditional Navgraha havan ritual.",
    hindiDescription: "नवग्रहों के लिए पारंपरिक हवन।",
  },
  {
    slug: "maha-havan",
    name: "Maha Havan",
    hindi: "महाहवन",
    type: "offline",
    description: "A traditional sacred havan ceremony.",
    hindiDescription: "पारंपरिक पवित्र महाहवन।",
  },
];

const COPY = {
  en: {
    booking: "Book Your Pooja",
    subtitle: "Share your details to request a pooja booking.",
    name: "Your full name",
    namePlaceholder: "Enter your name",
    mobile: "Mobile number",
    mobilePlaceholder: "10-digit mobile number",
    location: "Pooja address",
    locationPlaceholder: "Enter full address",
    city: "Select your city",
    date: "Preferred date",
    time: "Preferred time",
    devotees: "Number of devotees",
    serviceType: "Pooja arrangement",
    offline: "At my location",
    online: "Online pooja",
    notes: "Additional requirements (optional)",
    notesPlaceholder: "Tell us any special requirements",
    submit: "Continue on WhatsApp",
    secure: "Your details help us coordinate your booking.",
    required: "Please fill in all required fields correctly.",
    invalidMobile: "Enter a valid 10-digit Indian mobile number.",
    error: "Could not open WhatsApp. Please try again.",
    onlineInfo: "The pooja will be arranged online. A city is still required.",
    offlineInfo: "Enter the address where the pooja will take place.",
    back: "Go back",
    language: "हिंदी",
    selectCity: "Choose a city",
    other: "Other city",
    notFound: "Pooja not found",
    chooseAgain: "Please return and select a pooja again.",
  },
  hi: {
    booking: "पूजा बुक करें",
    subtitle: "पूजा बुकिंग के लिए अपनी जानकारी भरें।",
    name: "आपका पूरा नाम",
    namePlaceholder: "अपना नाम लिखें",
    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
    location: "पूजा का पता",
    locationPlaceholder: "पूरा पता लिखें",
    city: "अपना शहर चुनें",
    date: "पूजा की तारीख",
    time: "पूजा का समय",
    devotees: "श्रद्धालुओं की संख्या",
    serviceType: "पूजा की व्यवस्था",
    offline: "मेरे स्थान पर",
    online: "ऑनलाइन पूजा",
    notes: "अन्य जानकारी (वैकल्पिक)",
    notesPlaceholder: "अपनी विशेष आवश्यकता लिखें",
    submit: "WhatsApp पर आगे बढ़ें",
    secure: "आपकी जानकारी बुकिंग में सहायता के लिए उपयोग होगी।",
    required: "कृपया सभी जरूरी जानकारी सही भरें।",
    invalidMobile: "सही 10 अंकों का भारतीय मोबाइल नंबर भरें।",
    error: "WhatsApp नहीं खुल पाया। कृपया दोबारा कोशिश करें।",
    onlineInfo: "पूजा ऑनलाइन होगी। शहर की जानकारी फिर भी जरूरी है।",
    offlineInfo: "पूजा के लिए पूरा पता लिखें।",
    back: "वापस जाएँ",
    language: "English",
    selectCity: "शहर चुनें",
    other: "अन्य शहर",
    notFound: "पूजा नहीं मिली",
    chooseAgain: "वापस जाकर दोबारा पूजा चुनें।",
  },
};

function paramValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default function PoojaBookingScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    slug?: string | string[];
    poojaId?: string | string[];
    pooja?: string | string[];
    hindi?: string | string[];
    type?: string | string[];
  }>();

  const rawId = paramValue(params.poojaId) || paramValue(params.slug);
  const rawName = paramValue(params.pooja);
  const rawHindi = paramValue(params.hindi);
  const rawType = paramValue(params.type);

  const selectedPooja = useMemo(() => {
    return (
      POOJAS.find((item) => item.slug === rawId) ||
      POOJAS.find((item) => item.name === rawName) ||
      POOJAS.find((item) => item.hindi === rawHindi) ||
      (rawId && rawName
        ? {
            slug: rawId,
            name: rawName,
            hindi: rawHindi || rawName,
            type: (rawType === "online" ? "online" : "offline") as PoojaType,
            description: "Pooja booking request",
            hindiDescription: "पूजा बुकिंग अनुरोध",
          }
        : undefined)
    );
  }, [rawId, rawName, rawHindi, rawType]);

  const [language, setLanguage] = useState<Language>("hi");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [selectedCity, setSelectedCity] = useState("Ujjain");
  const [location, setLocation] = useState(
    (rawType === "online" ? "online" : selectedPooja?.type || "offline") === "online"
      ? "Ujjain"
      : ""
  );

  const [selectedDate, setSelectedDate] = useState(() => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    return date;
  });

  const [selectedTime, setSelectedTime] = useState(() => {
    const date = new Date();
    date.setHours(10, 0, 0, 0);
    return date;
  });

  const [devotees, setDevotees] = useState("2");

  const [serviceType, setServiceType] = useState<PoojaType>(
    rawType === "online"
      ? "online"
      : selectedPooja?.type || "offline"
  );

  const [notes, setNotes] = useState("");

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const t = COPY[language];
  const isHindi = language === "hi";

  const cities = ["Ujjain", "Indore", "Ratlam", "Other"];

  const formatDate = (date: Date) =>
    date.toLocaleDateString(isHindi ? "hi-IN" : "en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (date: Date) =>
    date.toLocaleTimeString(isHindi ? "hi-IN" : "en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const updateCity = (city: string) => {
    setSelectedCity(city);

    if (city === "Other") {
      setLocation("");
    } else {
      setLocation(serviceType === "online" ? city : "");
    }

    setCityPickerOpen(false);
  };

  const updateServiceType = (type: PoojaType) => {
    setServiceType(type);
    if (type === "online") {
      setLocation(selectedCity === "Other" ? "" : selectedCity);
    } else {
      setLocation("");
    }
  };

  const submitBooking = async () => {
    if (submitting) return;

    if (!selectedPooja) {
      Alert.alert(t.notFound, t.chooseAgain);
      return;
    }

    const customerName = name.trim();
    const customerMobile = mobile.trim();
    const customerLocation = location.trim();
    const customerNotes = notes.trim();

    if (!customerName) {
      Alert.alert(t.name, t.required);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customerMobile)) {
      Alert.alert(t.mobile, t.invalidMobile);
      return;
    }

    if (!selectedCity) {
      Alert.alert(t.city, t.required);
      return;
    }

    if (selectedCity === "Other" && !customerLocation) {
      Alert.alert(t.city, t.required);
      return;
    }

    if (serviceType === "offline" && !customerLocation) {
      Alert.alert(t.location, t.required);
      return;
    }

    const devoteeCount = Number(devotees);

    if (
      !Number.isInteger(devoteeCount) ||
      devoteeCount < 1 ||
      devoteeCount > 999
    ) {
      Alert.alert(t.devotees, t.required);
      return;
    }

    const bookingId = `OH-POOJA-${Date.now()}`;

    const poojaName = isHindi
      ? selectedPooja.hindi
      : selectedPooja.name;

    const arrangement =
      serviceType === "online"
        ? isHindi
          ? "ऑनलाइन पूजा"
          : "Online Pooja"
        : isHindi
          ? "मेरे स्थान पर"
          : "At My Location";

    const address =
      serviceType === "online"
        ? isHindi
          ? "ऑनलाइन पूजा"
          : "Online Pooja"
        : customerLocation;

    const booking = {
      id: bookingId,
      poojaSlug: selectedPooja.slug,
      poojaName,
      name: customerName,
      mobile: customerMobile,
      location: address,
      city: selectedCity,
      date: selectedDate.toISOString(),
      time: selectedTime.toISOString(),
      devotees: devoteeCount,
      serviceType,
      notes: customerNotes,
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    const message = [
      "🙏 *OurHub Services - Pooja Booking Request*",
      "",
      `🆔 Booking ID: ${bookingId}`,
      `🛕 Pooja: ${poojaName}`,
      `👤 Customer Name: ${customerName}`,
      `📱 Customer Mobile: +91 ${customerMobile}`,
      `📍 City: ${selectedCity}`,
      `🏠 Address: ${address}`,
      `📅 Preferred Date: ${formatDate(selectedDate)}`,
      `⏰ Preferred Time: ${formatTime(selectedTime)}`,
      `👥 Number of Devotees: ${devoteeCount}`,
      `🙏 Arrangement: ${arrangement}`,
      `📝 Additional Requirements: ${
        customerNotes || (isHindi ? "कोई नहीं" : "None")
      }`,
      "",
      "Please confirm pooja availability and share the price.",
    ].join("\n");

    try {
      setSubmitting(true);

      /*
       * ------------------------------------------
       * 1. Save booking locally
       * ------------------------------------------
       */
      try {
        const previous = await AsyncStorage.getItem("ourhub_pooja_bookings");
        let existingBookings: unknown[] = [];

        try {
          const parsed = previous ? JSON.parse(previous) : [];
          existingBookings = Array.isArray(parsed) ? parsed : [];
        } catch {
          existingBookings = [];
        }

        await AsyncStorage.setItem(
          "ourhub_pooja_bookings",
          JSON.stringify([booking, ...existingBookings])
        );
      } catch (storageError) {
        // A local-storage issue must not prevent the WhatsApp booking request.
        console.warn("Could not save local pooja booking:", storageError);
      }

      /*
       * ------------------------------------------
       * 2. Encode WhatsApp message
       * ------------------------------------------
       */
      const encodedMessage = encodeURIComponent(message);

      /*
       * IMPORTANT:
       * No markdown brackets here.
       */

      const whatsappAppUrl =
        `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

      const whatsappWebUrl =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      /*
       * ------------------------------------------
       * 3. Try WhatsApp application first
       * ------------------------------------------
       */
      try {
        // Try the installed WhatsApp app directly. canOpenURL can return
        // false on Android when the scheme is not declared in package visibility.
        await Linking.openURL(whatsappAppUrl);
        return;
      } catch (error) {
        console.log("WhatsApp app open failed; trying web link:", error);
      }

      /*
       * ------------------------------------------
       * 4. Fallback to WhatsApp Web
       * ------------------------------------------
       */
      try {
        await Linking.openURL(whatsappWebUrl);
        return;
      } catch (error) {
        console.log(
          "WhatsApp web open failed:",
          error
        );
      }

      Alert.alert(
        isHindi
          ? "WhatsApp उपलब्ध नहीं है"
          : "WhatsApp unavailable",
        isHindi
          ? "कृपया WhatsApp इंस्टॉल करें या अपने ब्राउज़र में WhatsApp खोलें।"
          : "Please install WhatsApp or open WhatsApp in your browser."
      );
    } catch (error) {
      console.error(
        "Pooja booking error:",
        error
      );

      Alert.alert(
        isHindi ? "त्रुटि" : "Error",
        t.error
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!selectedPooja) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen
          options={{ headerShown: false }}
        />

        <StatusBar
          barStyle="light-content"
          backgroundColor={BG}
        />

        <View style={styles.errorContainer}>
          <View style={styles.errorIcon}>
            <Sparkles
              size={42}
              color={GOLD}
              strokeWidth={1.8}
            />
          </View>

          <Text style={styles.errorTitle}>
            {t.notFound}
          </Text>

          <Text style={styles.mutedText}>
            {t.chooseAgain}
          </Text>

          <Pressable
            style={styles.errorBackButton}
            onPress={() => router.back()}
          >
            <ArrowLeft
              size={18}
              color={BG}
            />

            <Text style={styles.primaryButtonText}>
              {t.back}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <Stack.Screen
        options={{ headerShown: false }}
      />

      <StatusBar
        barStyle="light-content"
        backgroundColor={BG}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel={t.back}
          >
            <ArrowLeft
              size={21}
              color={WHITE}
            />
          </Pressable>

          <View style={styles.headerTitleWrap}>
            <Text style={styles.headerTitle}>
              {t.booking}
            </Text>

            <View style={styles.headerBrandRow}>
              <View style={styles.headerDot} />

              <Text style={styles.headerSubtitle}>
                OurHub Services
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => setLanguage((current) => current === "hi" ? "en" : "hi")}
            style={({ pressed }) => [
              styles.languageButton,
              pressed && { opacity: 0.75, transform: [{ scale: 0.97 }] },
            ]}
            accessibilityRole="button"
            accessibilityLabel={t.language}
          >
            <Text style={styles.languageText}>{t.language}</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={
            styles.scrollContent
          }
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* HERO */}
          <View style={styles.heroCard}>
            <View style={styles.heroGlow} />

            <View style={styles.heroIcon}>
              <Sparkles
                size={27}
                color={GOLD}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.eyebrow}>
                {isHindi
                  ? "पवित्र अनुष्ठान"
                  : "SACRED RITUALS"}
              </Text>

              <Text style={styles.poojaTitle}>
                {isHindi
                  ? selectedPooja.hindi
                  : selectedPooja.name}
              </Text>

              <Text
                style={styles.poojaDescription}
                numberOfLines={3}
              >
                {isHindi
                  ? selectedPooja.hindiDescription
                  : selectedPooja.description}
              </Text>

              <View style={styles.selectedTypeBadge}>
                {serviceType === "online" ? (
                  <Video
                    size={13}
                    color={GOLD}
                  />
                ) : (
                  <MapPin
                    size={13}
                    color={GOLD}
                  />
                )}

                <Text
                  style={styles.selectedTypeText}
                >
                  {serviceType === "online"
                    ? t.online
                    : t.offline}
                </Text>
              </View>
            </View>
          </View>

          {/* FORM HEADING */}
          <View style={styles.headingBlock}>
            <Text style={styles.sectionTitle}>
              {t.booking}
            </Text>

            <Text style={styles.sectionSubtitle}>
              {t.subtitle}
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.formCard}>
            {/* NAME */}
            <Text style={styles.label}>
              {t.name} *
            </Text>

            <View style={styles.inputWrap}>
              <UserRound
                size={19}
                color={MUTED}
              />

              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder={
                  t.namePlaceholder
                }
                placeholderTextColor="#728196"
                autoCapitalize="words"
                returnKeyType="next"
                maxLength={100}
              />
            </View>

            {/* MOBILE */}
            <Text style={styles.label}>
              {t.mobile} *
            </Text>

            <View style={styles.inputWrap}>
              <Text style={styles.countryCode}>
                +91
              </Text>

              <TextInput
                style={styles.input}
                value={mobile}
                onChangeText={(value) =>
                  setMobile(
                    value
                      .replace(/\D/g, "")
                      .slice(0, 10)
                  )
                }
                placeholder={
                  t.mobilePlaceholder
                }
                placeholderTextColor="#728196"
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>

            {/* CITY */}
            <Text style={styles.label}>
              {t.city} *
            </Text>

            <Pressable
              style={styles.inputWrap}
              onPress={() =>
                setCityPickerOpen(
                  (open) => !open
                )
              }
            >
              <MapPin
                size={19}
                color={GOLD}
              />

              <Text style={styles.selectText}>
                {selectedCity === "Other"
                  ? t.other
                  : selectedCity}
              </Text>

              <ChevronDown
                size={19}
                color={MUTED}
              />
            </Pressable>

            {cityPickerOpen && (
              <View style={styles.optionsBox}>
                {cities.map((city, index) => (
                  <Pressable
                    key={city}
                    style={[
                      styles.option,
                      index ===
                        cities.length - 1 &&
                        styles.optionLast,
                    ]}
                    onPress={() =>
                      updateCity(city)
                    }
                  >
                    <Text
                      style={styles.optionText}
                    >
                      {city === "Other"
                        ? t.other
                        : city}
                    </Text>

                    {selectedCity ===
                      city && (
                      <CheckCircle2
                        size={18}
                        color={GOLD}
                      />
                    )}
                  </Pressable>
                ))}
              </View>
            )}

            {/* LOCATION */}
            <Text style={styles.label}>
              {serviceType === "online"
                ? t.city
                : t.location}
              {serviceType === "offline"
                ? " *"
                : ""}
            </Text>

            <View style={styles.inputWrap}>
              <MapPin
                size={19}
                color={MUTED}
              />

              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder={
                  t.locationPlaceholder
                }
                placeholderTextColor="#728196"
                autoCapitalize="words"
                editable={
                  selectedCity ===
                    "Other" ||
                  serviceType === "offline"
                }
              />
            </View>

            {/* DATE */}
            <Text style={styles.label}>
              {t.date} *
            </Text>

            <Pressable
              style={styles.inputWrap}
              onPress={() =>
                setDatePickerOpen(true)
              }
            >
              <CalendarDays
                size={19}
                color={GOLD}
              />

              <Text style={styles.selectText}>
                {formatDate(selectedDate)}
              </Text>

              <ChevronDown
                size={19}
                color={MUTED}
              />
            </Pressable>

            {datePickerOpen && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display={
                  Platform.OS === "ios"
                    ? "spinner"
                    : "default"
                }
                minimumDate={new Date()}
                onChange={(
                  event,
                  value
                ) => {
                  setDatePickerOpen(false);

                  if (
                    event.type !==
                      "dismissed" &&
                    value
                  ) {
                    setSelectedDate(value);
                  }
                }}
              />
            )}

            {/* TIME */}
            <Text style={styles.label}>
              {t.time} *
            </Text>

            <Pressable
              style={styles.inputWrap}
              onPress={() =>
                setTimePickerOpen(true)
              }
            >
              <Clock3
                size={19}
                color={GOLD}
              />

              <Text style={styles.selectText}>
                {formatTime(selectedTime)}
              </Text>

              <ChevronDown
                size={19}
                color={MUTED}
              />
            </Pressable>

            {timePickerOpen && (
              <DateTimePicker
                value={selectedTime}
                mode="time"
                display={
                  Platform.OS === "ios"
                    ? "spinner"
                    : "default"
                }
                onChange={(
                  event,
                  value
                ) => {
                  setTimePickerOpen(false);

                  if (
                    event.type !==
                      "dismissed" &&
                    value
                  ) {
                    setSelectedTime(value);
                  }
                }}
              />
            )}

            {/* DEVOTEES */}
            <Text style={styles.label}>
              {t.devotees} *
            </Text>

            <View style={styles.inputWrap}>
              <Users
                size={19}
                color={MUTED}
              />

              <TextInput
                style={styles.input}
                value={devotees}
                onChangeText={(value) =>
                  setDevotees(
                    value
                      .replace(/\D/g, "")
                      .slice(0, 3)
                  )
                }
                keyboardType="number-pad"
                placeholder="2"
                placeholderTextColor="#728196"
                maxLength={3}
              />
            </View>

            {/* SERVICE TYPE */}
            <Text style={styles.label}>
              {t.serviceType} *
            </Text>

            <View style={styles.serviceOptions}>
              <Pressable
                style={[
                  styles.serviceOption,
                  serviceType === "offline" &&
                    styles.serviceOptionActive,
                ]}
                onPress={() => updateServiceType("offline")}
              >
                <View
                  style={[
                    styles.serviceOptionIcon,
                    serviceType ===
                      "offline" &&
                      styles.serviceOptionIconActive,
                  ]}
                >
                  <MapPin
                    size={19}
                    color={
                      serviceType ===
                      "offline"
                        ? GOLD
                        : MUTED
                    }
                  />
                </View>

                <View
                  style={
                    styles.serviceOptionContent
                  }
                >
                  <Text
                    style={[
                      styles.serviceOptionText,
                      serviceType ===
                        "offline" &&
                        styles.serviceOptionTextActive,
                    ]}
                  >
                    {t.offline}
                  </Text>

                  <Text
                    style={
                      styles.serviceOptionHint
                    }
                  >
                    {isHindi
                      ? "पंडित आपके स्थान पर"
                      : "Pandit at your location"}
                  </Text>
                </View>

                {serviceType ===
                  "offline" && (
                  <CheckCircle2
                    size={19}
                    color={GOLD}
                  />
                )}
              </Pressable>

              <Pressable
                style={[
                  styles.serviceOption,
                  serviceType === "online" &&
                    styles.serviceOptionActive,
                ]}
                onPress={() => updateServiceType("online")}
              >
                <View
                  style={[
                    styles.serviceOptionIcon,
                    serviceType ===
                      "online" &&
                      styles.serviceOptionIconActive,
                  ]}
                >
                  <Video
                    size={19}
                    color={
                      serviceType ===
                      "online"
                        ? GOLD
                        : MUTED
                    }
                  />
                </View>

                <View
                  style={
                    styles.serviceOptionContent
                  }
                >
                  <Text
                    style={[
                      styles.serviceOptionText,
                      serviceType ===
                        "online" &&
                        styles.serviceOptionTextActive,
                    ]}
                  >
                    {t.online}
                  </Text>

                  <Text
                    style={
                      styles.serviceOptionHint
                    }
                  >
                    {isHindi
                      ? "वीडियो कॉल के माध्यम से"
                      : "Through video call"}
                  </Text>
                </View>

                {serviceType ===
                  "online" && (
                  <CheckCircle2
                    size={19}
                    color={GOLD}
                  />
                )}
              </Pressable>
            </View>

            {/* HELPER */}
            <View style={styles.helperBox}>
              <View style={styles.helperDot} />

              <Text style={styles.helperText}>
                {serviceType === "online"
                  ? t.onlineInfo
                  : t.offlineInfo}
              </Text>
            </View>

            {/* NOTES */}
            <Text style={styles.label}>
              {t.notes}
            </Text>

            <TextInput
              style={styles.notesInput}
              value={notes}
              onChangeText={setNotes}
              placeholder={
                t.notesPlaceholder
              }
              placeholderTextColor="#728196"
              multiline
              textAlignVertical="top"
              maxLength={500}
            />

            <Text style={styles.characterCount}>
              {notes.length}/500
            </Text>
          </View>

          {/* TRUST */}
          <View style={styles.trustCard}>
            <View style={styles.trustIcon}>
              <ShieldCheck
                size={20}
                color={GOLD}
              />
            </View>

            <View style={styles.trustContent}>
              <Text style={styles.trustTitle}>
                {isHindi
                  ? "आपकी जानकारी सुरक्षित है"
                  : "Your information is secure"}
              </Text>

              <Text style={styles.trustText}>
                {t.secure}
              </Text>
            </View>
          </View>

          {/* WHATSAPP BUTTON */}
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed &&
                styles.primaryButtonPressed,
              submitting &&
                styles.buttonDisabled,
            ]}
            onPress={submitBooking}
            disabled={submitting}
          >
            <View style={styles.buttonIcon}>
              <MessageCircle
                size={20}
                color={BG}
                strokeWidth={2.8}
              />
            </View>

            <View style={styles.buttonTextWrap}>
              <Text
                style={styles.primaryButtonText}
              >
                {submitting
                  ? isHindi
                    ? "WhatsApp खोला जा रहा है..."
                    : "Opening WhatsApp..."
                  : t.submit}
              </Text>

              {!submitting && (
                <Text style={styles.buttonSubText}>
                  {isHindi
                    ? "बुकिंग रिक्वेस्ट भेजें"
                    : "Send booking request"}
                </Text>
              )}
            </View>

            {!submitting && (
              <View style={styles.buttonArrow}>
                <MessageCircle
                  size={18}
                  color={BG}
                  strokeWidth={2.5}
                />
              </View>
            )}
          </Pressable>

          {/* FOOTER */}
          <Text style={styles.footerNote}>
            {isHindi
              ? "कीमत और उपलब्धता की पुष्टि बुकिंग अनुरोध के बाद की जाएगी।"
              : "Price and availability will be confirmed after your request."}
          </Text>

          <View style={styles.bottomBrand}>
            <Sparkles
              size={13}
              color={GOLD}
            />

            <Text style={styles.bottomBrandText}>
              OurHub Services
            </Text>

            <View style={styles.bottomBrandDot} />

            <Text style={styles.bottomBrandText}>
              All Services, One Hub
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1A2B3D",
    gap: 12,
    backgroundColor: "#060F1B",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#2B3C50",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CARD,
  },

  headerTitleWrap: {
    flex: 1,
    minWidth: 0,
  },

  headerTitle: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "900",
  },

  headerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },

  headerDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: GOLD,
    marginRight: 6,
  },

  headerSubtitle: {
    color: MUTED,
    fontSize: 10.5,
    fontWeight: "600",
  },

  languageButton: {
    minHeight: 40,
    paddingHorizontal: 13,
    paddingVertical: 9,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#79652B",
    borderRadius: 13,
    backgroundColor: "#19180F",
  },

  languageText: {
    color: GOLD_LIGHT,
    fontSize: 12,
    fontWeight: "900",
  },

  scrollContent: {
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 48,
  },

  heroCard: {
    position: "relative",
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    backgroundColor: "#0D1B2B",
    borderWidth: 1,
    borderColor: "#66552A",
    borderRadius: 25,
    marginBottom: 25,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 5,
  },

  heroGlow: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    right: -50,
    top: -55,
    backgroundColor: "#2B2514",
    opacity: 0.65,
  },

  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#272516",
    borderWidth: 1,
    borderColor: "#4E4221",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  heroContent: {
    flex: 1,
    minWidth: 0,
  },

  eyebrow: {
    color: GOLD,
    fontSize: 9.5,
    letterSpacing: 1.6,
    fontWeight: "900",
    marginBottom: 5,
  },

  poojaTitle: {
    color: WHITE,
    fontSize: 19,
    fontWeight: "900",
    lineHeight: 25,
  },

  poojaDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  selectedTypeBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 9,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9,
    backgroundColor: "#211F16",
    borderWidth: 1,
    borderColor: "#3F371D",
  },

  selectedTypeText: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "900",
  },

  headingBlock: {
    marginBottom: 18,
  },

  sectionTitle: {
    color: WHITE,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.6,
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },

  formCard: {
    backgroundColor: "#0B1928",
    borderWidth: 1,
    borderColor: "#26384C",
    borderRadius: 23,
    padding: 17,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 3,
  },

  label: {
    color: "#E2E8F0",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 17,
    marginBottom: 9,
  },

  inputWrap: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: "#081422",
  },

  input: {
    flex: 1,
    color: WHITE,
    fontSize: 14,
    paddingVertical: 12,
    minWidth: 0,
  },

  countryCode: {
    color: GOLD,
    fontSize: 14,
    fontWeight: "900",
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: BORDER,
  },

  selectText: {
    flex: 1,
    color: WHITE,
    fontSize: 14,
    paddingVertical: 14,
  },

  optionsBox: {
    marginTop: 7,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: CARD_2,
  },

  option: {
    minHeight: 48,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  optionLast: {
    borderBottomWidth: 0,
  },

  optionText: {
    color: WHITE,
    fontSize: 14,
    fontWeight: "600",
  },

  serviceOptions: {
    gap: 10,
  },

  serviceOption: {
    minHeight: 66,
    paddingHorizontal: 11,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: CARD_2,
  },

  serviceOptionActive: {
    borderColor: GOLD,
    backgroundColor: "#211F16",
  },

  serviceOptionIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#111D2A",
  },

  serviceOptionIconActive: {
    backgroundColor: "#302916",
  },

  serviceOptionContent: {
    flex: 1,
  },

  serviceOptionText: {
    color: MUTED,
    fontSize: 13,
    fontWeight: "800",
  },

  serviceOptionTextActive: {
    color: WHITE,
  },

  serviceOptionHint: {
    color: "#687A90",
    fontSize: 10.5,
    marginTop: 3,
    fontWeight: "600",
  },

  helperBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 11,
    paddingHorizontal: 11,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#0A1725",
    borderWidth: 1,
    borderColor: "#182A3D",
  },

  helperDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
    marginTop: 5,
    marginRight: 8,
  },

  helperText: {
    flex: 1,
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
  },

  notesInput: {
    minHeight: 105,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: CARD_2,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: WHITE,
    fontSize: 14,
  },

  characterCount: {
    color: "#62738A",
    fontSize: 9.5,
    textAlign: "right",
    marginTop: 5,
  },

  trustCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 16,
    padding: 13,
    borderRadius: 16,
    backgroundColor: "#0A1725",
    borderWidth: 1,
    borderColor: "#1B2B3D",
  },

  trustIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#211F16",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    color: WHITE,
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 3,
  },

  trustText: {
    color: MUTED,
    fontSize: 10.5,
    lineHeight: 16,
  },

  primaryButton: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    backgroundColor: "#E7C454",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#F7DF8D",
    shadowColor: GOLD,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
  },

  primaryButtonPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.92,
  },

  buttonIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(7,19,33,0.10)",
  },

  buttonTextWrap: {
    flex: 1,
    marginLeft: 11,
  },

  primaryButtonText: {
    color: BG,
    fontSize: 15,
    fontWeight: "900",
  },

  buttonSubText: {
    color: "rgba(7,19,33,0.62)",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 2,
  },

  buttonArrow: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(7,19,33,0.10)",
  },

  buttonDisabled: {
    opacity: 0.65,
  },

  footerNote: {
    color: MUTED,
    textAlign: "center",
    fontSize: 10.5,
    lineHeight: 17,
    marginTop: 13,
    paddingHorizontal: 12,
  },

  bottomBrand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    gap: 6,
  },

  bottomBrandText: {
    color: "#596B80",
    fontSize: 9.5,
    fontWeight: "700",
  },

  bottomBrandDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#596B80",
  },

  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },

  errorIcon: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: "#211F16",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  errorTitle: {
    color: WHITE,
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },

  mutedText: {
    color: MUTED,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 22,
  },

  errorBackButton: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 22,
    backgroundColor: GOLD,
    borderRadius: 15,
  },
});
