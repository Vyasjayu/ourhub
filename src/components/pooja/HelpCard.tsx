
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import {
  Phone,
  MessageCircle,
  Headphones,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Clock3,
  ArrowUpRight,
} from "lucide-react-native";

type HelpCardProps = {
  language?: "en" | "hi";
};

const PHONE_NUMBER = "+918878632431";
const WHATSAPP_NUMBER = "918878632431";

export default function HelpCard({
  language = "en",
}: HelpCardProps) {
  const router = useRouter();
  const isHindi = language === "hi";

  const text = {
    eyebrow: isHindi
      ? "हम आपकी सहायता के लिए हैं"
      : "WE'RE HERE FOR YOU",

    title: isHindi ? "मदद चाहिए?" : "Need Help?",

    availability: isHindi
      ? "हमारी सहायता टीम 24×7 उपलब्ध है"
      : "Our support team is available 24×7",

    bookingResponsibility: isHindi
      ? "आपकी बुकिंग, हमारी जिम्मेदारी।"
      : "Your booking, our responsibility.",

    info: isHindi
      ? "पूजा बुकिंग में सहायता चाहिए या सही पंडित की तलाश है? हमारी टीम आपकी जल्दी और सुरक्षित तरीके से सहायता करने के लिए तैयार है।"
      : "Need assistance with a pooja booking or finding the right Pandit? Our team is ready to help you quickly and securely.",

    callNow: isHindi ? "अभी कॉल करें" : "Call Now",

    whatsapp: isHindi ? "व्हाट्सऐप" : "WhatsApp",

    helpCenter: isHindi
      ? "सहायता केंद्र देखें"
      : "Visit Help Center",

    secureSupport: isHindi
      ? "सुरक्षित सहायता"
      : "SECURE SUPPORT",

    openError: isHindi
      ? "लिंक नहीं खुल पाया। कृपया दोबारा कोशिश करें।"
      : "Unable to open the link. Please try again.",
  };

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        isHindi ? "समस्या" : "Something went wrong",
        text.openError
      );
    }
  };

  const openHelpCenter = () => {
    // Change this route if your Help Center uses a different path.
    router.push("/help" as never);
  };

  return (
    <View style={styles.section}>
      <LinearGradient
        colors={["#0D1A2B", "#091422", "#050B14"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        {/* Ambient glow */}
        <View
          pointerEvents="none"
          style={styles.topGlow}
        />

        <View
          pointerEvents="none"
          style={styles.bottomGlow}
        />

        {/* Top gold accent */}
        <LinearGradient
          colors={[
            "transparent",
            "rgba(223,174,69,0.75)",
            "transparent",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topAccent}
        />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <LinearGradient
              colors={[
                "rgba(223,174,69,0.20)",
                "rgba(223,174,69,0.035)",
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headphoneBox}
            >
              <Headphones
                size={26}
                color="#F3C75F"
                strokeWidth={1.8}
              />

              <View style={styles.liveDot} />
            </LinearGradient>

            <View style={styles.headerText}>
              <View style={styles.eyebrowRow}>
                <Sparkles
                  size={12}
                  color="#DFAE45"
                  strokeWidth={2}
                />

                <Text style={styles.eyebrow}>
                  {text.eyebrow}
                </Text>
              </View>

              <Text style={styles.title}>
                {text.title}
              </Text>

              <Text style={styles.availability}>
                {text.availability}
              </Text>
            </View>
          </View>

          {/* 24/7 badge */}
          <View style={styles.badge}>
            <Clock3
              size={12}
              color="#34D399"
              strokeWidth={2}
            />

            <Text style={styles.badgeText}>24×7</Text>
          </View>
        </View>

        {/* Information card */}
        <View style={styles.infoCard}>
          <View
            pointerEvents="none"
            style={styles.infoGlow}
          />

          <View style={styles.infoRow}>
            <View style={styles.shieldBox}>
              <ShieldCheck
                size={19}
                color="#F3C75F"
                strokeWidth={1.9}
              />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoHeading}>
                {text.bookingResponsibility}
              </Text>

              <Text style={styles.infoDescription}>
                {text.info}
              </Text>
            </View>
          </View>
        </View>

        {/* Contact buttons */}
        <View style={styles.contactRow}>
          {/* Call */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={text.callNow}
            onPress={() =>
              openLink(`tel:${PHONE_NUMBER}`)
            }
            style={({ pressed }) => [
              styles.contactButton,
              styles.callButton,
              pressed && styles.pressed,
            ]}
          >
            <LinearGradient
              colors={["#DFAE45", "#F3C75F"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.callGradient}
            >
              <Phone
                size={17}
                color="#050B14"
                strokeWidth={2.1}
              />

              <Text style={styles.callText}>
                {text.callNow}
              </Text>
            </LinearGradient>
          </Pressable>

          {/* WhatsApp */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={text.whatsapp}
            onPress={() =>
              openLink(
                `https://wa.me/${WHATSAPP_NUMBER}`
              )
            }
            style={({ pressed }) => [
              styles.contactButton,
              styles.whatsappButton,
              pressed && styles.pressed,
            ]}
          >
            <MessageCircle
              size={18}
              color="#34D399"
              strokeWidth={1.9}
            />

            <Text style={styles.whatsappText}>
              {text.whatsapp}
            </Text>

            <ArrowUpRight
              size={14}
              color="#34D399"
              strokeWidth={2}
            />
          </Pressable>
        </View>

        {/* Help Center */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={text.helpCenter}
          onPress={openHelpCenter}
          style={({ pressed }) => [
            styles.helpButton,
            pressed && styles.helpPressed,
          ]}
        >
          <View style={styles.helpLeft}>
            <View style={styles.helpIconBox}>
              <Headphones
                size={16}
                color="#DFAE45"
                strokeWidth={2}
              />
            </View>

            <Text style={styles.helpText}>
              {text.helpCenter}
            </Text>
          </View>

          <View style={styles.chevronBox}>
            <ChevronRight
              size={17}
              color="#DFAE45"
              strokeWidth={2}
            />
          </View>
        </Pressable>

        {/* Bottom trust label */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <View style={styles.footerContent}>
            <ShieldCheck
              size={12}
              color="#DFAE45"
              strokeWidth={2}
            />

            <Text style={styles.footerText}>
              {text.secureSupport}
            </Text>
          </View>

          <View style={styles.footerLine} />
        </View>

        {/* Bottom gold accent */}
        <LinearGradient
          colors={[
            "transparent",
            "rgba(223,174,69,0.45)",
            "transparent",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.bottomAccent}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
  },

  container: {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    padding: 16,
    paddingTop: 20,
    paddingBottom: 17,
  },

  topGlow: {
    position: "absolute",
    top: -65,
    right: -65,
    width: 190,
    height: 180,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.075)",
  },

  bottomGlow: {
    position: "absolute",
    bottom: -70,
    left: -70,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "rgba(223,174,69,0.045)",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    alignSelf: "center",
    width: "65%",
    height: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  headerLeft: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  headphoneBox: {
    width: 54,
    height: 54,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.30)",
  },

  liveDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#34D399",
    borderWidth: 1,
    borderColor: "#0D1A2B",
  },

  headerText: {
    flex: 1,
    minWidth: 0,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 4,
  },

  eyebrow: {
    flexShrink: 1,
    color: "#DFAE45",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  availability: {
    marginTop: 4,
    color: "#9CA3AF",
    fontSize: 10,
    lineHeight: 15,
    flexShrink: 1,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(52,211,153,0.22)",
    backgroundColor: "rgba(52,211,153,0.08)",
  },

  badgeText: {
    color: "#34D399",
    fontSize: 9,
    fontWeight: "800",
  },

  infoCard: {
    position: "relative",
    overflow: "hidden",
    marginTop: 19,
    padding: 13,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.075)",
    backgroundColor: "rgba(255,255,255,0.035)",
  },

  infoGlow: {
    position: "absolute",
    top: -28,
    right: -20,
    width: 90,
    height: 80,
    borderRadius: 50,
    backgroundColor: "rgba(223,174,69,0.065)",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
  },

  shieldBox: {
    width: 36,
    height: 36,
    flexShrink: 0,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  infoContent: {
    flex: 1,
    minWidth: 0,
  },

  infoHeading: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 18,
  },

  infoDescription: {
    marginTop: 5,
    color: "#9CA3AF",
    fontSize: 11,
    lineHeight: 18,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 10,
    marginTop: 15,
  },

  contactButton: {
    flex: 1,
    minWidth: 0,
    height: 50,
    overflow: "hidden",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },

  callButton: {
    backgroundColor: "#DFAE45",
    shadowColor: "#DFAE45",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 3,
  },

  callGradient: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
    paddingHorizontal: 6,
  },

  callText: {
    color: "#050B14",
    fontSize: 12,
    fontWeight: "800",
    flexShrink: 1,
  },

  whatsappButton: {
    borderWidth: 1,
    borderColor: "rgba(52,211,153,0.28)",
    backgroundColor: "rgba(52,211,153,0.075)",
    paddingHorizontal: 6,
  },

  whatsappText: {
    color: "#34D399",
    fontSize: 12,
    fontWeight: "800",
    flexShrink: 1,
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },

  helpButton: {
    minHeight: 47,
    marginTop: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.17)",
    backgroundColor: "rgba(255,255,255,0.025)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  helpPressed: {
    backgroundColor: "rgba(223,174,69,0.09)",
    borderColor: "rgba(223,174,69,0.4)",
  },

  helpLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  helpIconBox: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  helpText: {
    flexShrink: 1,
    color: "#D1D5DB",
    fontSize: 11,
    fontWeight: "700",
  },

  chevronBox: {
    width: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "rgba(255,255,255,0.025)",
    alignItems: "center",
    justifyContent: "center",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 16,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
  },

  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: "#7D8796",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  bottomAccent: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: "45%",
    height: 1,
  },
});
