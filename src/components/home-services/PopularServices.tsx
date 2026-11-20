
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
  {
    id: "all",
    title: "All Services",
    hindiTitle: "सभी सेवाएँ",
  },
  {
    id: "ac-repair",
    title: "AC Services",
    hindiTitle: "AC सर्विस",
  },
  {
    id: "electrician",
    title: "Electrician",
    hindiTitle: "इलेक्ट्रीशियन",
  },
  {
    id: "plumber",
    title: "Plumbing",
    hindiTitle: "प्लंबिंग",
  },
  {
    id: "cleaning",
    title: "Cleaning",
    hindiTitle: "सफाई",
  },
  {
    id: "carpenter",
    title: "Carpenter",
    hindiTitle: "कारपेंटर",
  },
  {
    id: "painting",
    title: "Painting",
    hindiTitle: "पेंटिंग",
  },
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

  /* =====================================================
     HELPERS
  ===================================================== */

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

  /* =====================================================
     BOOKING
  ===================================================== */

  const openBooking = (item: ServiceItem) => {
    setSheetVisible(false);

    const serviceName = getTitle(item);

    if (onSelectService) {
      onSelectService(
        item.categoryId,
        item.id,
        serviceName
      );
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

  /* =====================================================
     OPEN ALL
  ===================================================== */

  const openAllServices = () => {
    setLocalSearch(search);
    setActiveCategory("all");
    setSheetVisible(true);
    onMoreClick?.();
  };

  /* =====================================================
     UI
  ===================================================== */

  return (
    <View style={styles.container}>

      {/* SECTION HEADER */}

      <View style={styles.headingRow}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles size={18} color="#E9BD58" />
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

          <ArrowRight size={15} color="#E9BD58" />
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
              {
                width: Math.max(0, (width - 52) / 2),
              },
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
                colors={["transparent", "rgba(5, 11, 20, 0.52)"]}
                style={styles.imageGradient}
              />

              <View style={styles.popularBadge}>
                <Sparkles size={9} color="#17130A" />

                <Text style={styles.popularBadgeText}>
                  {isHindi ? "लोकप्रिय" : "POPULAR"}
                </Text>
              </View>

              <View style={styles.imageArrow}>
                <ArrowRight size={14} color="#F4CB70" />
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

                <ChevronRight size={15} color="#E9BD58" />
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

          {/* BACKDROP */}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHindi ? "बंद करें" : "Close"}
            style={styles.backdrop}
            onPress={() => setSheetVisible(false)}
          />

          {/* SHEET */}

          <View
            style={[
              styles.sheet,
              {
                height: Math.min(height * 0.91, 760),
              },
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
                <X size={19} color="#E8EDF5" />
              </Pressable>
            </View>

            {/* SEARCH */}

            <View style={styles.searchBox}>
              <Search size={18} color="#8F9BAE" />

              <TextInput
                value={localSearch}
                onChangeText={setLocalSearch}
                placeholder={
                  isHindi
                    ? "सेवा खोजें..."
                    : "Search for a service..."
                }
                placeholderTextColor="#78869B"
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
                  <X size={16} color="#9AA6B7" />
                </Pressable>
              )}
            </View>

            {/* CATEGORY HEADER */}

            <View style={styles.filterHeading}>
              <SlidersHorizontal size={14} color="#D9B257" />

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
                      onPress={() => setActiveCategory(category.id)}
                      style={({ pressed }) => [
                        styles.categoryChip,
                        selected && styles.categoryChipActive,
                        pressed && styles.pressed,
                      ]}
                    >
                      {selected && (
                        <CheckCircle2
                          size={13}
                          color="#17130A"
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
                      <ChevronRight size={17} color="#E9BD58" />
                    </View>
                  </Pressable>
                ))
              ) : (
                <View style={styles.emptyState}>
                  <View style={styles.emptyIcon}>
                    <Search size={24} color="#E9BD58" />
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
                color="#17130A"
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
    paddingTop: 12,
    paddingBottom: 20,
    backgroundColor: "#071321",
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },

  headingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },

  headingIcon: {
    width: 41,
    height: 41,
    borderRadius: 13,
    backgroundColor: "#211D12",
    borderWidth: 1,
    borderColor: "#514326",
    alignItems: "center",
    justifyContent: "center",
  },

  headingTextWrap: {
    flex: 1,
  },

  eyebrow: {
    color: "#D8B65F",
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "800",
    marginBottom: 3,
  },

  heading: {
    color: "#F5F7FB",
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
    backgroundColor: "#171C23",
    borderWidth: 1,
    borderColor: "#383324",
  },

  viewAllText: {
    color: "#E9BD58",
    fontSize: 11,
    fontWeight: "800",
  },

  popularGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 11,
  },

  popularCard: {
    overflow: "hidden",
    borderRadius: 17,
    backgroundColor: "#0D1A2A",
    borderWidth: 1,
    borderColor: "#243246",
  },

  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  imageWrap: {
    height: 110,
    width: "100%",
    backgroundColor: "#152236",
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
    backgroundColor: "#E9BD58",
    paddingHorizontal: 7,
    borderRadius: 7,
  },

  popularBadgeText: {
    color: "#17130A",
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  imageArrow: {
    position: "absolute",
    right: 8,
    bottom: 8,
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "#0B1522",
    borderWidth: 1,
    borderColor: "#5D4A25",
    alignItems: "center",
    justifyContent: "center",
  },

  popularCardContent: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 11,
  },

  serviceTitle: {
    color: "#F5F7FB",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 4,
  },

  serviceDescription: {
    color: "#9AA8BB",
    fontSize: 9.5,
    lineHeight: 14,
    minHeight: 28,
  },

  bookRow: {
    marginTop: 9,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#263448",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  bookText: {
    color: "#E9BD58",
    fontSize: 10.5,
    fontWeight: "800",
  },

  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(1,5,11,0.78)",
  },

  sheet: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: "#071321",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: "#344153",
    paddingTop: 8,
    paddingHorizontal: 15,
    paddingBottom: 9,
    overflow: "hidden",
    flexDirection: "column",
  },

  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 4,
    backgroundColor: "#536176",
    alignSelf: "center",
    marginBottom: 11,
  },

  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  sheetTitleWrap: {
    flex: 1,
  },

  sheetEyebrow: {
    color: "#D8B65F",
    fontSize: 7.5,
    fontWeight: "900",
    letterSpacing: 1.7,
    marginBottom: 2,
  },

  sheetTitle: {
    color: "#F6F8FC",
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  sheetSubtitle: {
    color: "#8796AA",
    fontSize: 9.5,
    marginTop: 2,
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#152235",
    borderWidth: 1,
    borderColor: "#334258",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 9,
  },

  searchBox: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 11,
    backgroundColor: "#101E30",
    borderWidth: 1,
    borderColor: "#2C3C52",
    borderRadius: 12,
    marginBottom: 9,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    paddingVertical: 0,
    color: "#F4F6FA",
    fontSize: 12.5,
  },

  filterHeading: {
    height: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 4,
  },

  filterHeadingText: {
    color: "#BFC9D7",
    fontSize: 8.5,
    fontWeight: "900",
    letterSpacing: 0.9,
  },

  categoryWrapper: {
    width: "100%",
    height: 35,
    marginBottom: 7,
  },

  categoryList: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 4,
    gap: 6,
  },

  categoryChip: {
    height: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingHorizontal: 10,
    borderRadius: 9,
    backgroundColor: "#101E30",
    borderWidth: 1,
    borderColor: "#2A3B50",
  },

  categoryChipActive: {
    backgroundColor: "#E9BD58",
    borderColor: "#E9BD58",
  },

  categoryChipText: {
    color: "#C0CBD9",
    fontSize: 9.5,
    fontWeight: "700",
  },

  categoryChipTextActive: {
    color: "#17130A",
    fontWeight: "900",
  },

  resultHeader: {
    height: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 2,
    marginBottom: 4,
  },

  resultTitle: {
    color: "#E5EAF1",
    fontSize: 11,
    fontWeight: "800",
  },

  resultCount: {
    minWidth: 24,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 7,
    alignItems: "center",
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: "#1B2635",
    color: "#DDB95E",
    fontSize: 9,
    fontWeight: "900",
    overflow: "hidden",
  },

  servicesScroll: {
    flex: 1,
    minHeight: 0,
    marginTop: 0,
    marginBottom: 5,
  },

  servicesList: {
    paddingTop: 0,
    paddingBottom: 4,
    gap: 7,
  },

  listServiceCard: {
    minHeight: 78,
    padding: 8,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0D1B2C",
    borderWidth: 1,
    borderColor: "#26364A",
  },

  listCardPressed: {
    backgroundColor: "#142338",
    borderColor: "#796337",
    transform: [{ scale: 0.99 }],
  },

  listServiceImage: {
    width: 62,
    height: 62,
    borderRadius: 10,
    backgroundColor: "#18263A",
  },

  listServiceInfo: {
    flex: 1,
    justifyContent: "center",
    marginLeft: 9,
    marginRight: 6,
    minWidth: 0,
  },

  listServiceTitle: {
    color: "#F4F6FA",
    fontSize: 11.5,
    fontWeight: "800",
    marginBottom: 2,
  },

  listServiceDescription: {
    color: "#8998AC",
    fontSize: 8.7,
    lineHeight: 12.5,
    marginBottom: 4,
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
    backgroundColor: "#5ED6A0",
  },

  availableText: {
    color: "#83CDAA",
    fontSize: 7.5,
    fontWeight: "700",
  },

  listArrow: {
    width: 28,
    height: 32,
    borderRadius: 9,
    backgroundColor: "#171F2A",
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
    backgroundColor: "#1C2024",
    borderWidth: 1,
    borderColor: "#514326",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },

  emptyTitle: {
    color: "#F4F6FA",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 5,
  },

  emptyDescription: {
    color: "#8E9BAE",
    fontSize: 10.5,
    textAlign: "center",
    lineHeight: 16,
  },

  resetButton: {
    marginTop: 13,
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#E9BD58",
    alignItems: "center",
    justifyContent: "center",
  },

  resetButtonText: {
    color: "#17130A",
    fontSize: 10,
    fontWeight: "900",
  },

  doneButton: {
    height: 44,
    borderRadius: 12,
    backgroundColor: "#E9BD58",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    marginTop: 3,
  },

  doneButtonText: {
    color: "#17130A",
    fontSize: 12.5,
    fontWeight: "900",
  },

  pressed: {
    opacity: 0.76,
  },
});
