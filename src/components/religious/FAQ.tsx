
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import {
  HelpCircle,
  ChevronDown,
  MessageCircle,
  Sparkles,
} from "lucide-react-native";

type FAQProps = {
  language?: "en" | "hi";
};

const GOLD = "#F4C542";

const faqs = [
  {
    id: 1,
    question: "How can I book a Pooja service?",
    hindiQuestion: "पूजा सेवा कैसे बुक कर सकते हैं?",
    answer:
      "You can select your desired Pooja, choose online or offline mode, select date and time, fill booking details and confirm your booking.",
    hindiAnswer:
      "अपनी पसंद की पूजा चुनें, ऑनलाइन या ऑफलाइन विकल्प चुनें, तारीख और समय तय करें, बुकिंग की जानकारी भरें और बुकिंग कन्फर्म करें।",
  },
  {
    id: 2,
    question: "Can I book a Pandit Ji for home Pooja?",
    hindiQuestion: "क्या घर पर पूजा के लिए पंडित जी बुक कर सकते हैं?",
    answer:
      "Yes, OurHub provides Pandit Ji services for home Pooja in locations where the service is available. Please check availability before booking.",
    hindiAnswer:
      "हाँ, OurHub उन स्थानों पर घर की पूजा के लिए पंडित जी की सेवा उपलब्ध कराता है जहाँ यह सेवा चालू है। बुकिंग से पहले उपलब्धता जाँच लें।",
  },
  {
    id: 3,
    question: "Do you provide online Pooja services?",
    hindiQuestion: "क्या ऑनलाइन पूजा की सुविधा उपलब्ध है?",
    answer:
      "Yes, you can book an online Pooja where the Pandit Ji performs the rituals through a video call, subject to service availability.",
    hindiAnswer:
      "हाँ, सेवा उपलब्ध होने पर आप ऑनलाइन पूजा बुक कर सकते हैं। इसमें पंडित जी वीडियो कॉल के माध्यम से पूजा-अनुष्ठान करते हैं।",
  },
  {
    id: 4,
    question: "How do I consult an astrologer?",
    hindiQuestion: "ज्योतिषाचार्य से परामर्श कैसे लें?",
    answer:
      "Choose Astrology Consultation, review the available options, and book a convenient time slot according to availability.",
    hindiAnswer:
      "ज्योतिष परामर्श विकल्प चुनें, उपलब्ध विकल्प देखें और अपनी सुविधा के अनुसार उपलब्ध समय पर बुकिंग करें।",
  },
  {
    id: 5,
    question: "Which cities are covered for offline Pooja?",
    hindiQuestion: "ऑफलाइन पूजा किन शहरों में उपलब्ध है?",
    answer:
      "Offline Pooja availability depends on your location and the service requested. Please check the available locations while booking.",
    hindiAnswer:
      "ऑफलाइन पूजा की उपलब्धता आपके शहर और चुनी गई सेवा पर निर्भर करती है। बुकिंग करते समय उपलब्ध स्थानों की जाँच करें।",
  },
  {
    id: 6,
    question: "Is online payment secure?",
    hindiQuestion: "क्या ऑनलाइन भुगतान सुरक्षित है?",
    answer:
      "Payments are processed through the payment options provided at checkout. Always verify the payment status and booking confirmation after paying.",
    hindiAnswer:
      "भुगतान चेकआउट पर उपलब्ध भुगतान विकल्पों के माध्यम से किया जाता है। भुगतान के बाद उसकी स्थिति और बुकिंग कन्फर्मेशन अवश्य जाँचें।",
  },
];

export default function FAQ({ language = "en" }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);
  const isHindi = language === "hi";

  const toggleFAQ = (id: number) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <View style={styles.section}>
      {/* Heading */}
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <HelpCircle size={22} color="#101827" strokeWidth={2} />
        </View>

        <View style={styles.headingText}>
          <Text style={styles.eyebrow}>
            {isHindi ? "हम आपकी मदद के लिए हैं" : "HERE TO HELP"}
          </Text>

          <Text style={styles.title}>
            {isHindi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
          </Text>

          <Text style={styles.subtitle}>
            {isHindi
              ? "हमारी धार्मिक सेवाओं के बारे में जानकारी पाएँ"
              : "Find answers about our spiritual services"}
          </Text>
        </View>
      </View>

      {/* FAQ counter */}
      <View style={styles.infoRow}>
        <View style={styles.infoLeft}>
          <MessageCircle size={15} color={GOLD} />
          <Text style={styles.infoText}>
            {isHindi
              ? "आपके सवाल, हमारे जवाब"
              : "Your questions, answered"}
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {faqs.length} {isHindi ? "सवाल" : "QUESTIONS"}
          </Text>
        </View>
      </View>

      {/* Accordion list */}
      <View style={styles.faqList}>
        {faqs.map((faq, index) => {
          const isOpen = openId === faq.id;

          return (
            <View
              key={faq.id}
              style={[
                styles.faqCard,
                isOpen && styles.faqCardOpen,
              ]}
            >
              <Pressable
                onPress={() => toggleFAQ(faq.id)}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                accessibilityLabel={
                  isHindi ? faq.hindiQuestion : faq.question
                }
                style={({ pressed }) => [
                  styles.questionButton,
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.numberBadge,
                    isOpen && styles.numberBadgeOpen,
                  ]}
                >
                  <Text
                    style={[
                      styles.numberText,
                      isOpen && styles.numberTextOpen,
                    ]}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>

                <Text style={styles.question} >
                  {isHindi ? faq.hindiQuestion : faq.question}
                </Text>

                <View
                  style={[
                    styles.chevronBox,
                    isOpen && styles.chevronBoxOpen,
                  ]}
                >
                  <ChevronDown
                    size={17}
                    color={GOLD}
                    style={{
                      transform: [{ rotate: isOpen ? "180deg" : "0deg" }],
                    }}
                  />
                </View>
              </Pressable>

              {isOpen && (
                <View style={styles.answerContainer}>
                  <View style={styles.answerAccent} />

                  <View style={styles.answerContent}>
                    <Text style={styles.answerLabel}>
                      {isHindi ? "जवाब" : "ANSWER"}
                    </Text>

                    <Text style={styles.answer}>
                      {isHindi ? faq.hindiAnswer : faq.answer}
                    </Text>

                    <View style={styles.answerFooter}>
                      <Sparkles size={13} color={GOLD} />
                      <Text style={styles.answerFooterText}>
                        {isHindi ? "OurHub सहायता" : "OurHub Support"}
                      </Text>
                    </View>
                  </View>
                </View>
              )}

              <View
                style={[
                  styles.bottomAccent,
                  isOpen && styles.bottomAccentOpen,
                ]}
              />
            </View>
          );
        })}
      </View>

      {/* Help footer */}
      <View style={styles.helpFooter}>
        <View style={styles.helpIcon}>
          <MessageCircle size={18} color={GOLD} />
        </View>

        <View style={styles.helpTextContainer}>
          <Text style={styles.helpTitle}>
            {isHindi ? "और मदद चाहिए?" : "Still need help?"}
          </Text>
          <Text style={styles.helpSubtitle}>
            {isHindi
              ? "हमारी टीम आपकी सहायता के लिए उपलब्ध है"
              : "Our team is here to help you"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    marginBottom: 14,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },

  headingIcon: {
    width: 45,
    height: 45,
    borderRadius: 16,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  headingText: {
    flex: 1,
  },

  eyebrow: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 4,
  },

  title: {
    color: "#F8FAFC",
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.35,
    lineHeight: 23,
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
    paddingHorizontal: 2,
  },

  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  infoText: {
    color: "#AAB6C7",
    fontSize: 10,
    fontWeight: "600",
  },

  countBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "rgba(244,197,66,0.08)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.17)",
  },

  countText: {
    color: "#DCC477",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  faqList: {
    gap: 11,
  },

  faqCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 17,
    backgroundColor: "#0B1728",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.15)",
  },

  faqCardOpen: {
    borderColor: "rgba(244,197,66,0.42)",
    backgroundColor: "#0D1B2E",
  },

  questionButton: {
    minHeight: 72,
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  pressed: {
    opacity: 0.75,
  },

  numberBadge: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.035)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  numberBadgeOpen: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  numberText: {
    color: "#93A1B5",
    fontSize: 10,
    fontWeight: "800",
  },

  numberTextOpen: {
    color: "#101827",
  },

  question: {
    flex: 1,
    color: "#F1F5F9",
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "700",
  },

  chevronBox: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.06)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.13)",
  },

  chevronBoxOpen: {
    backgroundColor: "rgba(244,197,66,0.13)",
    borderColor: "rgba(244,197,66,0.32)",
  },

  answerContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingBottom: 16,
    paddingTop: 2,
    gap: 11,
  },

  answerAccent: {
    width: 2,
    borderRadius: 2,
    backgroundColor: GOLD,
    opacity: 0.8,
  },

  answerContent: {
    flex: 1,
  },

  answerLabel: {
    color: "#D5B75E",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 7,
  },

  answer: {
    color: "#B8C4D5",
    fontSize: 11,
    lineHeight: 19,
  },

  answerFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
  },

  answerFooterText: {
    color: "#8190A5",
    fontSize: 9,
    fontWeight: "600",
  },

  bottomAccent: {
    height: 2,
    width: "22%",
    backgroundColor: "rgba(244,197,66,0.35)",
  },

  bottomAccentOpen: {
    width: "100%",
    backgroundColor: GOLD,
    opacity: 0.6,
  },

  helpFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 14,
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: "rgba(244,197,66,0.045)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.14)",
  },

  helpIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.09)",
  },

  helpTextContainer: {
    flex: 1,
  },

  helpTitle: {
    color: "#F8FAFC",
    fontSize: 12,
    fontWeight: "800",
  },

  helpSubtitle: {
    color: "#94A3B8",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
});
