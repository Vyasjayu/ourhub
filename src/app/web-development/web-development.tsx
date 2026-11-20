
import React, { useMemo, useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useLanguage } from "@/context/LanguageContext";
import { useRouter } from "expo-router";
import {
  ArrowRight,
  Award,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Globe,
  Heart,
  Home,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Play,
  Rocket,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react-native";

const BG = "#050B14";
const CARD = "#0B1320";
const CARD_2 = "#0E1828";
const GOLD = "#DFAE45";
const GOLD_LIGHT = "#FFD66B";
const TEXT = "#F7F9FC";
const MUTED = "#91A0B5";
const BORDER = "#1B2A3D";
const BLUE = "#3B82F6";
const GREEN = "#22C55E";

const PHONE = "918878632431";
const WHATSAPP_URL = `https://wa.me/${PHONE}`;

type Service = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    id: "website",
    title: "Business Website",
    subtitle: "Professional & fast",
    description:
      "Premium responsive business website with modern UI, WhatsApp integration and SEO-ready structure.",
    price: "From ₹4,999",
    icon: Globe,
  },
  {
    id: "mobile",
    title: "Mobile App",
    subtitle: "Android & iOS",
    description:
      "Modern cross-platform mobile application with smooth UI, API integration and scalable architecture.",
    price: "From ₹9,999",
    icon: Smartphone,
  },
  {
    id: "webapp",
    title: "Web App",
    subtitle: "Powerful platforms",
    description:
      "Custom web applications, dashboards, admin panels and business platforms built around your workflow.",
    price: "From ₹14,999",
    icon: MonitorSmartphone,
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    subtitle: "Sell online",
    description:
      "Complete online store with products, cart, checkout, payments, orders and admin management.",
    price: "From ₹9,999",
    icon: BriefcaseBusiness,
  },
  {
    id: "landing",
    title: "Landing Page",
    subtitle: "High conversion",
    description:
      "Fast, premium and conversion-focused landing page for products, services, campaigns and ads.",
    price: "From ₹2,999",
    icon: Rocket,
  },
];

const techStack = [
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Node.js",
  "Firebase",
  "MongoDB",
  "Tailwind",
];

const portfolio = [
  {
    title: "Business Website",
    category: "Corporate",
    icon: Globe,
  },
  {
    title: "Service Booking App",
    category: "Mobile App",
    icon: Smartphone,
  },
  {
    title: "Admin Dashboard",
    category: "Web App",
    icon: BarChart3,
  },
  {
    title: "Online Store",
    category: "E-Commerce",
    icon: Layers3,
  },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    text: "OurHub delivered a very clean website and the communication was excellent.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Startup Founder",
    text: "The mobile app UI came out better than we expected. Very smooth experience.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    role: "Agency Owner",
    text: "Fast delivery, premium design and good technical support.",
    rating: 5,
  },
];

const pricing = [
  {
    title: "Starter",
    price: "₹2,999",
    description: "For simple online presence",
    features: [
      "Responsive Design",
      "Basic SEO",
      "WhatsApp Integration",
      "Contact Form",
    ],
  },
  {
    title: "Business",
    price: "₹7,999",
    description: "For growing businesses",
    features: [
      "Premium UI",
      "Multiple Pages",
      "SEO Optimization",
      "Analytics",
      "WhatsApp Integration",
    ],
    popular: true,
  },
  {
    title: "Custom",
    price: "Let's Talk",
    description: "For advanced requirements",
    features: [
      "Custom Features",
      "API Integration",
      "Admin Panel",
      "Database",
      "Priority Support",
    ],
  },
];

const faqs = [
  {
    question: "Website banne me kitna time lagta hai?",
    answer:
      "Basic business website normally 5–10 working days me complete ho sakti hai. Exact timeline requirements par depend karti hai.",
  },
  {
    question: "Kya WhatsApp integration milega?",
    answer:
      "Haan. WhatsApp CTA, enquiry buttons aur direct chat integration add ki ja sakti hai.",
  },
  {
    question: "Kya website mobile responsive hogi?",
    answer:
      "Bilkul. Website mobile, tablet aur desktop tino screen sizes ke liye responsive banayi jayegi.",
  },
  {
    question: "Kya baad me features add kar sakte hain?",
    answer:
      "Haan. Project ko scalable architecture ke saath develop kiya ja sakta hai jisse future me new features add ho sakein.",
  },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <View style={styles.sectionTitleWrap}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.sectionTitle}>{title}</Text>
      {description ? (
        <Text style={styles.sectionDescription}>{description}</Text>
      ) : null}
    </View>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureCard}>
      <View style={styles.featureIcon}>
        <Icon size={20} color={GOLD_LIGHT} />
      </View>

      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

function MenuItem({
  icon: Icon,
  title,
  onPress,
}: {
  icon: LucideIcon;
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.menuItemIcon}>
        <Icon size={19} color={GOLD_LIGHT} />
      </View>

      <Text style={styles.menuItemText}>{title}</Text>

      <ChevronRight size={18} color={MUTED} />
    </Pressable>
  );
}

export default function WebDevelopmentScreen() {
  const router = useRouter();
const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
const hi = language === "hi";

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return services;
    }

    return services.filter((service) =>
      `${service.title} ${service.subtitle} ${service.description}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const openWhatsApp = async (serviceName?: string) => {
    const text = serviceName
      ? `Hi OurHub Services, I am interested in ${serviceName}. Please share details and pricing.`
      : "Hi OurHub Services, I want to discuss a project.";

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("WhatsApp", "WhatsApp open nahi ho raha.");
      }
    } catch {
      Alert.alert("Error", "WhatsApp open nahi ho paya.");
    }
  };

  const callNow = async () => {
    const url = `tel:+${PHONE}`;

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Call", "Calling supported nahi hai.");
      }
    } catch {
      Alert.alert("Error", "Call open nahi ho payi.");
    }
  };

  const openServiceDetails = (serviceId: string) => {
    setMenuVisible(false);

    router.push({
      pathname: "/web-development-details",
      params: {
        serviceId,
      },
    });
  };

  const submitForm = () => {
    if (!name.trim() || !phone.trim() || !message.trim()) {
      Alert.alert(
        "Required",
        "Please name, phone aur project requirement fill karein."
      );
      return;
    }

    openWhatsApp(
      `Project Enquiry - ${name.trim()} - ${phone.trim()} - ${message.trim()}`
    );
  };

  const sharePage = async () => {
    try {
      await Share.share({
        title: "OurHub Services",
        message:
          "OurHub Services - Website, Mobile App, Web App, E-Commerce & Landing Page Development.",
      });
    } catch {
      // Ignore share cancellation.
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
            onPress={() => setMenuVisible(true)}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <Menu size={21} color={TEXT} />
          </Pressable>

          <View style={styles.logoWrap}>
            <View style={styles.logoMark}>
              <Sparkles
                size={15}
                color={BG}
                fill={BG}
              />
            </View>

            <View>
              <Text style={styles.logoText}>OurHub</Text>
              <Text style={styles.logoSub}>SERVICES</Text>
            </View>
          </View>

          <Pressable
            onPress={sharePage}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
          >
            <Send size={19} color={TEXT} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HERO */}
        <View style={styles.hero}>
          <LinearGradient
            colors={["rgba(223,174,69,0.18)", "rgba(59,130,246,0.06)", "transparent"]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.heroBadge}>
            <Zap size={14} color={GOLD_LIGHT} fill={GOLD_LIGHT} />
            <Text style={styles.heroBadgeText}>
              PREMIUM DIGITAL DEVELOPMENT
            </Text>
          </View>

          <Text style={styles.heroTitle}>
            Build Something{"\n"}
            <Text style={styles.heroGold}>People Remember.</Text>
          </Text>

          <Text style={styles.heroDescription}>
            Business websites, mobile apps, web apps and digital products
            designed to look premium and built to perform.
          </Text>

          <View style={styles.heroActions}>
            <Pressable
              onPress={() => openServiceDetails("website")}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                Explore Services
              </Text>
              <ArrowRight
                size={18}
                color={BG}
              />
            </Pressable>

            <Pressable
              onPress={() => openWhatsApp()}
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
            >
              <MessageCircle
                size={18}
                color={GREEN}
              />
              <Text style={styles.secondaryButtonText}>
                WhatsApp
              </Text>
            </Pressable>
          </View>

          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>50+</Text>
              <Text style={styles.heroStatLabel}>Projects</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>4.9★</Text>
              <Text style={styles.heroStatLabel}>Rating</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>24/7</Text>
              <Text style={styles.heroStatLabel}>Support</Text>
            </View>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Search
            size={19}
            color={MUTED}
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search services..."
            placeholderTextColor={MUTED}
            style={styles.searchInput}
          />

          {search.length > 0 ? (
            <Pressable
              onPress={() => setSearch("")}
              hitSlop={10}
            >
              <X
                size={18}
                color={MUTED}
              />
            </Pressable>
          ) : null}
        </View>

        {/* FEATURED SERVICES */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="WHAT WE BUILD"
            title="Featured Services"
            description="Service select karein aur complete details dekhein."
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {filteredServices.map((item) => {
              const Icon = item.icon;

              return (
                <Pressable
                  key={item.id}
                  onPress={() => openServiceDetails(item.id)}
                  style={({ pressed }) => [
                    styles.serviceCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <LinearGradient
                    colors={[
                      "rgba(223,174,69,0.12)",
                      "rgba(11,19,32,1)",
                    ]}
                    style={StyleSheet.absoluteFill}
                  />

                  <View style={styles.serviceIcon}>
                    <Icon
                      size={23}
                      color={GOLD_LIGHT}
                    />
                  </View>

                  <Text style={styles.serviceTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.serviceSubtitle}>
                    {item.subtitle}
                  </Text>

                  <Text
                    numberOfLines={2}
                    style={styles.serviceDescription}
                  >
                    {item.description}
                  </Text>

                  <View style={styles.serviceBottom}>
                    <Text style={styles.servicePrice}>
                      {item.price}
                    </Text>

                    <View style={styles.detailsPill}>
                      <Text style={styles.detailsPillText}>
                        Details
                      </Text>
                      <ChevronRight
                        size={14}
                        color={GOLD_LIGHT}
                      />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          {filteredServices.length === 0 ? (
            <View style={styles.emptyState}>
              <Search
                size={24}
                color={MUTED}
              />
              <Text style={styles.emptyStateText}>
                No service found.
              </Text>
            </View>
          ) : null}
        </View>

        {/* OFFER */}
        <View style={styles.offerCard}>
          <LinearGradient
            colors={[
              "rgba(223,174,69,0.20)",
              "rgba(223,174,69,0.05)",
            ]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.offerIcon}>
            <Award
              size={23}
              color={GOLD_LIGHT}
            />
          </View>

          <View style={styles.offerContent}>
            <Text style={styles.offerLabel}>
              LIMITED OFFER
            </Text>

            <Text style={styles.offerTitle}>
              Get your digital presence started.
            </Text>

            <Text style={styles.offerDescription}>
              Discuss your requirement with our team and get a
              customized quote.
            </Text>

            <Pressable
              onPress={() => openWhatsApp()}
              style={({ pressed }) => [
                styles.offerButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.offerButtonText}>
                Get Free Consultation
              </Text>

              <ArrowRight
                size={16}
                color={BG}
              />
            </Pressable>
          </View>
        </View>

        {/* FEATURES */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="WHY OURHUB"
            title="Built For Results"
            description="Sirf beautiful UI nahi — business goals ko dhyan me rakhkar build kiya jata hai."
          />

          <View style={styles.featureGrid}>
            <FeatureCard
              icon={Sparkles}
              title="Premium UI"
              description="Modern, clean and premium visual experience."
            />

            <FeatureCard
              icon={Zap}
              title="Fast"
              description="Performance-focused development and optimized screens."
            />

            <FeatureCard
              icon={ShieldCheck}
              title="Reliable"
              description="Clean architecture and scalable implementation."
            />

            <FeatureCard
              icon={Users}
              title="Support"
              description="Launch ke baad bhi support and improvements."
            />
          </View>
        </View>

        {/* TECH STACK */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="TECHNOLOGY"
            title="Our Tech Stack"
            description="Modern tools for scalable digital products."
          />

          <View style={styles.techGrid}>
            {techStack.map((tech) => (
              <View
                key={tech}
                style={styles.techChip}
              >
                <Code2
                  size={15}
                  color={GOLD_LIGHT}
                />
                <Text style={styles.techText}>
                  {tech}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* STATS */}
        <View style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.bigStat}>
              <Text style={styles.bigStatNumber}>50+</Text>
              <Text style={styles.bigStatLabel}>Projects Delivered</Text>
            </View>

            <View style={styles.bigStat}>
              <Text style={styles.bigStatNumber}>4.9/5</Text>
              <Text style={styles.bigStatLabel}>Client Rating</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.bigStat}>
              <Text style={styles.bigStatNumber}>24h</Text>
              <Text style={styles.bigStatLabel}>Response Time</Text>
            </View>

            <View style={styles.bigStat}>
              <Text style={styles.bigStatNumber}>100%</Text>
              <Text style={styles.bigStatLabel}>Commitment</Text>
            </View>
          </View>
        </View>

        {/* PORTFOLIO */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="OUR WORK"
            title="Selected Projects"
            description="Different industries ke liye custom digital experiences."
          />

          <View style={styles.portfolioGrid}>
            {portfolio.map((item) => {
              const Icon = item.icon;

              return (
                <View
                  key={item.title}
                  style={styles.portfolioCard}
                >
                  <View style={styles.portfolioPreview}>
                    <LinearGradient
                      colors={[
                        "rgba(59,130,246,0.12)",
                        "rgba(223,174,69,0.10)",
                      ]}
                      style={StyleSheet.absoluteFill}
                    />

                    <Icon
                      size={34}
                      color={GOLD_LIGHT}
                    />

                    <View style={styles.previewDots}>
                      <View style={styles.previewDot} />
                      <View style={styles.previewDot} />
                      <View style={styles.previewDot} />
                    </View>
                  </View>

                  <Text style={styles.portfolioCategory}>
                    {item.category}
                  </Text>

                  <Text style={styles.portfolioTitle}>
                    {item.title}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* TESTIMONIALS */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="CLIENT LOVE"
            title="What Clients Say"
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {testimonials.map((item) => (
              <View
                key={item.name}
                style={styles.testimonialCard}
              >
                <View style={styles.ratingRow}>
                  {Array.from({ length: item.rating }).map(
                    (_, index) => (
                      <Star
                        key={index}
                        size={15}
                        color={GOLD_LIGHT}
                        fill={GOLD_LIGHT}
                      />
                    )
                  )}
                </View>

                <Text style={styles.testimonialText}>
                  “{item.text}”
                </Text>

                <View style={styles.testimonialUser}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {item.name.charAt(0)}
                    </Text>
                  </View>

                  <View>
                    <Text style={styles.testimonialName}>
                      {item.name}
                    </Text>

                    <Text style={styles.testimonialRole}>
                      {item.role}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* PRICING */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="SIMPLE PRICING"
            title="Choose Your Plan"
            description="Starting prices. Final quote project requirements par depend karega."
          />

          {pricing.map((plan) => (
            <View
              key={plan.title}
              style={[
                styles.pricingCard,
                plan.popular && styles.pricingCardPopular,
              ]}
            >
              {plan.popular ? (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>
                    MOST POPULAR
                  </Text>
                </View>
              ) : null}

              <Text style={styles.pricingTitle}>
                {plan.title}
              </Text>

              <Text style={styles.pricingPrice}>
                {plan.price}
              </Text>

              <Text style={styles.pricingDescription}>
                {plan.description}
              </Text>

              <View style={styles.pricingDivider} />

              {plan.features.map((feature) => (
                <View
                  key={feature}
                  style={styles.pricingFeature}
                >
                  <CheckCircle2
                    size={17}
                    color={GOLD_LIGHT}
                  />

                  <Text style={styles.pricingFeatureText}>
                    {feature}
                  </Text>
                </View>
              ))}

              <Pressable
                onPress={() => openWhatsApp(plan.title)}
                style={({ pressed }) => [
                  styles.pricingButton,
                  plan.popular && styles.pricingButtonPopular,
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.pricingButtonText,
                    plan.popular &&
                      styles.pricingButtonTextPopular,
                  ]}
                >
                  Discuss Plan
                </Text>

                <ArrowRight
                  size={16}
                  color={plan.popular ? BG : GOLD_LIGHT}
                />
              </Pressable>
            </View>
          ))}
        </View>

        {/* FAQ */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="FAQ"
            title="Common Questions"
          />

          <View style={styles.faqWrap}>
            {faqs.map((faq, index) => {
              const open = faqOpen === index;

              return (
                <View
                  key={faq.question}
                  style={styles.faqCard}
                >
                  <Pressable
                    onPress={() =>
                      setFaqOpen(open ? null : index)
                    }
                    style={styles.faqQuestion}
                  >
                    <Text style={styles.faqQuestionText}>
                      {faq.question}
                    </Text>

                    <ChevronDown
                      size={19}
                      color={MUTED}
                      style={{
                        transform: [
                          {
                            rotate: open ? "180deg" : "0deg",
                          },
                        ],
                      }}
                    />
                  </Pressable>

                  {open ? (
                    <Text style={styles.faqAnswer}>
                      {faq.answer}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>

        {/* CONTACT */}
        <View style={styles.section}>
          <SectionTitle
            eyebrow="START A PROJECT"
            title="Tell Us About Your Idea"
            description="Requirement share karein. Hum aapko next steps aur estimate batayenge."
          />

          <View style={styles.formCard}>
            <View style={styles.inputWrap}>
              <Users
                size={18}
                color={MUTED}
              />

              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor={MUTED}
                style={styles.input}
              />
            </View>

            <View style={styles.inputWrap}>
              <Phone
                size={18}
                color={MUTED}
              />

              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone number"
                placeholderTextColor={MUTED}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            <View style={[styles.inputWrap, styles.textAreaWrap]}>
              <Mail
                size={18}
                color={MUTED}
              />

              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Tell us about your project..."
                placeholderTextColor={MUTED}
                multiline
                textAlignVertical="top"
                style={[styles.input, styles.textArea]}
              />
            </View>

            <Pressable
              onPress={submitForm}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.pressed,
              ]}
            >
              <Send
                size={18}
                color={BG}
              />

              <Text style={styles.submitButtonText}>
                Send Requirement
              </Text>
            </Pressable>
          </View>
        </View>

        {/* WHATSAPP */}
        <View style={styles.whatsappCard}>
          <View style={styles.whatsappIcon}>
            <MessageCircle
              size={25}
              color={GREEN}
            />
          </View>

          <View style={styles.whatsappContent}>
            <Text style={styles.whatsappTitle}>
              Prefer WhatsApp?
            </Text>

            <Text style={styles.whatsappText}>
              Directly chat with our team and discuss your project.
            </Text>
          </View>

          <Pressable
            onPress={() => openWhatsApp()}
            style={({ pressed }) => [
              styles.whatsappButton,
              pressed && styles.pressed,
            ]}
          >
            <ArrowRight
              size={19}
              color={GREEN}
            />
          </Pressable>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerBrand}>
            <View style={styles.logoMark}>
              <Sparkles
                size={15}
                color={BG}
                fill={BG}
              />
            </View>

            <View>
              <Text style={styles.logoText}>OurHub</Text>
              <Text style={styles.logoSub}>SERVICES</Text>
            </View>
          </View>

          <Text style={styles.footerText}>
            Premium websites, apps and digital solutions for modern
            businesses.
          </Text>

          <View style={styles.footerLinks}>
            <Pressable onPress={() => openWhatsApp()}>
              <Text style={styles.footerLink}>
                WhatsApp
              </Text>
            </Pressable>

            <Pressable onPress={callNow}>
              <Text style={styles.footerLink}>
                Call
              </Text>
            </Pressable>
          </View>

          <Text style={styles.copyright}>
            © {new Date().getFullYear()} OurHub Services. All rights reserved.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* STICKY CTA */}
      <SafeAreaView
        edges={["bottom"]}
        style={styles.stickySafe}
      >
        <View style={styles.stickyCta}>
          <View style={styles.stickyTextWrap}>
            <Text style={styles.stickyTitle}>
              Have a project in mind?
            </Text>

            <Text style={styles.stickySubtitle}>
              Let's build it together.
            </Text>
          </View>

          <Pressable
            onPress={() => openWhatsApp()}
            style={({ pressed }) => [
              styles.stickyButton,
              pressed && styles.pressed,
            ]}
          >
            <MessageCircle
              size={18}
              color={BG}
            />

            <Text style={styles.stickyButtonText}>
              Start
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>

      {/* MENU */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setMenuVisible(false)}
          />

          <View style={styles.menuSheet}>
            <View style={styles.menuHeader}>
              <View>
                <Text style={styles.menuTitle}>
                  OurHub Services
                </Text>

                <Text style={styles.menuSubtitle}>
                  What would you like to build?
                </Text>
              </View>

              <Pressable
                onPress={() => setMenuVisible(false)}
                style={styles.closeButton}
              >
                <X
                  size={20}
                  color={TEXT}
                />
              </Pressable>
            </View>

            <MenuItem
              icon={Globe}
              title="Business Website"
              onPress={() =>
                openServiceDetails("website")
              }
            />

            <MenuItem
              icon={Smartphone}
              title="Mobile App"
              onPress={() =>
                openServiceDetails("mobile")
              }
            />

            <MenuItem
              icon={MonitorSmartphone}
              title="Web App"
              onPress={() =>
                openServiceDetails("webapp")
              }
            />

            <MenuItem
              icon={BriefcaseBusiness}
              title="E-Commerce"
              onPress={() =>
                openServiceDetails("ecommerce")
              }
            />

            <MenuItem
              icon={Rocket}
              title="Landing Page"
              onPress={() =>
                openServiceDetails("landing")
              }
            />

            <View style={styles.menuDivider} />

            <MenuItem
              icon={MessageCircle}
              title="Chat on WhatsApp"
              onPress={() => openWhatsApp()}
            />

            <MenuItem
              icon={Phone}
              title="Call Our Team"
              onPress={callNow}
            />
          </View>
        </View>
      </Modal>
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
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  logoWrap: {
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

  hero: {
    overflow: "hidden",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 22,
    backgroundColor: CARD,
  },

  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "rgba(223,174,69,0.10)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
  },

  heroBadgeText: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 36,
    lineHeight: 41,
    fontWeight: "900",
    marginTop: 20,
    letterSpacing: -1,
  },

  heroGold: {
    color: GOLD_LIGHT,
  },

  heroDescription: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 15,
    maxWidth: 390,
  },

  heroActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },

  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 15,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  primaryButtonText: {
    color: BG,
    fontSize: 13,
    fontWeight: "800",
  },

  secondaryButton: {
    minHeight: 48,
    paddingHorizontal: 15,
    borderRadius: 15,
    backgroundColor: "rgba(34,197,94,0.08)",
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.25)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  secondaryButtonText: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "700",
  },

  heroStats: {
    marginTop: 24,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.07)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  heroStat: {
    alignItems: "center",
    flex: 1,
  },

  heroStatNumber: {
    color: TEXT,
    fontSize: 17,
    fontWeight: "900",
  },

  heroStatLabel: {
    color: MUTED,
    fontSize: 10,
    marginTop: 3,
  },

  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: BORDER,
  },

  searchBox: {
    height: 52,
    marginTop: 16,
    paddingHorizontal: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  searchInput: {
    flex: 1,
    color: TEXT,
    fontSize: 14,
  },

  section: {
    marginTop: 34,
  },

  sectionTitleWrap: {
    marginBottom: 16,
  },

  eyebrow: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 7,
  },

  sectionTitle: {
    color: TEXT,
    fontSize: 25,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -0.4,
  },

  sectionDescription: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },

  horizontalList: {
    gap: 12,
    paddingRight: 16,
  },

  serviceCard: {
    width: 280,
    minHeight: 235,
    padding: 17,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    overflow: "hidden",
  },

  serviceIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "rgba(223,174,69,0.10)",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },

  serviceTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "800",
    marginTop: 16,
  },

  serviceSubtitle: {
    color: GOLD_LIGHT,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 4,
  },

  serviceDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 9,
  },

  serviceBottom: {
    marginTop: "auto",
    paddingTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  servicePrice: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
  },

  detailsPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  detailsPillText: {
    color: GOLD_LIGHT,
    fontSize: 10,
    fontWeight: "800",
  },

  emptyState: {
    minHeight: 120,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  emptyStateText: {
    color: MUTED,
    fontSize: 13,
  },

  offerCard: {
    marginTop: 28,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: CARD,
    overflow: "hidden",
    flexDirection: "row",
    gap: 14,
  },

  offerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "rgba(223,174,69,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },

  offerContent: {
    flex: 1,
  },

  offerLabel: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
  },

  offerTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 23,
    marginTop: 4,
  },

  offerDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  offerButton: {
    alignSelf: "flex-start",
    marginTop: 13,
    minHeight: 40,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  offerButtonText: {
    color: BG,
    fontSize: 11,
    fontWeight: "800",
  },

  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  featureCard: {
    width: "48%",
    minHeight: 155,
    padding: 15,
    borderRadius: 19,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  featureIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  featureTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 13,
  },

  featureDescription: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },

  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  techChip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  techText: {
    color: TEXT,
    fontSize: 11,
    fontWeight: "700",
  },

  statsCard: {
    marginTop: 30,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    overflow: "hidden",
  },

  statsRow: {
    flexDirection: "row",
  },

  bigStat: {
    flex: 1,
    minHeight: 105,
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: BORDER,
  },

  bigStatNumber: {
    color: GOLD_LIGHT,
    fontSize: 25,
    fontWeight: "900",
  },

  bigStatLabel: {
    color: MUTED,
    fontSize: 10,
    marginTop: 5,
    textAlign: "center",
  },

  portfolioGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  portfolioCard: {
    width: "48%",
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    overflow: "hidden",
    paddingBottom: 14,
  },

  portfolioPreview: {
    height: 125,
    backgroundColor: CARD_2,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  previewDots: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    gap: 4,
  },

  previewDot: {
    width: 5,
    height: 5,
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  portfolioCategory: {
    color: GOLD_LIGHT,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
    marginTop: 11,
    paddingHorizontal: 12,
  },

  portfolioTitle: {
    color: TEXT,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 3,
    paddingHorizontal: 12,
  },

  testimonialCard: {
    width: 300,
    minHeight: 190,
    padding: 18,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  ratingRow: {
    flexDirection: "row",
    gap: 3,
  },

  testimonialText: {
    color: TEXT,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 14,
  },

  testimonialUser: {
    marginTop: "auto",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "rgba(223,174,69,0.13)",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: GOLD_LIGHT,
    fontSize: 14,
    fontWeight: "900",
  },

  testimonialName: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
  },

  testimonialRole: {
    color: MUTED,
    fontSize: 10,
    marginTop: 2,
  },

  pricingCard: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    marginBottom: 12,
    overflow: "hidden",
  },

  pricingCardPopular: {
    borderColor: "rgba(223,174,69,0.45)",
  },

  popularBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: GOLD,
    marginBottom: 12,
  },

  popularBadgeText: {
    color: BG,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  pricingTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "800",
  },

  pricingPrice: {
    color: GOLD_LIGHT,
    fontSize: 28,
    fontWeight: "900",
    marginTop: 8,
  },

  pricingDescription: {
    color: MUTED,
    fontSize: 11,
    marginTop: 4,
  },

  pricingDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 17,
  },

  pricingFeature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  pricingFeatureText: {
    color: TEXT,
    fontSize: 12,
  },

  pricingButton: {
    height: 44,
    marginTop: 9,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.35)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  pricingButtonPopular: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  pricingButtonText: {
    color: GOLD_LIGHT,
    fontSize: 12,
    fontWeight: "800",
  },

  pricingButtonTextPopular: {
    color: BG,
  },

  faqWrap: {
    gap: 9,
  },

  faqCard: {
    borderRadius: 17,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    overflow: "hidden",
  },

  faqQuestion: {
    minHeight: 56,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  faqQuestionText: {
    flex: 1,
    color: TEXT,
    fontSize: 13,
    fontWeight: "700",
  },

  faqAnswer: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    paddingHorizontal: 15,
    paddingBottom: 15,
  },

  formCard: {
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD,
    gap: 10,
  },

  inputWrap: {
    minHeight: 51,
    paddingHorizontal: 13,
    borderRadius: 14,
    backgroundColor: "#08111D",
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  input: {
    flex: 1,
    color: TEXT,
    fontSize: 13,
  },

  textAreaWrap: {
    minHeight: 120,
    alignItems: "flex-start",
    paddingTop: 14,
  },

  textArea: {
    minHeight: 90,
  },

  submitButton: {
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 2,
  },

  submitButtonText: {
    color: BG,
    fontSize: 13,
    fontWeight: "900",
  },

  whatsappCard: {
    marginTop: 30,
    padding: 16,
    borderRadius: 21,
    backgroundColor: "rgba(34,197,94,0.06)",
    borderWidth: 1,
    borderColor: "rgba(34,197,94,0.20)",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  whatsappIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "rgba(34,197,94,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  whatsappContent: {
    flex: 1,
  },

  whatsappTitle: {
    color: TEXT,
    fontSize: 14,
    fontWeight: "800",
  },

  whatsappText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 3,
  },

  whatsappButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "rgba(34,197,94,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  footer: {
    marginTop: 35,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },

  footerBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  footerText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 13,
    maxWidth: 340,
  },

  footerLinks: {
    flexDirection: "row",
    gap: 18,
    marginTop: 16,
  },

  footerLink: {
    color: GOLD_LIGHT,
    fontSize: 11,
    fontWeight: "700",
  },

  copyright: {
    color: "#596779",
    fontSize: 9,
    marginTop: 20,
    paddingBottom: 10,
  },

  bottomSpace: {
    height: 90,
  },

  stickySafe: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },

  stickyCta: {
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 11,
    paddingLeft: 15,
    borderRadius: 18,
    backgroundColor: "#101A29",
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 10,
  },

  stickyTextWrap: {
    flex: 1,
  },

  stickyTitle: {
    color: TEXT,
    fontSize: 12,
    fontWeight: "800",
  },

  stickySubtitle: {
    color: MUTED,
    fontSize: 10,
    marginTop: 2,
  },

  stickyButton: {
    minWidth: 74,
    height: 42,
    paddingHorizontal: 12,
    borderRadius: 13,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },

  stickyButtonText: {
    color: BG,
    fontSize: 12,
    fontWeight: "900",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.70)",
    justifyContent: "flex-start",
  },

  menuSheet: {
    marginTop: 55,
    marginHorizontal: 12,
    padding: 14,
    borderRadius: 23,
    backgroundColor: "#09121F",
    borderWidth: 1,
    borderColor: BORDER,
  },

  menuHeader: {
    padding: 5,
    paddingBottom: 15,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  menuTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "900",
  },

  menuSubtitle: {
    color: MUTED,
    fontSize: 11,
    marginTop: 4,
  },

  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
  },

  menuItem: {
    minHeight: 53,
    paddingHorizontal: 9,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  menuItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "rgba(223,174,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  menuItemText: {
    flex: 1,
    color: TEXT,
    fontSize: 13,
    fontWeight: "700",
  },

  menuDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 8,
  },

  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.985 }],
  },
});
