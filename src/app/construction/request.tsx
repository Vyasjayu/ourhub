
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Home,
  IndianRupee,
  MapPin,
  Phone,
  Ruler,
  Sparkles,
  User,
  X,
} from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

type LanguageText = {
  en: string;
  hi: string;
};

type ProjectType = {
  id: string;
  title: LanguageText;
  subtitle: LanguageText;
  icon: typeof Home;
};

const GOLD = "#DFAE45";
const GOLD_DARK = "#A97820";
const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CARD_SOFT = "#FFFCF6";
const TEXT = "#172033";
const MUTED = "#7B8494";
const BORDER = "#E8EAF0";
const BORDER_GOLD = "#EAD9A8";

const projectTypes: ProjectType[] = [
  {
    id: "independent-house",
    title: { en: "Independent House", hi: "इंडिपेंडेंट हाउस" },
    subtitle: {
      en: "Complete residential construction",
      hi: "पूरा रेजिडेंशियल कंस्ट्रक्शन",
    },
    icon: Home,
  },
  {
    id: "duplex",
    title: { en: "Duplex Home", hi: "डुप्लेक्स होम" },
    subtitle: {
      en: "Two-floor residential home",
      hi: "दो मंजिला रेजिडेंशियल होम",
    },
    icon: Building2,
  },
  {
    id: "villa",
    title: { en: "Villa", hi: "विला" },
    subtitle: {
      en: "Premium custom construction",
      hi: "प्रीमियम कस्टम कंस्ट्रक्शन",
    },
    icon: Sparkles,
  },
  {
    id: "floor-construction",
    title: { en: "Floor Construction", hi: "फ्लोर कंस्ट्रक्शन" },
    subtitle: {
      en: "Add another floor",
      hi: "एक और फ्लोर बनवाएं",
    },
    icon: Building2,
  },
  {
    id: "home-extension",
    title: { en: "Home Extension", hi: "होम एक्सटेंशन" },
    subtitle: {
      en: "Extend your existing home",
      hi: "अपने मौजूदा घर का विस्तार करें",
    },
    icon: Home,
  },
  {
    id: "custom-project",
    title: { en: "Custom Project", hi: "कस्टम प्रोजेक्ट" },
    subtitle: {
      en: "Tell us your requirements",
      hi: "अपनी जरूरत हमें बताएं",
    },
    icon: Ruler,
  },
];

const plotSizes: LanguageText[] = [
  { en: "Below 500 sq.ft", hi: "500 वर्ग फुट से कम" },
  { en: "500 - 1000 sq.ft", hi: "500 - 1000 वर्ग फुट" },
  { en: "1000 - 2000 sq.ft", hi: "1000 - 2000 वर्ग फुट" },
  { en: "2000 - 3000 sq.ft", hi: "2000 - 3000 वर्ग फुट" },
  { en: "Above 3000 sq.ft", hi: "3000 वर्ग फुट से अधिक" },
];

const floors: LanguageText[] = [
  { en: "Ground Floor", hi: "ग्राउंड फ्लोर" },
  { en: "G + 1", hi: "G + 1" },
  { en: "G + 2", hi: "G + 2" },
  { en: "G + 3", hi: "G + 3" },
  { en: "Custom", hi: "कस्टम" },
];

const budgets: LanguageText[] = [
  { en: "Below ₹10 Lakh", hi: "₹10 लाख से कम" },
  { en: "₹10 - ₹25 Lakh", hi: "₹10 - ₹25 लाख" },
  { en: "₹25 - ₹50 Lakh", hi: "₹25 - ₹50 लाख" },
  { en: "₹50 Lakh - ₹1 Crore", hi: "₹50 लाख - ₹1 करोड़" },
  { en: "Above ₹1 Crore", hi: "₹1 करोड़ से अधिक" },
  { en: "Need Expert Advice", hi: "एक्सपर्ट की सलाह चाहिए" },
];

const timelines = [
  {
    id: "immediately",
    title: { en: "Immediately", hi: "तुरंत" },
    subtitle: {
      en: "Ready to start soon",
      hi: "जल्द शुरू करने के लिए तैयार",
    },
  },
  {
    id: "1-3-months",
    title: { en: "1 - 3 Months", hi: "1 - 3 महीने" },
    subtitle: {
      en: "Planning stage",
      hi: "प्लानिंग स्टेज",
    },
  },
  {
    id: "3-6-months",
    title: { en: "3 - 6 Months", hi: "3 - 6 महीने" },
    subtitle: {
      en: "Future planning",
      hi: "भविष्य की प्लानिंग",
    },
  },
  {
    id: "exploring",
    title: { en: "Just Exploring", hi: "अभी जानकारी ले रहा हूं" },
    subtitle: {
      en: "Need information first",
      hi: "पहले जानकारी चाहिए",
    },
  },
];

const serviceNames: Record<string, LanguageText> = {
  "home-construction": {
    en: "Home Construction",
    hi: "होम कंस्ट्रक्शन",
  },
  renovation: {
    en: "Home Renovation",
    hi: "होम रिनोवेशन",
  },
  interior: {
    en: "Interior Work",
    hi: "इंटीरियर वर्क",
  },
  construction: {
    en: "Construction",
    hi: "कंस्ट्रक्शन",
  },
};

type IconType = typeof Home;

export default function ConstructionRequestScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ service?: string }>();
  const { language } = useLanguage();

  const lang = language === "hi" ? "hi" : "en";
  const isHindi = lang === "hi";

  const service =
    typeof params.service === "string"
      ? params.service
      : "construction";

  const serviceName = useMemo(
    () => (serviceNames[service] ?? serviceNames.construction)[lang],
    [service, lang]
  );

  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("");
  const [plotSize, setPlotSize] = useState("");
  const [floor, setFloor] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const totalSteps = 5;
  const progress = step / totalSteps;

  const t = {
    request: isHindi ? "प्रोजेक्ट रिक्वेस्ट" : "Project Request",
    selected: isHindi ? "आपकी चुनी हुई सर्विस" : "YOUR SELECTED SERVICE",
    step: isHindi ? "स्टेप" : "STEP",
    of: isHindi ? "में से" : "OF",
    complete: isHindi ? "पूरा" : "COMPLETE",
    projectDetails: isHindi ? "प्रोजेक्ट डिटेल्स" : "PROJECT DETAILS",
    whatBuild: isHindi ? "आप क्या बनाना चाहते हैं?" : "What Do You Want To Build?",
    constructionType: isHindi
      ? "अपने कंस्ट्रक्शन प्रोजेक्ट का प्रकार चुनें।"
      : "Select the type of construction project you are planning.",
    propertyDetails: isHindi ? "प्रॉपर्टी डिटेल्स" : "PROPERTY DETAILS",
    propertyTitle: isHindi ? "अपनी प्रॉपर्टी के बारे में बताएं" : "Tell Us About Your Property",
    plotSize: isHindi ? "प्लॉट साइज" : "Plot Size",
    floors: isHindi ? "फ्लोर की संख्या" : "Number Of Floors",
    locationBudget: isHindi ? "लोकेशन और बजट" : "LOCATION & BUDGET",
    locationTitle: isHindi ? "आपका प्रोजेक्ट कहां स्थित है?" : "Where Is Your Project Located?",
    city: isHindi ? "शहर" : "City",
    enterCity: isHindi ? "अपना शहर दर्ज करें" : "Enter your city",
    area: isHindi ? "एरिया / लोकैलिटी" : "Area / Locality",
    optional: isHindi ? "(वैकल्पिक)" : "(Optional)",
    enterArea: isHindi ? "एरिया या लोकैलिटी दर्ज करें" : "Enter area or locality",
    budget: isHindi ? "अनुमानित बजट" : "Estimated Budget",
    timeline: isHindi ? "प्रोजेक्ट टाइमलाइन" : "PROJECT TIMELINE",
    timelineTitle: isHindi ? "आप कब शुरू करना चाहते हैं?" : "When Do You Plan To Start?",
    timelineDescription: isHindi
      ? "इससे हमें आपको सही कंस्ट्रक्शन एक्सपर्ट से जोड़ने में मदद मिलेगी।"
      : "This helps us connect you with the right construction expert.",
    contact: isHindi ? "कॉन्टैक्ट डिटेल्स" : "CONTACT DETAILS",
    contactTitle: isHindi ? "हमारे एक्सपर्ट आपसे कहां संपर्क करें?" : "Where Should Our Expert Contact You?",
    contactDescription: isHindi
      ? "हमारे कंस्ट्रक्शन एक्सपर्ट आपके प्रोजेक्ट के बारे में आपसे संपर्क करेंगे।"
      : "Our construction expert will contact you regarding your project.",
    yourName: isHindi ? "आपका नाम" : "Your Name",
    enterName: isHindi ? "अपना नाम दर्ज करें" : "Enter your name",
    mobile: isHindi ? "मोबाइल नंबर" : "Mobile Number",
    enterMobile: isHindi ? "10 अंकों का मोबाइल नंबर" : "10-digit mobile number",
    summary: isHindi ? "रिक्वेस्ट समरी" : "REQUEST SUMMARY",
    service: isHindi ? "सर्विस" : "Service",
    project: isHindi ? "प्रोजेक्ट" : "Project",
    consent: isHindi
      ? "रिक्वेस्ट सबमिट करके आप अपने प्रोजेक्ट के संबंध में संपर्क किए जाने के लिए सहमत हैं।"
      : "By submitting this request, you agree to be contacted regarding your construction project.",
    back: isHindi ? "वापस" : "Back",
    continue: isHindi ? "आगे बढ़ें" : "Continue",
    submit: isHindi ? "रिक्वेस्ट सबमिट करें" : "Submit Project Request",
    close: isHindi ? "बंद करें" : "Close",
    required: isHindi
      ? "कृपया सभी जरूरी जानकारी भरें।"
      : "Please complete all required fields.",
    invalidName: isHindi
      ? "कृपया कम से कम 2 अक्षरों का नाम दर्ज करें।"
      : "Please enter a name with at least 2 characters.",
    invalidMobile: isHindi
      ? "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।"
      : "Please enter a valid 10-digit mobile number.",
    whatsappError: isHindi
      ? "WhatsApp नहीं खुल सका। कृपया दोबारा कोशिश करें।"
      : "Could not open WhatsApp. Please try again.",
  };

  const selectedProject =
    projectTypes.find((item) => item.id === projectType)?.title[lang] || "";

  const selectedPlot =
    plotSizes.find((item) => item.en === plotSize)?.[lang] || "";

  const selectedFloor =
    floors.find((item) => item.en === floor)?.[lang] || "";

  const selectedBudget =
    budgets.find((item) => item.en === budget)?.[lang] || "";

  const selectedTimeline =
    timelines.find((item) => item.id === timeline)?.title[lang] || "";

  const canContinue = () => {
    if (step === 1) return !!projectType;
    if (step === 2) return !!plotSize && !!floor;
    if (step === 3) return !!city.trim() && !!budget;
    if (step === 4) return !!timeline;
    if (step === 5) {
      return name.trim().length >= 2 && /^\d{10}$/.test(mobile);
    }
    return false;
  };

  const goBack = () => {
    if (submitting) return;

    if (step > 1) {
      setStep((current) => current - 1);
    } else {
      router.back();
    }
  };

  const handleClose = () => {
    if (submitting) return;
    router.replace("/construction" as never);
  };

  const handleSubmit = async () => {
    if (name.trim().length < 2) {
      Alert.alert(t.contact, t.invalidName);
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      Alert.alert(t.contact, t.invalidMobile);
      return;
    }

    const requestId = `OH-CON-${Date.now().toString().slice(-6)}`;
    const whatsappNumber = "918878632431";

    const message = isHindi
      ? `🏗️ *नई कंस्ट्रक्शन रिक्वेस्ट*

🆔 *रिक्वेस्ट ID:* ${requestId}

━━━━━━━━━━━━━━

🏠 *सर्विस:* ${serviceName}
🏗️ *प्रोजेक्ट टाइप:* ${selectedProject}
📐 *प्लॉट साइज:* ${selectedPlot}
🏢 *फ्लोर:* ${selectedFloor}
📍 *शहर:* ${city.trim()}
📌 *एरिया / लोकैलिटी:* ${area.trim() || "उपलब्ध नहीं"}
💰 *अनुमानित बजट:* ${selectedBudget}
📅 *प्रोजेक्ट टाइमलाइन:* ${selectedTimeline}

━━━━━━━━━━━━━━

👤 *कस्टमर डिटेल्स*
नाम: ${name.trim()}
मोबाइल: +91 ${mobile}

⚡ *OurHub ऐप से रिक्वेस्ट प्राप्त हुई*`
      : `🏗️ *NEW CONSTRUCTION REQUEST*

🆔 *Request ID:* ${requestId}

━━━━━━━━━━━━━━

🏠 *SERVICE:* ${serviceName}
🏗️ *PROJECT TYPE:* ${selectedProject}
📐 *PLOT SIZE:* ${selectedPlot}
🏢 *FLOORS:* ${selectedFloor}
📍 *CITY:* ${city.trim()}
📌 *AREA / LOCALITY:* ${area.trim() || "Not Provided"}
💰 *ESTIMATED BUDGET:* ${selectedBudget}
📅 *PROJECT TIMELINE:* ${selectedTimeline}

━━━━━━━━━━━━━━

👤 *CUSTOMER DETAILS*
Name: ${name.trim()}
Mobile: +91 ${mobile}

⚡ *Request received from OurHub App*`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    setSubmitting(true);

    try {
      await Linking.openURL(whatsappUrl);

      router.push({
        pathname: "/construction/request/success",
        params: {
          service,
          id: requestId,
        },
      } as never);
    } catch {
      Alert.alert(t.contact, t.whatsappError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!canContinue()) {
      Alert.alert(t.request, t.required);
      return;
    }

    if (step < totalSteps) {
      setStep((current) => current + 1);
      return;
    }

    void handleSubmit();
  };

  const stepTitles = [
    isHindi ? "प्रोजेक्ट" : "Project",
    isHindi ? "प्रॉपर्टी" : "Property",
    isHindi ? "लोकेशन" : "Location",
    isHindi ? "टाइमलाइन" : "Timeline",
    isHindi ? "कॉन्टैक्ट" : "Contact",
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={goBack}
            accessibilityLabel={t.back}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft size={21} color={TEXT} />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.brand}>OURHUB</Text>
            <Text style={styles.headerTitle}>{t.request}</Text>
          </View>

          <Pressable
            onPress={handleClose}
            accessibilityLabel={t.close}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <X size={20} color={TEXT} />
          </Pressable>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Selected service */}
          <View style={styles.serviceCard}>
            <View style={styles.serviceIcon}>
              <Building2 size={23} color={GOLD_DARK} />
            </View>

            <View style={styles.serviceText}>
              <Text style={styles.eyebrow}>{t.selected}</Text>
              <Text style={styles.serviceName}>{serviceName}</Text>
            </View>

            <View style={styles.serviceBadge}>
              <Check size={14} color={GOLD_DARK} />
            </View>
          </View>

          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressTop}>
              <Text style={styles.progressLabel}>
                {t.step} {step} {t.of} {totalSteps}
              </Text>

              <Text style={styles.progressPercent}>
                {Math.round(progress * 100)}% {t.complete}
              </Text>
            </View>

            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress * 100}%` },
                ]}
              />
            </View>

            <View style={styles.stepLabels}>
              {stepTitles.map((title, index) => {
                const active = index + 1 <= step;

                return (
                  <View key={title} style={styles.stepLabelItem}>
                    <View
                      style={[
                        styles.stepDot,
                        active && styles.stepDotActive,
                      ]}
                    >
                      {index + 1 < step ? (
                        <Check size={10} color="#FFFFFF" />
                      ) : (
                        <Text
                          style={[
                            styles.stepDotText,
                            active && styles.stepDotTextActive,
                          ]}
                        >
                          {index + 1}
                        </Text>
                      )}
                    </View>

                    <Text
                      numberOfLines={1}
                      style={[
                        styles.stepLabelText,
                        index + 1 === step && styles.stepLabelTextActive,
                      ]}
                    >
                      {title}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Step 1 */}
          {step === 1 && (
            <View style={styles.stepContent}>
              <SectionHeading
                eyebrow={t.projectDetails}
                title={t.whatBuild}
                description={t.constructionType}
              />

              <View style={styles.optionsList}>
                {projectTypes.map((item) => {
                  const Icon = item.icon;
                  const selected = projectType === item.id;

                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setProjectType(item.id)}
                      style={({ pressed }) => [
                        styles.projectOption,
                        selected && styles.optionSelected,
                        pressed && styles.pressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.optionIcon,
                          selected && styles.optionIconSelected,
                        ]}
                      >
                        <Icon
                          size={21}
                          color={selected ? "#FFFFFF" : GOLD_DARK}
                        />
                      </View>

                      <View style={styles.optionText}>
                        <Text style={styles.optionTitle}>
                          {item.title[lang]}
                        </Text>

                        <Text style={styles.optionSubtitle}>
                          {item.subtitle[lang]}
                        </Text>
                      </View>

                      {selected ? (
                        <CheckCircle2 size={21} color={GOLD_DARK} />
                      ) : (
                        <ChevronRight size={19} color="#A2A9B4" />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <View style={styles.stepContent}>
              <SectionHeading
                eyebrow={t.propertyDetails}
                title={t.propertyTitle}
              />

              <FieldHeading icon={Ruler} title={t.plotSize} />

              <View style={styles.grid}>
                {plotSizes.map((item) => {
                  const selected = plotSize === item.en;

                  return (
                    <OptionChip
                      key={item.en}
                      label={item[lang]}
                      selected={selected}
                      onPress={() => setPlotSize(item.en)}
                    />
                  );
                })}
              </View>

              <FieldHeading
                icon={Building2}
                title={t.floors}
                topSpacing={28}
              />

              <View style={styles.grid}>
                {floors.map((item) => {
                  const selected = floor === item.en;

                  return (
                    <OptionChip
                      key={item.en}
                      label={item[lang]}
                      selected={selected}
                      onPress={() => setFloor(item.en)}
                    />
                  );
                })}
              </View>
            </View>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <View style={styles.stepContent}>
              <SectionHeading
                eyebrow={t.locationBudget}
                title={t.locationTitle}
              />

              <FieldLabel label={t.city} />

              <InputField
                icon={MapPin}
                value={city}
                onChangeText={setCity}
                placeholder={t.enterCity}
                autoCapitalize="words"
              />

              <FieldLabel
                label={t.area}
                optional={t.optional}
                topSpacing={20}
              />

              <InputField
                icon={MapPin}
                value={area}
                onChangeText={setArea}
                placeholder={t.enterArea}
                autoCapitalize="words"
              />

              <FieldHeading
                icon={IndianRupee}
                title={t.budget}
                topSpacing={30}
              />

              <View style={styles.grid}>
                {budgets.map((item) => {
                  const selected = budget === item.en;

                  return (
                    <OptionChip
                      key={item.en}
                      label={item[lang]}
                      selected={selected}
                      onPress={() => setBudget(item.en)}
                    />
                  );
                })}
              </View>
            </View>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <View style={styles.stepContent}>
              <SectionHeading
                eyebrow={t.timeline}
                title={t.timelineTitle}
                description={t.timelineDescription}
              />

              <View style={styles.optionsList}>
                {timelines.map((item) => {
                  const selected = timeline === item.id;

                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setTimeline(item.id)}
                      style={({ pressed }) => [
                        styles.projectOption,
                        selected && styles.optionSelected,
                        pressed && styles.pressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.optionIcon,
                          selected && styles.optionIconSelected,
                        ]}
                      >
                        <CalendarDays
                          size={21}
                          color={selected ? "#FFFFFF" : GOLD_DARK}
                        />
                      </View>

                      <View style={styles.optionText}>
                        <Text style={styles.optionTitle}>
                          {item.title[lang]}
                        </Text>

                        <Text style={styles.optionSubtitle}>
                          {item.subtitle[lang]}
                        </Text>
                      </View>

                      {selected && (
                        <CheckCircle2 size={21} color={GOLD_DARK} />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {/* Step 5 */}
          {step === 5 && (
            <View style={styles.stepContent}>
              <SectionHeading
                eyebrow={t.contact}
                title={t.contactTitle}
                description={t.contactDescription}
              />

              <FieldLabel label={t.yourName} />

              <InputField
                icon={User}
                value={name}
                onChangeText={setName}
                placeholder={t.enterName}
                autoCapitalize="words"
              />

              <FieldLabel label={t.mobile} topSpacing={20} />

              <View style={styles.phoneInputWrap}>
                <Phone size={19} color={GOLD_DARK} />

                <View style={styles.countryCode}>
                  <Text style={styles.countryCodeText}>+91</Text>
                </View>

                <TextInput
                  value={mobile}
                  onChangeText={(value) =>
                    setMobile(value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder={t.enterMobile}
                  placeholderTextColor="#9AA2AE"
                  keyboardType="number-pad"
                  maxLength={10}
                  style={styles.input}
                  selectionColor={GOLD}
                  accessibilityLabel={t.mobile}
                />

                {mobile.length === 10 && (
                  <CheckCircle2 size={19} color={GOLD_DARK} />
                )}
              </View>

              {/* Summary */}
              <View style={styles.summaryCard}>
                <View style={styles.summaryHeader}>
                  <View style={styles.summaryHeaderIcon}>
                    <CircleHelp size={17} color={GOLD_DARK} />
                  </View>

                  <Text style={styles.summaryTitle}>{t.summary}</Text>
                </View>

                <SummaryRow label={t.service} value={serviceName} />
                <SummaryRow label={t.project} value={selectedProject} />
                <SummaryRow label={t.plotSize} value={selectedPlot} />
                <SummaryRow label={t.floors} value={selectedFloor} />
                <SummaryRow label={t.budget} value={selectedBudget} />
                <SummaryRow
                  label={t.city}
                  value={city.trim() || "-"}
                />

                {area.trim().length > 0 && (
                  <SummaryRow
                    label={t.area}
                    value={area.trim()}
                  />
                )}

                <SummaryRow
                  label={t.timeline}
                  value={selectedTimeline}
                />
              </View>

              <Text style={styles.consent}>{t.consent}</Text>
            </View>
          )}

          <View style={{ height: 28 }} />
        </ScrollView>

        {/* Sticky footer */}
        <View style={styles.footer}>
          {step > 1 && (
            <Pressable
              onPress={goBack}
              style={({ pressed }) => [
                styles.footerBack,
                pressed && styles.pressed,
              ]}
            >
              <ArrowLeft size={19} color={TEXT} />
            </Pressable>
          )}

          <Pressable
            disabled={!canContinue() || submitting}
            onPress={handleNext}
            style={({ pressed }) => [
              styles.continueButton,
              (!canContinue() || submitting) && styles.continueDisabled,
              pressed && canContinue() && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.continueText,
                (!canContinue() || submitting) &&
                  styles.continueTextDisabled,
              ]}
            >
              {submitting
                ? isHindi
                  ? "कृपया प्रतीक्षा करें..."
                  : "Please wait..."
                : step === totalSteps
                  ? t.submit
                  : t.continue}
            </Text>

            {step === totalSteps ? (
              <CheckCircle2
                size={19}
                color={canContinue() && !submitting ? "#172033" : "#9299A4"}
              />
            ) : (
              <ArrowRight
                size={19}
                color={canContinue() && !submitting ? "#172033" : "#9299A4"}
              />
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* Reusable UI components */

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>

      {description ? (
        <Text style={styles.sectionDescription}>{description}</Text>
      ) : null}

      <View style={styles.goldDivider} />
    </View>
  );
}

function FieldHeading({
  icon: Icon,
  title,
  topSpacing = 25,
}: {
  icon: IconType;
  title: string;
  topSpacing?: number;
}) {
  return (
    <View style={[styles.fieldHeading, { marginTop: topSpacing }]}>
      <View style={styles.fieldHeadingIcon}>
        <Icon size={17} color={GOLD_DARK} />
      </View>

      <Text style={styles.fieldHeadingText}>{title}</Text>
    </View>
  );
}

function FieldLabel({
  label,
  optional,
  topSpacing = 24,
}: {
  label: string;
  optional?: string;
  topSpacing?: number;
}) {
  return (
    <View style={[styles.fieldLabelRow, { marginTop: topSpacing }]}>
      <Text style={styles.fieldLabel}>{label}</Text>

      {optional ? (
        <Text style={styles.optionalText}>{optional}</Text>
      ) : null}
    </View>
  );
}

function InputField({
  icon: Icon,
  value,
  onChangeText,
  placeholder,
  autoCapitalize = "sentences",
}: {
  icon: IconType;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}) {
  return (
    <View style={styles.inputWrap}>
      <Icon size={19} color={GOLD_DARK} />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9AA2AE"
        autoCapitalize={autoCapitalize}
        style={styles.input}
        selectionColor={GOLD}
        accessibilityLabel={placeholder}
        returnKeyType="next"
      />

      {value.trim().length > 0 && (
        <Pressable onPress={() => onChangeText("")} hitSlop={8}>
          <X size={17} color="#8992A0" />
        </Pressable>
      )}
    </View>
  );
}

function OptionChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.optionChip,
        selected && styles.optionChipSelected,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.optionChipText,
          selected && styles.optionChipTextSelected,
        ]}
      >
        {label}
      </Text>

      {selected && <CheckCircle2 size={16} color={GOLD_DARK} />}
    </Pressable>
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
      <Text style={styles.summaryLabel}>{label}</Text>

      <Text style={styles.summaryValue} numberOfLines={2}>
        {value || "-"}
      </Text>
    </View>
  );
}

/* Styles */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },

  flex: {
    flex: 1,
  },

  header: {
    minHeight: 64,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: BG,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  headerButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },

  headerCenter: {
    alignItems: "center",
    flex: 1,
  },

  brand: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 4,
  },

  headerTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 4,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
  },

  serviceCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 22,
    padding: 15,
    backgroundColor: CARD_SOFT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: "#F8EFD9",
    alignItems: "center",
    justifyContent: "center",
  },

  serviceText: {
    flex: 1,
    marginLeft: 13,
  },

  eyebrow: {
    color: GOLD_DARK,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  serviceName: {
    color: TEXT,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 6,
  },

  serviceBadge: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6EBCF",
  },

  progressSection: {
    marginTop: 25,
  },

  progressTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  progressLabel: {
    color: MUTED,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  progressPercent: {
    color: GOLD_DARK,
    fontSize: 10,
    fontWeight: "900",
  },

  progressTrack: {
    height: 6,
    backgroundColor: "#F0F1F4",
    borderRadius: 10,
    marginTop: 12,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: GOLD,
    borderRadius: 10,
  },

  stepLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },

  stepLabelItem: {
    alignItems: "center",
    flex: 1,
    gap: 6,
  },

  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DDE1E8",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  stepDotActive: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  stepDotText: {
    color: MUTED,
    fontSize: 9,
    fontWeight: "900",
  },

  stepDotTextActive: {
    color: "#172033",
  },

  stepLabelText: {
    color: "#A0A7B2",
    fontSize: 9,
    fontWeight: "700",
  },

  stepLabelTextActive: {
    color: GOLD_DARK,
    fontWeight: "900",
  },

  stepContent: {
    paddingTop: 32,
  },

  sectionHeading: {
    marginBottom: 22,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 25,
    lineHeight: 34,
    fontWeight: "900",
    marginTop: 10,
    letterSpacing: -0.6,
  },

  sectionDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 10,
  },

  goldDivider: {
    height: 3,
    width: 42,
    borderRadius: 5,
    backgroundColor: GOLD,
    marginTop: 16,
  },

  optionsList: {
    gap: 11,
  },

  projectOption: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 6,
    elevation: 1,
  },

  optionSelected: {
    backgroundColor: CARD_SOFT,
    borderColor: GOLD,
    borderWidth: 1.3,
  },

  optionIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    backgroundColor: "#FBF5E8",
    alignItems: "center",
    justifyContent: "center",
  },

  optionIconSelected: {
    backgroundColor: GOLD,
  },

  optionText: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  optionTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "900",
  },

  optionSubtitle: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  fieldHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 14,
  },

  fieldHeadingIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#FBF3E1",
    alignItems: "center",
    justifyContent: "center",
  },

  fieldHeadingText: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "900",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },

  optionChip: {
    width: "48%",
    minHeight: 57,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
  },

  optionChipSelected: {
    backgroundColor: CARD_SOFT,
    borderColor: GOLD,
    borderWidth: 1.3,
  },

  optionChipText: {
    flex: 1,
    color: "#586273",
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "700",
  },

  optionChipTextSelected: {
    color: GOLD_DARK,
    fontWeight: "900",
  },

  fieldLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 10,
  },

  fieldLabel: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "900",
  },

  optionalText: {
    color: MUTED,
    fontSize: 10,
  },

  inputWrap: {
    minHeight: 55,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.025,
    shadowRadius: 5,
    elevation: 1,
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: TEXT,
    fontSize: 13,
    paddingVertical: Platform.OS === "ios" ? 15 : 10,
  },

  phoneInputWrap: {
    minHeight: 55,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.025,
    shadowRadius: 5,
    elevation: 1,
  },

  countryCode: {
    borderRightWidth: 1,
    borderRightColor: BORDER,
    paddingRight: 12,
  },

  countryCodeText: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "900",
  },

  summaryCard: {
    marginTop: 28,
    padding: 16,
    borderRadius: 21,
    backgroundColor: CARD_SOFT,
    borderWidth: 1,
    borderColor: BORDER_GOLD,
  },

  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 17,
  },

  summaryHeaderIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#F8EFD9",
    alignItems: "center",
    justifyContent: "center",
  },

  summaryTitle: {
    color: GOLD_DARK,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  summaryRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0E9D9",
  },

  summaryLabel: {
    flex: 0.85,
    color: MUTED,
    fontSize: 11,
  },

  summaryValue: {
    flex: 1.15,
    color: TEXT,
    fontSize: 11,
    fontWeight: "800",
    textAlign: "right",
  },

  consent: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 16,
    paddingHorizontal: 5,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: Platform.OS === "android" ? 12 : 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: BORDER,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 5,
  },

  footerBack: {
    width: 51,
    height: 54,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDER,
  },

  continueButton: {
    flex: 1,
    minHeight: 54,
    paddingHorizontal: 16,
    borderRadius: 17,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: GOLD_DARK,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 2,
  },

  continueDisabled: {
    backgroundColor: "#ECEEF2",
    shadowOpacity: 0,
    elevation: 0,
  },

  continueText: {
    color: "#172033",
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center",
    flexShrink: 1,
  },

  continueTextDisabled: {
    color: "#9299A4",
  },

  pressed: {
    opacity: 0.75,
  },
});
