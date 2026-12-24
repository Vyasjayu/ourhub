
import React from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  BadgeCheck,
  Headphones,
  ArrowUpRight,
} from "lucide-react-native";

type Language = "en" | "hi";

interface FooterProps {
  language?: Language;
}

// --------------------------------------------------
// PREMIUM WHITE THEME
// --------------------------------------------------

const GOLD = "#B88722";
const GOLD_LIGHT = "#D4A63C";
const BG = "#FFFFFF";
const CARD = "#FFFFFF";
const CREAM = "#FBF8F0";
const NAVY = "#172B45";
const WHITE = "#FFFFFF";
const MUTED = "#7B8797";
const BORDER = "#E8ECF2";
const GREEN = "#16865B";

// --------------------------------------------------
// FOOTER LINKS
// --------------------------------------------------

const footerLinks = [
  {
    en: "About Us",
    hi: "हमारे बारे में",
    path: "/about",
  },
  {
    en: "Contact Us",
    hi: "संपर्क करें",
    path: "/contact",
  },
  {
    en: "Privacy Policy",
    hi: "प्राइवेसी पॉलिसी",
    path: "/privacy-policy",
  },
  {
    en: "Terms & Conditions",
    hi: "नियम और शर्तें",
    path: "/terms-and-conditions",
  },
  {
    en: "Refund Policy",
    hi: "रिफंड पॉलिसी",
    path: "/refund",
  },
  {
    en: "Cancellation Policy",
    hi: "कैंसलेशन पॉलिसी",
    path: "/cancellation",
  },
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function Footer({
  language = "en",
}: FooterProps) {
  const isHindi = language === "hi";

  const openPage = (path: string) => {
    router.push(path as any);
  };

  // WHATSAPP
  const openWhatsApp = async () => {
    const message = isHindi
      ? "नमस्ते OurHub Services, मुझे आपकी सेवाओं के बारे में जानकारी चाहिए।"
      : "Hello OurHub Services, I would like to know more about your services.";

    const url = `https://wa.me/918878632431?text=${encodeURIComponent(message)}`;

    try {
      await Linking.openURL(url);
    } catch {
      // WhatsApp unavailable
    }
  };

  // EMAIL
  const openEmail = async () => {
    try {
      await Linking.openURL(
        "mailto:ourhubservices@gmail.com"
      );
    } catch {
      // Email app unavailable
    }
  };

  // PHONE
  const openPhone = async () => {
    try {
      await Linking.openURL("tel:+918878632431");
    } catch {
      // Phone app unavailable
    }
  };

  // WEBSITE
  const openWebsite = async () => {
    try {
      await Linking.openURL("https://ourhubservices.com");
    } catch {
      // Website unavailable
    }
  };

  return (
    <View style={styles.container}>

      {/* TOP GOLD LINE */}

      <View style={styles.topGoldLine} />

      {/* BRAND SECTION */}

      <View style={styles.brandSection}>
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>OH</Text>
          </View>

          <View style={styles.brandTextBlock}>
            <Text style={styles.brandName}>
              Our<Text style={styles.brandNavy}>Hub</Text>
            </Text>

            <Text style={styles.brandCaption}>
              ALL SERVICES, ONE HUB
            </Text>
          </View>
        </View>

        <Text style={styles.tagline}>
          {isHindi
            ? "आपकी सभी जरूरतों के लिए एक भरोसेमंद प्लेटफॉर्म।"
            : "Your trusted destination for everyday services."}
        </Text>

        <Text style={styles.description}>
          {isHindi
            ? "होम सर्विसेज, पूजा-पाठ, ज्योतिष, कंस्ट्रक्शन, इवेंट मैनेजमेंट और अन्य सेवाओं के लिए प्रोफेशनल्स से जुड़ें।"
            : "Connect with professionals for home services, pooja, astrology, construction, event management and more."}
        </Text>

        <Pressable
          style={styles.websiteButton}
          onPress={openWebsite}
        >
          <Text style={styles.websiteButtonText}>
            {isHindi ? "हमारी वेबसाइट देखें" : "Visit Our Website"}
          </Text>

          <ArrowUpRight size={16} color={GOLD} />
        </Pressable>
      </View>

      {/* TRUST FEATURES */}

      <View style={styles.trustGrid}>
        <View style={styles.trustItem}>
          <View style={styles.trustIconBox}>
            <BadgeCheck size={20} color={GOLD} />
          </View>

          <Text style={styles.trustTitle}>
            {isHindi ? "वेरिफाइड" : "Verified"}
          </Text>

          <Text style={styles.trustSubtitle}>
            {isHindi ? "प्रोफेशनल्स" : "Professionals"}
          </Text>
        </View>

        <View style={styles.trustItem}>
          <View style={styles.trustIconBox}>
            <ShieldCheck size={20} color={GOLD} />
          </View>

          <Text style={styles.trustTitle}>
            {isHindi ? "भरोसेमंद" : "Trusted"}
          </Text>

          <Text style={styles.trustSubtitle}>
            {isHindi ? "सेवाएँ" : "Services"}
          </Text>
        </View>

        <View style={styles.trustItem}>
          <View style={styles.trustIconBox}>
            <Headphones size={20} color={GOLD} />
          </View>

          <Text style={styles.trustTitle}>
            {isHindi ? "सहायता" : "Support"}
          </Text>

          <Text style={styles.trustSubtitle}>
            {isHindi ? "हमसे संपर्क करें" : "Contact Us"}
          </Text>
        </View>
      </View>

      {/* QUICK LINKS */}

      <View style={styles.section}>
        <View style={styles.sectionHeadingRow}>
          <View style={styles.headingAccent} />

          <Text style={styles.sectionTitle}>
            {isHindi ? "क्विक लिंक्स" : "Quick Links"}
          </Text>
        </View>

        <Text style={styles.sectionDescription}>
          {isHindi
            ? "OurHub Services के बारे में अधिक जानें।"
            : "Explore OurHub Services and find useful information."}
        </Text>

        <View style={styles.linksGrid}>
          {footerLinks.map((link) => (
            <Pressable
              key={link.path}
              style={styles.linkRow}
              onPress={() => openPage(link.path)}
            >
              <ChevronRight size={15} color={GOLD} />

              <Text style={styles.linkText}>
                {isHindi ? link.hi : link.en}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* CONTACT INFORMATION */}

      <View style={styles.section}>
        <View style={styles.sectionHeadingRow}>
          <View style={styles.headingAccent} />

          <Text style={styles.sectionTitle}>
            {isHindi ? "संपर्क जानकारी" : "Contact Information"}
          </Text>
        </View>

        {/* PHONE */}

        <Pressable
          style={styles.contactCard}
          onPress={openPhone}
        >
          <View style={styles.contactIconBox}>
            <Phone size={19} color={GOLD} />
          </View>

          <View style={styles.contactTextBlock}>
            <Text style={styles.contactLabel}>
              {isHindi ? "फोन नंबर" : "Phone Number"}
            </Text>

            <Text style={styles.contactValue}>
              +91 88786 32431
            </Text>
          </View>

          <ArrowUpRight size={16} color={MUTED} />
        </Pressable>

        {/* EMAIL */}

        <Pressable
          style={styles.contactCard}
          onPress={openEmail}
        >
          <View style={styles.contactIconBox}>
            <Mail size={19} color={GOLD} />
          </View>

          <View style={styles.contactTextBlock}>
            <Text style={styles.contactLabel}>
              {isHindi ? "ईमेल एड्रेस" : "Email Address"}
            </Text>

            <Text style={styles.contactValue}>
              ourhubservices@gmail.com
            </Text>
          </View>

          <ArrowUpRight size={16} color={MUTED} />
        </Pressable>

        {/* SERVICE AREAS */}

        <View style={styles.contactCard}>
          <View style={styles.contactIconBox}>
            <MapPin size={19} color={GOLD} />
          </View>

          <View style={styles.contactTextBlock}>
            <Text style={styles.contactLabel}>
              {isHindi ? "सेवा क्षेत्र" : "Service Areas"}
            </Text>

            <Text style={styles.contactValue}>
              Ujjain • Ratlam • Indore
            </Text>
          </View>
        </View>

        {/* WORKING HOURS */}

        <View style={styles.contactCard}>
          <View style={styles.contactIconBox}>
            <Clock size={19} color={GOLD} />
          </View>

          <View style={styles.contactTextBlock}>
            <Text style={styles.contactLabel}>
              {isHindi ? "कार्य समय" : "Working Hours"}
            </Text>

            <Text style={styles.contactValue}>
              {isHindi
                ? "सोमवार – शनिवार"
                : "Monday – Saturday"}
            </Text>

            <Text style={styles.contactSubvalue}>
              {isHindi
                ? "सुबह 9 बजे – रात 8 बजे"
                : "9:00 AM – 8:00 PM"}
            </Text>
          </View>
        </View>
      </View>

      {/* WHATSAPP CTA */}

      <View style={styles.whatsappBanner}>
        <View style={styles.whatsappTextBlock}>
          <Text style={styles.whatsappTitle}>
            {isHindi
              ? "क्या आपको सहायता चाहिए?"
              : "Need Help With Our Services?"}
          </Text>

          <Text style={styles.whatsappDescription}>
            {isHindi
              ? "हमसे WhatsApp पर संपर्क करें।"
              : "Chat with our team on WhatsApp."}
          </Text>
        </View>

        <Pressable
          style={styles.whatsappButton}
          onPress={openWhatsApp}
        >
          <MessageCircle size={17} color={WHITE} />

          <Text style={styles.whatsappButtonText}>
            WhatsApp
          </Text>
        </Pressable>
      </View>

      {/* BOTTOM FOOTER */}

      <View style={styles.bottomSection}>
        <View style={styles.bottomDivider} />

        <Text style={styles.bottomBrand}>
          Our<Text style={styles.brandNavy}>Hub</Text> Services
        </Text>

        <Text style={styles.bottomTagline}>
          {isHindi
            ? "सभी सेवाएँ, एक ही जगह।"
            : "All Services, One Hub."}
        </Text>

        <Text style={styles.copyright}>
          © {new Date().getFullYear()} OurHub Services.
        </Text>

        <Text style={styles.rights}>
          {isHindi
            ? "सर्वाधिकार सुरक्षित।"
            : "All rights reserved."}
        </Text>

        <Text style={styles.disclaimer}>
          {isHindi
            ? "सेवाओं की उपलब्धता आपके शहर और संबंधित सर्विस प्रोवाइडर पर निर्भर करती है।"
            : "Service availability depends on your location and the relevant service provider."}
        </Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// PREMIUM WHITE STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    marginHorizontal: -16,
    paddingHorizontal: 18,
    paddingTop: 0,
    paddingBottom: 26,
    backgroundColor: BG,
    borderTopWidth: 1,
    borderTopColor: "#E8D8B5",
  },

  topGoldLine: {
    height: 3,
    width: 72,
    backgroundColor: GOLD,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    marginBottom: 26,
  },

  // BRAND

  brandSection: {
    marginBottom: 25,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoBox: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EBDDBD",
    borderRadius: 15,
    backgroundColor: CREAM,
  },

  logoText: {
    color: GOLD,
    fontSize: 18,
    fontWeight: "900",
  },

  brandTextBlock: {
    marginLeft: 12,
  },

  brandName: {
    color: GOLD,
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  brandNavy: {
    color: NAVY,
  },

  brandCaption: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
    marginTop: 2,
  },

  tagline: {
    color: NAVY,
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20,
    lineHeight: 24,
  },

  description: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },

  websiteButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 17,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: CREAM,
    borderWidth: 1,
    borderColor: "#EBDDBD",
  },

  websiteButtonText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "800",
  },

  // TRUST GRID

  trustGrid: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 18,
    backgroundColor: CARD,
    paddingVertical: 16,
    marginBottom: 30,

    shadowColor: NAVY,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  trustItem: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 3,
  },

  trustIconBox: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CREAM,
    marginBottom: 8,
  },

  trustTitle: {
    color: NAVY,
    fontSize: 10,
    fontWeight: "800",
    textAlign: "center",
  },

  trustSubtitle: {
    color: MUTED,
    fontSize: 9,
    textAlign: "center",
    marginTop: 4,
  },

  // SECTIONS

  section: {
    marginBottom: 29,
  },

  sectionHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  headingAccent: {
    width: 3,
    height: 21,
    borderRadius: 2,
    backgroundColor: GOLD,
    marginRight: 10,
  },

  sectionTitle: {
    color: NAVY,
    fontSize: 17,
    fontWeight: "900",
  },

  sectionDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginBottom: 13,
  },

  // QUICK LINKS

  linksGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  linkRow: {
    width: "48%",
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingRight: 5,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },

  linkText: {
    flex: 1,
    color: NAVY,
    fontSize: 11,
    fontWeight: "600",
    marginLeft: 5,
  },

  // CONTACT CARDS

  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginTop: 9,
    borderRadius: 15,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  contactIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: CREAM,
    alignItems: "center",
    justifyContent: "center",
  },

  contactTextBlock: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },

  contactLabel: {
    color: MUTED,
    fontSize: 10,
    marginBottom: 4,
  },

  contactValue: {
    color: NAVY,
    fontSize: 12,
    fontWeight: "700",
  },

  contactSubvalue: {
    color: GOLD,
    fontSize: 10,
    marginTop: 4,
  },

  // WHATSAPP

  whatsappBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#D7EBDD",
    backgroundColor: "#F5FBF6",
    marginBottom: 28,
  },

  whatsappTextBlock: {
    flex: 1,
  },

  whatsappTitle: {
    color: NAVY,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },

  whatsappDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  whatsappButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: GREEN,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },

  whatsappButtonText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "900",
  },

  // BOTTOM FOOTER

  bottomSection: {
    alignItems: "center",
  },

  bottomDivider: {
    height: 1,
    width: "100%",
    backgroundColor: BORDER,
    marginBottom: 20,
  },

  bottomBrand: {
    color: GOLD,
    fontSize: 16,
    fontWeight: "900",
  },

  bottomTagline: {
    color: MUTED,
    fontSize: 11,
    marginTop: 6,
  },

  copyright: {
    color: NAVY,
    fontSize: 10,
    marginTop: 17,
    textAlign: "center",
  },

  rights: {
    color: MUTED,
    fontSize: 10,
    marginTop: 5,
  },

  disclaimer: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 13,
    paddingHorizontal: 8,
  },
});
