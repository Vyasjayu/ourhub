
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Linking,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Phone,
  Send,
  Sparkles,
  User,
  Users,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react-native";
import { useLanguage } from "@/context/LanguageContext";

// --------------------------------------------------
// COLORS
// --------------------------------------------------

const GOLD = "#DFAE45";
const GOLD_DARK = "#B98526";
const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const SOFT = "#FFFCF6";
const TEXT = "#172033";
const MUTED = "#7B8494";
const BORDER = "#E9ECF2";
const BORDER_GOLD = "#EAD9A8";

// --------------------------------------------------
// DATA
// --------------------------------------------------

const eventTypes = [
  { id: "wedding", en: "Wedding & Shaadi", hi: "वेडिंग और शादी" },
  { id: "birthday", en: "Birthday Parties", hi: "बर्थडे पार्टी" },
  { id: "corporate", en: "Corporate Events", hi: "कॉरपोरेट इवेंट्स" },
  { id: "engagement", en: "Engagement", hi: "सगाई" },
  { id: "baby-shower", en: "Baby Shower", hi: "बेबी शावर" },
  { id: "anniversary", en: "Anniversary", hi: "एनिवर्सरी" },
  { id: "decoration", en: "Decoration", hi: "डेकोरेशन" },
  { id: "catering", en: "Catering", hi: "कैटरिंग" },
  { id: "bridal-entry", en: "Bridal Entry Decoration", hi: "ब्राइडल एंट्री डेकोरेशन" },
  { id: "floral-bridal-entry", en: "Grand Floral Entry", hi: "ग्रैंड फ्लोरल एंट्री" },
  { id: "couple-entry", en: "Couple Entry", hi: "कपल एंट्री" },
  { id: "varmala-entry", en: "Varmala Entry", hi: "वरमाला एंट्री" },
  { id: "gorilla", en: "Giant Gorilla", hi: "जायंट गोरिल्ला" },
  { id: "chhotabheem", en: "Chhota Bheem", hi: "छोटा भीम" },
  { id: "motupatlu", en: "Motu Patlu", hi: "मोटू पतलू" },
  { id: "elephant", en: "Elephant", hi: "हाथी" },
];

const locations = ["Ujjain", "Indore", "Ratlam", "Other"];

const budgets = [
  "Below ₹25,000",
  "₹25,000–₹1 Lakh",
  "₹1–5 Lakh",
  "₹5 Lakh+",
];

// --------------------------------------------------
// SCREEN
// --------------------------------------------------

export default function EventRequestScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    serviceId?: string;
    serviceTitle?: string;
    serviceHref?: string;
  }>();

  const { language } = useLanguage();
  const isHindi = language === "hi";

  const selectedService = eventTypes.find(
    (item) => item.id === params.serviceId
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("Ujjain");
  const [guestCount, setGuestCount] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");

  const label = (en: string, hi: string) => (isHindi ? hi : en);

  const serviceTitle =
    selectedService?.[isHindi ? "hi" : "en"] ||
    params.serviceTitle ||
    (isHindi ? "इवेंट सर्विस" : "Event Service");

  // --------------------------------------------------
  // WHATSAPP SUBMISSION
  // --------------------------------------------------

  const submitRequest = async () => {
    if (!name.trim()) {
      Alert.alert(
        label("Name required", "नाम जरूरी है"),
        label("Please enter your name.", "अपना नाम दर्ज करें।")
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      Alert.alert(
        label("Check mobile number", "मोबाइल नंबर जांचें"),
        label(
          "Enter a valid 10-digit Indian mobile number.",
          "10 अंकों का सही मोबाइल नंबर दर्ज करें।"
        )
      );
      return;
    }

    const message = isHindi
      ? [
          "नमस्ते OurHub! 🙏",
          "",
          "मुझे इवेंट सर्विस बुक/रिक्वेस्ट करनी है।",
          `सर्विस: ${serviceTitle}`,
          `नाम: ${name.trim()}`,
          `मोबाइल नंबर: ${phone.trim()}`,
          `इवेंट की तारीख: ${eventDate || "अभी तय नहीं"}`,
          `लोकेशन: ${location === "Other" ? "अन्य" : location}`,
          `मेहमान: ${guestCount || "नहीं बताया"}`,
          `बजट: ${budget || "सुझाव चाहिए"}`,
          `अन्य जानकारी: ${details.trim() || "नहीं दी गई"}`,
          "",
          "कृपया मुझे सर्विस और कीमत की जानकारी दें।",
        ].join("\n")
      : [
          "Hello OurHub! 👋",
          "",
          "I want to request an event service.",
          `Service: ${serviceTitle}`,
          `Name: ${name.trim()}`,
          `Mobile Number: ${phone.trim()}`,
          `Event Date: ${eventDate || "Not decided"}`,
          `Location: ${location}`,
          `Expected Guests: ${guestCount || "Not specified"}`,
          `Approximate Budget: ${budget || "Need suggestion"}`,
          `Additional Requirements: ${details.trim() || "Not provided"}`,
          "",
          "Please share service details and pricing.",
        ].join("\n");

    const whatsappUrl = `https://wa.me/918878632431?text=${encodeURIComponent(
      message
    )}`;

    try {
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert(
        label("Unable to open WhatsApp", "WhatsApp नहीं खुला"),
        label(
          "Please install WhatsApp or try again.",
          "कृपया WhatsApp इंस्टॉल करें या फिर से कोशिश करें।"
        )
      );
    }
  };

  // --------------------------------------------------
  // REUSABLE INPUT
  // --------------------------------------------------

  const renderInput = (
    title: string,
    icon: React.ReactNode,
    value: string,
    onChangeText: (value: string) => void,
    placeholder: string,
    options?: {
      keyboardType?: "default" | "phone-pad" | "number-pad";
      maxLength?: number;
      autoCapitalize?: "none" | "sentences" | "words" | "characters";
    }
  ) => (
    <>
      <Text style={styles.label}>{title}</Text>

      <View style={styles.inputWrap}>
        {icon}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A0A8B5"
          style={styles.input}
          keyboardType={options?.keyboardType || "default"}
          maxLength={options?.maxLength}
          autoCapitalize={options?.autoCapitalize || "sentences"}
        />
      </View>
    </>
  );

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.page}>

          {/* HEADER */}

          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <ArrowLeft color={TEXT} size={21} />
            </Pressable>

            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>
                {label("Service Request", "सर्विस रिक्वेस्ट")}
              </Text>

              <Text style={styles.headerSubtitle}>
                OURHUB EVENTS
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Sparkles color={GOLD_DARK} size={21} />
            </View>
          </View>

          {/* HERO */}

          <LinearGradient
            colors={["#FFF8E9", "#FFFFFF", "#FFFCF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.heroTopRow}>
              <View style={styles.heroIcon}>
                <Sparkles color={GOLD_DARK} size={23} />
              </View>

              <View style={styles.heroBadge}>
                <ShieldCheck color={GOLD_DARK} size={13} />
                <Text style={styles.heroBadgeText}>OURHUB</Text>
              </View>
            </View>

            <Text style={styles.eyebrow}>
              {label(
                "PERSONALISED EVENT PLANNING",
                "आपके इवेंट की खास प्लानिंग"
              )}
            </Text>

            <Text style={styles.heroTitle}>
              {serviceTitle}
            </Text>

            <Text style={styles.heroDescription}>
              {label(
                "Share your requirements. OurHub will help you plan your event.",
                "अपनी जरूरतें बताएं। OurHub आपके इवेंट की प्लानिंग में मदद करेगा।"
              )}
            </Text>

            <View style={styles.heroBottom}>
              <CheckCircle2 color={GOLD_DARK} size={15} />

              <Text style={styles.heroBottomText}>
                {label(
                  "Trusted Event Support",
                  "भरोसेमंद इवेंट सपोर्ट"
                )}
              </Text>
            </View>
          </LinearGradient>

          {/* FORM CARD */}

          <View style={styles.formCard}>
            <View style={styles.formHeadingRow}>
              <View style={styles.formHeadingIcon}>
                <CalendarDays color={GOLD_DARK} size={20} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>
                  {label(
                    "Tell us about your event",
                    "अपने इवेंट की जानकारी दें"
                  )}
                </Text>

                <Text style={styles.sectionSubtitle}>
                  {label(
                    "Fill in your details to get started",
                    "शुरुआत करने के लिए अपनी जानकारी भरें"
                  )}
                </Text>
              </View>
            </View>

            {/* NAME */}

            {renderInput(
              label("Full Name *", "पूरा नाम *"),
              <User color={GOLD_DARK} size={18} />,
              name,
              setName,
              label("Enter your name", "अपना नाम लिखें"),
              { autoCapitalize: "words" }
            )}

            {/* PHONE */}

            {renderInput(
              label("Mobile Number *", "मोबाइल नंबर *"),
              <Phone color={GOLD_DARK} size={18} />,
              phone,
              (value) => setPhone(value.replace(/\D/g, "").slice(0, 10)),
              label("10-digit mobile number", "10 अंकों का मोबाइल नंबर"),
              { keyboardType: "phone-pad", maxLength: 10 }
            )}

            {/* DATE */}

            {renderInput(
              label("Event Date", "इवेंट की तारीख"),
              <CalendarDays color={GOLD_DARK} size={18} />,
              eventDate,
              setEventDate,
              "DD/MM/YYYY"
            )}

            {/* LOCATION */}

            <Text style={styles.label}>
              {label("Event Location", "इवेंट लोकेशन")}
            </Text>

            <View style={styles.locationGrid}>
              {locations.map((item) => {
                const active = location === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setLocation(item)}
                    style={({ pressed }) => [
                      styles.locationOption,
                      active && styles.locationOptionActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    {active ? (
                      <CheckCircle2
                        size={14}
                        color="#FFFFFF"
                      />
                    ) : (
                      <MapPin
                        size={14}
                        color={GOLD_DARK}
                      />
                    )}

                    <Text
                      style={[
                        styles.locationOptionText,
                        active && styles.locationOptionTextActive,
                      ]}
                    >
                      {item === "Other"
                        ? label("Other", "अन्य")
                        : item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* GUEST COUNT */}

            {renderInput(
              label("Expected Guests", "अनुमानित मेहमान"),
              <Users color={GOLD_DARK} size={18} />,
              guestCount,
              setGuestCount,
              label("e.g. 100", "जैसे 100"),
              { keyboardType: "number-pad" }
            )}

            {/* BUDGET */}

            <Text style={styles.label}>
              {label("Approximate Budget", "अनुमानित बजट")}
            </Text>

            <View style={styles.budgetGrid}>
              {budgets.map((item) => {
                const active = budget === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setBudget(item)}
                    style={({ pressed }) => [
                      styles.budgetOption,
                      active && styles.budgetOptionActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.budgetText,
                        active && styles.budgetTextActive,
                      ]}
                    >
                      {item}
                    </Text>

                    {active && (
                      <CheckCircle2
                        color={GOLD_DARK}
                        size={15}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>

            {/* ADDITIONAL DETAILS */}

            <Text style={styles.label}>
              {label(
                "Additional Requirements",
                "अन्य जरूरतें"
              )}
            </Text>

            <TextInput
              value={details}
              onChangeText={setDetails}
              placeholder={label(
                "Theme, venue, decoration or anything else...",
                "थीम, वेन्यू, डेकोरेशन या कोई अन्य जानकारी..."
              )}
              placeholderTextColor="#A0A8B5"
              style={styles.multilineInput}
              multiline
              textAlignVertical="top"
            />

            {/* SUBMIT */}

            <Pressable
              onPress={submitRequest}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.submitButtonPressed,
              ]}
            >
              <LinearGradient
                colors={["#EBC36F", "#DFAE45", "#D29A31"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.submitGradient}
              >
                <Text style={styles.submitButtonText}>
                  {label(
                    "Send Request on WhatsApp",
                    "WhatsApp पर रिक्वेस्ट भेजें"
                  )}
                </Text>

                <View style={styles.sendIcon}>
                  <Send color="#FFFFFF" size={16} />
                </View>
              </LinearGradient>
            </Pressable>

            {/* PRIVACY */}

            <View style={styles.privacyRow}>
              <ShieldCheck color="#84909F" size={14} />

              <Text style={styles.privacyText}>
                {label(
                  "Your details will be used to help process your service request.",
                  "आपकी जानकारी सर्विस रिक्वेस्ट के लिए इस्तेमाल की जाएगी।"
                )}
              </Text>
            </View>
          </View>

          {/* FOOTER */}

          <View style={styles.footer}>
            <View style={styles.footerLine} />

            <View style={styles.footerBrand}>
              <Sparkles color={GOLD_DARK} size={15} />

              <Text style={styles.footerText}>
                {label(
                  "All Services, One Hub",
                  "सभी सर्विसेज, एक ही हब"
                )}
              </Text>
            </View>

            <Text style={styles.footerSubtext}>
              {label(
                "Let's make your celebration memorable.",
                "आइए आपके सेलिब्रेशन को यादगार बनाएं।"
              )}
            </Text>
          </View>

        </View>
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
    backgroundColor: BG,
  },

  scrollContent: {
    alignItems: "center",
    paddingBottom: Platform.OS === "android" ? 30 : 20,
  },

  page: {
    width: "100%",
    maxWidth: 430,
    paddingHorizontal: 16,
  },

  // HEADER

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 13,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 7,
    elevation: 2,
  },

  headerContent: {
    flex: 1,
  },

  headerTitle: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "800",
  },

  headerSubtitle: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginTop: 4,
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: SOFT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  // HERO

  hero: {
    padding: 19,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    marginTop: 8,
    overflow: "hidden",
  },

  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F8EDCF",
    alignItems: "center",
    justifyContent: "center",
  },

  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  heroBadgeText: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },

  eyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 25,
    lineHeight: 33,
    fontWeight: "900",
    marginTop: 8,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },

  heroBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 17,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: BORDER_GOLD,
  },

  heroBottomText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: "700",
  },

  // FORM CARD

  formCard: {
    padding: 17,
    marginTop: 17,
    borderRadius: 22,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.045,
    shadowRadius: 12,
    elevation: 2,
  },

  formHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },

  formHeadingIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFF7E5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  // INPUTS

  label: {
    color: TEXT,
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 8,
    marginTop: 15,
  },

  inputWrap: {
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
  },

  input: {
    flex: 1,
    color: TEXT,
    fontSize: 12,
    paddingVertical: 13,
  },

  multilineInput: {
    minHeight: 105,
    color: TEXT,
    fontSize: 12,
    lineHeight: 19,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    padding: 13,
  },

  // LOCATION

  locationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  locationOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
  },

  locationOptionActive: {
    backgroundColor: TEXT,
    borderColor: TEXT,
  },

  locationOptionText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: "700",
  },

  locationOptionTextActive: {
    color: "#FFFFFF",
  },

  // BUDGET

  budgetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  budgetOption: {
    width: "48%",
    minHeight: 45,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
  },

  budgetOptionActive: {
    backgroundColor: SOFT,
    borderColor: GOLD,
  },

  budgetText: {
    color: TEXT,
    fontSize: 10,
    textAlign: "center",
    fontWeight: "700",
  },

  budgetTextActive: {
    color: GOLD_DARK,
  },

  // SUBMIT

  submitButton: {
    minHeight: 53,
    borderRadius: 15,
    marginTop: 24,
    overflow: "hidden",
    shadowColor: GOLD_DARK,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },

  submitGradient: {
    minHeight: 53,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
    paddingHorizontal: 12,
  },

  submitButtonText: {
    color: "#30230D",
    fontSize: 12,
    fontWeight: "900",
  },

  sendIcon: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(48,35,13,0.18)",
  },

  submitButtonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  // PRIVACY

  privacyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 14,
    paddingHorizontal: 5,
  },

  privacyText: {
    flex: 1,
    color: MUTED,
    fontSize: 9,
    lineHeight: 15,
    textAlign: "center",
  },

  // FOOTER

  footer: {
    alignItems: "center",
    paddingTop: 23,
    paddingBottom: 10,
  },

  footerLine: {
    width: 55,
    height: 3,
    borderRadius: 5,
    backgroundColor: GOLD,
    marginBottom: 13,
  },

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  footerText: {
    color: TEXT,
    textAlign: "center",
    fontSize: 11,
    fontWeight: "900",
  },

  footerSubtext: {
    color: MUTED,
    textAlign: "center",
    fontSize: 9,
    marginTop: 6,
  },

  pressed: {
    opacity: 0.8,
  },
});
