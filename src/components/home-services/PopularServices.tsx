
import React, { useMemo, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Modal,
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
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react-native";

type Language = "en" | "hi";

type ServiceItem = {
  id: string;
  categoryId: string;
  bookingSlug: string;
  imageKey: string;
  title: string;
  hindiTitle: string;
  description: string;
  hindiDescription: string;
  popular?: boolean;
};

type CategoryItem = {
  id: string;
  title: string;
  hindiTitle: string;
};

type PopularServicesProps = {
  search?: string;
  language?: Language | string;
  onMoreClick?: () => void;
  onSelectService?: (
    categoryId: string,
    serviceId: string,
    serviceName: string
  ) => void;
  onSelectCategory?: (categoryId: string) => void;
};

/* =========================================================
   THEME
========================================================= */

const COLORS = {
  background: "#F6F7FB",
  surface: "#FFFFFF",
  surfaceSoft: "#FBF8F0",
  text: "#172B45",
  textSecondary: "#64748B",
  muted: "#8994A5",
  gold: "#B88722",
  goldDark: "#A87818",
  goldSoft: "#FBF5E7",
  border: "#E7EAF0",
  green: "#26966B",
  greenSoft: "#EAF7F0",
  overlay: "rgba(15, 23, 42, 0.42)",
};

/* =========================================================
   IMAGES
========================================================= */

const SERVICE_IMAGES: Record<string, ImageSourcePropType> = {
  electrician: require("../../../assets/images/home-service/electrician.jpg"),
  plumbing: require("../../../assets/images/home-service/plumbing.jpg"),
  plumber: require("../../../assets/images/home-service/plumbing.jpg"),
  "ac-repair": require("../../../assets/images/home-service/ac.jpg"),
  acRepair: require("../../../assets/images/home-service/ac.jpg"),
  cleaning: require("../../../assets/images/home-service/cleaning.jpg"),
  carpenter: require("../../../assets/images/home-service/carpentry.jpg"),
  painting: require("../../../assets/images/home-service/painting.jpg"),
  "appliance-repair": require("../../../assets/images/home-service/appliance.jpg"),
  applianceRepair: require("../../../assets/images/home-service/appliance.jpg"),
  sanitization: require("../../../assets/images/home-service/sanitization.jpg"),
};

const DEFAULT_SERVICE_IMAGE =
  require("../../../assets/images/home-service/cleaning.jpg");

/* =========================================================
   CATEGORIES
========================================================= */

const categories: CategoryItem[] = [
  { id: "all", title: "All Services", hindiTitle: "सभी सेवाएँ" },
  { id: "ac-repair", title: "AC Services", hindiTitle: "AC सर्विस" },
  { id: "electrician", title: "Electrician", hindiTitle: "इलेक्ट्रीशियन" },
  { id: "plumber", title: "Plumbing", hindiTitle: "प्लंबिंग" },
  { id: "cleaning", title: "Cleaning", hindiTitle: "सफाई" },
  { id: "carpenter", title: "Carpenter", hindiTitle: "कारपेंटर" },
  { id: "painting", title: "Painting", hindiTitle: "पेंटिंग" },
  {
    id: "appliance-repair",
    title: "Appliance Repair",
    hindiTitle: "उपकरण रिपेयर",
  },
];

/* =========================================================
   SERVICES
========================================================= */

const services: ServiceItem[] = [
  {
    id: "ac-repair",
    categoryId: "ac-repair",
    bookingSlug: "ac-repair",
    imageKey: "ac-repair",
    title: "AC Repair",
    hindiTitle: "AC रिपेयर",
    description: "Expert AC repair at your doorstep",
    hindiDescription: "घर पर एक्सपर्ट AC रिपेयर",
    popular: true,
  },
  {
    id: "ac-service",
    categoryId: "ac-repair",
    bookingSlug: "ac-repair",
    imageKey: "ac-repair",
    title: "AC Service",
    hindiTitle: "AC सर्विस",
    description: "Complete AC servicing",
    hindiDescription: "AC की पूरी सर्विसिंग",
    popular: true,
  },
  {
    id: "ac-installation",
    categoryId: "ac-repair",
    bookingSlug: "ac-repair",
    imageKey: "ac-repair",
    title: "AC Installation",
    hindiTitle: "AC इंस्टॉलेशन",
    description: "Professional AC installation",
    hindiDescription: "प्रोफेशनल AC इंस्टॉलेशन",
  },
  {
    id: "electrician",
    categoryId: "electrician",
    bookingSlug: "electrician",
    imageKey: "electrician",
    title: "Electrician",
    hindiTitle: "इलेक्ट्रीशियन",
    description: "Safe and reliable electrical work",
    hindiDescription: "सुरक्षित इलेक्ट्रिकल काम",
    popular: true,
  },
  {
    id: "fan-repair",
    categoryId: "electrician",
    bookingSlug: "electrician",
    imageKey: "electrician",
    title: "Fan Repair",
    hindiTitle: "पंखा रिपेयर",
    description: "Fan repair and installation",
    hindiDescription: "पंखे की रिपेयर और इंस्टॉलेशन",
  },
  {
    id: "light-installation",
    categoryId: "electrician",
    bookingSlug: "electrician",
    imageKey: "electrician",
    title: "Light Installation",
    hindiTitle: "लाइट इंस्टॉलेशन",
    description: "Lights, switches and fittings",
    hindiDescription: "लाइट, स्विच और फिटिंग",
  },
  {
    id: "wiring",
    categoryId: "electrician",
    bookingSlug: "electrician",
    imageKey: "electrician",
    title: "Home Wiring",
    hindiTitle: "घर की वायरिंग",
    description: "Electrical wiring assistance",
    hindiDescription: "इलेक्ट्रिकल वायरिंग की सुविधा",
  },
  {
    id: "plumber",
    categoryId: "plumber",
    bookingSlug: "plumber",
    imageKey: "plumber",
    title: "Plumbing",
    hindiTitle: "प्लंबिंग",
    description: "Tap, pipe and leakage repair",
    hindiDescription: "नल, पाइप और लीकेज रिपेयर",
    popular: true,
  },
  {
    id: "tap-repair",
    categoryId: "plumber",
    bookingSlug: "plumber",
    imageKey: "plumber",
    title: "Tap Repair",
    hindiTitle: "नल रिपेयर",
    description: "Fix leaking and damaged taps",
    hindiDescription: "लीक होते नल की मरम्मत",
  },
  {
    id: "bathroom-plumbing",
    categoryId: "plumber",
    bookingSlug: "plumber",
    imageKey: "plumber",
    title: "Bathroom Plumbing",
    hindiTitle: "बाथरूम प्लंबिंग",
    description: "Bathroom fittings and repairs",
    hindiDescription: "बाथरूम फिटिंग और रिपेयर",
  },
  {
    id: "cleaning",
    categoryId: "cleaning",
    bookingSlug: "cleaning",
    imageKey: "cleaning",
    title: "Home Cleaning",
    hindiTitle: "होम क्लीनिंग",
    description: "Keep your home fresh and clean",
    hindiDescription: "घर की बेहतर साफ-सफाई",
    popular: true,
  },
  {
    id: "deep-cleaning",
    categoryId: "cleaning",
    bookingSlug: "cleaning",
    imageKey: "cleaning",
    title: "Deep Cleaning",
    hindiTitle: "डीप क्लीनिंग",
    description: "Detailed home deep cleaning",
    hindiDescription: "घर की गहराई से सफाई",
  },
  {
    id: "bathroom-cleaning",
    categoryId: "cleaning",
    bookingSlug: "cleaning",
    imageKey: "cleaning",
    title: "Bathroom Cleaning",
    hindiTitle: "बाथरूम क्लीनिंग",
    description: "Hygienic bathroom cleaning",
    hindiDescription: "बाथरूम की स्वच्छ सफाई",
  },
  {
    id: "kitchen-cleaning",
    categoryId: "cleaning",
    bookingSlug: "cleaning",
    imageKey: "cleaning",
    title: "Kitchen Cleaning",
    hindiTitle: "किचन क्लीनिंग",
    description: "Kitchen surface and tile cleaning",
    hindiDescription: "किचन और टाइल्स की सफाई",
  },
  {
    id: "sofa-cleaning",
    categoryId: "cleaning",
    bookingSlug: "cleaning",
    imageKey: "cleaning",
    title: "Sofa Cleaning",
    hindiTitle: "सोफा क्लीनिंग",
    description: "Sofa and upholstery cleaning",
    hindiDescription: "सोफा और फैब्रिक की सफाई",
  },
  {
    id: "carpenter",
    categoryId: "carpenter",
    bookingSlug: "carpenter",
    imageKey: "carpenter",
    title: "Carpenter",
    hindiTitle: "कारपेंटर",
    description: "Furniture repair and woodwork",
    hindiDescription: "फर्नीचर रिपेयर और लकड़ी का काम",
    popular: true,
  },
  {
    id: "door-repair",
    categoryId: "carpenter",
    bookingSlug: "carpenter",
    imageKey: "carpenter",
    title: "Door Repair",
    hindiTitle: "दरवाजा रिपेयर",
    description: "Door fitting and repairs",
    hindiDescription: "दरवाजे की फिटिंग और रिपेयर",
  },
  {
    id: "furniture-repair",
    categoryId: "carpenter",
    bookingSlug: "carpenter",
    imageKey: "carpenter",
    title: "Furniture Repair",
    hindiTitle: "फर्नीचर रिपेयर",
    description: "Repair tables, chairs and more",
    hindiDescription: "टेबल, कुर्सी और अन्य फर्नीचर रिपेयर",
  },
  {
    id: "painting",
    categoryId: "painting",
    bookingSlug: "painting",
    imageKey: "painting",
    title: "Home Painting",
    hindiTitle: "होम पेंटिंग",
    description: "Refresh your walls with paint",
    hindiDescription: "दीवारों को नया रंग दें",
    popular: true,
  },
  {
    id: "wall-painting",
    categoryId: "painting",
    bookingSlug: "painting",
    imageKey: "painting",
    title: "Wall Painting",
    hindiTitle: "वॉल पेंटिंग",
    description: "Interior and exterior painting",
    hindiDescription: "इंटीरियर और एक्सटीरियर पेंटिंग",
  },
  {
    id: "washing-machine",
    categoryId: "appliance-repair",
    bookingSlug: "appliance-repair",
    imageKey: "appliance-repair",
    title: "Washing Machine Repair",
    hindiTitle: "वॉशिंग मशीन रिपेयर",
    description: "Repair and troubleshoot washers",
    hindiDescription: "वॉशिंग मशीन की मरम्मत",
    popular: true,
  },
  {
    id: "refrigerator",
    categoryId: "appliance-repair",
    bookingSlug: "appliance-repair",
    imageKey: "appliance-repair",
    title: "Refrigerator Repair",
    hindiTitle: "फ्रिज रिपेयर",
    description: "Fridge repair and maintenance",
    hindiDescription: "फ्रिज की मरम्मत और देखभाल",
  },
  {
    id: "microwave",
    categoryId: "appliance-repair",
    bookingSlug: "appliance-repair",
    imageKey: "appliance-repair",
    title: "Microwave Repair",
    hindiTitle: "माइक्रोवेव रिपेयर",
    description: "Microwave inspection and repair",
    hindiDescription: "माइक्रोवेव की जांच और मरम्मत",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function PopularServices({
  search = "",
  language = "en",
  onSelectService,
  onMoreClick,
}: PopularServicesProps) {
  const { width, height } = useWindowDimensions();

  const isHindi = language.toLowerCase().startsWith("hi");

  const [sheetVisible, setSheetVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [localSearch, setLocalSearch] = useState("");

  const popularServices = useMemo(
    () => services.filter((item) => item.popular).slice(0, 6),
    []
  );

  const filteredServices = useMemo(() => {
    const query = localSearch.trim().toLocaleLowerCase();

    return services.filter((item) => {
      const matchesCategory =
        activeCategory === "all" ||
        item.categoryId === activeCategory;

      const searchableText = [
        item.title,
        item.hindiTitle,
        item.description,
        item.hindiDescription,
      ]
        .join(" ")
        .toLocaleLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, localSearch]);

  const getImage = (item: ServiceItem): ImageSourcePropType => {
    return (
      SERVICE_IMAGES[item.imageKey] ??
      SERVICE_IMAGES[item.id] ??
      SERVICE_IMAGES[item.categoryId] ??
      DEFAULT_SERVICE_IMAGE
    );
  };

  const getTitle = (item: ServiceItem) =>
    isHindi ? item.hindiTitle : item.title;

  const getDescription = (item: ServiceItem) =>
    isHindi ? item.hindiDescription : item.description;

  const openBooking = (item: ServiceItem) => {
    setSheetVisible(false);

    const serviceName = getTitle(item);

    if (onSelectService) {
      onSelectService(item.categoryId, item.id, serviceName);
      return;
    }

    router.push({
      pathname: "/home-services/[service]/book",
      params: {
        service: item.bookingSlug,
        serviceId: item.id,
        serviceName,
        categoryId: item.categoryId,
      },
    } as never);
  };

  const openAllServices = () => {
    setLocalSearch(search);
    setActiveCategory("all");
    setSheetVisible(true);
    onMoreClick?.();
  };

  return (
    <View style={styles.container}>
      {/* SECTION HEADER */}

      <View style={styles.headingRow}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles size={18} color={COLORS.gold} />
          </View>

          <View style={styles.headingTextWrap}>
            <Text style={styles.eyebrow}>
              {isHindi ? "आपके घर के लिए खास" : "MADE FOR YOUR HOME"}
            </Text>

            <Text style={styles.heading}>
              {isHindi ? "लोकप्रिय सेवाएँ" : "Popular Services"}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isHindi ? "सभी सेवाएँ देखें" : "View all services"
          }
          onPress={openAllServices}
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी देखें" : "View All"}
          </Text>
          <ArrowRight size={15} color={COLORS.gold} />
        </Pressable>
      </View>

      {/* POPULAR SERVICES */}

      <View style={styles.popularGrid}>
        {popularServices.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={getTitle(item)}
            onPress={() => openBooking(item)}
            style={({ pressed }) => [
              styles.popularCard,
              { width: Math.max(0, (width - 52) / 2) },
              pressed && styles.cardPressed,
            ]}
          >
            <View style={styles.imageWrap}>
              <Image
                source={getImage(item)}
                style={styles.serviceImage}
                resizeMode="cover"
              />

              <LinearGradient
                colors={["transparent", "rgba(15, 23, 42, 0.42)"]}
                style={styles.imageGradient}
              />

              <View style={styles.popularBadge}>
                <Sparkles size={9} color="#5C4210" />
                <Text style={styles.popularBadgeText}>
                  {isHindi ? "लोकप्रिय" : "POPULAR"}
                </Text>
              </View>

              <View style={styles.imageArrow}>
                <ArrowRight size={14} color={COLORS.gold} />
              </View>
            </View>

            <View style={styles.popularCardContent}>
              <Text style={styles.serviceTitle} numberOfLines={1}>
                {getTitle(item)}
              </Text>

              <Text style={styles.serviceDescription} numberOfLines={2}>
                {getDescription(item)}
              </Text>

              <View style={styles.bookRow}>
                <Text style={styles.bookText}>
                  {isHindi ? "सेवा बुक करें" : "Book Service"}
                </Text>
                <ChevronRight size={15} color={COLORS.gold} />
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      {/* ALL SERVICES BOTTOM SHEET */}

      <Modal
        visible={sheetVisible}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setSheetVisible(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHindi ? "बंद करें" : "Close"}
            style={styles.backdrop}
            onPress={() => setSheetVisible(false)}
          />

          <View
            style={[
              styles.sheet,
              { height: Math.min(height * 0.91, 760) },
            ]}
          >
            <View style={styles.sheetHandle} />

            {/* HEADER */}

            <View style={styles.sheetHeader}>
              <View style={styles.sheetTitleWrap}>
                <Text style={styles.sheetEyebrow}>
                  OURHUB SERVICES
                </Text>

                <Text style={styles.sheetTitle}>
                  {isHindi ? "सभी सेवाएँ देखें" : "Explore All Services"}
                </Text>

                <Text style={styles.sheetSubtitle}>
                  {isHindi
                    ? `${filteredServices.length} सेवाएँ उपलब्ध हैं`
                    : `${filteredServices.length} services available`}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={isHindi ? "बंद करें" : "Close"}
                onPress={() => setSheetVisible(false)}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <X size={19} color={COLORS.text} />
              </Pressable>
            </View>

            {/* SEARCH */}

            <View style={styles.searchBox}>
              <Search size={18} color={COLORS.muted} />

              <TextInput
                value={localSearch}
                onChangeText={setLocalSearch}
                placeholder={
                  isHindi
                    ? "सेवा खोजें..."
                    : "Search for a service..."
                }
                placeholderTextColor={COLORS.muted}
                style={styles.searchInput}
                returnKeyType="search"
                autoCorrect={false}
              />

              {localSearch.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    isHindi ? "खोज हटाएँ" : "Clear search"
                  }
                  onPress={() => setLocalSearch("")}
                  hitSlop={10}
                >
                  <X size={16} color={COLORS.muted} />
                </Pressable>
              )}
            </View>

            {/* CATEGORY HEADER */}

            <View style={styles.filterHeading}>
              <SlidersHorizontal size={14} color={COLORS.gold} />

              <Text style={styles.filterHeadingText}>
                {isHindi ? "कैटेगरी के अनुसार चुनें" : "FILTER BY CATEGORY"}
              </Text>
            </View>

            {/* CATEGORY SCROLLER */}

            <View style={styles.categoryWrapper}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                bounces={false}
                contentContainerStyle={styles.categoryList}
              >
                {categories.map((category) => {
                  const selected = activeCategory === category.id;

                  return (
                    <Pressable
                      key={category.id}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => {
                        setActiveCategory(category.id);
                      }}
                      style={({ pressed }) => [
                        styles.categoryChip,
                        selected && styles.categoryChipActive,
                        pressed && styles.pressed,
                      ]}
                    >
                      {selected && (
                        <CheckCircle2
                          size={13}
                          color="#FFFFFF"
                          strokeWidth={2.7}
                        />
                      )}

                      <Text
                        style={[
                          styles.categoryChipText,
                          selected && styles.categoryChipTextActive,
                        ]}
                      >
                        {isHindi
                          ? category.hindiTitle
                          : category.title}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* RESULT HEADER */}

            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>
                {isHindi ? "उपलब्ध सेवाएँ" : "Available Services"}
              </Text>

              <Text style={styles.resultCount}>
                {filteredServices.length}
              </Text>
            </View>

            {/* SERVICE LIST */}

            <ScrollView
              style={styles.servicesScroll}
              contentContainerStyle={styles.servicesList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              nestedScrollEnabled
              bounces
            >
              {filteredServices.length > 0 ? (
                filteredServices.map((item) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={getTitle(item)}
                    onPress={() => openBooking(item)}
                    style={({ pressed }) => [
                      styles.listServiceCard,
                      pressed && styles.listCardPressed,
                    ]}
                  >
                    <Image
                      source={getImage(item)}
                      style={styles.listServiceImage}
                      resizeMode="cover"
                    />

                    <View style={styles.listServiceInfo}>
                      <Text
                        style={styles.listServiceTitle}
                        numberOfLines={1}
                      >
                        {getTitle(item)}
                      </Text>

                      <Text
                        style={styles.listServiceDescription}
                        numberOfLines={2}
                      >
                        {getDescription(item)}
                      </Text>

                      <View style={styles.availableRow}>
                        <View style={styles.availableDot} />
                        <Text style={styles.availableText}>
                          {isHindi
                            ? "बुकिंग उपलब्ध है"
                            : "Booking available"}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.listArrow}>
                      <ChevronRight size={17} color={COLORS.gold} />
                    </View>
                  </Pressable>
                ))
              ) : (
                <View style={styles.emptyState}>
                  <View style={styles.emptyIcon}>
                    <Search size={24} color={COLORS.gold} />
                  </View>

                  <Text style={styles.emptyTitle}>
                    {isHindi
                      ? "कोई सेवा नहीं मिली"
                      : "No services found"}
                  </Text>

                  <Text style={styles.emptyDescription}>
                    {isHindi
                      ? "कृपया कोई दूसरा नाम या कैटेगरी खोजें।"
                      : "Try another keyword or category."}
                  </Text>

                  <Pressable
                    onPress={() => {
                      setLocalSearch("");
                      setActiveCategory("all");
                    }}
                    style={({ pressed }) => [
                      styles.resetButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.resetButtonText}>
                      {isHindi
                        ? "सभी सेवाएँ दिखाएँ"
                        : "Show all services"}
                    </Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>

            {/* DONE BUTTON */}

            <Pressable
              accessibilityRole="button"
              onPress={() => setSheetVisible(false)}
              style={({ pressed }) => [
                styles.doneButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.doneButtonText}>
                {isHindi ? "हो गया" : "Done"}
              </Text>

              <ChevronDown
                size={17}
                color="#FFFFFF"
                strokeWidth={2.8}
              />
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
    backgroundColor: COLORS.background,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
    gap: 8,
  },

  headingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },

  headingIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E2C2",
    alignItems: "center",
    justifyContent: "center",
  },

  headingTextWrap: {
    flex: 1,
  },

  eyebrow: {
    color: COLORS.goldDark,
    fontSize: 8,
    letterSpacing: 1.4,
    fontWeight: "800",
    marginBottom: 3,
  },

  heading: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  viewAllButton: {
    height: 37,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: "#EADBB9",
  },

  viewAllText: {
    color: COLORS.goldDark,
    fontSize: 11,
    fontWeight: "800",
  },

  popularGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  popularCard: {
    overflow: "hidden",
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.055,
    shadowRadius: 9,
    elevation: 2,
  },

  cardPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.985 }],
  },

  imageWrap: {
    height: 110,
    width: "100%",
    backgroundColor: "#EDF0F4",
    position: "relative",
  },

  serviceImage: {
    width: "100%",
    height: "100%",
  },

  imageGradient: {
    ...StyleSheet.absoluteFill,
  },

  popularBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    height: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F5D991",
    paddingHorizontal: 7,
    borderRadius: 7,
  },

  popularBadgeText: {
    color: "#5C4210",
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  imageArrow: {
    position: "absolute",
    right: 8,
    bottom: 8,
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0DCA9",
    alignItems: "center",
    justifyContent: "center",
  },

  popularCardContent: {
    paddingHorizontal: 10,
    paddingTop: 11,
    paddingBottom: 12,
  },

  serviceTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 4,
  },

  serviceDescription: {
    color: COLORS.textSecondary,
    fontSize: 9.5,
    lineHeight: 14,
    minHeight: 28,
  },

  bookRow: {
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#EEF0F4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  bookText: {
    color: COLORS.goldDark,
    fontSize: 10.5,
    fontWeight: "800",
  },

  /* MODAL */

  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: COLORS.overlay,
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(15, 23, 42, 0.30)",
  },

  sheet: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 9,
    paddingHorizontal: 15,
    paddingBottom: 10,
    overflow: "hidden",
    flexDirection: "column",
    shadowColor: "#172B45",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 15,
  },

  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 4,
    backgroundColor: "#D5DAE3",
    alignSelf: "center",
    marginBottom: 12,
  },

  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sheetTitleWrap: {
    flex: 1,
  },

  sheetEyebrow: {
    color: COLORS.goldDark,
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 1.7,
    marginBottom: 3,
  },

  sheetTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  sheetSubtitle: {
    color: COLORS.muted,
    fontSize: 9.5,
    marginTop: 3,
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#F3F5F8",
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 9,
  },

  searchBox: {
    height: 45,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F7F8FA",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    marginBottom: 10,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    paddingVertical: 0,
    color: COLORS.text,
    fontSize: 12.5,
  },

  filterHeading: {
    height: 19,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 5,
  },

  filterHeadingText: {
    color: COLORS.textSecondary,
    fontSize: 8.5,
    fontWeight: "900",
    letterSpacing: 0.9,
  },

  categoryWrapper: {
    width: "100%",
    height: 36,
    marginBottom: 8,
  },

  categoryList: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 4,
    gap: 6,
  },

  categoryChip: {
    height: 33,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingHorizontal: 11,
    borderRadius: 9,
    backgroundColor: "#F7F8FA",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryChipActive: {
    backgroundColor: COLORS.goldDark,
    borderColor: COLORS.goldDark,
  },

  categoryChipText: {
    color: COLORS.textSecondary,
    fontSize: 9.5,
    fontWeight: "700",
  },

  categoryChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "900",
  },

  resultHeader: {
    height: 27,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 2,
    marginBottom: 5,
  },

  resultTitle: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "800",
  },

  resultCount: {
    minWidth: 25,
    height: 21,
    paddingHorizontal: 6,
    borderRadius: 7,
    alignItems: "center",
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: COLORS.goldSoft,
    color: COLORS.goldDark,
    fontSize: 9,
    fontWeight: "900",
    overflow: "hidden",
  },

  servicesScroll: {
    flex: 1,
    minHeight: 0,
    marginTop: 0,
    marginBottom: 6,
  },

  servicesList: {
    paddingTop: 1,
    paddingBottom: 5,
    gap: 8,
  },

  listServiceCard: {
    minHeight: 78,
    padding: 8,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  listCardPressed: {
    backgroundColor: "#FBF8F0",
    borderColor: "#E4D2A7",
    transform: [{ scale: 0.99 }],
  },

  listServiceImage: {
    width: 62,
    height: 62,
    borderRadius: 10,
    backgroundColor: "#EDF0F4",
  },

  listServiceInfo: {
    flex: 1,
    justifyContent: "center",
    marginLeft: 9,
    marginRight: 6,
    minWidth: 0,
  },

  listServiceTitle: {
    color: COLORS.text,
    fontSize: 11.5,
    fontWeight: "800",
    marginBottom: 3,
  },

  listServiceDescription: {
    color: COLORS.textSecondary,
    fontSize: 8.7,
    lineHeight: 12.5,
    marginBottom: 5,
  },

  availableRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  availableDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.green,
  },

  availableText: {
    color: COLORS.green,
    fontSize: 7.5,
    fontWeight: "700",
  },

  listArrow: {
    width: 29,
    height: 32,
    borderRadius: 9,
    backgroundColor: COLORS.goldSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyState: {
    minHeight: 210,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: "#F0E2C2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 5,
  },

  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: 10.5,
    textAlign: "center",
    lineHeight: 16,
  },

  resetButton: {
    marginTop: 13,
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.goldDark,
    alignItems: "center",
    justifyContent: "center",
  },

  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },

  doneButton: {
    height: 45,
    borderRadius: 12,
    backgroundColor: COLORS.goldDark,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
  },

  doneButtonText: {
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: "900",
  },

  pressed: {
    opacity: 0.76,
  },
});
