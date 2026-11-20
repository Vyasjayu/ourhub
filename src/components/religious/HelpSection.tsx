
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Linking,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Headphones,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react-native";

type HelpSectionProps = {
  language?: "en" | "hi";
};

const GOLD = "#F4C542";
const PHONE_NUMBER = "+918878632431";

export default function HelpSection({
  language = "en",
}: HelpSectionProps) {
  const router = useRouter();
  const isHindi = language === "hi";

  const openExternalLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        isHindi ? "लिंक नहीं खुला" : "Unable to open link",
        isHindi
          ? "कृपया दोबारा कोशिश करें या अपने फोन की सेटिंग जाँचें।"
          : "Please try again or check your device settings."
      );
    }
  };

  const openWhatsApp = () => {
    const message = isHindi
      ? "नमस्ते OurHub! मुझे आपकी धार्मिक सेवाओं के बारे में सहायता चाहिए।"
      : "Hello OurHub! I need help with your religious services.";

    const url =
      `https://wa.me/${PHONE_NUMBER.replace("+", "")}` +
      `?text=${encodeURIComponent(message)}`;

    openExternalLink(url);
  };

  const callSupport = () => {
    openExternalLink(`tel:${PHONE_NUMBER}`);
  };

  return (
    <View style={styles.section}>
      <View style={styles.card}>
        {/* Decorative glow */}
        <View style={styles.glowTopRight} />
        <View style={styles.glowBottomLeft} />

        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headphoneIcon}>
              <Headphones
                size={24}
                color="#101827"
                strokeWidth={2}
              />
              <View style={styles.onlineDot} />
            </View>

            <View style={styles.headingText}>
              <Text style={styles.eyebrow}>
                {isHindi ? "हम आपकी सहायता के लिए हैं" : "WE'RE HERE FOR YOU"}
              </Text>

              <Text style={styles.title}>
                {isHindi ? "मदद चाहिए?" : "Need Help?"}
              </Text>

              <Text style={styles.subtitle}>
                {isHindi
                  ? "हमारी सपोर्ट टीम आपकी मदद के लिए तैयार है"
                  : "Our support team is here for you"}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.description}>
            {isHindi
              ? "पूजा की बुकिंग, पंडित जी की उपलब्धता या ज्योतिष सेवाओं से जुड़ा कोई सवाल है? हमारी टीम से संपर्क करें।"
              : "Have questions about Pooja booking, Pandit availability or astrology services? Connect with our support team."}
          </Text>

          {/* Support benefits */}
          <View style={styles.trustRow}>
            <View style={styles.trustIcon}>
              <ShieldCheck size={15} color={GOLD} />
            </View>

            <Text style={styles.trustText}>
              {isHindi
                ? "सहायता के लिए सीधे संपर्क करें"
                : "Connect directly with our support team"}
            </Text>

            <Sparkles size={14} color={GOLD} />
          </View>

          {/* Action buttons */}
          <View style={styles.buttonRow}>
            {/* WhatsApp */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                isHindi ? "व्हाट्सऐप पर संपर्क करें" : "Contact us on WhatsApp"
              }
              onPress={openWhatsApp}
              style={({ pressed }) => [
                styles.whatsappButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <MessageCircle
                size={19}
                color="#FFFFFF"
                strokeWidth={2}
              />

              <Text style={styles.whatsappText}>WhatsApp</Text>
            </Pressable>

            {/* Call */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                isHindi ? "अभी कॉल करें" : "Call support now"
              }
              onPress={callSupport}
              style={({ pressed }) => [
                styles.callButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Phone
                size={18}
                color="#111827"
                strokeWidth={2.2}
              />

              <Text style={styles.callText}>
                {isHindi ? "अभी कॉल करें" : "Call Now"}
              </Text>
            </Pressable>
          </View>

          {/* Help center link */}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/contact" as any)}
            style={({ pressed }) => [
              styles.helpCenterButton,
              pressed && styles.linkPressed,
            ]}
          >
            <Text style={styles.helpCenterText}>
              {isHindi ? "हेल्प सेंटर देखें" : "Visit Help Center"}
            </Text>

            <ArrowRight
              size={16}
              color={GOLD}
              strokeWidth={2}
            />
          </Pressable>

          {/* Bottom decoration */}
          <View style={styles.bottomDecoration}>
            <View style={styles.bottomLine} />
            <Sparkles size={13} color={GOLD} />
            <View style={styles.bottomLine} />
          </View>
        </View>

        {/* Bottom gold accent */}
        <View style={styles.bottomAccent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 26,
    marginBottom: 18,
    paddingHorizontal: 16,
  },

  card: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 26,
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.30)",
  },

  glowTopRight: {
    position: "absolute",
    top: -48,
    right: -42,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(244,197,66,0.075)",
  },

  glowBottomLeft: {
    position: "absolute",
    bottom: -75,
    left: -55,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(36,88,140,0.12)",
  },

  content: {
    padding: 19,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  headphoneIcon: {
    position: "relative",
    width: 53,
    height: 53,
    borderRadius: 18,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  onlineDot: {
    position: "absolute",
    width: 11,
    height: 11,
    right: 1,
    bottom: 1,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#0B1728",
  },

  headingText: {
    flex: 1,
  },

  eyebrow: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 4,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  subtitle: {
    color: "#A4B0C1",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  description: {
    color: "#CDD5E1",
    fontSize: 12,
    lineHeight: 21,
    marginTop: 18,
  },

  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: "rgba(244,197,66,0.055)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.12)",
  },

  trustIcon: {
    alignItems: "center",
    justifyContent: "center",
  },

  trustText: {
    flex: 1,
    color: "#C1CBD9",
    fontSize: 10,
    fontWeight: "600",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 19,
  },

  whatsappButton: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: "#16A34A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  whatsappText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  callButton: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  callText: {
    color: "#111827",
    fontSize: 12,
    fontWeight: "800",
  },

  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },

  helpCenterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    gap: 8,
    marginTop: 19,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },

  helpCenterText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "700",
  },

  linkPressed: {
    opacity: 0.65,
  },

  bottomDecoration: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 15,
  },

  bottomLine: {
    width: 35,
    height: 1,
    backgroundColor: "rgba(244,197,66,0.23)",
  },

  bottomAccent: {
    height: 3,
    backgroundColor: GOLD,
    opacity: 0.7,
  },
});
