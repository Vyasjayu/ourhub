
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react-native";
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

import { useLanguage } from "@/context/LanguageContext";

const GOLD = "#DFAE45";
const GOLD_LIGHT = "#F3C75F";
const BG = "#05070A";
const CARD = "#10151D";
const CARD_DARK = "#0B1017";
const BORDER = "rgba(255,255,255,0.09)";
const MUTED = "#9AA3B2";
const WHITE = "#F7F8FA";

const SERVICES: Record<string, [string, string]> = {
  "fan-repair": ["Fan Repair", "पंखे की मरम्मत"],
  "fan-installation": ["Fan Installation", "पंखा लगवाना"],
  "light-installation": ["Light Installation", "लाइट लगवाना"],
  "switch-repair": ["Switch Repair", "स्विच की मरम्मत"],
  "switch-board-repair": ["Switch Board Repair", "स्विच बोर्ड की मरम्मत"],
  "socket-repair": ["Socket Repair", "सॉकेट की मरम्मत"],
  "mcb-repair": ["MCB Repair", "MCB की मरम्मत"],
  wiring: ["Electrical Wiring", "इलेक्ट्रिकल वायरिंग"],
  "short-circuit": ["Short Circuit Repair", "शॉर्ट सर्किट की मरम्मत"],
  "inverter-installation": ["Inverter Installation", "इन्वर्टर लगवाना"],
  "doorbell-installation": ["Doorbell Installation", "डोरबेल लगवाना"],
  "electrician-general": ["General Electrician", "इलेक्ट्रीशियन सर्विस"],

  "ac-service": ["AC Service", "AC सर्विस"],
  "ac-repair": ["AC Repair", "AC की मरम्मत"],
  "ac-installation": ["AC Installation", "AC लगवाना"],
  "ac-uninstallation": ["AC Uninstallation", "AC हटवाना"],
  "ac-gas-filling": ["AC Gas Filling", "AC में गैस भरवाना"],
  "ac-water-leakage": ["AC Water Leakage", "AC पानी लीकेज की मरम्मत"],
  "ac-cooling": ["AC Cooling Problem", "AC कूलिंग की समस्या"],
  "ac-noise": ["AC Noise Problem", "AC आवाज की समस्या"],

  "tap-repair": ["Tap Repair", "नल की मरम्मत"],
  "tap-installation": ["Tap Installation", "नल लगवाना"],
  "pipe-leakage": ["Pipe Leakage Repair", "पाइप लीकेज की मरम्मत"],
  "water-tank": ["Water Tank Service", "पानी की टंकी की सर्विस"],
  "wash-basin": ["Wash Basin Repair", "वॉश बेसिन की मरम्मत"],
  "toilet-repair": ["Toilet Repair", "टॉयलेट की मरम्मत"],
  "flush-repair": ["Flush Repair", "फ्लश की मरम्मत"],
  "sink-repair": ["Sink Repair", "सिंक की मरम्मत"],
  "bathroom-plumbing": ["Bathroom Plumbing", "बाथरूम प्लंबिंग"],
  "kitchen-plumbing": ["Kitchen Plumbing", "किचन प्लंबिंग"],
  "drain-cleaning": ["Drain Cleaning", "नाली की सफाई"],

  "washing-machine": ["Washing Machine Repair", "वॉशिंग मशीन की मरम्मत"],
  refrigerator: ["Refrigerator Repair", "फ्रिज की मरम्मत"],
  microwave: ["Microwave Repair", "माइक्रोवेव की मरम्मत"],
  geyser: ["Geyser Repair", "गीजर की मरम्मत"],
  ro: ["RO Service", "RO सर्विस"],
  tv: ["TV Repair", "टीवी की मरम्मत"],
  cooler: ["Cooler Repair", "कूलर की मरम्मत"],
  chimney: ["Kitchen Chimney Repair", "किचन चिमनी की मरम्मत"],
  dishwasher: ["Dishwasher Repair", "डिशवॉशर की मरम्मत"],

  "home-deep-cleaning": ["Home Deep Cleaning", "घर की डीप क्लीनिंग"],
  "bathroom-cleaning": ["Bathroom Cleaning", "बाथरूम की सफाई"],
  "kitchen-cleaning": ["Kitchen Cleaning", "किचन की सफाई"],
  "sofa-cleaning": ["Sofa Cleaning", "सोफे की सफाई"],
  "carpet-cleaning": ["Carpet Cleaning", "कारपेट की सफाई"],
  "full-home-cleaning": ["Full Home Cleaning", "पूरे घर की सफाई"],
  "floor-cleaning": ["Floor Cleaning", "फर्श की सफाई"],
  "office-cleaning": ["Office Cleaning", "ऑफिस की सफाई"],

  "furniture-repair": ["Furniture Repair", "फर्नीचर की मरम्मत"],
  "door-repair": ["Door Repair", "दरवाजे की मरम्मत"],
  "door-installation": ["Door Installation", "दरवाजा लगवाना"],
  "window-repair": ["Window Repair", "खिड़की की मरम्मत"],
  "furniture-assembly": ["Furniture Assembly", "फर्नीचर फिटिंग"],
  "cupboard-repair": ["Cupboard Repair", "अलमारी की मरम्मत"],
  "bed-repair": ["Bed Repair", "बेड की मरम्मत"],
  "curtain-rod": ["Curtain Rod Installation", "पर्दे की रॉड लगवाना"],
  "lock-repair": ["Lock Repair", "ताले की मरम्मत"],

  "full-home-painting": ["Full Home Painting", "पूरे घर की पेंटिंग"],
  "room-painting": ["Room Painting", "कमरे की पेंटिंग"],
  "wall-painting": ["Wall Painting", "दीवारों की पेंटिंग"],
  "ceiling-painting": ["Ceiling Painting", "छत की पेंटिंग"],
  "texture-painting": ["Texture Painting", "टेक्सचर पेंटिंग"],
  "exterior-painting": ["Exterior Painting", "बाहरी पेंटिंग"],
  "interior-painting": ["Interior Painting", "इंटीरियर पेंटिंग"],
  "wood-painting": ["Wood Painting", "लकड़ी की पेंटिंग"],

  "home-sanitization": ["Home Sanitization", "घर को सैनिटाइज करना"],
  "office-sanitization": ["Office Sanitization", "ऑफिस को सैनिटाइज करना"],
  "bathroom-sanitization": ["Bathroom Sanitization", "बाथरूम सैनिटाइजेशन"],
  "kitchen-sanitization": ["Kitchen Sanitization", "किचन सैनिटाइजेशन"],
  disinfection: ["Disinfection Service", "कीटाणु नियंत्रण"],

  "cockroach-control": ["Cockroach Control", "कॉकरोच कंट्रोल"],
  "termite-control": ["Termite Control", "दीमक कंट्रोल"],
  "mosquito-control": ["Mosquito Control", "मच्छर कंट्रोल"],
  "ant-control": ["Ant Control", "चींटी कंट्रोल"],
  "rodent-control": ["Rodent Control", "चूहों से छुटकारा"],

  "shelf-installation": ["Shelf Installation", "शेल्फ लगवाना"],
  "picture-hanging": ["Picture Hanging", "फोटो लगवाना"],
  "curtain-installation": ["Curtain Installation", "पर्दे लगवाना"],
  "minor-home-repair": ["Minor Home Repair", "छोटे घरेलू कामों की मरम्मत"],
};

const TEXT = {
  en: {
    title: "Book a Service",
    subtitle: "Trusted professionals, at your doorstep",
    language: "हिंदी",
    selected: "Selected",
    eyebrow: "YOUR SELECTED SERVICE",
    professional: "Professional service request",
    serviceId: "Service ID",
    bookingTitle: "Booking Details",
    bookingSubtitle: "Tell us where and when you need the service",
    name: "Your Full Name",
    namePlaceholder: "Enter your name",
    phone: "Mobile Number",
    phonePlaceholder: "10-digit mobile number",
    city: "City",
    cityPlaceholder: "Enter your city",
    address: "Complete Service Address",
    addressPlaceholder: "House no., street, area, landmark",
    date: "Preferred Date (optional)",
    datePlaceholder: "e.g. 25 Nov 2026",
    time: "Preferred Time",
    times: ["Morning", "Afternoon", "Evening", "Any time"],
    details: "Additional Details (optional)",
    detailsPlaceholder: "Describe the problem or add instructions",
    infoTitle: "Request first, confirmation next",
    infoDescription: "Your booking details will be prepared in WhatsApp. Review the message and send it to submit your request.",
    submit: "Continue with WhatsApp",
    footer: "By continuing, you agree to share your booking details to arrange this service.",
    nameError: "Please enter your name.",
    nameRequired: "Name required",
    phoneError: "Please enter a valid 10-digit Indian mobile number.",
    phoneInvalid: "Invalid mobile number",
    cityError: "Please enter your city.",
    cityRequired: "City required",
    addressError: "Please enter your complete service address.",
    addressRequired: "Address required",
    whatsappError: "Please install WhatsApp or check whether WhatsApp is available on your device.",
    whatsappTitle: "Unable to open WhatsApp",
    messageTitle: "OURHUB SERVICES - NEW BOOKING REQUEST",
    serviceDetails: "SERVICE DETAILS",
    customerDetails: "CUSTOMER DETAILS",
    bookingPreference: "BOOKING PREFERENCE",
    preferredDate: "To be discussed",
    notProvided: "Not provided",
    contact: "Please contact the customer to confirm this booking.",
    sent: "Sent via OurHub Services App",
    service: "Service",
    category: "Category",
    nameLabel: "Name",
  },
  hi: {
    title: "सर्विस बुक करें",
    subtitle: "भरोसेमंद प्रोफेशनल्स, आपके दरवाजे पर",
    language: "English",
    selected: "चयनित",
    eyebrow: "आपकी चुनी हुई सर्विस",
    professional: "प्रोफेशनल सर्विस रिक्वेस्ट",
    serviceId: "सर्विस आईडी",
    bookingTitle: "बुकिंग की जानकारी",
    bookingSubtitle: "बताएं आपको सर्विस कहाँ और कब चाहिए",
    name: "आपका पूरा नाम",
    namePlaceholder: "अपना नाम लिखें",
    phone: "मोबाइल नंबर",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर",
    city: "शहर",
    cityPlaceholder: "अपने शहर का नाम लिखें",
    address: "पूरा सर्विस एड्रेस",
    addressPlaceholder: "मकान नंबर, गली, एरिया और लैंडमार्क",
    date: "सर्विस की तारीख (वैकल्पिक)",
    datePlaceholder: "जैसे 25 Nov 2026",
    time: "सर्विस का पसंदीदा समय",
    times: ["सुबह", "दोपहर", "शाम", "कभी भी"],
    details: "अन्य जानकारी (वैकल्पिक)",
    detailsPlaceholder: "समस्या या जरूरी निर्देश लिखें",
    infoTitle: "पहले रिक्वेस्ट, फिर कन्फर्मेशन",
    infoDescription: "आपकी बुकिंग की जानकारी WhatsApp में तैयार होगी। मैसेज चेक करके अपनी बुकिंग रिक्वेस्ट भेजें।",
    submit: "WhatsApp से आगे बढ़ें",
    footer: "आगे बढ़ने पर आप सर्विस की व्यवस्था के लिए अपनी बुकिंग जानकारी साझा करने की सहमति देते हैं।",
    nameError: "कृपया अपना नाम लिखें।",
    nameRequired: "नाम जरूरी है",
    phoneError: "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर दर्ज करें।",
    phoneInvalid: "गलत मोबाइल नंबर",
    cityError: "कृपया अपने शहर का नाम लिखें।",
    cityRequired: "शहर जरूरी है",
    addressError: "कृपया अपना पूरा सर्विस एड्रेस लिखें।",
    addressRequired: "एड्रेस जरूरी है",
    whatsappError: "कृपया WhatsApp इंस्टॉल करें या अपने फोन में WhatsApp की उपलब्धता जांचें।",
    whatsappTitle: "WhatsApp नहीं खुल पाया",
    messageTitle: "OURHUB SERVICES - नई बुकिंग रिक्वेस्ट",
    serviceDetails: "सर्विस की जानकारी",
    customerDetails: "ग्राहक की जानकारी",
    bookingPreference: "बुकिंग की पसंद",
    preferredDate: "बाद में तय करेंगे",
    notProvided: "नहीं दिया गया",
    contact: "कृपया बुकिंग कन्फर्म करने के लिए ग्राहक से संपर्क करें।",
    sent: "OurHub Services App से भेजा गया",
    service: "सर्विस",
    category: "कैटेगरी",
    nameLabel: "नाम",
  },
};

const TIMES = ["Morning", "Afternoon", "Evening", "Any time"];

function getParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function formatServiceName(value: string, hindi: boolean) {
  const formatted = value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return formatted;
}

export default function ServiceBookingPage() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const lang = language === "hi" ? "hi" : "en";
  const t = TEXT[lang];
  const isHindi = lang === "hi";

  const params = useLocalSearchParams<{
    serviceId?: string | string[];
    serviceName?: string | string[];
    categoryId?: string | string[];
  }>();

  const serviceId = getParam(params.serviceId) ?? "";
  const passedServiceName = getParam(params.serviceName);
  const categoryId = getParam(params.categoryId) ?? "home-services";

  const selectedService = useMemo(() => {
    if (serviceId && SERVICES[serviceId]) {
      return SERVICES[serviceId][isHindi ? 1 : 0];
    }

    if (passedServiceName) {
      return passedServiceName;
    }

    return serviceId
      ? formatServiceName(serviceId, isHindi)
      : isHindi
        ? "होम सर्विस"
        : "Home Service";
  }, [serviceId, passedServiceName, isHindi]);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Ujjain");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Any time");
  const [details, setDetails] = useState("");

  const toggleLanguage = () => {
    setLanguage(isHindi ? "en" : "hi");
  };

  const submitBooking = async () => {
    if (!customerName.trim()) {
      Alert.alert(t.nameRequired, t.nameError);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      Alert.alert(t.phoneInvalid, t.phoneError);
      return;
    }

    if (!city.trim()) {
      Alert.alert(t.cityRequired, t.cityError);
      return;
    }

    if (!address.trim()) {
      Alert.alert(t.addressRequired, t.addressError);
      return;
    }

    const whatsappNumber = "918878632431";

    const timeIndex = TIMES.indexOf(preferredTime);
    const displayedTime = t.times[timeIndex];

    const message = [
      `🙏 *${t.messageTitle}*`,
      "",
      "━━━━━━━━━━━━━━━━━━",
      `🛠️ *${t.serviceDetails}*`,
      "━━━━━━━━━━━━━━━━━━",
      `${t.service}: ${selectedService}`,
      `${t.serviceId}: ${serviceId || "home-service"}`,
      `${t.category}: ${categoryId}`,
      "",
      "━━━━━━━━━━━━━━━━━━",
      `👤 *${t.customerDetails}*`,
      "━━━━━━━━━━━━━━━━━━",
      `${t.nameLabel}: ${customerName.trim()}`,
      `${t.phone}: ${phone.trim()}`,
      `${t.city}: ${city.trim()}`,
      `${t.address}: ${address.trim()}`,
      "",
      "━━━━━━━━━━━━━━━━━━",
      `📅 *${t.bookingPreference}*`,
      "━━━━━━━━━━━━━━━━━━",
      `${t.date}: ${preferredDate.trim() || t.preferredDate}`,
      `${t.time}: ${displayedTime}`,
      `${t.details}: ${details.trim() || t.notProvided}`,
      "",
      t.contact,
      "",
      t.sent,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    try {
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert(t.whatsappTitle, t.whatsappError);
    }
  };

  const renderInput = (
    icon: React.ReactNode,
    label: string,
    placeholder: string,
    value: string,
    onChangeText: (value: string) => void,
    options: {
      multiline?: boolean;
      keyboardType?: "default" | "phone-pad";
      autoCapitalize?: "none" | "sentences" | "words" | "characters";
      maxLength?: number;
    } = {}
  ) => (
    <InputField
      icon={icon}
      label={label}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      {...options}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
              accessibilityRole="button"
            >
              <ArrowLeft size={21} color={WHITE} />
            </Pressable>

            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>{t.title}</Text>
              <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
            </View>

            <Pressable
              onPress={toggleLanguage}
              style={styles.languageButton}
              accessibilityRole="button"
            >
              <Languages size={16} color={GOLD_LIGHT} />
              <Text style={styles.languageText}>{t.language}</Text>
            </Pressable>
          </View>

          <LinearGradient
            colors={["#282013", "#17140F", "#10151D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.selectedCard}
          >
            <View style={styles.selectedTopRow}>
              <View style={styles.serviceIconBox}>
                <CheckCircle2 size={25} color={GOLD_LIGHT} />
              </View>

              <View style={styles.selectedBadge}>
                <CheckCircle2 size={13} color="#8EE0A1" />
                <Text style={styles.selectedBadgeText}>{t.selected}</Text>
              </View>
            </View>

            <Text style={styles.eyebrow}>{t.eyebrow}</Text>
            <Text style={styles.selectedServiceName}>
              {selectedService}
            </Text>

            <View style={styles.serviceMetaRow}>
              <ShieldCheck size={15} color={GOLD_LIGHT} />
              <Text style={styles.serviceMetaText}>
                {t.professional}
              </Text>
            </View>

            <View style={styles.serviceIdRow}>
              <Text style={styles.serviceIdLabel}>{t.serviceId}</Text>
              <Text style={styles.serviceIdValue}>
                {serviceId || "home-service"}
              </Text>
            </View>
          </LinearGradient>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>{t.bookingTitle}</Text>
              <Text style={styles.sectionSubtitle}>
                {t.bookingSubtitle}
              </Text>
            </View>
          </View>

          <View style={styles.formCard}>
            {renderInput(
              <UserRound size={18} color={GOLD_LIGHT} />,
              t.name,
              t.namePlaceholder,
              customerName,
              setCustomerName,
              { autoCapitalize: "words" }
            )}

            {renderInput(
              <Phone size={18} color={GOLD_LIGHT} />,
              t.phone,
              t.phonePlaceholder,
              phone,
              (value) => setPhone(value.replace(/\D/g, "").slice(0, 10)),
              { keyboardType: "phone-pad", maxLength: 10 }
            )}

            {renderInput(
              <MapPin size={18} color={GOLD_LIGHT} />,
              t.city,
              t.cityPlaceholder,
              city,
              setCity,
              { autoCapitalize: "words" }
            )}

            {renderInput(
              <MapPin size={18} color={GOLD_LIGHT} />,
              t.address,
              t.addressPlaceholder,
              address,
              setAddress,
              { multiline: true }
            )}

            {renderInput(
              <CalendarDays size={18} color={GOLD_LIGHT} />,
              t.date,
              t.datePlaceholder,
              preferredDate,
              setPreferredDate
            )}

            <Text style={styles.inputLabel}>{t.time}</Text>

            <View style={styles.timeOptions}>
              {TIMES.map((time, index) => {
                const active = preferredTime === time;

                return (
                  <Pressable
                    key={time}
                    onPress={() => setPreferredTime(time)}
                    style={[
                      styles.timeOption,
                      active && styles.timeOptionActive,
                    ]}
                  >
                    <Clock3
                      size={14}
                      color={active ? "#16120A" : MUTED}
                    />
                    <Text
                      style={[
                        styles.timeOptionText,
                        active && styles.timeOptionTextActive,
                      ]}
                    >
                      {t.times[index]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {renderInput(
              <FileText size={18} color={GOLD_LIGHT} />,
              t.details,
              t.detailsPlaceholder,
              details,
              setDetails,
              { multiline: true }
            )}
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <ShieldCheck size={20} color={GOLD_LIGHT} />
            </View>

            <View style={styles.infoTextWrap}>
              <Text style={styles.infoTitle}>{t.infoTitle}</Text>
              <Text style={styles.infoDescription}>
                {t.infoDescription}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={submitBooking}
            style={({ pressed }) => [
              styles.submitButton,
              pressed && styles.submitButtonPressed,
            ]}
          >
            <LinearGradient
              colors={[GOLD_LIGHT, GOLD]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitGradient}
            >
              <MessageCircle size={20} color="#17120A" />
              <Text style={styles.submitText}>{t.submit}</Text>
              <ChevronRight size={20} color="#17120A" />
            </LinearGradient>
          </Pressable>

          <Text style={styles.footerNote}>{t.footer}</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type InputFieldProps = {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  keyboardType?: "default" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  maxLength?: number;
};

function InputField({
  icon,
  label,
  placeholder,
  value,
  onChangeText,
  multiline = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  maxLength,
}: InputFieldProps) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.inputLabel}>{label}</Text>

      <View
        style={[
          styles.inputContainer,
          multiline && styles.multilineInputContainer,
        ]}
      >
        <View style={styles.inputIcon}>{icon}</View>

        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          placeholder={placeholder}
          placeholderTextColor="#697383"
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
          textAlignVertical={multiline ? "top" : "center"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BG },
  flex: { flex: 1 },
  scrollContent: { paddingHorizontal: 18, paddingBottom: 32 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 22,
    gap: 10,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  headerTitle: { color: WHITE, fontSize: 19, fontWeight: "800" },
  headerSubtitle: { color: MUTED, fontSize: 10, marginTop: 4 },

  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 10,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.10)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.30)",
  },
  languageText: {
    color: GOLD_LIGHT,
    fontSize: 11,
    fontWeight: "800",
  },

  selectedCard: {
    borderRadius: 23,
    padding: 19,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
    marginBottom: 26,
    overflow: "hidden",
  },
  selectedTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  serviceIconBox: {
    width: 49,
    height: 49,
    borderRadius: 16,
    backgroundColor: "rgba(223,174,69,0.12)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "rgba(142,224,161,0.09)",
  },
  selectedBadgeText: {
    color: "#8EE0A1",
    fontSize: 11,
    fontWeight: "700",
  },
  eyebrow: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  selectedServiceName: {
    color: WHITE,
    fontSize: 26,
    fontWeight: "900",
    marginTop: 7,
    marginBottom: 12,
  },
  serviceMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  serviceMetaText: { color: "#C5CAD3", fontSize: 12 },
  serviceIdRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 19,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  serviceIdLabel: { color: MUTED, fontSize: 11 },
  serviceIdValue: {
    color: "#E5C477",
    fontSize: 11,
    fontWeight: "700",
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: { color: WHITE, fontSize: 19, fontWeight: "800" },
  sectionSubtitle: { color: MUTED, fontSize: 11, marginTop: 5 },

  formCard: {
    backgroundColor: CARD,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
  },
  fieldWrap: { marginBottom: 17 },
  inputLabel: {
    color: "#D9DDE5",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 51,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_DARK,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 12,
  },
  multilineInputContainer: {
    minHeight: 86,
    alignItems: "flex-start",
    paddingTop: 12,
  },
  inputIcon: {
    width: 27,
    alignItems: "flex-start",
    paddingTop: 1,
  },
  input: {
    flex: 1,
    minHeight: 49,
    color: WHITE,
    fontSize: 13,
    paddingVertical: 10,
  },
  multilineInput: { minHeight: 62, paddingTop: 0 },

  timeOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 19,
  },
  timeOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_DARK,
  },
  timeOptionActive: {
    backgroundColor: GOLD_LIGHT,
    borderColor: GOLD_LIGHT,
  },
  timeOptionText: {
    color: "#CDD2DC",
    fontSize: 11,
    fontWeight: "600",
  },
  timeOptionTextActive: {
    color: "#17120A",
    fontWeight: "800",
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "rgba(223,174,69,0.07)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.15)",
    borderRadius: 17,
    padding: 14,
    marginTop: 18,
  },
  infoIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(223,174,69,0.10)",
  },
  infoTextWrap: { flex: 1 },
  infoTitle: {
    color: "#F0D59A",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 5,
  },
  infoDescription: {
    color: "#AEB5C1",
    fontSize: 11,
    lineHeight: 17,
  },

  submitButton: {
    borderRadius: 16,
    overflow: "hidden",
    marginTop: 22,
  },
  submitButtonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  submitGradient: {
    minHeight: 57,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  submitText: {
    flex: 1,
    textAlign: "center",
    color: "#17120A",
    fontSize: 14,
    fontWeight: "900",
  },
  footerNote: {
    color: "#6F7887",
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 13,
    paddingHorizontal: 8,
  },
});
