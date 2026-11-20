
import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Linking,
  ActivityIndicator,
} from "react-native";

import { router } from "expo-router";

import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Check,
  Sparkles,
  MapPin,
  User,
  Phone,
  Wrench,
  Monitor,
  PartyPopper,
  Building2,
  Flower2,
  MessageSquare,
  ShieldCheck,
  X,
  CalendarDays,
  Clock,
  ClipboardList,
  Headset,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// -------------------------------------
// COLORS
// -------------------------------------

const C = {
  bg: "#071321",
  card: "#0D1B2B",
  cardLight: "#12243A",
  cardLighter: "#192E45",
  gold: "#F4C542",
  goldLight: "#FFD966",
  white: "#FFFFFF",
  text: "#DCE5F0",
  muted: "#94A3B8",
  border: "#203247",
  green: "#22C55E",
  input: "#091725",
};

// -------------------------------------
// TYPES
// -------------------------------------

type SubService = {
  label: string;
  hindi: string;
};

type Service = {
  id: string;
  label: string;
  hindi: string;
  icon: React.ReactNode;
  subServices: SubService[];
};

// -------------------------------------
// WHATSAPP NUMBER
// -------------------------------------

const WHATSAPP_NUMBER = "918871522143";

// -------------------------------------
// SERVICE DATA
// -------------------------------------

const SERVICES: Service[] = [
  {
    id: "pooja",
    label: "Pooja & Religious Services",
    hindi: "पूजा और धार्मिक सेवाएं",
    icon: <Flower2 size={21} color={C.gold} />,
    subServices: [
      { label: "Griha Pravesh Pooja", hindi: "गृह प्रवेश पूजा" },
      { label: "Satyanarayan Katha", hindi: "सत्यनारायण कथा" },
      { label: "Rudrabhishek", hindi: "रुद्राभिषेक" },
      { label: "Mahamrityunjaya Jaap", hindi: "महामृत्युंजय जाप" },
      { label: "Vastu Pooja", hindi: "वास्तु पूजा" },
      { label: "Marriage Pooja", hindi: "विवाह पूजा" },
      { label: "Navgraha Shanti", hindi: "नवग्रह शांति" },
      { label: "Other Religious Services", hindi: "अन्य धार्मिक सेवाएं" },
    ],
  },
  {
    id: "home",
    label: "Home Services",
    hindi: "होम सर्विसेज",
    icon: <Wrench size={21} color={C.gold} />,
    subServices: [
      { label: "Electrician", hindi: "इलेक्ट्रीशियन" },
      { label: "Plumber", hindi: "प्लंबर" },
      { label: "AC Repair", hindi: "AC रिपेयर" },
      { label: "Carpenter", hindi: "कारपेंटर" },
      { label: "Home Cleaning", hindi: "होम क्लीनिंग" },
      { label: "Painting", hindi: "पेंटिंग" },
      { label: "Appliance Repair", hindi: "इलेक्ट्रॉनिक उपकरण रिपेयर" },
      { label: "Washing Machine Repair", hindi: "वॉशिंग मशीन रिपेयर" },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    hindi: "वेब डेवलपमेंट",
    icon: <Monitor size={21} color={C.gold} />,
    subServices: [
      { label: "Business Website", hindi: "बिजनेस वेबसाइट" },
      { label: "E-commerce Website", hindi: "ई-कॉमर्स वेबसाइट" },
      { label: "Portfolio Website", hindi: "पोर्टफोलियो वेबसाइट" },
      { label: "Website Redesign", hindi: "वेबसाइट रीडिजाइन" },
      { label: "Landing Page", hindi: "लैंडिंग पेज" },
      { label: "Website Maintenance", hindi: "वेबसाइट मेंटेनेंस" },
    ],
  },
  {
    id: "events",
    label: "Event Management",
    hindi: "इवेंट मैनेजमेंट",
    icon: <PartyPopper size={21} color={C.gold} />,
    subServices: [
      { label: "Wedding Planning", hindi: "वेडिंग प्लानिंग" },
      { label: "Birthday Party", hindi: "बर्थडे पार्टी" },
      { label: "Engagement Ceremony", hindi: "सगाई समारोह" },
      { label: "Corporate Events", hindi: "कॉर्पोरेट इवेंट" },
      { label: "Decoration", hindi: "डेकोरेशन" },
      { label: "Catering", hindi: "कैटरिंग" },
      { label: "Other Events", hindi: "अन्य आयोजन" },
    ],
  },
  {
    id: "construction",
    label: "Construction",
    hindi: "कंस्ट्रक्शन",
    icon: <Building2 size={21} color={C.gold} />,
    subServices: [
      { label: "Home Construction", hindi: "मकान निर्माण" },
      { label: "Commercial Construction", hindi: "कमर्शियल निर्माण" },
      { label: "Home Renovation", hindi: "घर का रेनोवेशन" },
      { label: "Interior Design", hindi: "इंटीरियर डिजाइन" },
      { label: "Painting & Finishing", hindi: "पेंटिंग और फिनिशिंग" },
      { label: "Architect Consultation", hindi: "आर्किटेक्ट कंसल्टेशन" },
      { label: "Other Construction Work", hindi: "अन्य निर्माण कार्य" },
    ],
  },
];

// -------------------------------------
// MAIN COMPONENT
// -------------------------------------

export default function BookScreen() {
  // Global language from app header
  const { language } = useLanguage();
  const hi = language === "hi";

  const t = (en: string, hindi: string) => (hi ? hindi : en);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedSubService, setSelectedSubService] = useState("");

  const [dropdownType, setDropdownType] = useState<
    "service" | "subservice" | null
  >(null);

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const selectedSubServices = useMemo(
    () => selectedService?.subServices ?? [],
    [selectedService]
  );

  const selectedSubLabel = selectedSubServices.find(
    (item) => item.label === selectedSubService
  );

  const dropdownOptions =
    dropdownType === "service"
      ? SERVICES
      : selectedSubServices;

  // -----------------------------------
  // SELECT SERVICE
  // -----------------------------------

  const selectService = (service: Service) => {
    setSelectedService(service);
    setSelectedSubService("");
    setDropdownType(null);
  };

  const selectSubService = (value: string) => {
    setSelectedSubService(value);
    setDropdownType(null);
  };

  // -----------------------------------
  // WHATSAPP BOOKING SUBMIT
  // -----------------------------------

  const handleSubmit = async () => {
    if (submitting) return;

    if (!selectedService) {
      Alert.alert(
        t("Select Service", "सर्विस चुनें"),
        t("Please select a main service.", "कृपया मुख्य सर्विस चुनें।")
      );
      return;
    }

    if (!selectedSubService) {
      Alert.alert(
        t("Select Sub-Service", "सब-सर्विस चुनें"),
        t("Please select a sub-service.", "कृपया सब-सर्विस चुनें।")
      );
      return;
    }

    if (!customerName.trim()) {
      Alert.alert(
        t("Enter Name", "नाम दर्ज करें"),
        t("Please enter your name.", "कृपया अपना नाम दर्ज करें।")
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      Alert.alert(
        t("Invalid Mobile Number", "मोबाइल नंबर जांचें"),
        t(
          "Please enter a valid 10-digit Indian mobile number.",
          "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।"
        )
      );
      return;
    }

    if (!location.trim()) {
      Alert.alert(
        t("Enter Location", "लोकेशन दर्ज करें"),
        t("Please enter your service location.", "कृपया अपनी लोकेशन दर्ज करें।")
      );
      return;
    }

    if (!date.trim()) {
      Alert.alert(
        t("Enter Date", "तारीख दर्ज करें"),
        t("Please enter your preferred date.", "कृपया पसंदीदा तारीख दर्ज करें।")
      );
      return;
    }

    // ---------------------------------
    // BOOKING MESSAGE
    // ---------------------------------

    const serviceName = hi
      ? selectedService.hindi
      : selectedService.label;

    const subServiceName = hi
      ? selectedSubLabel?.hindi ?? selectedSubService
      : selectedSubLabel?.label ?? selectedSubService;

    const message = hi
      ? `
*OURHUB SERVICES - नई बुकिंग रिक्वेस्ट*
━━━━━━━━━━━━━━━━━━━━

*ग्राहक की जानकारी*

नाम: ${customerName.trim()}
मोबाइल: ${mobile.trim()}
लोकेशन: ${location.trim()}

*सर्विस की जानकारी*

मुख्य सर्विस: ${serviceName}
सब-सर्विस: ${subServiceName}

पसंदीदा तारीख: ${date.trim()}
पसंदीदा समय: ${time.trim() || "निर्धारित नहीं"}

*अतिरिक्त जानकारी*
${requirements.trim() || "कोई अतिरिक्त जानकारी नहीं"}

━━━━━━━━━━━━━━━━━━━━
OurHub App के माध्यम से बुकिंग अनुरोध भेजा गया।
धन्यवाद!
      `.trim()
      : `
*OURHUB SERVICES - NEW BOOKING REQUEST*
━━━━━━━━━━━━━━━━━━━━

*Customer Details*

Name: ${customerName.trim()}
Mobile: ${mobile.trim()}
Location: ${location.trim()}

*Service Details*

Main Service: ${serviceName}
Sub Service: ${subServiceName}

Preferred Date: ${date.trim()}
Preferred Time: ${time.trim() || "Not specified"}

*Additional Requirements*
${requirements.trim() || "Not specified"}

━━━━━━━━━━━━━━━━━━━━
Booking request submitted through OurHub App.
Thank you!
      `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // ---------------------------------
    // OPEN WHATSAPP
    // ---------------------------------

    try {
      setSubmitting(true);
      await Linking.openURL(whatsappURL);
    } catch (error) {
      Alert.alert(
        t("Unable to Open WhatsApp", "WhatsApp नहीं खुल पाया"),
        t(
          "Please install WhatsApp or check your internet connection and try again.",
          "कृपया WhatsApp इंस्टॉल करें या इंटरनेट कनेक्शन जांचें।"
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  // -----------------------------------
  // RENDER
  // -----------------------------------

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* HEADER */}

          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Pressable
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <ArrowLeft size={20} color={C.white} />
              </Pressable>

              <View>
                <Text style={styles.eyebrow}>OURHUB SERVICES</Text>
                <Text style={styles.headerTitle}>
                  {t("Book a Service", "बुकिंग करें")}
                </Text>
              </View>
            </View>

            <View style={styles.headerBadge}>
              <ShieldCheck size={14} color={C.green} />
              <Text style={styles.headerBadgeText}>
                {t("Easy Booking", "आसान बुकिंग")}
              </Text>
            </View>
          </View>

          {/* INTRO CARD */}

          <View style={styles.introCard}>
            <View style={styles.introGlow} />

            <View style={styles.introIcon}>
              <Sparkles size={23} color={C.gold} />
            </View>

            <View style={styles.introContent}>
              <Text style={styles.introTitle}>
                {t("Your Needs, Our Services", "आपकी जरूरत, हमारी सर्विस")}
              </Text>

              <Text style={styles.introDescription}>
                {t(
                  "Choose your service and share your booking details with us.",
                  "अपनी सर्विस चुनें और बुकिंग की जानकारी हमारे साथ साझा करें।"
                )}
              </Text>
            </View>
          </View>

          {/* FORM HEADING */}

          <View style={styles.formHeading}>
            <View>
              <Text style={styles.formEyebrow}>
                {t("LET'S GET STARTED", "शुरू करते हैं")}
              </Text>

              <Text style={styles.formTitle}>
                {t("Booking Details", "बुकिंग की जानकारी")}
              </Text>
            </View>

            <View style={styles.requiredBadge}>
              <View style={styles.requiredDot} />
              <Text style={styles.requiredText}>
                {t("Required", "अनिवार्य")}
              </Text>
            </View>
          </View>

          {/* FORM CARD */}

          <View style={styles.formCard}>
            {/* MAIN SERVICE */}

            <FormLabel
              title={t("Main Service", "मुख्य सर्विस")}
              required
            />

            <Pressable
              style={[
                styles.dropdown,
                selectedService && styles.dropdownSelected,
              ]}
              onPress={() => setDropdownType("service")}
            >
              <View style={styles.dropdownLeft}>
                <View style={styles.dropdownIcon}>
                  {selectedService?.icon ?? (
                    <ClipboardList size={20} color={C.gold} />
                  )}
                </View>

                <View style={styles.dropdownTextWrap}>
                  <Text style={styles.dropdownHint}>
                    {t("SERVICE CATEGORY", "सर्विस कैटेगरी")}
                  </Text>

                  <Text
                    style={[
                      styles.dropdownText,
                      !selectedService && styles.placeholder,
                    ]}
                    numberOfLines={1}
                  >
                    {selectedService
                      ? hi
                        ? selectedService.hindi
                        : selectedService.label
                      : t("Choose your service", "सर्विस चुनें")}
                  </Text>
                </View>
              </View>

              <ChevronDown size={19} color={C.gold} />
            </Pressable>

            {/* SUB SERVICE */}

            <FormLabel
              title={t("Sub-Service", "सब-सर्विस")}
              required
            />

            <Pressable
              style={[
                styles.dropdown,
                !selectedService && styles.dropdownDisabled,
                selectedSubService && styles.dropdownSelected,
              ]}
              disabled={!selectedService}
              onPress={() => setDropdownType("subservice")}
            >
              <View style={styles.dropdownLeft}>
                <View style={styles.dropdownIcon}>
                  <Wrench size={19} color={C.gold} />
                </View>

                <View style={styles.dropdownTextWrap}>
                  <Text style={styles.dropdownHint}>
                    {t("SELECT SERVICE TYPE", "सर्विस का प्रकार")}
                  </Text>

                  <Text
                    style={[
                      styles.dropdownText,
                      !selectedSubService && styles.placeholder,
                    ]}
                    numberOfLines={1}
                  >
                    {selectedSubLabel
                      ? hi
                        ? selectedSubLabel.hindi
                        : selectedSubLabel.label
                      : selectedService
                      ? t("Choose a sub-service", "सब-सर्विस चुनें")
                      : t("Select service first", "पहले सर्विस चुनें")}
                  </Text>
                </View>
              </View>

              <ChevronDown size={19} color={C.gold} />
            </Pressable>

            <View style={styles.fieldDivider} />

            {/* NAME */}

            <FormLabel
              title={t("Full Name", "पूरा नाम")}
              required
            />

            <InputField
              icon={<User size={19} color={C.gold} />}
              placeholder={t("Enter your full name", "अपना पूरा नाम लिखें")}
              value={customerName}
              onChangeText={setCustomerName}
              autoCapitalize="words"
            />

            {/* MOBILE */}

            <FormLabel
              title={t("Mobile Number", "मोबाइल नंबर")}
              required
            />

            <InputField
              icon={<Phone size={19} color={C.gold} />}
              placeholder={t("10-digit mobile number", "10 अंकों का मोबाइल नंबर")}
              value={mobile}
              onChangeText={(value) =>
                setMobile(value.replace(/\D/g, "").slice(0, 10))
              }
              keyboardType="phone-pad"
              maxLength={10}
            />

            {/* LOCATION */}

            <FormLabel
              title={t("Service Location", "सर्विस लोकेशन")}
              required
            />

            <InputField
              icon={<MapPin size={19} color={C.gold} />}
              placeholder={t(
                "City, area or complete address",
                "शहर, क्षेत्र या पूरा पता"
              )}
              value={location}
              onChangeText={setLocation}
              autoCapitalize="words"
            />

            <View style={styles.fieldDivider} />

            {/* DATE */}

            <FormLabel
              title={t("Preferred Date", "पसंदीदा तारीख")}
              required
            />

            <InputField
              icon={<CalendarDays size={19} color={C.gold} />}
              placeholder="DD/MM/YYYY"
              value={date}
              onChangeText={setDate}
              keyboardType="numbers-and-punctuation"
              maxLength={10}
            />

            {/* TIME */}

            <FormLabel
              title={t("Preferred Time", "पसंदीदा समय")}
            />

            <InputField
              icon={<Clock size={19} color={C.gold} />}
              placeholder={t("e.g. 10:00 AM", "जैसे सुबह 10 बजे")}
              value={time}
              onChangeText={setTime}
            />

            {/* REQUIREMENTS */}

            <FormLabel
              title={t("Additional Requirements", "अतिरिक्त जानकारी")}
            />

            <View style={styles.textAreaContainer}>
              <MessageSquare
                size={19}
                color={C.gold}
                style={{ marginTop: 3 }}
              />

              <TextInput
                style={styles.textArea}
                placeholder={t(
                  "Tell us more about your requirements...",
                  "अपनी जरूरत या काम के बारे में बताएं..."
                )}
                placeholderTextColor="#64748B"
                value={requirements}
                onChangeText={setRequirements}
                multiline
                textAlignVertical="top"
                maxLength={500}
              />
            </View>

            <Text style={styles.charCount}>
              {requirements.length}/500
            </Text>

            {/* SUBMIT BUTTON */}

            <Pressable
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.buttonPressed,
                submitting && styles.submitDisabled,
              ]}
              onPress={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator color={C.bg} />
              ) : (
                <>
                  <View style={styles.submitIcon}>
                    <MessageSquare size={18} color={C.bg} />
                  </View>

                  <Text style={styles.submitButtonText}>
                    {t(
                      "Send Booking on WhatsApp",
                      "WhatsApp पर बुकिंग भेजें"
                    )}
                  </Text>

                  <View style={styles.submitArrow}>
                    <ArrowRight size={18} color={C.bg} />
                  </View>
                </>
              )}
            </Pressable>

            {/* TRUST NOTE */}

            <View style={styles.secureNote}>
              <ShieldCheck size={15} color={C.green} />

              <Text style={styles.secureText}>
                {t(
                  "Your booking details will be shared through WhatsApp.",
                  "आपकी बुकिंग की जानकारी WhatsApp के माध्यम से भेजी जाएगी।"
                )}
              </Text>
            </View>
          </View>

          {/* SUPPORT CARD */}

          <View style={styles.helpCard}>
            <View style={styles.helpIcon}>
              <Headset size={21} color={C.gold} />
            </View>

            <View style={styles.helpContent}>
              <Text style={styles.helpTitle}>
                {t("Need Help With Booking?", "बुकिंग में मदद चाहिए?")}
              </Text>

              <Text style={styles.helpDescription}>
                {t(
                  "Our support team is available to assist you.",
                  "हमारी सपोर्ट टीम आपकी सहायता के लिए उपलब्ध है।"
                )}
              </Text>
            </View>

            <Pressable
              onPress={() => router.push("/(tabs)/help")}
              style={styles.helpArrow}
            >
              <ArrowRight size={19} color={C.gold} />
            </Pressable>
          </View>

          {/* FOOTER */}

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>OurHub Services</Text>
            <Text style={styles.footerTagline}>
              {t("All Services, One Hub.", "सभी सेवाएं, एक ही जगह।")}
            </Text>
          </View>

          <View style={{ height: 25 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* SERVICE DROPDOWN MODAL */}

      <Modal
        visible={dropdownType !== null}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setDropdownType(null)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setDropdownType(null)}
          />

          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalEyebrow}>
                  OURHUB SERVICES
                </Text>

                <Text style={styles.modalTitle}>
                  {dropdownType === "service"
                    ? t("Choose a Service", "मुख्य सर्विस चुनें")
                    : t("Choose a Sub-Service", "सब-सर्विस चुनें")}
                </Text>

                <Text style={styles.modalSubtitle}>
                  {dropdownType === "service"
                    ? t(
                        "Select the category you need",
                        "अपनी जरूरत की कैटेगरी चुनें"
                      )
                    : t(
                        "Select your required service",
                        "अपनी जरूरत की सर्विस चुनें"
                      )}
                </Text>
              </View>

              <Pressable
                style={styles.modalClose}
                onPress={() => setDropdownType(null)}
              >
                <X size={20} color={C.white} />
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.modalOptions}
              contentContainerStyle={{ paddingBottom: 15 }}
            >
              {dropdownOptions.map((item: any) => {
                const isService = dropdownType === "service";

                const active = isService
                  ? selectedService?.id === item.id
                  : selectedSubService === item.label;

                return (
                  <Pressable
                    key={isService ? item.id : item.label}
                    style={({ pressed }) => [
                      styles.option,
                      active && styles.optionActive,
                      pressed && styles.optionPressed,
                    ]}
                    onPress={() =>
                      isService
                        ? selectService(item as Service)
                        : selectSubService(item.label)
                    }
                  >
                    <View style={styles.optionLeft}>
                      {isService ? (
                        <View
                          style={[
                            styles.optionIcon,
                            active && styles.optionIconActive,
                          ]}
                        >
                          {item.icon}
                        </View>
                      ) : (
                        <View
                          style={[
                            styles.optionBullet,
                            active && styles.optionIconActive,
                          ]}
                        >
                          <Sparkles size={15} color={C.gold} />
                        </View>
                      )}

                      <Text
                        style={[
                          styles.optionText,
                          active && styles.optionTextActive,
                        ]}
                      >
                        {hi ? item.hindi : item.label}
                      </Text>
                    </View>

                    {active ? (
                      <View style={styles.optionCheck}>
                        <Check size={15} color={C.bg} />
                      </View>
                    ) : (
                      <ChevronDown
                        size={16}
                        color={C.muted}
                        style={{ transform: [{ rotate: "-90deg" }] }}
                      />
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// -------------------------------------
// FORM LABEL
// -------------------------------------

function FormLabel({
  title,
  required = false,
}: {
  title: string;
  required?: boolean;
}) {
  return (
    <Text style={styles.fieldLabel}>
      {title}
      {required && <Text style={styles.requiredAsterisk}> *</Text>}
    </Text>
  );
}

// -------------------------------------
// INPUT FIELD
// -------------------------------------

function InputField({
  icon,
  ...props
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "phone-pad" | "numbers-and-punctuation";
  maxLength?: number;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}) {
  return (
    <View style={styles.inputContainer}>
      <View style={styles.inputIcon}>{icon}</View>

      <TextInput
        {...props}
        style={styles.input}
        placeholderTextColor="#64748B"
        selectionColor={C.gold}
      />
    </View>
  );
}

// -------------------------------------
// STYLES
// -------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  scrollContent: {
    paddingBottom: 10,
  },

  // HEADER

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 19,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  eyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.7,
    marginBottom: 5,
  },

  headerTitle: {
    color: C.white,
    fontSize: 21,
    fontWeight: "900",
  },

  headerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "rgba(34,197,94,0.08)",
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.2)",
  },

  headerBadgeText: {
    color: C.green,
    fontSize: 9,
    fontWeight: "800",
  },

  // INTRO

  introCard: {
    marginHorizontal: 18,
    marginBottom: 25,
    backgroundColor: "#102238",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#35465B",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    overflow: "hidden",
  },

  introGlow: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(244,197,66,0.06)",
    right: -40,
    top: -60,
  },

  introIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#26364B",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#3A4A5E",
  },

  introContent: {
    flex: 1,
  },

  introTitle: {
    color: C.white,
    fontSize: 13,
    fontWeight: "900",
  },

  introDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  // FORM HEADING

  formHeading: {
    paddingHorizontal: 21,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  formEyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 5,
  },

  formTitle: {
    color: C.white,
    fontSize: 19,
    fontWeight: "900",
  },

  requiredBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    backgroundColor: C.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
  },

  requiredDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.gold,
  },

  requiredText: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "700",
  },

  // FORM CARD

  formCard: {
    marginHorizontal: 16,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 22,
    padding: 16,
  },

  fieldLabel: {
    color: "#E2E8F0",
    fontSize: 11,
    fontWeight: "800",
    marginTop: 17,
    marginBottom: 9,
  },

  requiredAsterisk: {
    color: C.gold,
    fontWeight: "900",
  },

  fieldDivider: {
    height: 1,
    backgroundColor: C.border,
    marginTop: 21,
    marginBottom: 3,
  },

  // DROPDOWN

  dropdown: {
    minHeight: 61,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownSelected: {
    borderColor: "rgba(244,197,66,0.65)",
    backgroundColor: "#0C1C2D",
  },

  dropdownDisabled: {
    opacity: 0.48,
  },

  dropdownLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  dropdownIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#172B40",
    alignItems: "center",
    justifyContent: "center",
  },

  dropdownTextWrap: {
    flex: 1,
  },

  dropdownHint: {
    color: C.muted,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 4,
  },

  dropdownText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "700",
  },

  placeholder: {
    color: "#64748B",
    fontWeight: "500",
  },

  // INPUTS

  inputContainer: {
    minHeight: 54,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  inputIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#172B40",
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    flex: 1,
    color: C.white,
    fontSize: 11,
    paddingVertical: 13,
  },

  // TEXT AREA

  textAreaContainer: {
    minHeight: 115,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
  },

  textArea: {
    flex: 1,
    minHeight: 90,
    color: C.white,
    fontSize: 11,
    lineHeight: 19,
    padding: 0,
  },

  charCount: {
    color: C.muted,
    fontSize: 9,
    textAlign: "right",
    marginTop: 6,
  },

  // SUBMIT BUTTON

  submitButton: {
    minHeight: 56,
    backgroundColor: C.gold,
    borderRadius: 15,
    marginTop: 24,
    paddingLeft: 12,
    paddingRight: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 5,
    shadowColor: C.gold,
    shadowOpacity: 0.2,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  submitIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "rgba(7,19,33,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },

  submitButtonText: {
    flex: 1,
    color: C.bg,
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
    paddingHorizontal: 5,
  },

  submitArrow: {
    width: 37,
    height: 37,
    borderRadius: 11,
    backgroundColor: C.goldLight,
    alignItems: "center",
    justifyContent: "center",
  },

  submitDisabled: {
    opacity: 0.65,
  },

  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  secureNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 15,
    paddingHorizontal: 5,
  },

  secureText: {
    color: C.muted,
    fontSize: 9,
    flex: 1,
    lineHeight: 14,
  },

  // HELP CARD

  helpCard: {
    marginHorizontal: 18,
    marginTop: 22,
    padding: 14,
    backgroundColor: "#102238",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: C.border,
  },

  helpIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#26364B",
    alignItems: "center",
    justifyContent: "center",
  },

  helpContent: {
    flex: 1,
  },

  helpTitle: {
    color: C.white,
    fontSize: 11,
    fontWeight: "900",
  },

  helpDescription: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 5,
  },

  helpArrow: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#26364B",
    alignItems: "center",
    justifyContent: "center",
  },

  // FOOTER

  footer: {
    alignItems: "center",
    marginTop: 25,
    paddingTop: 17,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  footerBrand: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.3,
  },

  footerTagline: {
    color: C.gold,
    fontSize: 9,
    marginTop: 5,
  },

  // MODAL

  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.72)",
  },

  modalSheet: {
    backgroundColor: "#0D1B2B",
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 19,
    paddingTop: 12,
    paddingBottom: 25,
    maxHeight: "82%",
  },

  modalHandle: {
    width: 42,
    height: 4,
    borderRadius: 5,
    backgroundColor: "#536477",
    alignSelf: "center",
    marginBottom: 20,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  modalEyebrow: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 6,
  },

  modalTitle: {
    color: C.white,
    fontSize: 19,
    fontWeight: "900",
  },

  modalSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },

  modalClose: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.cardLight,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
  },

  modalOptions: {
    maxHeight: 430,
  },

  option: {
    minHeight: 59,
    paddingHorizontal: 11,
    marginBottom: 9,
    borderRadius: 14,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  optionActive: {
    borderColor: C.gold,
    backgroundColor: "#172B40",
  },

  optionPressed: {
    opacity: 0.8,
  },

  optionLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  optionIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#26364B",
    alignItems: "center",
    justifyContent: "center",
  },

  optionIconActive: {
    backgroundColor: "rgba(244,197,66,0.13)",
  },

  optionBullet: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#26364B",
    alignItems: "center",
    justifyContent: "center",
  },

  optionText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
    flex: 1,
  },

  optionTextActive: {
    color: C.goldLight,
  },

  optionCheck: {
    width: 25,
    height: 25,
    borderRadius: 9,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
  },
});
