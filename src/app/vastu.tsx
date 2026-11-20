import React, { useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Modal,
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
import { useRouter } from "expo-router";
import { useLanguage } from "@/context/LanguageContext";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Compass,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Building2,
  X,
} from "lucide-react-native";

type VastuType = "Home" | "Office" | "Shop" | "Factory";

type VastuService = {
  type: VastuType;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  description: string;
  descriptionHi: string;
  price: number;
  icon: React.ComponentType<any>;
  benefits: string[];
  benefitsHi: string[];
};

const WHATSAPP_NUMBER = "918878632431";

const vastuServices: VastuService[] = [
  {
    type: "Home",
    title: "Home Vastu",
    titleHi: "घर वास्तु",
    subtitle: "Vastu consultation for your home",
    subtitleHi: "आपके घर के लिए वास्तु परामर्श",
    description:
      "Apne ghar ke layout, main entrance, kitchen, bedroom, pooja room aur directions ke liye Vastu guidance paayein.",
    descriptionHi:
      "अपने घर के नक्शे, मुख्य द्वार, रसोई, बेडरूम, पूजा घर और दिशाओं के लिए वास्तु मार्गदर्शन प्राप्त करें।",
    price: 5100,
    icon: Home,
    benefits: [
      "Main entrance aur directions ki guidance",
      "Kitchen, bedroom aur pooja room analysis",
      "Room placement aur layout suggestions",
      "Practical Vastu improvement recommendations",
    ],
    benefitsHi: [
      "मुख्य द्वार और दिशाओं के लिए मार्गदर्शन",
      "रसोई, बेडरूम और पूजा घर का विश्लेषण",
      "कमरों की स्थिति और नक्शे के सुझाव",
      "वास्तु सुधार के व्यावहारिक सुझाव",
    ],
  },
  {
    type: "Office",
    title: "Office Vastu",
    titleHi: "ऑफिस वास्तु",
    subtitle: "A better-planned workspace",
    subtitleHi: "बेहतर कार्यस्थल के लिए वास्तु",
    description:
      "Office layout, cabin placement, reception, workstation aur important directions ke liye Vastu consultation.",
    descriptionHi:
      "ऑफिस के नक्शे, केबिन, रिसेप्शन, वर्कस्टेशन और महत्वपूर्ण दिशाओं के लिए वास्तु परामर्श प्राप्त करें।",
    price: 5100,
    icon: Building2,
    benefits: [
      "Office entrance aur layout guidance",
      "Cabin aur workstation placement",
      "Reception aur meeting room suggestions",
      "Workspace planning recommendations",
    ],
    benefitsHi: [
      "ऑफिस के प्रवेश द्वार और नक्शे के लिए मार्गदर्शन",
      "केबिन और वर्कस्टेशन की सही स्थिति के सुझाव",
      "रिसेप्शन और मीटिंग रूम के सुझाव",
      "कार्यस्थल की बेहतर योजना के सुझाव",
    ],
  },
  {
    type: "Shop",
    title: "Shop Vastu",
    titleHi: "दुकान वास्तु",
    subtitle: "Vastu guidance for your shop",
    subtitleHi: "आपकी दुकान के लिए वास्तु मार्गदर्शन",
    description:
      "Shop ke entrance, billing counter, display area aur internal layout ko lekar Vastu guidance paayein.",
    descriptionHi:
      "दुकान के प्रवेश द्वार, बिलिंग काउंटर, डिस्प्ले एरिया और अंदरूनी नक्शे के लिए वास्तु मार्गदर्शन प्राप्त करें।",
    price: 5100,
    icon: Store,
    benefits: [
      "Shop entrance aur direction analysis",
      "Billing counter placement suggestions",
      "Display aur storage area guidance",
      "Practical layout improvement tips",
    ],
    benefitsHi: [
      "दुकान के प्रवेश द्वार और दिशाओं का विश्लेषण",
      "बिलिंग काउंटर की स्थिति के सुझाव",
      "डिस्प्ले और स्टोरेज एरिया के लिए मार्गदर्शन",
      "दुकान के नक्शे में सुधार के व्यावहारिक सुझाव",
    ],
  },
  {
    type: "Factory",
    title: "Factory Vastu",
    titleHi: "फैक्ट्री वास्तु",
    subtitle: "Industrial space consultation",
    subtitleHi: "औद्योगिक परिसर के लिए वास्तु परामर्श",
    description:
      "Factory ke plot, machinery layout, production area, storage aur office placement ke liye Vastu consultation.",
    descriptionHi:
      "फैक्ट्री के प्लॉट, मशीनों की स्थिति, प्रोडक्शन एरिया, स्टोरेज और ऑफिस की जगह के लिए वास्तु परामर्श प्राप्त करें।",
    price: 11000,
    icon: Compass,
    benefits: [
      "Factory plot aur entrance guidance",
      "Machinery aur production area planning",
      "Storage aur office placement suggestions",
      "Industrial layout recommendations",
    ],
    benefitsHi: [
      "फैक्ट्री प्लॉट और प्रवेश द्वार के लिए मार्गदर्शन",
      "मशीनों और प्रोडक्शन एरिया की योजना",
      "स्टोरेज और ऑफिस की स्थिति के सुझाव",
      "औद्योगिक परिसर के नक्शे के लिए सुझाव",
    ],
  },
];

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function VastuPage() {
  const router = useRouter();
  const { language } = useLanguage();

  const isHindi = language === "hi";

  const t = (english: string, hindi: string) =>
    isHindi ? hindi : english;

  const [selectedService, setSelectedService] =
    useState<VastuService | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Ujjain");
  const [state, setState] = useState("Madhya Pradesh");
  const [address, setAddress] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [requirements, setRequirements] = useState("");
  const [sending, setSending] = useState(false);

  const isFormValid = useMemo(
    () =>
      customerName.trim().length >= 2 &&
      /^[6-9]\d{9}$/.test(mobile.trim()) &&
      city.trim().length >= 2 &&
      state.trim().length >= 2,
    [customerName, mobile, city, state]
  );

  const resetForm = () => {
    setCustomerName("");
    setMobile("");
    setEmail("");
    setCity("Ujjain");
    setState("Madhya Pradesh");
    setAddress("");
    setPreferredDate("");
    setPreferredTime("");
    setRequirements("");
  };

  const openBooking = (service: VastuService) => {
    setSelectedService(service);
    resetForm();
  };

  const closeBooking = () => {
    setSelectedService(null);
    setSending(false);
  };

  const submitBooking = async () => {
    if (!selectedService) return;

    if (customerName.trim().length < 2) {
      Alert.alert(
        t("Name required", "नाम आवश्यक है"),
        t(
          "Please enter your full name.",
          "कृपया अपना पूरा नाम दर्ज करें।"
        )
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      Alert.alert(
        t("Invalid mobile number", "गलत मोबाइल नंबर"),
        t(
          "Please enter a valid 10-digit Indian mobile number.",
          "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर दर्ज करें।"
        )
      );
      return;
    }

    if (!city.trim() || !state.trim()) {
      Alert.alert(
        t("Location required", "लोकेशन आवश्यक है"),
        t(
          "Please enter your city and state.",
          "कृपया अपना शहर और राज्य दर्ज करें।"
        )
      );
      return;
    }

    const serviceName = isHindi
      ? selectedService.titleHi
      : selectedService.title;

    const message = isHindi
      ? [
          "🙏 *OurHub Services - वास्तु बुकिंग अनुरोध*",
          "",
          `🏠 *सेवा:* ${serviceName}`,
          `💰 *परामर्श शुल्क:* ${formatPrice(selectedService.price)}`,
          "",
          "👤 *ग्राहक की जानकारी*",
          `नाम: ${customerName.trim()}`,
          `मोबाइल: ${mobile.trim()}`,
          `ईमेल: ${email.trim() || "नहीं दिया गया"}`,
          "",
          "📍 *लोकेशन की जानकारी*",
          `शहर: ${city.trim()}`,
          `राज्य: ${state.trim()}`,
          `पता: ${address.trim() || "नहीं दिया गया"}`,
          "",
          "📅 *पसंदीदा अपॉइंटमेंट*",
          `तारीख: ${preferredDate.trim() || "बात करके तय करेंगे"}`,
          `समय: ${preferredTime.trim() || "बात करके तय करेंगे"}`,
          "",
          "📝 *आपकी आवश्यकता*",
          requirements.trim() || "सामान्य वास्तु परामर्श",
          "",
          "कृपया मेरे वास्तु परामर्श बुकिंग अनुरोध के लिए संपर्क करें।",
          "",
          "OurHub Services द्वारा भेजा गया",
        ].join("\n")
      : [
          "🙏 *OurHub Services - Vastu Booking Request*",
          "",
          `🏠 *Service:* ${serviceName}`,
          `💰 *Consultation Fee:* ${formatPrice(selectedService.price)}`,
          "",
          "👤 *Customer Details*",
          `Name: ${customerName.trim()}`,
          `Mobile: ${mobile.trim()}`,
          `Email: ${email.trim() || "Not provided"}`,
          "",
          "📍 *Location Details*",
          `City: ${city.trim()}`,
          `State: ${state.trim()}`,
          `Address: ${address.trim() || "Not provided"}`,
          "",
          "📅 *Preferred Appointment*",
          `Date: ${preferredDate.trim() || "To be discussed"}`,
          `Time: ${preferredTime.trim() || "To be discussed"}`,
          "",
          "📝 *Requirements*",
          requirements.trim() || "General Vastu consultation",
          "",
          "Please contact me regarding my Vastu consultation booking.",
          "",
          "Sent via OurHub Services",
        ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setSending(true);

    try {
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert(
        t("Unable to open WhatsApp", "WhatsApp नहीं खुल रहा"),
        t(
          "Please install WhatsApp or try again.",
          "कृपया WhatsApp इंस्टॉल करें या दोबारा कोशिश करें।"
        )
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#071321" />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel={t("Go back", "वापस जाएं")}
            >
              <ArrowLeft size={21} color="#F5F7FA" />
            </Pressable>

            <View style={styles.headerText}>
              <Text style={styles.headerEyebrow}>OURHUB SERVICES</Text>
              <Text style={styles.headerTitle}>
                {t("Vastu Consultation", "वास्तु परामर्श")}
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Compass size={22} color="#D4AF37" />
            </View>
          </View>

          {/* Hero */}
          <LinearGradient
            colors={["#182B3D", "#101D2C", "#0A1420"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View style={styles.heroTopRow}>
              <View style={styles.heroBadge}>
                <Sparkles size={13} color="#D4AF37" />
                <Text style={styles.heroBadgeText}>
                  {t("PERSONALIZED GUIDANCE", "व्यक्तिगत मार्गदर्शन")}
                </Text>
              </View>

              <View style={styles.heroIcon}>
                <Compass size={30} color="#D4AF37" />
              </View>
            </View>

            <Text style={styles.heroTitle}>
              {t(
                "Bring harmony to\nyour space.",
                "अपने स्थान में\nसकारात्मक संतुलन लाएं।"
              )}
            </Text>

            <Text style={styles.heroDescription}>
              {t(
                "Request Vastu consultation for your home, office, shop or factory. Select your property and share your booking details.",
                "अपने घर, ऑफिस, दुकान या फैक्ट्री के लिए वास्तु परामर्श का अनुरोध करें। अपनी प्रॉपर्टी चुनें और बुकिंग की जानकारी साझा करें।"
              )}
            </Text>

            <View style={styles.heroFeatures}>
              <View style={styles.heroFeature}>
                <ShieldCheck size={15} color="#D4AF37" />
                <Text style={styles.heroFeatureText}>
                  {t("Personal consultation", "व्यक्तिगत परामर्श")}
                </Text>
              </View>

              <View style={styles.heroFeature}>
                <MessageCircle size={15} color="#D4AF37" />
                <Text style={styles.heroFeatureText}>
                  {t("WhatsApp booking", "WhatsApp बुकिंग")}
                </Text>
              </View>
            </View>
          </LinearGradient>

          {/* Section heading */}
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>
                {t("CHOOSE YOUR PROPERTY", "अपनी प्रॉपर्टी चुनें")}
              </Text>
              <Text style={styles.sectionTitle}>
                {t(
                  "What do you need Vastu for?",
                  "आपको किसके लिए वास्तु चाहिए?"
                )}
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countText}>04</Text>
            </View>
          </View>

          {/* Service Cards */}
          <View style={styles.serviceList}>
            {vastuServices.map((service) => {
              const Icon = service.icon;

              return (
                <Pressable
                  key={service.type}
                  onPress={() => openBooking(service)}
                  style={({ pressed }) => [
                    styles.serviceCard,
                    pressed && styles.cardPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`${t("Book", "बुक करें")} ${
                    isHindi ? service.titleHi : service.title
                  }`}
                >
                  <View style={styles.serviceCardTop}>
                    <LinearGradient
                      colors={["#302914", "#1B1D1A"]}
                      style={styles.serviceIconBox}
                    >
                      <Icon size={25} color="#D4AF37" />
                    </LinearGradient>

                    <View style={styles.servicePriceBox}>
                      <Text style={styles.priceCaption}>
                        {t("STARTING AT", "शुरुआती शुल्क")}
                      </Text>
                      <Text style={styles.servicePrice}>
                        {formatPrice(service.price)}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.serviceTitle}>
                    {isHindi ? service.titleHi : service.title}
                  </Text>

                  <Text style={styles.serviceSubtitle}>
                    {isHindi ? service.subtitleHi : service.subtitle}
                  </Text>

                  <Text style={styles.serviceDescription} numberOfLines={3}>
                    {isHindi
                      ? service.descriptionHi
                      : service.description}
                  </Text>

                  <View style={styles.cardDivider} />

                  <View style={styles.cardBottom}>
                    <View style={styles.detailsLink}>
                      <Text style={styles.detailsLinkText}>
                        {t("View details & book", "जानकारी देखें और बुक करें")}
                      </Text>
                      <ArrowRight size={16} color="#D4AF37" />
                    </View>

                    <View style={styles.chevronCircle}>
                      <ChevronRight size={17} color="#D4AF37" />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Process */}
          <View style={styles.processCard}>
            <Text style={styles.processTitle}>
              {t("How booking works", "बुकिंग कैसे करें")}
            </Text>

            <View style={styles.processStep}>
              <View style={styles.processIcon}>
                <CheckCircle2 size={19} color="#D4AF37" />
              </View>
              <View style={styles.processCopy}>
                <Text style={styles.processStepTitle}>
                  {t("1. Select your property", "1. अपनी प्रॉपर्टी चुनें")}
                </Text>
                <Text style={styles.processStepDescription}>
                  {t(
                    "Choose home, office, shop or factory.",
                    "घर, ऑफिस, दुकान या फैक्ट्री में से चुनें।"
                  )}
                </Text>
              </View>
            </View>

            <View style={styles.processStep}>
              <View style={styles.processIcon}>
                <CalendarDays size={19} color="#D4AF37" />
              </View>
              <View style={styles.processCopy}>
                <Text style={styles.processStepTitle}>
                  {t("2. Share your details", "2. अपनी जानकारी भरें")}
                </Text>
                <Text style={styles.processStepDescription}>
                  {t(
                    "Enter contact information and preferred appointment details.",
                    "अपनी संपर्क जानकारी और पसंदीदा अपॉइंटमेंट का समय भरें।"
                  )}
                </Text>
              </View>
            </View>

            <View style={styles.processStep}>
              <View style={styles.processIcon}>
                <MessageCircle size={19} color="#D4AF37" />
              </View>
              <View style={styles.processCopy}>
                <Text style={styles.processStepTitle}>
                  {t("3. Send on WhatsApp", "3. WhatsApp पर भेजें")}
                </Text>
                <Text style={styles.processStepDescription}>
                  {t(
                    "Your message will open on WhatsApp. Press Send to submit your booking request.",
                    "आपका मैसेज WhatsApp पर खुलेगा। बुकिंग अनुरोध भेजने के लिए Send बटन दबाएं।"
                  )}
                </Text>
              </View>
            </View>
          </View>

          {/* Trust Note */}
          <View style={styles.noteCard}>
            <BadgeCheck size={20} color="#D4AF37" />
            <View style={styles.noteCopy}>
              <Text style={styles.noteTitle}>
                {t("Consultation details", "परामर्श से जुड़ी जानकारी")}
              </Text>
              <Text style={styles.noteText}>
                {t(
                  "Listed fees are for the consultation request. Appointment, service scope and final details will be confirmed by the OurHub team.",
                  "दिखाया गया शुल्क परामर्श अनुरोध के लिए है। अपॉइंटमेंट, सेवा का दायरा और अंतिम जानकारी OurHub टीम द्वारा कन्फर्म की जाएगी।"
                )}
              </Text>
            </View>
          </View>

          <Text style={styles.footerText}>
            OURHUB SERVICES · ALL SERVICES, ONE HUB
          </Text>
        </ScrollView>
      </View>

      {/* Details + Booking Modal */}
      <Modal
        visible={selectedService !== null}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={closeBooking}
        statusBarTranslucent={false}
      >
        <SafeAreaView
          style={styles.modalSafeArea}
          edges={["top", "left", "right", "bottom"]}
        >
          <KeyboardAvoidingView
            style={styles.modalScreen}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Pressable
                onPress={closeBooking}
                style={styles.modalBackButton}
                accessibilityRole="button"
                accessibilityLabel={t("Close booking", "बुकिंग बंद करें")}
              >
                <ArrowLeft size={21} color="#F5F7FA" />
              </Pressable>

              <View style={styles.modalHeaderCopy}>
                <Text style={styles.modalHeaderEyebrow}>
                  OURHUB SERVICES
                </Text>
                <Text style={styles.modalHeaderTitle}>
                  {t("Vastu Details & Booking", "वास्तु जानकारी और बुकिंग")}
                </Text>
              </View>

              <Pressable
                onPress={closeBooking}
                style={styles.closeButton}
                accessibilityRole="button"
                accessibilityLabel={t("Close", "बंद करें")}
              >
                <X size={20} color="#D4AF37" />
              </Pressable>
            </View>

            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalScrollContent}
            >
              {selectedService && (
                <>
                  {/* Selected Service Information */}
                  <LinearGradient
                    colors={["#202B34", "#121D28", "#0C1520"]}
                    style={styles.detailHero}
                  >
                    <View style={styles.detailHeroTop}>
                      <View style={styles.detailServiceIcon}>
                        {React.createElement(selectedService.icon, {
                          size: 30,
                          color: "#D4AF37",
                        })}
                      </View>

                      <View style={styles.selectedBadge}>
                        <CheckCircle2 size={13} color="#D4AF37" />
                        <Text style={styles.selectedBadgeText}>
                          {t("SELECTED", "चुना गया")}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.detailTitle}>
                      {isHindi
                        ? selectedService.titleHi
                        : selectedService.title}
                    </Text>

                    <Text style={styles.detailSubtitle}>
                      {isHindi
                        ? selectedService.subtitleHi
                        : selectedService.subtitle}
                    </Text>

                    <Text style={styles.detailDescription}>
                      {isHindi
                        ? selectedService.descriptionHi
                        : selectedService.description}
                    </Text>

                    <View style={styles.detailPriceRow}>
                      <View>
                        <Text style={styles.detailPriceCaption}>
                          {t("CONSULTATION FEE", "परामर्श शुल्क")}
                        </Text>
                        <Text style={styles.detailPrice}>
                          {formatPrice(selectedService.price)}
                        </Text>
                      </View>

                      <View style={styles.feeTag}>
                        <Text style={styles.feeTagText}>
                          {t("Vastu service", "वास्तु सेवा")}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>

                  {/* Benefits */}
                  <View style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>
                      {t(
                        "What this consultation covers",
                        "इस परामर्श में क्या शामिल है"
                      )}
                    </Text>

                    {(isHindi
                      ? selectedService.benefitsHi
                      : selectedService.benefits
                    ).map((benefit, index) => (
                      <View key={index} style={styles.benefitRow}>
                        <CheckCircle2
                          size={17}
                          color="#D4AF37"
                          style={styles.benefitIcon}
                        />
                        <Text style={styles.benefitText}>{benefit}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.formDivider} />

                  {/* Booking Form */}
                  <View style={styles.formHeading}>
                    <Text style={styles.formEyebrow}>
                      {t(
                        "BOOK YOUR CONSULTATION",
                        "अपना परामर्श बुक करें"
                      )}
                    </Text>
                    <Text style={styles.formTitle}>
                      {t("Your booking details", "आपकी बुकिंग की जानकारी")}
                    </Text>
                    <Text style={styles.formSubtitle}>
                      {t(
                        "Fill in the required details. Your request will open on WhatsApp.",
                        "जरूरी जानकारी भरें। आपका अनुरोध WhatsApp पर खुलेगा।"
                      )}
                    </Text>
                  </View>

                  <Text style={styles.fieldLabel}>
                    {t("Customer name", "ग्राहक का नाम")}{" "}
                    <Text style={styles.requiredStar}>*</Text>
                  </Text>
                  <TextInput
                    value={customerName}
                    onChangeText={setCustomerName}
                    placeholder={t("Enter your full name", "अपना पूरा नाम लिखें")}
                    placeholderTextColor="#718096"
                    style={styles.input}
                    autoCapitalize="words"
                    returnKeyType="next"
                  />

                  <Text style={styles.fieldLabel}>
                    {t("Mobile number", "मोबाइल नंबर")}{" "}
                    <Text style={styles.requiredStar}>*</Text>
                  </Text>
                  <View style={styles.phoneInputWrap}>
                    <Text style={styles.phonePrefix}>+91</Text>
                    <View style={styles.phoneDivider} />
                    <TextInput
                      value={mobile}
                      onChangeText={(value) =>
                        setMobile(value.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder={t(
                        "10-digit mobile number",
                        "10 अंकों का मोबाइल नंबर"
                      )}
                      placeholderTextColor="#718096"
                      keyboardType="phone-pad"
                      maxLength={10}
                      style={styles.phoneInput}
                    />
                  </View>

                  <Text style={styles.fieldLabel}>
                    {t("Email (optional)", "ईमेल (वैकल्पिक)")}
                  </Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder={t(
                      "Enter email address",
                      "अपना ईमेल पता लिखें"
                    )}
                    placeholderTextColor="#718096"
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />

                  <Text style={styles.fieldLabel}>
                    {t("City", "शहर")}{" "}
                    <Text style={styles.requiredStar}>*</Text>
                  </Text>
                  <View style={styles.inputWithIcon}>
                    <MapPin size={17} color="#D4AF37" />
                    <TextInput
                      value={city}
                      onChangeText={setCity}
                      placeholder={t("Enter your city", "अपना शहर लिखें")}
                      placeholderTextColor="#718096"
                      style={styles.iconInput}
                      autoCapitalize="words"
                    />
                  </View>

                  <Text style={styles.fieldLabel}>
                    {t("State", "राज्य")}{" "}
                    <Text style={styles.requiredStar}>*</Text>
                  </Text>
                  <TextInput
                    value={state}
                    onChangeText={setState}
                    placeholder={t("Enter your state", "अपना राज्य लिखें")}
                    placeholderTextColor="#718096"
                    style={styles.input}
                    autoCapitalize="words"
                  />

                  <Text style={styles.fieldLabel}>
                    {t(
                      "Property address (optional)",
                      "प्रॉपर्टी का पता (वैकल्पिक)"
                    )}
                  </Text>
                  <TextInput
                    value={address}
                    onChangeText={setAddress}
                    placeholder={t(
                      "Area, locality or property address",
                      "एरिया, कॉलोनी या प्रॉपर्टी का पता लिखें"
                    )}
                    placeholderTextColor="#718096"
                    style={[styles.input, styles.multilineInput]}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />

                  <Text style={styles.fieldLabel}>
                    {t("Preferred date (optional)", "पसंदीदा तारीख (वैकल्पिक)")}
                  </Text>
                  <View style={styles.inputWithIcon}>
                    <CalendarDays size={17} color="#D4AF37" />
                    <TextInput
                      value={preferredDate}
                      onChangeText={setPreferredDate}
                      placeholder="DD/MM/YYYY"
                      placeholderTextColor="#718096"
                      style={styles.iconInput}
                    />
                  </View>

                  <Text style={styles.fieldLabel}>
                    {t("Preferred time (optional)", "पसंदीदा समय (वैकल्पिक)")}
                  </Text>
                  <View style={styles.inputWithIcon}>
                    <Clock3 size={17} color="#D4AF37" />
                    <TextInput
                      value={preferredTime}
                      onChangeText={setPreferredTime}
                      placeholder={t("e.g. 11:00 AM", "जैसे 11:00 AM")}
                      placeholderTextColor="#718096"
                      style={styles.iconInput}
                    />
                  </View>

                  <Text style={styles.fieldLabel}>
                    {t(
                      "Your requirements (optional)",
                      "आपकी आवश्यकताएं (वैकल्पिक)"
                    )}
                  </Text>
                  <TextInput
                    value={requirements}
                    onChangeText={setRequirements}
                    placeholder={t(
                      "Tell us about your property or Vastu requirements...",
                      "अपनी प्रॉपर्टी या वास्तु से जुड़ी जरूरतों के बारे में बताएं..."
                    )}
                    placeholderTextColor="#718096"
                    style={[styles.input, styles.requirementsInput]}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />

                  {/* Fee Summary */}
                  <View style={styles.summaryCard}>
                    <View style={styles.summaryCopy}>
                      <Text style={styles.summaryLabel}>
                        {t("SELECTED SERVICE", "चुनी गई सेवा")}
                      </Text>
                      <Text style={styles.summaryService}>
                        {isHindi
                          ? selectedService.titleHi
                          : selectedService.title}
                      </Text>
                    </View>

                    <View style={styles.summaryPriceBox}>
                      <Text style={styles.summaryLabel}>
                        {t("FEE", "शुल्क")}
                      </Text>
                      <Text style={styles.summaryPrice}>
                        {formatPrice(selectedService.price)}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={submitBooking}
                    disabled={!isFormValid || sending}
                    style={({ pressed }) => [
                      styles.submitButton,
                      (!isFormValid || sending) &&
                        styles.submitButtonDisabled,
                      pressed &&
                        isFormValid &&
                        styles.submitButtonPressed,
                    ]}
                  >
                    <LinearGradient
                      colors={
                        isFormValid && !sending
                          ? ["#E8C85A", "#D4AF37"]
                          : ["#665D3D", "#665D3D"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.submitGradient}
                    >
                      <MessageCircle size={20} color="#101820" />
                      <Text style={styles.submitButtonText}>
                        {sending
                          ? t(
                              "Opening WhatsApp...",
                              "WhatsApp खुल रहा है..."
                            )
                          : t(
                              "Book via WhatsApp",
                              "WhatsApp से बुक करें"
                            )}
                      </Text>
                      <ArrowRight size={19} color="#101820" />
                    </LinearGradient>
                  </Pressable>

                  <Text style={styles.submitDisclaimer}>
                    {t(
                      "After WhatsApp opens, review the message and press Send. Booking confirmation will be shared separately.",
                      "WhatsApp खुलने के बाद मैसेज चेक करें और Send दबाएं। बुकिंग की पुष्टि अलग से दी जाएगी।"
                    )}
                  </Text>

                  <Pressable
                    onPress={closeBooking}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelButtonText}>
                      {t("Cancel booking", "बुकिंग रद्द करें")}
                    </Text>
                  </Pressable>
                </>
              )}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#071321" },
  screen: { flex: 1, backgroundColor: "#071321" },
  scrollContent: { paddingHorizontal: 18, paddingBottom: 30 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 22,
    gap: 12,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#263748",
    backgroundColor: "#101E2D",
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  headerEyebrow: {
    color: "#D4AF37",
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 4,
  },
  headerTitle: { color: "#F7F8FA", fontSize: 19, fontWeight: "800" },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#171D20",
    borderWidth: 1,
    borderColor: "#4A4125",
    alignItems: "center",
    justifyContent: "center",
  },

  heroCard: {
    borderRadius: 25,
    padding: 21,
    borderWidth: 1,
    borderColor: "#35404A",
    overflow: "hidden",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#25261F",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#514626",
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  heroBadgeText: {
    color: "#E5C65D",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#20231F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#4D4427",
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 31,
    lineHeight: 39,
    fontWeight: "900",
    marginTop: 15,
    letterSpacing: -0.7,
  },
  heroDescription: {
    color: "#B7C3CF",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  heroFeatures: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 13,
    marginTop: 20,
  },
  heroFeature: { flexDirection: "row", alignItems: "center", gap: 6 },
  heroFeatureText: { color: "#E0E6EC", fontSize: 11, fontWeight: "600" },

  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 29,
    marginBottom: 15,
  },
  sectionEyebrow: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginBottom: 7,
  },
  sectionTitle: {
    color: "#F6F7F9",
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  countBadge: {
    width: 39,
    height: 39,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#3D3827",
    backgroundColor: "#171D21",
    alignItems: "center",
    justifyContent: "center",
  },
  countText: { color: "#D4AF37", fontSize: 13, fontWeight: "900" },

  serviceList: { gap: 13 },
  serviceCard: {
    backgroundColor: "#0D1A28",
    borderWidth: 1,
    borderColor: "#243447",
    borderRadius: 22,
    padding: 17,
  },
  cardPressed: { opacity: 0.8, transform: [{ scale: 0.99 }] },
  serviceCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  serviceIconBox: {
    width: 53,
    height: 53,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#514526",
  },
  servicePriceBox: { alignItems: "flex-end" },
  priceCaption: {
    color: "#8593A1",
    fontSize: 8,
    letterSpacing: 1.1,
    fontWeight: "800",
    marginBottom: 5,
  },
  servicePrice: { color: "#E7C857", fontSize: 20, fontWeight: "900" },
  serviceTitle: { color: "#F7F8FA", fontSize: 20, fontWeight: "800" },
  serviceSubtitle: {
    color: "#D4AF37",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 5,
  },
  serviceDescription: {
    color: "#9EADBB",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#243344",
    marginTop: 16,
    marginBottom: 13,
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  detailsLink: { flexDirection: "row", alignItems: "center", gap: 8 },
  detailsLinkText: { color: "#E1C45A", fontSize: 12, fontWeight: "800" },
  chevronCircle: {
    width: 29,
    height: 29,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#4A4228",
    backgroundColor: "#1C211F",
    alignItems: "center",
    justifyContent: "center",
  },

  processCard: {
    marginTop: 23,
    padding: 18,
    borderRadius: 22,
    backgroundColor: "#0C1926",
    borderWidth: 1,
    borderColor: "#253649",
  },
  processTitle: {
    color: "#F4F6F8",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 19,
  },
  processStep: { flexDirection: "row", gap: 12, marginBottom: 18 },
  processIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#24241D",
    borderWidth: 1,
    borderColor: "#4A4126",
    alignItems: "center",
    justifyContent: "center",
  },
  processCopy: { flex: 1, paddingTop: 2 },
  processStepTitle: { color: "#E9EDF1", fontSize: 13, fontWeight: "800" },
  processStepDescription: {
    color: "#95A5B4",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 4,
  },

  noteCard: {
    flexDirection: "row",
    gap: 11,
    padding: 15,
    marginTop: 15,
    borderRadius: 17,
    backgroundColor: "#151C20",
    borderWidth: 1,
    borderColor: "#383725",
  },
  noteCopy: { flex: 1 },
  noteTitle: {
    color: "#E9D27B",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 5,
  },
  noteText: { color: "#A9B3BB", fontSize: 11, lineHeight: 18 },
  footerText: {
    color: "#536373",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
    textAlign: "center",
    marginTop: 25,
    marginBottom: 5,
  },

  // Booking modal
  modalSafeArea: { flex: 1, backgroundColor: "#071321" },
  modalScreen: { flex: 1, backgroundColor: "#071321" },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 17,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#203043",
  },
  modalBackButton: {
    width: 41,
    height: 41,
    borderRadius: 14,
    backgroundColor: "#122132",
    borderWidth: 1,
    borderColor: "#2A3B4D",
    alignItems: "center",
    justifyContent: "center",
  },
  modalHeaderCopy: { flex: 1 },
  modalHeaderEyebrow: {
    color: "#D4AF37",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  modalHeaderTitle: { color: "#F4F6F8", fontSize: 15, fontWeight: "800" },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#211F18",
    borderWidth: 1,
    borderColor: "#4A4026",
    alignItems: "center",
    justifyContent: "center",
  },
  modalScrollContent: {
    paddingHorizontal: 18,
    paddingTop: 17,
    paddingBottom: 40,
  },

  detailHero: {
    borderRadius: 23,
    padding: 19,
    borderWidth: 1,
    borderColor: "#35404A",
  },
  detailHeroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },
  detailServiceIcon: {
    width: 59,
    height: 59,
    borderRadius: 18,
    backgroundColor: "#29271D",
    borderWidth: 1,
    borderColor: "#554A28",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 30,
    backgroundColor: "#24251E",
    borderWidth: 1,
    borderColor: "#4A4228",
  },
  selectedBadgeText: {
    color: "#E7CC69",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  detailTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: -0.6,
  },
  detailSubtitle: {
    color: "#D8BD59",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
  },
  detailDescription: {
    color: "#B1BFCC",
    fontSize: 12,
    lineHeight: 20,
    marginTop: 13,
  },
  detailPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 19,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#34404B",
  },
  detailPriceCaption: {
    color: "#8D9AA6",
    fontSize: 9,
    letterSpacing: 1.2,
    fontWeight: "800",
  },
  detailPrice: {
    color: "#E7CA5B",
    fontSize: 27,
    fontWeight: "900",
    marginTop: 4,
  },
  feeTag: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: "#1D2A30",
    borderWidth: 1,
    borderColor: "#34454A",
  },
  feeTagText: { color: "#C4D0D6", fontSize: 10, fontWeight: "700" },

  detailSection: { marginTop: 23 },
  detailSectionTitle: {
    color: "#F2F5F7",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 14,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 10,
  },
  benefitIcon: { marginTop: 1 },
  benefitText: {
    color: "#B7C3CE",
    fontSize: 12,
    lineHeight: 19,
    flex: 1,
  },
  formDivider: {
    height: 1,
    backgroundColor: "#263648",
    marginTop: 11,
    marginBottom: 22,
  },
  formHeading: { marginBottom: 19 },
  formEyebrow: {
    color: "#D4AF37",
    fontSize: 9,
    letterSpacing: 1.6,
    fontWeight: "900",
    marginBottom: 7,
  },
  formTitle: { color: "#F7F8FA", fontSize: 22, fontWeight: "900" },
  formSubtitle: {
    color: "#9CAAB8",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  fieldLabel: {
    color: "#DCE3E9",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 15,
  },
  requiredStar: { color: "#E5C357" },
  input: {
    minHeight: 49,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#2B3D50",
    backgroundColor: "#0D1B2A",
    paddingHorizontal: 14,
    color: "#F4F6F8",
    fontSize: 13,
  },
  phoneInputWrap: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#2B3D50",
    backgroundColor: "#0D1B2A",
    paddingHorizontal: 14,
  },
  phonePrefix: { color: "#E4C45B", fontSize: 13, fontWeight: "800" },
  phoneDivider: {
    width: 1,
    height: 23,
    backgroundColor: "#344658",
    marginHorizontal: 12,
  },
  phoneInput: {
    flex: 1,
    paddingVertical: 12,
    color: "#F4F6F8",
    fontSize: 13,
  },
  inputWithIcon: {
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#2B3D50",
    backgroundColor: "#0D1B2A",
    paddingHorizontal: 13,
  },
  iconInput: {
    flex: 1,
    minHeight: 48,
    color: "#F4F6F8",
    fontSize: 13,
  },
  multilineInput: { minHeight: 83, paddingTop: 13 },
  requirementsInput: { minHeight: 100, paddingTop: 13 },

  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 23,
    padding: 16,
    borderRadius: 17,
    backgroundColor: "#111E2B",
    borderWidth: 1,
    borderColor: "#3C3C2B",
  },
  summaryCopy: { flex: 1, paddingRight: 8 },
  summaryLabel: {
    color: "#8F9DAB",
    fontSize: 8,
    letterSpacing: 1.2,
    fontWeight: "900",
    marginBottom: 6,
  },
  summaryService: { color: "#F0F3F5", fontSize: 14, fontWeight: "800" },
  summaryPriceBox: { alignItems: "flex-end" },
  summaryPrice: { color: "#E7CA5B", fontSize: 20, fontWeight: "900" },

  submitButton: { marginTop: 17, borderRadius: 15, overflow: "hidden" },
  submitButtonDisabled: { opacity: 0.6 },
  submitButtonPressed: { opacity: 0.85 },
  submitGradient: {
    minHeight: 55,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  submitButtonText: {
    color: "#101820",
    fontSize: 14,
    fontWeight: "900",
    flex: 1,
    textAlign: "center",
  },
  submitDisclaimer: {
    color: "#8999A8",
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 12,
    paddingHorizontal: 8,
  },
  cancelButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    marginTop: 5,
  },
  cancelButtonText: { color: "#B2BFCA", fontSize: 12, fontWeight: "700" },
});