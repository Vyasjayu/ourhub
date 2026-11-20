
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  Modal,
  StyleSheet,
  StatusBar,
  BackHandler,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  X,
  Search,
  ChevronRight,
  Video,
  Home,
  BadgeCheck,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Flame,
  Headphones,
} from "lucide-react-native";

type PoojaBottomSheetProps = {
  open: boolean;
  onClose: () => void;
  language?: "en" | "hi";
};

type PoojaItem = {
  name: string;
  hindiName: string;
  image: string;
  href: string;
};

const onlinePoojas: PoojaItem[] = [
  {
    name: "Online Ganesh Pooja",
    hindiName: "ऑनलाइन गणेश पूजा",
    image: "https://ourhubservices.com/images/pooja/ganesh.jpg",
    href: "/online-pooja/ganesh-pooja",
  },
  {
    name: "Online Lakshmi Pooja",
    hindiName: "ऑनलाइन लक्ष्मी पूजा",
    image: "https://ourhubservices.com/images/pooja/lakshmi.jpg",
    href: "/online-pooja/lakshmi-pooja",
  },
  {
    name: "Online Rudrabhishek",
    hindiName: "ऑनलाइन रुद्राभिषेक",
    image: "https://ourhubservices.com/images/pooja/rudrabhishek.jpg",
    href: "/online-pooja/rudrabhishek",
  },
  {
    name: "Online Satyanarayan",
    hindiName: "ऑनलाइन सत्यनारायण पूजा",
    image: "https://ourhubservices.com/images/pooja/satyanarayan.jpg",
    href: "/online-pooja/satyanarayan",
  },
];

const offlinePoojas: PoojaItem[] = [
  {
    name: "Ganesh Pooja",
    hindiName: "गणेश पूजा",
    image: "https://ourhubservices.com/images/pooja/ganesh.jpg",
    href: "/pooja/ganesh-pooja",
  },
  {
    name: "Lakshmi Pooja",
    hindiName: "लक्ष्मी पूजा",
    image: "https://ourhubservices.com/images/pooja/lakshmi.jpg",
    href: "/pooja/lakshmi-pooja",
  },
  {
    name: "Satyanarayan Katha",
    hindiName: "सत्यनारायण कथा",
    image: "https://ourhubservices.com/images/pooja/satyanarayan.jpg",
    href: "/pooja/satyanarayan",
  },
  {
    name: "Griha Pravesh",
    hindiName: "गृह प्रवेश पूजा",
    image: "https://ourhubservices.com/images/pooja/griha-pravesh.jpg",
    href: "/pooja/griha-pravesh",
  },
];

export default function PoojaBottomSheet({
  open,
  onClose,
  language = "en",
}: PoojaBottomSheetProps) {
  const router = useRouter();
  const isHindi = language === "hi";
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onClose();
        return true;
      }
    );

    return () => subscription.remove();
  }, [open, onClose]);

  const filteredOnline = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return onlinePoojas;

    return onlinePoojas.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.hindiName.includes(search.trim())
    );
  }, [search]);

  const filteredOffline = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return offlinePoojas;

    return offlinePoojas.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.hindiName.includes(search.trim())
    );
  }, [search]);

  const totalResults =
    filteredOnline.length + filteredOffline.length;

  const navigateTo = (href: string) => {
    onClose();
    router.push(href as never);
  };

  const t = {
    eyebrow: isHindi ? "पवित्र सेवाएँ" : "SACRED SERVICES",
    title: isHindi ? "पूजा सेवाएँ" : "Pooja Services",
    subtitle: isHindi
      ? "ऑनलाइन और घर पर पूजा बुक करें"
      : "Online & home pooja booking",
    search: isHindi
      ? "पूजा, कथा खोजें..."
      : "Search pooja, katha...",
    online: isHindi ? "ऑनलाइन पूजा" : "Online Pooja",
    offline: isHindi ? "घर पर पूजा" : "Home Pooja",
    mostBooked: isHindi ? "सबसे लोकप्रिय" : "MOST BOOKED",
    verified: isHindi ? "सत्यापित सेवा" : "VERIFIED SERVICE",
    onlineDescription: isHindi
      ? "अनुभवी पंडितों के साथ ऑनलाइन पवित्र पूजा में शामिल हों।"
      : "Join sacred rituals online with experienced Pandits.",
    offlineDescription: isHindi
      ? "अपने घर पर अनुभवी पंडित से विधि-विधान के साथ पूजा करवाएँ।"
      : "Book experienced Pandits for rituals at your home.",
    liveVideo: isHindi ? "लाइव वीडियो" : "Live Video",
    verifiedPandit: isHindi ? "सत्यापित पंडित" : "Verified Pandits",
    homeVisit: isHindi ? "घर पर सेवा" : "Home Visit",
    easyBooking: isHindi ? "आसान बुकिंग" : "Easy Booking",
    exploreOnline: isHindi
      ? "ऑनलाइन पूजा देखें"
      : "EXPLORE ONLINE POOJAS",
    exploreHome: isHindi
      ? "घर की पूजा देखें"
      : "EXPLORE HOME POOJAS",
    popularOnline: isHindi
      ? "लोकप्रिय ऑनलाइन पूजा"
      : "Popular Online Pooja",
    homeServices: isHindi
      ? "घर पर पूजा सेवाएँ"
      : "Home Pooja Services",
    liveRituals: isHindi ? "लाइव पूजा" : "LIVE RITUALS",
    doorstep: isHindi ? "आपके घर पर" : "AT YOUR DOORSTEP",
    viewAll: isHindi ? "सभी देखें" : "View All",
    liveTemple: isHindi ? "ऑनलाइन पूजा" : "Live temple pooja",
    panditVisit: isHindi ? "पंडित घर पर आएँगे" : "Pandit home visit",
    noResults: isHindi
      ? "कोई पूजा नहीं मिली"
      : "No pooja found",
    noResultsDescription: isHindi
      ? "दूसरी पूजा या कथा खोजकर देखें।"
      : "Try searching for another pooja or katha.",
    clearSearch: isHindi ? "खोज हटाएँ" : "Clear Search",
    secure: isHindi ? "सुरक्षित पूजा बुकिंग" : "SECURE POOJA BOOKING",
  };

  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <StatusBar
        backgroundColor="rgba(0,0,0,0.8)"
        barStyle="light-content"
      />

      <View style={styles.modalRoot}>
        {/* Backdrop */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close pooja menu"
          style={styles.backdrop}
          onPress={onClose}
        />

        {/* Bottom sheet */}
        <View style={styles.sheet}>
          <LinearGradient
            colors={["#0A1423", "#050B14", "#050B14"]}
            style={StyleSheet.absoluteFill}
          />

          <View pointerEvents="none" style={styles.glowTop} />
          <View pointerEvents="none" style={styles.glowMiddle} />

          {/* Drag handle */}
          <View style={styles.handleArea}>
            <View style={styles.handle} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <View style={styles.headerText}>
                <View style={styles.eyebrowRow}>
                  <Sparkles size={12} color="#F3C75F" />
                  <Text style={styles.eyebrow}>
                    {t.eyebrow}
                  </Text>
                </View>

                <Text style={styles.headerTitle}>
                  {t.title}
                </Text>

                <Text style={styles.headerSubtitle}>
                  {t.subtitle}
                </Text>
              </View>

              <Pressable
                onPress={onClose}
                hitSlop={8}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <X size={19} color="#D1D5DB" />
              </Pressable>
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
              <View style={styles.searchIconBox}>
                <Search size={17} color="#DFAE45" />
              </View>

              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder={t.search}
                placeholderTextColor="#687386"
                style={styles.searchInput}
                returnKeyType="search"
                autoCorrect={false}
                accessibilityLabel={t.search}
              />

              {search.length > 0 && (
                <Pressable
                  onPress={() => setSearch("")}
                  style={styles.clearButton}
                >
                  <X size={14} color="#CBD5E1" />
                </Pressable>
              )}
            </View>
          </View>

          {/* Scrollable content */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Online Pooja hero */}
            <Pressable
              onPress={() => navigateTo("/pooja/online")}
              style={({ pressed }) => [
                styles.heroCard,
                pressed && styles.pressed,
              ]}
            >
              <LinearGradient
                colors={["#20164A", "#11162F", "#0A1321"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />

              <View
                pointerEvents="none"
                style={styles.onlineGlow}
              />

              <View style={styles.heroContent}>
                <View style={styles.heroTop}>
                  <View style={styles.goldBadge}>
                    <Flame
                      size={11}
                      color="#F3C75F"
                      fill="#F3C75F"
                    />
                    <Text style={styles.goldBadgeText}>
                      {t.mostBooked}
                    </Text>
                  </View>

                  <View style={styles.heroArrow}>
                    <ArrowUpRight
                      size={18}
                      color="#F3C75F"
                    />
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  {t.online}
                </Text>

                <Text style={styles.heroDescription}>
                  {t.onlineDescription}
                </Text>

                <View style={styles.chipRow}>
                  <View style={styles.chip}>
                    <Video size={12} color="#F3C75F" />
                    <Text style={styles.chipText}>
                      {t.liveVideo}
                    </Text>
                  </View>

                  <View style={styles.chip}>
                    <BadgeCheck size={12} color="#F3C75F" />
                    <Text style={styles.chipText}>
                      {t.verifiedPandit}
                    </Text>
                  </View>
                </View>

                <View style={styles.heroFooter}>
                  <Text style={styles.heroCTA}>
                    {t.exploreOnline}
                  </Text>
                  <ChevronRight size={17} color="#F3C75F" />
                </View>
              </View>
            </Pressable>

            {/* Home Pooja hero */}
            <Pressable
              onPress={() => navigateTo("/offline-pooja")}
              style={({ pressed }) => [
                styles.heroCard,
                styles.homeHeroCard,
                pressed && styles.pressed,
              ]}
            >
              <LinearGradient
                colors={["#30200D", "#1A170F", "#0A121B"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />

              <View
                pointerEvents="none"
                style={styles.homeGlow}
              />

              <View style={styles.heroContent}>
                <View style={styles.heroTop}>
                  <View style={styles.goldBadge}>
                    <ShieldCheck size={11} color="#F3C75F" />
                    <Text style={styles.goldBadgeText}>
                      {t.verified}
                    </Text>
                  </View>

                  <View style={styles.heroArrow}>
                    <ArrowUpRight
                      size={18}
                      color="#F3C75F"
                    />
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  {t.offline}
                </Text>

                <Text style={styles.heroDescription}>
                  {t.offlineDescription}
                </Text>

                <View style={styles.chipRow}>
                  <View style={styles.chip}>
                    <Home size={12} color="#F3C75F" />
                    <Text style={styles.chipText}>
                      {t.homeVisit}
                    </Text>
                  </View>

                  <View style={styles.chip}>
                    <CalendarDays size={12} color="#F3C75F" />
                    <Text style={styles.chipText}>
                      {t.easyBooking}
                    </Text>
                  </View>
                </View>

                <View style={styles.heroFooter}>
                  <Text style={styles.heroCTA}>
                    {t.exploreHome}
                  </Text>
                  <ChevronRight size={17} color="#F3C75F" />
                </View>
              </View>
            </Pressable>

            {/* Popular online poojas */}
            <View style={styles.listSection}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionHeadingLeft}>
                  <View style={styles.sectionEyebrow}>
                    <Sparkles size={11} color="#DFAE45" />
                    <Text style={styles.sectionEyebrowText}>
                      {t.liveRituals}
                    </Text>
                  </View>

                  <Text style={styles.sectionTitle}>
                    {t.popularOnline}
                  </Text>
                </View>

                <Pressable
                  onPress={() => navigateTo("/pooja/online")}
                  style={styles.viewAllButton}
                >
                  <Text style={styles.viewAllText}>
                    {t.viewAll}
                  </Text>
                  <ChevronRight size={14} color="#F3C75F" />
                </Pressable>
              </View>

              {filteredOnline.map((item) => (
                <PoojaListItem
                  key={item.name}
                  item={item}
                  language={language}
                  subtitle={t.liveTemple}
                  onPress={() => navigateTo(item.href)}
                />
              ))}
            </View>

            {/* Home pooja list */}
            <View style={styles.listSection}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionHeadingLeft}>
                  <View style={styles.sectionEyebrow}>
                    <Home size={11} color="#DFAE45" />
                    <Text style={styles.sectionEyebrowText}>
                      {t.doorstep}
                    </Text>
                  </View>

                  <Text style={styles.sectionTitle}>
                    {t.homeServices}
                  </Text>
                </View>

                <Pressable
                  onPress={() => navigateTo("/pooja")}
                  style={styles.viewAllButton}
                >
                  <Text style={styles.viewAllText}>
                    {t.viewAll}
                  </Text>
                  <ChevronRight size={14} color="#F3C75F" />
                </Pressable>
              </View>

              {filteredOffline.map((item) => (
                <PoojaListItem
                  key={item.name}
                  item={item}
                  language={language}
                  subtitle={t.panditVisit}
                  onPress={() => navigateTo(item.href)}
                />
              ))}
            </View>

            {/* Empty search state */}
            {totalResults === 0 && (
              <View style={styles.emptyState}>
                <View style={styles.emptyIcon}>
                  <Search size={23} color="#DFAE45" />
                </View>

                <Text style={styles.emptyTitle}>
                  {t.noResults}
                </Text>

                <Text style={styles.emptyDescription}>
                  {t.noResultsDescription}
                </Text>

                <Pressable
                  onPress={() => setSearch("")}
                  style={styles.resetButton}
                >
                  <Text style={styles.resetButtonText}>
                    {t.clearSearch}
                  </Text>
                </Pressable>
              </View>
            )}

            {/* Bottom trust label */}
            <View style={styles.trustFooter}>
              <View style={styles.footerLine} />

              <View style={styles.trustLabel}>
                <ShieldCheck size={12} color="#DFAE45" />
                <Text style={styles.trustText}>{t.secure}</Text>
              </View>

              <View style={styles.footerLine} />
            </View>

            <View style={{ height: 18 }} />
          </ScrollView>

          {/* Bottom accent */}
          <LinearGradient
            colors={[
              "transparent",
              "rgba(223,174,69,0.5)",
              "transparent",
            ]}
            style={styles.bottomAccent}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </View>
      </View>
    </Modal>
  );
}

function PoojaListItem({
  item,
  language,
  subtitle,
  onPress,
}: {
  item: PoojaItem;
  language: "en" | "hi";
  subtitle: string;
  onPress: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.listItem,
        pressed && styles.listItemPressed,
      ]}
    >
      <View style={styles.thumbnail}>
        {!imageFailed ? (
          <Image
            source={{ uri: item.image }}
            style={styles.thumbnailImage}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <LinearGradient
            colors={["#342512", "#111827"]}
            style={styles.imageFallback}
          >
            <Sparkles size={22} color="#DFAE45" />
          </LinearGradient>
        )}

        <View style={styles.imageShade} />
      </View>

      <View style={styles.listItemContent}>
        <Text
          numberOfLines={1}
          style={styles.listItemTitle}
        >
          {language === "hi" ? item.hindiName : item.name}
        </Text>

        <View style={styles.listItemSubtitleRow}>
          <Video size={10} color="#DFAE45" />
          <Text
            numberOfLines={1}
            style={styles.listItemSubtitle}
          >
            {subtitle}
          </Text>
        </View>

        <View style={styles.verifiedRow}>
          <BadgeCheck size={10} color="#34D399" />
          <Text style={styles.verifiedText}>
            {language === "hi" ? "सत्यापित सेवा" : "Verified service"}
          </Text>
        </View>
      </View>

      <View style={styles.listArrow}>
        <ChevronRight size={15} color="#DFAE45" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.78)",
  },

  sheet: {
    height: "94%",
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    overflow: "hidden",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: "#050B14",
  },

  glowTop: {
    position: "absolute",
    top: -90,
    right: -100,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(223,174,69,0.07)",
  },

  glowMiddle: {
    position: "absolute",
    top: "42%",
    left: -125,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(99,102,241,0.045)",
  },

  handleArea: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 11,
    paddingBottom: 7,
  },

  handle: {
    width: 45,
    height: 4,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.22)",
  },

  header: {
    paddingHorizontal: 19,
    paddingTop: 10,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.07)",
    backgroundColor: "rgba(5,11,20,0.94)",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  headerText: {
    flex: 1,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },

  eyebrow: {
    color: "#DFAE45",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  headerSubtitle: {
    marginTop: 3,
    color: "#8D98A8",
    fontSize: 11,
  },

  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
    backgroundColor: "rgba(255,255,255,0.045)",
    alignItems: "center",
    justifyContent: "center",
  },

  searchBox: {
    height: 49,
    marginTop: 16,
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
    backgroundColor: "rgba(255,255,255,0.035)",
  },

  searchIconBox: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: "rgba(223,174,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  searchInput: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    marginLeft: 9,
    paddingVertical: 0,
    color: "#FFFFFF",
    fontSize: 12,
  },

  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 17,
    paddingTop: 17,
    paddingBottom: 10,
  },

  heroCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.25)",
    marginBottom: 15,
  },

  homeHeroCard: {
    borderColor: "rgba(223,174,69,0.20)",
  },

  onlineGlow: {
    position: "absolute",
    top: -65,
    right: -55,
    width: 165,
    height: 165,
    borderRadius: 85,
    backgroundColor: "rgba(99,102,241,0.13)",
  },

  homeGlow: {
    position: "absolute",
    top: -65,
    right: -55,
    width: 165,
    height: 165,
    borderRadius: 85,
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  heroContent: {
    padding: 17,
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  goldBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.23)",
    backgroundColor: "rgba(223,174,69,0.10)",
  },

  goldBadgeText: {
    color: "#F3C75F",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.9,
  },

  heroArrow: {
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.045)",
  },

  heroTitle: {
    marginTop: 14,
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  heroDescription: {
    maxWidth: 290,
    marginTop: 7,
    color: "#A5ADBC",
    fontSize: 11,
    lineHeight: 18,
  },

  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginTop: 14,
  },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.075)",
    backgroundColor: "rgba(255,255,255,0.045)",
  },

  chipText: {
    color: "#D5D9E1",
    fontSize: 9,
    fontWeight: "600",
  },

  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.075)",
  },

  heroCTA: {
    color: "#F3C75F",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  listSection: {
    marginTop: 11,
    marginBottom: 13,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 13,
  },

  sectionHeadingLeft: {
    flex: 1,
  },

  sectionEyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  sectionEyebrowText: {
    color: "#DFAE45",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  sectionTitle: {
    marginTop: 5,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
    paddingVertical: 5,
  },

  viewAllText: {
    color: "#F3C75F",
    fontSize: 10,
    fontWeight: "700",
  },

  listItem: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 9,
    marginBottom: 9,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.075)",
    backgroundColor: "rgba(255,255,255,0.025)",
  },

  listItemPressed: {
    borderColor: "rgba(223,174,69,0.35)",
    backgroundColor: "rgba(223,174,69,0.055)",
    opacity: 0.88,
  },

  thumbnail: {
    width: 57,
    height: 57,
    overflow: "hidden",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "#111827",
  },

  thumbnailImage: {
    width: "100%",
    height: "100%",
  },

  imageShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.07)",
  },

  imageFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  listItemContent: {
    flex: 1,
    minWidth: 0,
  },

  listItemTitle: {
    color: "#F9FAFB",
    fontSize: 11,
    fontWeight: "800",
  },

  listItemSubtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },

  listItemSubtitle: {
    flexShrink: 1,
    color: "#8D98A8",
    fontSize: 9,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 5,
  },

  verifiedText: {
    color: "#8C9B9A",
    fontSize: 8,
  },

  listArrow: {
    width: 29,
    height: 29,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "rgba(255,255,255,0.025)",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    backgroundColor: "rgba(255,255,255,0.025)",
  },

  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.22)",
    backgroundColor: "rgba(223,174,69,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    marginTop: 13,
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  emptyDescription: {
    marginTop: 6,
    color: "#8D98A8",
    fontSize: 10,
    textAlign: "center",
  },

  resetButton: {
    marginTop: 15,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.24)",
    backgroundColor: "rgba(223,174,69,0.09)",
  },

  resetButtonText: {
    color: "#F3C75F",
    fontSize: 10,
    fontWeight: "700",
  },

  trustFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 8,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
  },

  trustLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  trustText: {
    color: "#8992A0",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  bottomAccent: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: "45%",
    height: 1,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
});
