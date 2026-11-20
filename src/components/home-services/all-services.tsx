import React, { useMemo, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react-native";

/* =========================================================
   TYPES
========================================================= */

type Language = "en" | "hi";

type Category = {
  id: string;
  title: string;
  hi: string;
};

type Service = {
  id: string;
  category: string;
  title: string;
  hi: string;
  short: string;
  shortHi: string;
  desc: string;
  descHi: string;
  image: ImageSourcePropType;
  popular?: boolean;
};

/* =========================================================
   COLORS
========================================================= */

const BG = "#050B14";
const CARD = "#0B1625";
const CARD_2 = "#101D2D";
const GOLD = "#E9BD58";
const GOLD_LIGHT = "#F5D47D";
const TEXT = "#F5F7FB";
const MUTED = "#8D9BAE";
const BORDER = "#243449";
const GREEN = "#5ED6A0";

/* =========================================================
   IMAGES
========================================================= */

const IMAGES = {
  ac: require("../../../assets/images/home-service/ac.jpg"),
  electrician: require("../../../assets/images/home-service/electrician.jpg"),
  plumbing: require("../../../assets/images/home-service/plumbing.jpg"),
  cleaning: require("../../../assets/images/home-service/cleaning.jpg"),
  carpenter: require("../../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../../assets/images/home-service/painting.jpg"),
  appliance: require("../../../assets/images/home-service/appliance.jpg"),
};

/* =========================================================
   CATEGORIES
========================================================= */

const categories: Category[] = [
  {
    id: "all",
    title: "All Services",
    hi: "सभी सेवाएँ",
  },
  {
    id: "ac",
    title: "AC Services",
    hi: "AC सर्विस",
  },
  {
    id: "electrician",
    title: "Electrician",
    hi: "इलेक्ट्रीशियन",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    hi: "प्लंबिंग",
  },
  {
    id: "cleaning",
    title: "Cleaning",
    hi: "सफाई",
  },
  {
    id: "carpenter",
    title: "Carpenter",
    hi: "कारपेंटर",
  },
  {
    id: "painting",
    title: "Painting",
    hi: "पेंटिंग",
  },
  {
    id: "appliance",
    title: "Appliance Repair",
    hi: "उपकरण रिपेयर",
  },
];

/* =========================================================
   SERVICES
========================================================= */

const services: Service[] = [
  {
    id: "ac-repair",
    category: "ac",
    title: "AC Repair",
    hi: "AC रिपेयर",
    short: "AC Repair",
    shortHi: "AC रिपेयर",
    desc: "Expert AC repair at your doorstep",
    descHi: "घर पर एक्सपर्ट AC रिपेयर",
    image: IMAGES.ac,
    popular: true,
  },

  {
    id: "ac-service",
    category: "ac",
    title: "AC Service",
    hi: "AC सर्विस",
    short: "AC Service",
    shortHi: "AC सर्विस",
    desc: "Complete AC servicing and maintenance",
    descHi: "AC की पूरी सर्विसिंग और मेंटेनेंस",
    image: IMAGES.ac,
    popular: true,
  },

  {
    id: "ac-installation",
    category: "ac",
    title: "AC Installation",
    hi: "AC इंस्टॉलेशन",
    short: "AC Installation",
    shortHi: "AC इंस्टॉलेशन",
    desc: "Professional AC installation service",
    descHi: "प्रोफेशनल AC इंस्टॉलेशन सेवा",
    image: IMAGES.ac,
  },

  {
    id: "electrician",
    category: "electrician",
    title: "Electrician",
    hi: "इलेक्ट्रीशियन",
    short: "Electrician",
    shortHi: "इलेक्ट्रीशियन",
    desc: "Safe and reliable electrical work",
    descHi: "सुरक्षित और भरोसेमंद इलेक्ट्रिकल काम",
    image: IMAGES.electrician,
    popular: true,
  },

  {
    id: "fan-repair",
    category: "electrician",
    title: "Fan Repair",
    hi: "पंखा रिपेयर",
    short: "Fan Repair",
    shortHi: "पंखा रिपेयर",
    desc: "Fan repair and installation",
    descHi: "पंखे की रिपेयर और इंस्टॉलेशन",
    image: IMAGES.electrician,
  },

  {
    id: "light-installation",
    category: "electrician",
    title: "Light Installation",
    hi: "लाइट इंस्टॉलेशन",
    short: "Light Installation",
    shortHi: "लाइट इंस्टॉलेशन",
    desc: "Lights, switches and fittings",
    descHi: "लाइट, स्विच और फिटिंग",
    image: IMAGES.electrician,
  },

  {
    id: "wiring",
    category: "electrician",
    title: "Home Wiring",
    hi: "घर की वायरिंग",
    short: "Home Wiring",
    shortHi: "होम वायरिंग",
    desc: "Electrical wiring assistance",
    descHi: "इलेक्ट्रिकल वायरिंग की सुविधा",
    image: IMAGES.electrician,
  },

  {
    id: "plumbing",
    category: "plumbing",
    title: "Plumbing",
    hi: "प्लंबिंग",
    short: "Plumbing",
    shortHi: "प्लंबिंग",
    desc: "Tap, pipe and leakage repair",
    descHi: "नल, पाइप और लीकेज रिपेयर",
    image: IMAGES.plumbing,
    popular: true,
  },

  {
    id: "tap-repair",
    category: "plumbing",
    title: "Tap Repair",
    hi: "नल रिपेयर",
    short: "Tap Repair",
    shortHi: "नल रिपेयर",
    desc: "Fix leaking and damaged taps",
    descHi: "लीक और खराब नल की मरम्मत",
    image: IMAGES.plumbing,
  },

  {
    id: "bathroom-plumbing",
    category: "plumbing",
    title: "Bathroom Plumbing",
    hi: "बाथरूम प्लंबिंग",
    short: "Bathroom Plumbing",
    shortHi: "बाथरूम प्लंबिंग",
    desc: "Bathroom fittings and repairs",
    descHi: "बाथरूम फिटिंग और रिपेयर",
    image: IMAGES.plumbing,
  },

  {
    id: "home-cleaning",
    category: "cleaning",
    title: "Home Cleaning",
    hi: "होम क्लीनिंग",
    short: "Home Cleaning",
    shortHi: "होम क्लीनिंग",
    desc: "Keep your home fresh and clean",
    descHi: "घर की बेहतर साफ-सफाई",
    image: IMAGES.cleaning,
    popular: true,
  },

  {
    id: "deep-cleaning",
    category: "cleaning",
    title: "Deep Cleaning",
    hi: "डीप क्लीनिंग",
    short: "Deep Cleaning",
    shortHi: "डीप क्लीनिंग",
    desc: "Detailed home deep cleaning",
    descHi: "घर की गहराई से सफाई",
    image: IMAGES.cleaning,
  },

  {
    id: "bathroom-cleaning",
    category: "cleaning",
    title: "Bathroom Cleaning",
    hi: "बाथरूम क्लीनिंग",
    short: "Bathroom Cleaning",
    shortHi: "बाथरूम क्लीनिंग",
    desc: "Hygienic bathroom cleaning",
    descHi: "बाथरूम की स्वच्छ सफाई",
    image: IMAGES.cleaning,
  },

  {
    id: "kitchen-cleaning",
    category: "cleaning",
    title: "Kitchen Cleaning",
    hi: "किचन क्लीनिंग",
    short: "Kitchen Cleaning",
    shortHi: "किचन क्लीनिंग",
    desc: "Kitchen surface and tile cleaning",
    descHi: "किचन और टाइल्स की सफाई",
    image: IMAGES.cleaning,
  },

  {
    id: "sofa-cleaning",
    category: "cleaning",
    title: "Sofa Cleaning",
    hi: "सोफा क्लीनिंग",
    short: "Sofa Cleaning",
    shortHi: "सोफा क्लीनिंग",
    desc: "Sofa and upholstery cleaning",
    descHi: "सोफा और फैब्रिक की सफाई",
    image: IMAGES.cleaning,
  },

  {
    id: "carpenter",
    category: "carpenter",
    title: "Carpenter",
    hi: "कारपेंटर",
    short: "Carpenter",
    shortHi: "कारपेंटर",
    desc: "Furniture repair and woodwork",
    descHi: "फर्नीचर रिपेयर और लकड़ी का काम",
    image: IMAGES.carpenter,
    popular: true,
  },

  {
    id: "door-repair",
    category: "carpenter",
    title: "Door Repair",
    hi: "दरवाजा रिपेयर",
    short: "Door Repair",
    shortHi: "दरवाजा रिपेयर",
    desc: "Door fitting and repairs",
    descHi: "दरवाजे की फिटिंग और रिपेयर",
    image: IMAGES.carpenter,
  },

  {
    id: "furniture-repair",
    category: "carpenter",
    title: "Furniture Repair",
    hi: "फर्नीचर रिपेयर",
    short: "Furniture Repair",
    shortHi: "फर्नीचर रिपेयर",
    desc: "Repair tables, chairs and more",
    descHi: "टेबल, कुर्सी और फर्नीचर रिपेयर",
    image: IMAGES.carpenter,
  },

  {
    id: "painting",
    category: "painting",
    title: "Home Painting",
    hi: "होम पेंटिंग",
    short: "Home Painting",
    shortHi: "होम पेंटिंग",
    desc: "Refresh your walls with premium paint",
    descHi: "दीवारों को नया प्रीमियम रंग दें",
    image: IMAGES.painting,
    popular: true,
  },

  {
    id: "wall-painting",
    category: "painting",
    title: "Wall Painting",
    hi: "वॉल पेंटिंग",
    short: "Wall Painting",
    shortHi: "वॉल पेंटिंग",
    desc: "Interior and exterior painting",
    descHi: "इंटीरियर और एक्सटीरियर पेंटिंग",
    image: IMAGES.painting,
  },

  {
    id: "washing-machine",
    category: "appliance",
    title: "Washing Machine Repair",
    hi: "वॉशिंग मशीन रिपेयर",
    short: "Washing Machine",
    shortHi: "वॉशिंग मशीन",
    desc: "Repair and troubleshoot washers",
    descHi: "वॉशिंग मशीन की मरम्मत",
    image: IMAGES.appliance,
    popular: true,
  },

  {
    id: "refrigerator",
    category: "appliance",
    title: "Refrigerator Repair",
    hi: "फ्रिज रिपेयर",
    short: "Refrigerator",
    shortHi: "फ्रिज रिपेयर",
    desc: "Fridge repair and maintenance",
    descHi: "फ्रिज की मरम्मत और देखभाल",
    image: IMAGES.appliance,
  },

  {
    id: "microwave",
    category: "appliance",
    title: "Microwave Repair",
    hi: "माइक्रोवेव रिपेयर",
    short: "Microwave",
    shortHi: "माइक्रोवेव",
    desc: "Microwave inspection and repair",
    descHi: "माइक्रोवेव की जांच और मरम्मत",
    image: IMAGES.appliance,
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function AllServicesPage() {
  const { width } = useWindowDimensions();

  /*
   * Change this to your actual language context if needed.
   * Currently English by default.
   */
  const [language] = useState<Language>("en");

  const isHi = language === "hi";

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  /* =======================================================
     TRANSLATIONS
  ======================================================= */

  const t = {
    eyebrow: isHi ? "OURHUB SERVICES" : "OURHUB SERVICES",

    title: isHi ? "सभी सेवाएँ" : "All Services",

    subtitle: isHi
      ? "अपने घर के लिए भरोसेमंद सर्विस चुनें"
      : "Choose a trusted service for your home",

    search: isHi ? "सर्विस खोजें..." : "Search services...",

    services: isHi ? "सर्विसेज" : "services",

    verified: isHi ? "Verified" : "Verified",

    book: isHi ? "बुक करें" : "Book Service",

    available: isHi ? "बुकिंग उपलब्ध" : "Booking available",

    popular: isHi ? "लोकप्रिय" : "POPULAR",

    noServices: isHi
      ? "कोई सर्विस नहीं मिली"
      : "No services found",

    noServicesDesc: isHi
      ? "दूसरी सर्विस या कैटेगरी खोजकर देखें।"
      : "Try another service or category.",

    clear: isHi ? "खोज साफ करें" : "Clear Search",

    results: isHi ? "उपलब्ध सर्विसेज" : "Available Services",
  };

  /* =======================================================
     FILTER
  ======================================================= */

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services.filter((service) => {
      const categoryMatch =
        activeCategory === "all" ||
        service.category === activeCategory;

      const searchMatch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.hi.toLowerCase().includes(query) ||
        service.short.toLowerCase().includes(query) ||
        service.shortHi.toLowerCase().includes(query) ||
        service.desc.toLowerCase().includes(query) ||
        service.descHi.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  /* =======================================================
     BOOKING
  ======================================================= */

  const goToBooking = (service: Service) => {
    let bookingSlug = service.category;

    if (service.category === "ac") {
      bookingSlug = "ac-repair";
    }

    if (service.category === "appliance") {
      bookingSlug = "appliance-repair";
    }

    if (service.category === "plumbing") {
      bookingSlug = "plumber";
    }

    router.push({
      pathname: "/home-services/[service]/book",
      params: {
        service: bookingSlug,
        serviceId: service.id,
        serviceName: isHi ? service.hi : service.title,
        categoryId: service.category,
      },
    } as never);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <View style={styles.container}>
      {/* ===================================================
          HEADER
      =================================================== */}

      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <ArrowLeft size={20} color={TEXT} />
        </Pressable>

        <View style={styles.headerCenter}>
          <Text style={styles.headerEyebrow}>
            {t.eyebrow}
          </Text>

          <Text style={styles.headerTitle}>
            {t.title}
          </Text>
        </View>

        <View style={styles.headerBadge}>
          <Sparkles size={15} color={GOLD} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* =================================================
            HERO
        ================================================= */}

        <View style={styles.heroCard}>
          <LinearGradient
            colors={["#17263A", "#0B1625", "#07111D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.heroGlow} />

          <View style={styles.heroContent}>
            <View style={styles.heroIcon}>
              <Sparkles size={20} color={GOLD} />
            </View>

            <View style={styles.heroTextWrap}>
              <Text style={styles.heroEyebrow}>
                {t.eyebrow}
              </Text>

              <Text style={styles.heroTitle}>
                {t.title}
              </Text>

              <Text style={styles.heroSubtitle}>
                {t.subtitle}
              </Text>
            </View>
          </View>

          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>
                {services.length}+
              </Text>

              <Text style={styles.heroStatLabel}>
                {isHi ? "Services" : "Services"}
              </Text>
            </View>

            <View style={styles.heroDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>
                100%
              </Text>

              <Text style={styles.heroStatLabel}>
                {isHi ? "Verified" : "Verified"}
              </Text>
            </View>

            <View style={styles.heroDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>
                24/7
              </Text>

              <Text style={styles.heroStatLabel}>
                {isHi ? "Support" : "Support"}
              </Text>
            </View>
          </View>
        </View>

        {/* =================================================
            SEARCH
        ================================================= */}

        <View style={styles.searchBox}>
          <Search size={19} color={MUTED} />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t.search}
            placeholderTextColor="#66758A"
            style={styles.searchInput}
            autoCorrect={false}
            returnKeyType="search"
          />

          {search.length > 0 ? (
            <Pressable
              onPress={() => setSearch("")}
              hitSlop={10}
            >
              <X size={17} color="#9BA8B9" />
            </Pressable>
          ) : null}
        </View>

        {/* =================================================
            FILTER TITLE
        ================================================= */}

        <View style={styles.filterTitleRow}>
          <View style={styles.filterTitleLeft}>
            <SlidersHorizontal
              size={15}
              color={GOLD}
            />

            <Text style={styles.filterTitle}>
              {isHi ? "कैटेगरी चुनें" : "FILTER BY CATEGORY"}
            </Text>
          </View>

          <Text style={styles.resultSmall}>
            {filteredServices.length} {t.services}
          </Text>
        </View>

        {/* =================================================
            CATEGORIES
        ================================================= */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const selected =
              activeCategory === category.id;

            return (
              <Pressable
                key={category.id}
                onPress={() =>
                  setActiveCategory(category.id)
                }
                style={({ pressed }) => [
                  styles.categoryChip,
                  selected && styles.categoryChipActive,
                  pressed && styles.pressed,
                ]}
              >
                {selected ? (
                  <Check
                    size={13}
                    color="#17130A"
                    strokeWidth={3}
                  />
                ) : null}

                <Text
                  style={[
                    styles.categoryText,
                    selected &&
                      styles.categoryTextActive,
                  ]}
                >
                  {isHi ? category.hi : category.title}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* =================================================
            RESULTS HEADER
        ================================================= */}

        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsEyebrow}>
              {t.eyebrow}
            </Text>

            <Text style={styles.resultsTitle}>
              {t.results}
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {filteredServices.length}
            </Text>
          </View>
        </View>

        {/* =================================================
            SERVICES GRID
        ================================================= */}

        {filteredServices.length > 0 ? (
          <View style={styles.servicesGrid}>
            {filteredServices.map((service) => (
              <Pressable
                key={service.id}
                onPress={() => goToBooking(service)}
                style={({ pressed }) => [
                  styles.serviceCard,
                  {
                    width: (width - 43) / 2,
                  },
                  pressed && styles.cardPressed,
                ]}
              >
                {/* IMAGE */}

                <View style={styles.serviceImageWrap}>
                  <Image
                    source={service.image}
                    style={styles.serviceImage}
                    resizeMode="cover"
                  />

                  <LinearGradient
                    colors={[
                      "rgba(0,0,0,0.02)",
                      "rgba(5,10,17,0.96)",
                    ]}
                    style={StyleSheet.absoluteFill}
                    pointerEvents="none"
                  />

                  {/* ICON */}

                  <View style={styles.serviceIconBadge}>
                    <Sparkles
                      size={15}
                      color={GOLD}
                    />
                  </View>

                  {/* POPULAR */}

                  {service.popular ? (
                    <View style={styles.popularBadge}>
                      <Sparkles
                        size={9}
                        color="#17130A"
                      />

                      <Text style={styles.popularText}>
                        {t.popular}
                      </Text>
                    </View>
                  ) : null}

                  {/* VERIFIED */}

                  <View style={styles.verifiedBadge}>
                    <BadgeCheck
                      size={10}
                      color={GOLD}
                    />

                    <Text style={styles.verifiedText}>
                      {t.verified}
                    </Text>
                  </View>
                </View>

                {/* BODY */}

                <View style={styles.serviceCardBody}>
                  <View style={styles.serviceTitleRow}>
                    <Text
                      numberOfLines={1}
                      style={styles.serviceTitle}
                    >
                      {isHi
                        ? service.shortHi
                        : service.short}
                    </Text>

                    <ChevronRight
                      size={14}
                      color={GOLD}
                    />
                  </View>

                  <Text
                    numberOfLines={2}
                    style={styles.serviceDesc}
                  >
                    {isHi
                      ? service.descHi
                      : service.desc}
                  </Text>

                  <View style={styles.bookLink}>
                    <Text style={styles.bookLinkText}>
                      {t.book}
                    </Text>

                    <ArrowRight
                      size={13}
                      color={GOLD}
                    />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          /* =================================================
             EMPTY
          ================================================= */

          <View style={styles.emptySearch}>
            <View style={styles.emptyIcon}>
              <Search size={25} color={GOLD} />
            </View>

            <Text style={styles.emptySearchTitle}>
              {t.noServices}
            </Text>

            <Text style={styles.emptySearchText}>
              {t.noServicesDesc}
            </Text>

            <Pressable
              onPress={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.clearButtonText}>
                {t.clear}
              </Text>
            </Pressable>
          </View>
        )}

        {/* =================================================
            TRUST CARD
        ================================================= */}

        <View style={styles.trustCard}>
          <LinearGradient
            colors={[
              "#181A16",
              "#101817",
              "#0A131B",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.trustIcon}>
            <BadgeCheck
              size={20}
              color={GOLD}
            />
          </View>

          <View style={styles.trustContent}>
            <Text style={styles.trustTitle}>
              {isHi
                ? "भरोसेमंद सर्विस, आपके घर पर"
                : "Trusted service at your doorstep"}
            </Text>

            <Text style={styles.trustText}>
              {isHi
                ? "OurHub पर verified service providers से आसान booking करें।"
                : "Book easily with verified service providers through OurHub."}
            </Text>
          </View>
        </View>

        <View style={{ height: 35 }} />
      </ScrollView>
    </View>
  );
}

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  scrollContent: {
    paddingHorizontal: 15,
    paddingBottom: 30,
  },

  /* =======================================================
     HEADER
  ======================================================= */

  header: {
    height: 64,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#071321",
    borderBottomWidth: 1,
    borderBottomColor: "#172537",
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#101D2D",
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
  },

  headerCenter: {
    flex: 1,
    paddingHorizontal: 12,
  },

  headerEyebrow: {
    color: GOLD,
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 2,
  },

  headerTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "900",
  },

  headerBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#211D12",
    borderWidth: 1,
    borderColor: "#514326",
    alignItems: "center",
    justifyContent: "center",
  },

  /* =======================================================
     HERO
  ======================================================= */

  heroCard: {
    marginTop: 15,
    minHeight: 172,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2A3A4F",
    position: "relative",
  },

  heroGlow: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    right: -35,
    top: -45,
    backgroundColor: "rgba(233,189,88,0.08)",
  },

  heroContent: {
    flexDirection: "row",
    padding: 17,
    alignItems: "center",
  },

  heroIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#211D12",
    borderWidth: 1,
    borderColor: "#5A4A28",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  heroTextWrap: {
    flex: 1,
  },

  heroEyebrow: {
    color: GOLD,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 4,
  },

  heroTitle: {
    color: TEXT,
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -0.8,
  },

  heroSubtitle: {
    color: MUTED,
    fontSize: 10.5,
    lineHeight: 16,
    marginTop: 4,
  },

  heroStats: {
    height: 56,
    marginHorizontal: 14,
    marginBottom: 14,
    borderRadius: 13,
    backgroundColor: "rgba(4,9,15,0.52)",
    borderWidth: 1,
    borderColor: "#27374A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  heroStat: {
    flex: 1,
    alignItems: "center",
  },

  heroStatNumber: {
    color: GOLD_LIGHT,
    fontSize: 13,
    fontWeight: "900",
  },

  heroStatLabel: {
    color: "#7F8EA2",
    fontSize: 7.5,
    marginTop: 2,
  },

  heroDivider: {
    width: 1,
    height: 25,
    backgroundColor: "#2A394A",
  },

  /* =======================================================
     SEARCH
  ======================================================= */

  searchBox: {
    height: 48,
    marginTop: 14,
    paddingHorizontal: 13,
    borderRadius: 14,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    color: TEXT,
    fontSize: 12.5,
    paddingVertical: 0,
  },

  /* =======================================================
     FILTER
  ======================================================= */

  filterTitleRow: {
    marginTop: 17,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  filterTitleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  filterTitle: {
    color: "#BFC9D7",
    fontSize: 8.5,
    fontWeight: "900",
    letterSpacing: 1,
  },

  resultSmall: {
    color: "#66778B",
    fontSize: 9,
    fontWeight: "700",
  },

  categoryList: {
    paddingRight: 10,
    gap: 7,
  },

  categoryChip: {
    height: 35,
    paddingHorizontal: 11,
    borderRadius: 10,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  categoryChipActive: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },

  categoryText: {
    color: "#AAB7C7",
    fontSize: 9.5,
    fontWeight: "800",
  },

  categoryTextActive: {
    color: "#17130A",
    fontWeight: "900",
  },

  /* =======================================================
     RESULTS
  ======================================================= */

  resultsHeader: {
    marginTop: 18,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  resultsEyebrow: {
    color: "#66778B",
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 2,
  },

  resultsTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: "900",
  },

  countBadge: {
    minWidth: 34,
    height: 30,
    paddingHorizontal: 9,
    borderRadius: 10,
    backgroundColor: "#1A2028",
    borderWidth: 1,
    borderColor: "#4D4229",
    alignItems: "center",
    justifyContent: "center",
  },

  countText: {
    color: GOLD,
    fontSize: 11,
    fontWeight: "900",
  },

  /* =======================================================
     SERVICE GRID
  ======================================================= */

  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  serviceCard: {
    overflow: "hidden",
    borderRadius: 17,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
  },

  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.985 }],
  },

  serviceImageWrap: {
    height: 126,
    width: "100%",
    backgroundColor: "#142337",
    position: "relative",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  serviceIconBadge: {
    position: "absolute",
    left: 9,
    top: 9,
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: "rgba(7,13,21,0.88)",
    borderWidth: 1,
    borderColor: "#5A4A28",
    alignItems: "center",
    justifyContent: "center",
  },

  popularBadge: {
    position: "absolute",
    right: 8,
    top: 9,
    height: 23,
    paddingHorizontal: 7,
    borderRadius: 7,
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  popularText: {
    color: "#17130A",
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.3,
  },

  verifiedBadge: {
    position: "absolute",
    left: 8,
    bottom: 8,
    height: 21,
    paddingHorizontal: 6,
    borderRadius: 7,
    backgroundColor: "rgba(5,10,17,0.84)",
    borderWidth: 1,
    borderColor: "rgba(233,189,88,0.28)",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  verifiedText: {
    color: GOLD_LIGHT,
    fontSize: 7,
    fontWeight: "800",
  },

  /* =======================================================
     SERVICE BODY
  ======================================================= */

  serviceCardBody: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 11,
  },

  serviceTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
  },

  serviceTitle: {
    flex: 1,
    color: TEXT,
    fontSize: 12.5,
    fontWeight: "900",
  },

  serviceDesc: {
    color: MUTED,
    fontSize: 9.5,
    lineHeight: 14,
    minHeight: 28,
    marginTop: 5,
  },

  bookLink: {
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#223144",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  bookLinkText: {
    color: GOLD,
    fontSize: 9.5,
    fontWeight: "900",
  },

  /* =======================================================
     EMPTY
  ======================================================= */

  emptySearch: {
    minHeight: 270,
    marginTop: 8,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#211D12",
    borderWidth: 1,
    borderColor: "#514326",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },

  emptySearchTitle: {
    color: TEXT,
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 5,
  },

  emptySearchText: {
    color: MUTED,
    fontSize: 10.5,
    textAlign: "center",
    lineHeight: 16,
  },

  clearButton: {
    height: 38,
    paddingHorizontal: 17,
    borderRadius: 11,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },

  clearButtonText: {
    color: "#17130A",
    fontSize: 10.5,
    fontWeight: "900",
  },

  /* =======================================================
     TRUST
  ======================================================= */

  trustCard: {
    minHeight: 94,
    marginTop: 18,
    borderRadius: 17,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#344334",
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
  },

  trustIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#211D12",
    borderWidth: 1,
    borderColor: "#514326",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    color: TEXT,
    fontSize: 11.5,
    fontWeight: "900",
    marginBottom: 4,
  },

  trustText: {
    color: MUTED,
    fontSize: 9,
    lineHeight: 14,
  },

  pressed: {
    opacity: 0.75,
  },
});