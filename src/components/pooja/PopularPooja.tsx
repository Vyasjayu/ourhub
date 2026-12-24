
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  ChevronRight,
  Grid2X2,
  Sparkles,
  Flame,
} from "lucide-react-native";

type PopularPoojaProps = {
  language?: "en" | "hi";
  onMoreClick: () => void;
  onPoojaClick?: (pooja: {
    id: string;
    name: string;
    hindi: string;
    type: "online" | "offline";
    image: string;
  }) => void;
};

const GOLD = "#DFAE45";
const DARK = "#172033";

const popularPoojas = [
  {
    id: "ganesh",
    image: "https://ourhubservices.com/images/pooja/ganesh.jpg",
    name: "Ganesh Pooja",
    hindi: "गणेश पूजा",
    type: "online" as const,
  },
  {
    id: "lakshmi",
    image: "https://ourhubservices.com/images/pooja/lakshmi.jpg",
    name: "Lakshmi Pooja",
    hindi: "लक्ष्मी पूजा",
    type: "offline" as const,
  },
  {
    id: "saraswati",
    image: "https://ourhubservices.com/images/pooja/saraswati.jpg",
    name: "Saraswati Pooja",
    hindi: "सरस्वती पूजा",
    type: "offline" as const,
  },
];

export default function PopularPooja({
  language = "en",
  onMoreClick,
  onPoojaClick,
}: PopularPoojaProps) {
  const isHindi = language === "hi";

  const openPooja = (item: (typeof popularPoojas)[number]) => {
    onPoojaClick?.(item);
  };

  return (
    <View style={styles.section}>
      {/* SECTION HEADER */}

      <View style={styles.sectionHeader}>
        <View style={styles.headingContainer}>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowIcon}>
              <Flame size={12} color={GOLD} strokeWidth={2.4} />
            </View>

            <Text style={styles.eyebrow}>
              {isHindi ? "भक्तों की पसंद" : "DEVOTEES' CHOICE"}
            </Text>
          </View>

          <Text style={styles.heading}>
            {isHindi ? "लोकप्रिय पूजा" : "Popular Pooja"}
          </Text>

          <Text style={styles.description}>
            {isHindi
              ? "भारत की सबसे पसंदीदा पूजा बुक करें"
              : "Book India's most loved poojas"}
          </Text>
        </View>

        {/* VIEW ALL */}

        <Pressable
          onPress={onMoreClick}
          accessibilityRole="button"
          accessibilityLabel={
            isHindi ? "सभी पूजा देखें" : "View all poojas"
          }
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi ? "सभी देखें" : "View All"}
          </Text>

          <ChevronRight size={14} color={GOLD} />
        </Pressable>
      </View>

      {/* POPULAR POOJA CAROUSEL */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContent}
      >
        {popularPoojas.map((item) => {
          const displayName = isHindi ? item.hindi : item.name;

          return (
            <Pressable
              key={item.id}
              onPress={() => openPooja(item)}
              accessibilityRole="button"
              accessibilityLabel={displayName}
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
            >
              {/* IMAGE */}

              <View style={styles.imageArea}>
                <View
                  pointerEvents="none"
                  style={styles.imageGlow}
                />

                <Image
                  source={{ uri: item.image }}
                  style={styles.poojaImage}
                  resizeMode="contain"
                  accessibilityLabel={displayName}
                />

                <View style={styles.sparkleBadge}>
                  <Sparkles
                    size={11}
                    color={GOLD}
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>
                    {item.type === "online"
                      ? isHindi
                        ? "ऑनलाइन"
                        : "ONLINE"
                      : isHindi
                        ? "ऑफलाइन"
                        : "OFFLINE"}
                  </Text>
                </View>
              </View>

              {/* CARD CONTENT */}

              <View style={styles.cardContent}>
                <Text
                  style={styles.poojaName}
                  numberOfLines={2}
                >
                  {displayName}
                </Text>

                <View style={styles.bookNowRow}>
                  <View style={styles.goldDot} />

                  <Text style={styles.bookNowText}>
                    {isHindi ? "अभी बुक करें" : "Book Now"}
                  </Text>

                  <ChevronRight size={11} color={GOLD} />
                </View>
              </View>
            </Pressable>
          );
        })}

        {/* EXPLORE MORE */}

        <Pressable
          onPress={onMoreClick}
          accessibilityRole="button"
          accessibilityLabel={
            isHindi ? "सभी 50 पूजा देखें" : "Explore all 50 poojas"
          }
          style={({ pressed }) => [
            styles.moreCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View style={styles.moreImageArea}>
            <View style={styles.moreIconBox}>
              <Grid2X2
                size={25}
                color={GOLD}
                strokeWidth={1.8}
              />
            </View>

            <View style={styles.moreSparkle}>
              <Sparkles size={12} color={GOLD} />
            </View>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.moreTitle}>
              {isHindi ? "और देखें" : "Explore More"}
            </Text>

            <View style={styles.bookNowRow}>
              <Text style={styles.moreSubtitle}>
                {isHindi ? "50 पूजा" : "50 Poojas"}
              </Text>

              <ChevronRight size={11} color={GOLD} />
            </View>
          </View>
        </Pressable>
      </ScrollView>

      {/* SWIPE HINT */}

      <View style={styles.swipeHint}>
        <View style={styles.activeHintLine} />

        <Text style={styles.swipeHintText}>
          {isHindi
            ? "देखने के लिए स्वाइप करें"
            : "Swipe to explore"}
        </Text>

        <View style={styles.inactiveHintLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "#FFFFFF",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },

  headingContainer: {
    flex: 1,
    minWidth: 0,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  eyebrowIcon: {
    width: 21,
    height: 21,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF6E5",
  },

  eyebrow: {
    color: "#B78327",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  heading: {
    marginTop: 5,
    color: DARK,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  description: {
    marginTop: 3,
    color: "#818A98",
    fontSize: 10,
    lineHeight: 15,
    fontWeight: "500",
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#F0DDB8",
    backgroundColor: "#FFFAF0",
  },

  viewAllText: {
    color: "#B78327",
    fontSize: 9,
    fontWeight: "800",
  },

  carouselContent: {
    paddingHorizontal: 1,
    paddingBottom: 7,
    gap: 11,
  },

  card: {
    width: 112,
    padding: 8,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#F0E8DA",
    backgroundColor: "#FFFFFF",
    shadowColor: "#9B7A40",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.09,
    shadowRadius: 9,
    elevation: 3,
  },

  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.96 }],
  },

  imageArea: {
    height: 94,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#F2E7D1",
    backgroundColor: "#FFFAF0",
  },

  imageGlow: {
    position: "absolute",
    width: 66,
    height: 66,
    borderRadius: 40,
    backgroundColor: "#F8E8C5",
    opacity: 0.55,
  },

  poojaImage: {
    width: 76,
    height: 76,
  },

  sparkleBadge: {
    position: "absolute",
    top: 5,
    right: 5,
    width: 21,
    height: 21,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F0DDB8",
    backgroundColor: "#FFFFFF",
  },

  typeBadge: {
    position: "absolute",
    bottom: 5,
    left: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0E5D2",
  },

  typeBadgeText: {
    color: "#A77A2C",
    fontSize: 6,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  cardContent: {
    paddingHorizontal: 1,
    paddingTop: 10,
    paddingBottom: 4,
  },

  poojaName: {
    minHeight: 30,
    color: DARK,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    textAlign: "center",
  },

  bookNowRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    marginTop: 9,
  },

  goldDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  bookNowText: {
    color: "#737D8D",
    fontSize: 8,
    fontWeight: "700",
  },

  moreCard: {
    width: 112,
    padding: 8,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#EEDDBD",
    backgroundColor: "#FFFCF6",
    shadowColor: "#9B7A40",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 9,
    elevation: 3,
  },

  moreImageArea: {
    height: 94,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#F0E2C5",
    backgroundColor: "#FFF7E8",
  },

  moreIconBox: {
    width: 49,
    height: 49,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EBD4A7",
    backgroundColor: "#FFFFFF",
  },

  moreSparkle: {
    position: "absolute",
    top: 9,
    right: 10,
  },

  moreTitle: {
    minHeight: 30,
    color: DARK,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    textAlign: "center",
  },

  moreSubtitle: {
    color: "#B78327",
    fontSize: 8,
    fontWeight: "800",
  },

  swipeHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 9,
  },

  activeHintLine: {
    width: 19,
    height: 3,
    borderRadius: 3,
    backgroundColor: "rgba(223,174,69,0.65)",
  },

  swipeHintText: {
    color: "#929AA6",
    fontSize: 8,
    fontWeight: "500",
  },

  inactiveHintLine: {
    width: 8,
    height: 3,
    borderRadius: 3,
    backgroundColor: "#E7E9ED",
  },

  pressed: {
    opacity: 0.8,
  },
});
