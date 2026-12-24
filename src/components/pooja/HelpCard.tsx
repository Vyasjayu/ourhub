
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
    router.push("/help" as never);
  };

  return (
    <View style={styles.section}>
      <View style={styles.container}>
        {/* Decorative gold glow */}
        <View
          pointerEvents="none"
          style={styles.topGlow}
        />

        <View
          pointerEvents="none"
          style={styles.bottomGlow}
        />

        {/* Top accent */}
        <LinearGradient
          colors={["transparent", "#DFAE45", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topAccent}
        />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.headphoneBox}>
              <LinearGradient
                colors={["#FFF8E9", "#FCEBC8"]}
                style={styles.headphoneGradient}
              >
                <Headphones
                  size={27}
                  color="#B98525"
                  strokeWidth={1.9}
                />
              </LinearGradient>

              <View style={styles.liveDot} />
            </View>

            <View style={styles.headerText}>
              <View style={styles.eyebrowRow}>
                <Sparkles
                  size={12}
                  color="#C18A2E"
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

          {/* Availability badge */}
          <View style={styles.badge}>
            <Clock3
              size={12}
              color="#16A36A"
              strokeWidth={2}
            />

            <Text style={styles.badgeText}>24×7</Text>
          </View>
        </View>

        {/* Information card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.shieldBox}>
              <ShieldCheck
                size={21}
                color="#B98525"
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
            onPress={() => openLink(`tel:${PHONE_NUMBER}`)}
            style={({ pressed }) => [
              styles.contactButton,
              styles.callButton,
              pressed && styles.pressed,
            ]}
          >
            <LinearGradient
              colors={["#EBC46D", "#D9A441"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.callGradient}
            >
              <Phone
                size={17}
                color="#392608"
                strokeWidth={2.2}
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
              openLink(`https://wa.me/${WHATSAPP_NUMBER}`)
            }
            style={({ pressed }) => [
              styles.contactButton,
              styles.whatsappButton,
              pressed && styles.pressed,
            ]}
          >
            <MessageCircle
              size={18}
              color="#16A36A"
              strokeWidth={1.9}
            />

            <Text style={styles.whatsappText}>
              {text.whatsapp}
            </Text>

            <ArrowUpRight
              size={14}
              color="#16A36A"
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
                size={17}
                color="#B98525"
                strokeWidth={2}
              />
            </View>

            <Text style={styles.helpText}>
              {text.helpCenter}
            </Text>
          </View>

          <View style={styles.chevronBox}>
            <ChevronRight
              size={18}
              color="#B98525"
              strokeWidth={2}
            />
          </View>
        </Pressable>

        {/* Trust footer */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <View style={styles.footerContent}>
            <ShieldCheck
              size={13}
              color="#B98525"
              strokeWidth={2}
            />

            <Text style={styles.footerText}>
              {text.secureSupport}
            </Text>
          </View>

          <View style={styles.footerLine} />
        </View>

        {/* Bottom accent */}
        <LinearGradient
          colors={["transparent", "#DFAE45", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.bottomAccent}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
  },

  container: {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#F0E3C9",
    backgroundColor: "#FFFFFF",
    padding: 16,
    paddingTop: 20,
    paddingBottom: 18,

    shadowColor: "#A87928",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 3,
  },

  topGlow: {
    position: "absolute",
    top: -85,
    right: -65,
    width: 190,
    height: 180,
    borderRadius: 100,
    backgroundColor: "#FFF8E9",
  },

  bottomGlow: {
    position: "absolute",
    bottom: -80,
    left: -75,
    width: 180,
    height: 150,
    borderRadius: 100,
    backgroundColor: "#FFFBF2",
  },

  topAccent: {
    position: "absolute",
    top: 0,
    alignSelf: "center",
    width: "65%",
    height: 2,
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
    width: 55,
    height: 55,
    flexShrink: 0,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#F1E1BD",
    backgroundColor: "#FFF9EC",
    alignItems: "center",
    justifyContent: "center",
  },

  headphoneGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  liveDot: {
    position: "absolute",
    top: 7,
    right: 7,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#16A36A",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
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
    color: "#B98525",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  title: {
    color: "#172033",
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.6,
  },

  availability: {
    marginTop: 4,
    color: "#7B8492",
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
    borderColor: "#D9F1E5",
    backgroundColor: "#F0FAF5",
  },

  badgeText: {
    color: "#15945E",
    fontSize: 10,
    fontWeight: "800",
  },

  infoCard: {
    marginTop: 19,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F0E7D8",
    backgroundColor: "#FFFCF6",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
  },

  shieldBox: {
    width: 38,
    height: 38,
    flexShrink: 0,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F0DFC0",
    backgroundColor: "#FFF5DF",
    alignItems: "center",
    justifyContent: "center",
  },

  infoContent: {
    flex: 1,
    minWidth: 0,
  },

  infoHeading: {
    color: "#202B3D",
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 19,
  },

  infoDescription: {
    marginTop: 5,
    color: "#727C8B",
    fontSize: 11,
    lineHeight: 18,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 10,
    marginTop: 16,
  },

  contactButton: {
    flex: 1,
    minWidth: 0,
    height: 49,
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.19,
    shadowRadius: 9,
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
    color: "#392608",
    fontSize: 12,
    fontWeight: "800",
    flexShrink: 1,
  },

  whatsappButton: {
    borderWidth: 1,
    borderColor: "#BCE8D2",
    backgroundColor: "#F0FAF5",
    paddingHorizontal: 6,
  },

  whatsappText: {
    color: "#168B59",
    fontSize: 12,
    fontWeight: "800",
    flexShrink: 1,
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },

  helpButton: {
    minHeight: 49,
    marginTop: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#F0E4CE",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    shadowColor: "#9A783E",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },

  helpPressed: {
    backgroundColor: "#FFFAEF",
    borderColor: "#DDBB79",
  },

  helpLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  helpIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5DF",
    borderWidth: 1,
    borderColor: "#F0E3C9",
    alignItems: "center",
    justifyContent: "center",
  },

  helpText: {
    flexShrink: 1,
    color: "#273449",
    fontSize: 11,
    fontWeight: "800",
  },

  chevronBox: {
    width: 29,
    height: 29,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#F0E3C9",
    backgroundColor: "#FFFBF2",
    alignItems: "center",
    justifyContent: "center",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 17,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#EEE7DC",
  },

  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  footerText: {
    color: "#9A793F",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  bottomAccent: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: "45%",
    height: 2,
  },
});
