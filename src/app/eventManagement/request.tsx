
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
} from "lucide-react-native";
import { useLanguage } from "@/context/LanguageContext";

const GOLD = "#DFAE45";
const BG = "#050B14";
const CARD = "#0D1521";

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

  const serviceTitle =
    selectedService?.[isHindi ? "hi" : "en"] ||
    params.serviceTitle ||
    (isHindi ? "इवेंट सर्विस" : "Event Service");

  const submitRequest = async () => {
    if (!name.trim()) {
      Alert.alert(
        isHindi ? "नाम जरूरी है" : "Name required",
        isHindi ? "अपना नाम दर्ज करें।" : "Please enter your name."
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      Alert.alert(
        isHindi ? "मोबाइल नंबर जांचें" : "Check mobile number",
        isHindi
          ? "10 अंकों का सही मोबाइल नंबर दर्ज करें।"
          : "Enter a valid 10-digit Indian mobile number."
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
        ].join("\\n")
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
        ].join("\\n");

    const whatsappUrl = `https://wa.me/918878632431?text=${encodeURIComponent(message)}`;

    try {
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert(
        isHindi ? "WhatsApp नहीं खुला" : "Unable to open WhatsApp",
        isHindi
          ? "कृपया WhatsApp इंस्टॉल करें या फिर से कोशिश करें।"
          : "Please install WhatsApp or try again."
      );
    }
  };

  const label = (en: string, hi: string) => (isHindi ? hi : en);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft color="#FFFFFF" size={21} />
            </Pressable>

            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>
                {label("Service Request", "सर्विस रिक्वेस्ट")}
              </Text>
              <Text style={styles.headerSubtitle}>OURHUB EVENTS</Text>
            </View>

            <Sparkles color={GOLD} size={23} />
          </View>

          <LinearGradient
            colors={["#211A0B", "#101722", "#0D1521"]}
            style={styles.hero}
          >
            <View style={styles.heroIcon}>
              <Sparkles color={GOLD} size={23} />
            </View>

            <Text style={styles.eyebrow}>
              {label("PERSONALISED EVENT PLANNING", "आपके इवेंट की खास प्लानिंग")}
            </Text>

            <Text style={styles.heroTitle}>{serviceTitle}</Text>

            <Text style={styles.heroDescription}>
              {label(
                "Share your requirements. OurHub will help you plan your event.",
                "अपनी जरूरतें बताएं। OurHub आपके इवेंट की प्लानिंग में मदद करेगा।"
              )}
            </Text>
          </LinearGradient>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>
              {label("Tell us about your event", "अपने इवेंट की जानकारी दें")}
            </Text>

            <Text style={styles.label}>{label("Full Name *", "पूरा नाम *")}</Text>
            <View style={styles.inputWrap}>
              <User color={GOLD} size={18} />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder={label("Enter your name", "अपना नाम लिखें")}
                placeholderTextColor="#758091"
                style={styles.input}
                autoCapitalize="words"
              />
            </View>

            <Text style={styles.label}>
              {label("Mobile Number *", "मोबाइल नंबर *")}
            </Text>
            <View style={styles.inputWrap}>
              <Phone color={GOLD} size={18} />
              <TextInput
                value={phone}
                onChangeText={(value) =>
                  setPhone(value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="10-digit mobile number"
                placeholderTextColor="#758091"
                style={styles.input}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>

            <Text style={styles.label}>
              {label("Event Date", "इवेंट की तारीख")}
            </Text>
            <View style={styles.inputWrap}>
              <CalendarDays color={GOLD} size={18} />
              <TextInput
                value={eventDate}
                onChangeText={setEventDate}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#758091"
                style={styles.input}
              />
            </View>

            <Text style={styles.label}>{label("Event Location", "इवेंट लोकेशन")}</Text>
            <View style={styles.locationGrid}>
              {locations.map((item) => {
                const active = location === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setLocation(item)}
                    style={[
                      styles.locationOption,
                      active && styles.locationOptionActive,
                    ]}
                  >
                    <MapPin
                      size={14}
                      color={active ? "#08090B" : GOLD}
                    />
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

            <Text style={styles.label}>
              {label("Expected Guests", "अनुमानित मेहमान")}
            </Text>
            <View style={styles.inputWrap}>
              <User color={GOLD} size={18} />
              <TextInput
                value={guestCount}
                onChangeText={setGuestCount}
                placeholder={label("e.g. 100", "जैसे 100")}
                placeholderTextColor="#758091"
                style={styles.input}
                keyboardType="number-pad"
              />
            </View>

            <Text style={styles.label}>
              {label("Approximate Budget", "अनुमानित बजट")}
            </Text>
            <View style={styles.budgetGrid}>
              {["Below ₹25,000", "₹25,000–₹1 Lakh", "₹1–5 Lakh", "₹5 Lakh+"].map(
                (item) => {
                  const active = budget === item;
                  return (
                    <Pressable
                      key={item}
                      onPress={() => setBudget(item)}
                      style={[
                        styles.budgetOption,
                        active && styles.budgetOptionActive,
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
                    </Pressable>
                  );
                }
              )}
            </View>

            <Text style={styles.label}>
              {label("Additional Requirements", "अन्य जरूरतें")}
            </Text>
            <TextInput
              value={details}
              onChangeText={setDetails}
              placeholder={label(
                "Theme, venue, decoration or anything else...",
                "थीम, वेन्यू, डेकोरेशन या कोई अन्य जानकारी..."
              )}
              placeholderTextColor="#758091"
              style={[styles.input, styles.multilineInput]}
              multiline
              textAlignVertical="top"
            />

            <Pressable
              onPress={submitRequest}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && { opacity: 0.85 },
              ]}
            >
              <Text style={styles.submitButtonText}>
                {label("Send Request on WhatsApp", "WhatsApp पर रिक्वेस्ट भेजें")}
              </Text>
              <Send color="#08090B" size={17} />
            </Pressable>

            <Text style={styles.privacyText}>
              {label(
                "Your details will be used to help process your service request.",
                "आपकी जानकारी सर्विस रिक्वेस्ट के लिए इस्तेमाल की जाएगी।"
              )}
            </Text>
          </View>

          <Text style={styles.footerText}>
            {label("All Services, One Hub", "सभी सर्विसेज, एक ही हब")}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BG },
  scrollContent: {
    alignItems: "center",
    paddingBottom: Platform.OS === "android" ? 30 : 20,
  },
  page: { width: "100%", maxWidth: 430, paddingHorizontal: 16 },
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
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  headerSubtitle: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 4,
  },
  hero: {
    padding: 19,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.27)",
    marginTop: 8,
  },
  heroIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "rgba(223,174,69,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 32,
    fontWeight: "900",
    marginTop: 8,
  },
  heroDescription: {
    color: "#B4BDCA",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  formCard: {
    padding: 17,
    marginTop: 17,
    borderRadius: 22,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "900",
    marginBottom: 15,
  },
  label: {
    color: "#DDE2E9",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 14,
  },
  inputWrap: {
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "#080F19",
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 12,
    paddingVertical: 13,
  },
  multilineInput: {
    minHeight: 100,
    flex: 0,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "#080F19",
    padding: 13,
  },
  locationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  locationOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: "#080F19",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  locationOptionActive: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },
  locationOptionText: { color: "#DDE2E9", fontSize: 10, fontWeight: "700" },
  locationOptionTextActive: { color: "#08090B" },
  budgetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  budgetOption: {
    width: "48%",
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 9,
    borderRadius: 11,
    backgroundColor: "#080F19",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  budgetOptionActive: {
    backgroundColor: "rgba(223,174,69,0.13)",
    borderColor: GOLD,
  },
  budgetText: {
    color: "#C4CBD5",
    fontSize: 10,
    textAlign: "center",
    fontWeight: "700",
  },
  budgetTextActive: { color: GOLD },
  submitButton: {
    minHeight: 51,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: GOLD,
    borderRadius: 15,
    marginTop: 24,
  },
  submitButtonText: {
    color: "#08090B",
    fontSize: 12,
    fontWeight: "900",
  },
  privacyText: {
    color: "#758091",
    fontSize: 9,
    lineHeight: 15,
    textAlign: "center",
    marginTop: 13,
  },
  footerText: {
    color: "#687384",
    textAlign: "center",
    fontSize: 10,
    paddingVertical: 22,
  },
});
