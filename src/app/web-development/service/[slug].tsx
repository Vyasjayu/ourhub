
import React from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Code2,
  Globe,
  Layers3,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Rocket,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react-native";
import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";

const BG = "#050B14";
const CARD = "#0B1320";
const CARD_2 = "#0E1828";
const GOLD = "#DFAE45";
const GOLD_LIGHT = "#FFD66B";
const TEXT = "#F7F9FC";
const MUTED = "#91A0B5";
const BORDER = "#1B2A3D";
const GREEN = "#22C55E";

const PHONE = "918878632431";
const WHATSAPP_URL = `https://wa.me/${PHONE}`;

type ServiceDetail = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  icon: LucideIcon;
  description: string;
  longDescription: string;
  features: string[];
  benefits: string[];
  tech: string[];
  process: string[];
};

const serviceDetails: Record<string, ServiceDetail> = {
  website: {
    id: "website",
    title: "Business Website",
    subtitle: "Professional & Fast",
    price: "Starting from ₹4,999",
    icon: Globe,
    description:
      "A premium business website designed to build trust, generate enquiries and give your brand a professional digital presence.",
    longDescription:
      "Hum aapke business ke liye responsive, modern aur conversion-focused website create karte hain. Website mobile, tablet aur desktop par smoothly work karegi aur WhatsApp/contact enquiry flow ke saath connect ki ja sakti hai.",
    features: [
      "Premium responsive UI",
      "Mobile, tablet & desktop support",
      "WhatsApp integration",
      "Contact / enquiry form",
      "Basic SEO setup",
      "Google Maps integration",
      "Social media links",
      "Performance optimization",
    ],
    benefits: [
      "Professional online presence",
      "More customer enquiries",
      "Mobile-friendly experience",
      "Better brand trust",
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Firebase",
      "MongoDB",
    ],
    process: [
      "Requirement Discussion",
      "UI / Design",
      "Development",
      "Testing",
      "Launch",
    ],
  },

  mobile: {
    id: "mobile",
    title: "Mobile App",
    subtitle: "Android & iOS",
    price: "Starting from ₹9,999",
    icon: Smartphone,
    description:
      "Modern Android and iOS mobile applications with smooth UI, scalable architecture and API integrations.",
    longDescription:
      "Business, startup ya service platform ke liye cross-platform mobile app develop ki ja sakti hai. User authentication, API, notifications, payments aur custom workflows ko app me integrate kiya ja sakta hai.",
    features: [
      "Android & iOS app",
      "Modern native-like UI",
      "User authentication",
      "API integration",
      "Push notifications",
      "Firebase integration",
      "Payment integration",
      "App Store / Play Store support",
    ],
    benefits: [
      "One codebase for multiple platforms",
      "Faster development",
      "Scalable architecture",
      "Smooth mobile experience",
    ],
    tech: [
      "React Native",
      "Expo",
      "Node.js",
      "Firebase",
      "MongoDB",
    ],
    process: [
      "Requirement Discussion",
      "App UI Design",
      "Development",
      "API Integration",
      "Testing & Release",
    ],
  },

  webapp: {
    id: "webapp",
    title: "Web App",
    subtitle: "Powerful Business Platforms",
    price: "Starting from ₹14,999",
    icon: MonitorSmartphone,
    description:
      "Custom web applications, dashboards and business platforms built around your workflow.",
    longDescription:
      "Agar aapko simple website se zyada powerful system chahiye, to custom web application best option hai. Admin panel, authentication, database, dashboards aur APIs ko single platform me connect kiya ja sakta hai.",
    features: [
      "Custom web application",
      "Admin dashboard",
      "Authentication system",
      "Database integration",
      "REST API integration",
      "User management",
      "Reports & dashboards",
      "Responsive interface",
    ],
    benefits: [
      "Business processes automate karein",
      "Centralized data management",
      "Custom workflow",
      "Future scalability",
    ],
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "Firebase",
    ],
    process: [
      "Requirement Analysis",
      "Architecture",
      "UI / UX",
      "Development",
      "Testing & Deployment",
    ],
  },

  ecommerce: {
    id: "ecommerce",
    title: "E-Commerce",
    subtitle: "Sell Online",
    price: "Starting from ₹9,999",
    icon: Layers3,
    description:
      "Complete online store with product catalog, cart, checkout, payments and order management.",
    longDescription:
      "Aapke products ko online sell karne ke liye complete e-commerce solution create kiya ja sakta hai. Customer side ke saath admin management bhi setup kiya ja sakta hai.",
    features: [
      "Product catalog",
      "Product detail pages",
      "Shopping cart",
      "Checkout flow",
      "Payment gateway",
      "Order management",
      "Customer accounts",
      "Admin management",
    ],
    benefits: [
      "24/7 online selling",
      "Easy product management",
      "Centralized orders",
      "Better customer experience",
    ],
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "Payment APIs",
    ],
    process: [
      "Store Planning",
      "UI Design",
      "Product Setup",
      "Development",
      "Payment & Launch",
    ],
  },

  landing: {
    id: "landing",
    title: "Landing Page",
    subtitle: "High Conversion",
    price: "Starting from ₹2,999",
    icon: Rocket,
    description:
      "Fast and conversion-focused landing page for campaigns, products, services and paid advertisements.",
    longDescription:
      "A landing page ka main goal hota hai visitor ko customer ya lead me convert karna. Isliye hum clear messaging, strong CTA, social proof aur fast loading experience par focus karte hain.",
    features: [
      "Premium single-page design",
      "Responsive layout",
      "Strong CTA sections",
      "WhatsApp integration",
      "Lead enquiry form",
      "Basic SEO",
      "Analytics integration",
      "Fast loading",
    ],
    benefits: [
      "Better campaign conversion",
      "Clear product messaging",
      "Fast launch",
      "Perfect for ads",
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Analytics",
    ],
    process: [
      "Campaign Understanding",
      "Content Structure",
      "UI Design",
      "Development",
      "Launch",
    ],
  },
};

function DetailRow({
  icon: Icon,
  text,
}: {
  icon: LucideIcon;
  text: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.checkIcon}>
        <Icon
          size={15}
          color={GOLD_LIGHT}
        />
      </View>

      <Text style={styles.detailRowText}>
        {text}
      </Text>
    </View>
  );
}

function SectionTitle({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <View style={styles.sectionTitleWrap}>
      <Text style={styles.eyebrow}>
        {eyebrow}
      </Text>

      <Text style={styles.sectionTitle}>
        {title}
      </Text>
    </View>
  );
}

export default function WebDevelopmentDetailsScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    serviceId?: string | string[];
  }>();

  const rawServiceId = params.serviceId;

  const serviceId =
    typeof rawServiceId === "string"
      ? rawServiceId
      : Array.isArray(rawServiceId)
      ? rawServiceId[0]
      : "website";

  const service =
    serviceDetails[serviceId] ??
    serviceDetails.website;

  const Icon = service.icon;

  const openWhatsApp = async () => {
    const message = `Hi OurHub Services, I am interested in ${service.title}. Please share complete details, pricing and timeline.`;

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(
      message
    )}`;

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "WhatsApp",
          "WhatsApp open nahi ho raha."
        );
      }
    } catch {
      Alert.alert(
        "Error",
        "WhatsApp open nahi ho paya."
      );
    }
  };

  const callNow = async () => {
    const url = `tel:+${PHONE}`;

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "Call",
          "Calling supported nahi hai."
        );
      }
    } catch {
      Alert.alert(
        "Error",
        "Call open nahi ho payi."
      );
    }
  };

  const shareService = async () => {
    try {
      await Share.share({
        title: service.title,
        message: `${service.title} - ${service.subtitle}\n\n${service.description}\n\n${service.price}\n\nContact OurHub Services for details.`,
      });
    } catch {
      // Share cancelled.
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={BG}
      />

      <SafeAreaView
        edges={["top"]}
        style={styles.safeArea}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowLeft
              size={21}
              color={TEXT}
            />
          </Pressable>

          <View style={styles.headerBrand}>
            <View style={styles.logoMark}>
              <Sparkles
                size={14}
                color={BG}
                fill={BG}
              />
            </View>

            <View>
              <Text style={styles.logoText}>
                OurHub
              </Text>

              <Text style={styles.logoSub}>
                SERVICES
              </Text>
            </View>
          </View>

          <Pressable
            onPress={shareService}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <Share2
              size={19}
              color={TEXT}
            />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HERO */}
        <View style={styles.heroCard}>
          <LinearGradient
            colors={[
              "rgba(223,174,69,0.18)",
              "rgba(59,130,246,0.08)",
              "transparent",
            ]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.heroTop}>
            <View style={styles.heroIcon}>
              <Icon
                size={31}
                color={GOLD_LIGHT}
              />
            </View>

            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>
                AVAILABLE
              </Text>
            </View>
          </View>

          <Text style={styles.heroEyebrow}>
            OURHUB DIGITAL SERVICES
          </Text>

          <Text style={styles.heroTitle}>
            {service.title}
          </Text>

          <Text style={styles.heroSubtitle}>
            {service.subtitle}
          </Text>

          <Text style={styles.heroDescription}>
            {service.description}
          </Text>

          <View style={styles.priceBox}>
            <View>
              <Text style={styles.priceLabel}>
                STARTING PRICE
              </Text>

              <Text style={styles.price}>
                {service.price}
              </Text>
            </View>

            <BadgeCheck
              size={31}
              color={GOLD_LIGHT}
            />
          </View>

          <View style={styles.heroActions}>
            <Pressable
              onPress={openWhatsApp}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <MessageCircle
                size={18}
                color={BG}
              />

              <Text style={styles.primaryButtonText}>
                Get Quote
              </Text>
            </Pressable>

            <Pressable
              onPress={callNow}
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Phone
                size={18}
                color={GOLD_LIGHT}
              />

              <Text style={styles.secondaryButtonText}>
                Call
              </Text>
            </Pressable>
          </View>
        </View>

        {/* OVERVIEW */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="OVERVIEW"
            title={`About ${service.title}`}
          />

          <View style={styles.card}>
            <Text style={styles.longDescription}>
              {service.longDescription}
            </Text>
          </View>
        </View>

        {/* FEATURES */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="WHAT YOU GET"
            title="What's Included"
          />

          <View style={styles.card}>
            {service.features.map((feature) => (
              <DetailRow
                key={feature}
                icon={CheckCircle2}
                text={feature}
              />
            ))}
          </View>
        </View>

        {/* BENEFITS */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="BUSINESS VALUE"
            title="Why Choose This?"
          />

          <View style={styles.benefitGrid}>
            {service.benefits.map(
              (benefit, index) => {
                const icons: LucideIcon[] = [
                  Zap,
                  ShieldCheck,
                  Users,
                  Star,
                ];

                const BenefitIcon =
                  icons[index % icons.length];

                return (
                  <View
                    key={benefit}
                    style={styles.benefitCard}
                  >
                    <View style={styles.benefitIcon}>
                      <BenefitIcon
                        size={19}
                        color={GOLD_LIGHT}
                      />
                    </View>

                    <Text style={styles.benefitText}>
                      {benefit}
                    </Text>
                  </View>
                );
              }
            )}
          </View>
        </View>

        {/* TECH */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="TECHNOLOGY"
            title="Technology Stack"
          />

          <View style={styles.techCard}>
            <View style={styles.techHeader}>
              <Code2
                size={21}
                color={GOLD_LIGHT}
              />

              <Text style={styles.techHeaderText}>
                Modern & Scalable
              </Text>
            </View>

            <View style={styles.techGrid}>
              {service.tech.map((tech) => (
                <View
                  key={tech}
                  style={styles.techChip}
                >
                  <Code2
                    size={14}
                    color={GOLD_LIGHT}
                  />

                  <Text style={styles.techText}>
                    {tech}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* PROCESS */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="HOW WE WORK"
            title="Development Process"
          />

          <View style={styles.processCard}>
            {service.process.map(
              (step, index) => {
                const isLast =
                  index ===
                  service.process.length - 1;

                return (
                  <View
                    key={step}
                    style={styles.processRow}
                  >
                    <View style={styles.processLeft}>
                      <View style={styles.processNumber}>
                        <Text
                          style={
                            styles.processNumberText
                          }
                        >
                          {index + 1}
                        </Text>
                      </View>

                      {!isLast ? (
                        <View
                          style={styles.processLine}
                        />
                      ) : null}
                    </View>

                    <View
                      style={styles.processContent}
                    >
                      <Text
                        style={styles.processTitle}
                      >
                        {step}
                      </Text>

                      <Text
                        style={styles.processDescription}
                      >
                        {index === 0
                          ? "Aapki exact requirement aur goals samjhe jayenge."
                          : index === 1
                          ? "Project ke liye clean aur premium structure prepare kiya jayega."
                          : index === 2
                          ? "Approved design ko production-ready product me convert kiya jayega."
                          : index === 3
                          ? "Quality, responsiveness aur functionality test ki jayegi."
                          : "Final product ko launch ke liye prepare kiya jayega."}
                      </Text>
                    </View>

                    <ChevronRight
                      size={17}
                      color={MUTED}
                    />
                  </View>
                );
              }
            )}
          </View>
        </View>

        {/* TRUST */}
        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <ShieldCheck
              size={26}
              color={GOLD_LIGHT}
            />
          </View>

          <View style={styles.trustContent}>
            <Text style={styles.trustTitle}>
              Built With Quality In Mind
            </Text>

            <Text style={styles.trustText}>
              Clean UI, responsive experience, scalable
              architecture and post-launch support.
            </Text>
          </View>
        </View>

        {/* CTA */}
        <View style={styles.ctaCard}>
          <LinearGradient
            colors={[
              "rgba(223,174,69,0.18)",
              "rgba(223,174,69,0.04)",
            ]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.ctaIcon}>
            <Rocket
              size={25}
              color={GOLD_LIGHT}
            />
          </View>

          <Text style={styles.ctaTitle}>
            Ready to build your {service.title}?
          </Text>

          <Text style={styles.ctaDescription}>
            Apni requirement WhatsApp par share karein.
            Team aapko pricing, timeline aur next steps
            explain karegi.
          </Text>

          <Pressable
            onPress={openWhatsApp}
            style={({ pressed }) => [
              styles.ctaButton,
              pressed && styles.pressed,
            ]}
          >
            <MessageCircle
              size={19}
              color={BG}
            />

            <Text style={styles.ctaButtonText}>
              Discuss This Service
            </Text>

            <ArrowRight
              size={17}
              color={BG}
            />
          </Pressable>
        </View>

        {/* BACK */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <ArrowLeft
            size={17}
            color={GOLD_LIGHT}
          />

          <Text style={styles.backButtonText}>
            Back to Services
          </Text>
        </Pressable>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },

  safeArea: {
    backgroundColor: BG,
  },

  header: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },

  headerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  logoMark: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  logoSub: {
    color: GOLD_LIGHT,
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: -1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  heroCard: {
    padding: 20,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    overflow: "hidden",
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  heroIcon: {
    width: 61,
    height: 61,
    borderRadius: 19,
    backgroundColor: "rgba(223,174,69,0.11)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(34,197,94,0.08)",
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.18)",
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: GREEN,
  },

  liveText: {
    color: GREEN,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  heroEyebrow: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginTop: 22,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "900",
    letterSpacing: -0.8,
    marginTop: 6,
  },

  heroSubtitle: {
    color: GOLD_LIGHT,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 4,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 13,
  },

  priceBox: {
    marginTop: 20,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "rgba(223,174,69,0.07)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.16)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  priceLabel: {
    color: MUTED,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  price: {
    color: GOLD_LIGHT,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 3,
  },

  heroActions: {
    flexDirection: "row",
    gap: 9,
    marginTop: 14,
  },

  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  primaryButtonText: {
    color: BG,
    fontSize: 13,
    fontWeight: "900",
  },

  secondaryButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.30)",
    backgroundColor: "rgba(223,174,69,0.06)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  secondaryButtonText: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  section: {
    marginTop: 31,
  },

  sectionTitleWrap: {
    marginBottom: 14,
  },

  eyebrow: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 6,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  card: {
    padding: 17,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
  },

  longDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 21,
  },

  detailRow: {
    minHeight: 45,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },

  checkIcon: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: "rgba(223,174,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  detailRowText: {
    flex: 1,
    color: TEXT,
    fontSize: 12,
    fontWeight: "600",
  },

  benefitGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  benefitCard: {
    width: "48%",
    minHeight: 125,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
  },

  benefitIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  benefitText: {
    color: TEXT,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "700",
    marginTop: 12,
  },

  techCard: {
    padding: 16,
    borderRadius: 19,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  techHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },

  techHeaderText: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  techChip: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 11,
    backgroundColor: CARD_2,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  techText: {
    color: TEXT,
    fontSize: 10,
    fontWeight: "700",
  },

  processCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  processRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    minHeight: 82,
  },

  processLeft: {
    width: 42,
    alignItems: "center",
  },

  processNumber: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "rgba(223,174,69,0.12)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },

  processNumberText: {
    color: GOLD_LIGHT,
    fontSize: 12,
    fontWeight: "900",
  },

  processLine: {
    width: 1,
    flex: 1,
    backgroundColor: BORDER,
    marginVertical: 5,
  },

  processContent: {
    flex: 1,
    paddingHorizontal: 8,
  },

  processTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  processDescription: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },

  trustCard: {
    marginTop: 28,
    padding: 17,
    borderRadius: 20,
    backgroundColor: "rgba(223,174,69,0.06)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.18)",
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  trustIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: "800",
  },

  trustText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  ctaCard: {
    marginTop: 28,
    padding: 20,
    borderRadius: 23,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
    overflow: "hidden",
    alignItems: "center",
  },

  ctaIcon: {
    width: 53,
    height: 53,
    borderRadius: 16,
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  ctaTitle: {
    color: TEXT,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 14,
  },

  ctaDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 7,
  },

  ctaButton: {
    width: "100%",
    minHeight: 49,
    marginTop: 17,
    borderRadius: 14,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  ctaButtonText: {
    color: BG,
    fontSize: 13,
    fontWeight: "900",
  },

  backButton: {
    alignSelf: "center",
    marginTop: 22,
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 13,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  backButtonText: {
    color: GOLD_LIGHT,
    fontSize: 11,
    fontWeight: "800",
  },

  bottomSpace: {
    height: 35,
  },

  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.985 }],
  },
});
