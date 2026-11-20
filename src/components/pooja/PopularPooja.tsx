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
      {/* =========================================================
          SECTION HEADER
      ========================================================= */}

      <View style={styles.sectionHeader}>
        <View style={styles.headingContainer}>
          <View style={styles.eyebrowRow}>
            <Flame
              size={13}
              color={GOLD}
              strokeWidth={2.3}
            />

            <Text style={styles.eyebrow}>
              {isHindi
                ? "भक्तों की पसंद"
                : "DEVOTEES' CHOICE"}
            </Text>
          </View>

          <Text style={styles.heading}>
            {isHindi
              ? "लोकप्रिय पूजा"
              : "Popular Pooja"}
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
            isHindi
              ? "सभी पूजा देखें"
              : "View all poojas"
          }
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAllText}>
            {isHindi
              ? "सभी देखें"
              : "View All"}
          </Text>

          <ChevronRight
            size={13}
            color={GOLD}
          />
        </Pressable>
      </View>

      {/* =========================================================
          POPULAR CAROUSEL
      ========================================================= */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={
          styles.carouselContent
        }
      >
        {popularPoojas.map((item) => {
          const displayName = isHindi
            ? item.hindi
            : item.name;

          return (
            <Pressable
              key={item.id}
              onPress={() => openPooja(item)}
              accessibilityRole="button"
              accessibilityLabel={
                displayName
              }
              style={({ pressed }) => [
                styles.card,
                pressed &&
                  styles.cardPressed,
              ]}
            >
              {/* IMAGE */}

              <View style={styles.imageArea}>
                <View
                  pointerEvents="none"
                  style={styles.imageGlow}
                />

                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={styles.poojaImage}
                  resizeMode="contain"
                  accessibilityLabel={
                    displayName
                  }
                />

                <View
                  style={styles.sparkleBadge}
                >
                  <Sparkles
                    size={10}
                    color={GOLD}
                    strokeWidth={2}
                  />
                </View>
              </View>

              {/* NAME */}

              <View style={styles.cardContent}>
                <Text
                  style={styles.poojaName}
                  numberOfLines={2}
                >
                  {displayName}
                </Text>

                <View
                  style={styles.bookNowRow}
                >
                  <View
                    style={styles.goldDot}
                  />

                  <Text
                    style={styles.bookNowText}
                  >
                    {isHindi
                      ? "अभी बुक करें"
                      : "Book Now"}
                  </Text>

                  <ChevronRight
                    size={10}
                    color={GOLD}
                  />
                </View>
              </View>
            </Pressable>
          );
        })}

        {/* =======================================================
            EXPLORE MORE
        ======================================================= */}

        <Pressable
          onPress={onMoreClick}
          accessibilityRole="button"
          accessibilityLabel={
            isHindi
              ? "सभी 50 पूजा देखें"
              : "Explore all 50 poojas"
          }
          style={({ pressed }) => [
            styles.moreCard,
            pressed &&
              styles.cardPressed,
          ]}
        >
          <View
            style={styles.moreImageArea}
          >
            <View
              style={styles.moreIconBox}
            >
              <Grid2X2
                size={24}
                color={GOLD}
                strokeWidth={1.8}
              />
            </View>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.moreTitle}>
              {isHindi
                ? "और देखें"
                : "Explore More"}
            </Text>

            <View
              style={styles.bookNowRow}
            >
              <Text
                style={styles.moreSubtitle}
              >
                {isHindi
                  ? "50 पूजा"
                  : "50 Poojas"}
              </Text>

              <ChevronRight
                size={10}
                color={GOLD}
              />
            </View>
          </View>
        </Pressable>
      </ScrollView>

      {/* SWIPE HINT */}

      <View style={styles.swipeHint}>
        <View
          style={styles.activeHintLine}
        />

        <Text style={styles.swipeHintText}>
          {isHindi
            ? "देखने के लिए स्वाइप करें"
            : "Swipe to explore"}
        </Text>

        <View
          style={styles.inactiveHintLine}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    marginTop: 10,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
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

  eyebrow: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  heading: {
    marginTop: 5,
    color: "#FFFFFF",
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  description: {
    marginTop: 3,
    color: "#8993A3",
    fontSize: 10,
    lineHeight: 15,
    fontWeight: "500",
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 1,
    borderColor:
      "rgba(223,174,69,0.24)",
    backgroundColor:
      "rgba(223,174,69,0.07)",
  },

  viewAllText: {
    color: GOLD,
    fontSize: 9,
    fontWeight: "800",
  },

  carouselContent: {
    paddingHorizontal: 1,
    paddingBottom: 5,
    gap: 11,
  },

  card: {
    width: 108,
    padding: 8,
    borderRadius: 22,
    borderWidth: 1,
    borderColor:
      "rgba(255,255,255,0.075)",
    backgroundColor: "#0D1928",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 4,
  },

  cardPressed: {
    opacity: 0.88,
    transform: [
      {
        scale: 0.96,
      },
    ],
  },

  imageArea: {
    height: 92,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 17,
    borderWidth: 1,
    borderColor:
      "rgba(223,174,69,0.18)",
    backgroundColor: "#111E30",
  },

  imageGlow: {
    position: "absolute",
    width: 65,
    height: 65,
    borderRadius: 40,
    backgroundColor:
      "rgba(223,174,69,0.12)",
  },

  poojaImage: {
    width: 72,
    height: 72,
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
    borderColor:
      "rgba(223,174,69,0.24)",
    backgroundColor:
      "rgba(4,9,16,0.8)",
  },

  cardContent: {
    paddingHorizontal: 1,
    paddingTop: 11,
    paddingBottom: 4,
  },

  poojaName: {
    minHeight: 30,
    color: "#FFFFFF",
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
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
  },

  bookNowText: {
    color: "#929CAB",
    fontSize: 8,
    fontWeight: "600",
  },

  moreCard: {
    width: 108,
    padding: 8,
    borderRadius: 22,
    borderWidth: 1,
    borderColor:
      "rgba(223,174,69,0.26)",
    backgroundColor: "#15150F",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },

  moreImageArea: {
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor:
      "rgba(223,174,69,0.20)",
    backgroundColor: "#1A1B17",
  },

  moreIconBox: {
    width: 49,
    height: 49,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    borderWidth: 1,
    borderColor:
      "rgba(223,174,69,0.30)",
    backgroundColor:
      "rgba(223,174,69,0.10)",
  },

  moreTitle: {
    minHeight: 30,
    color: "#FFFFFF",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "800",
    textAlign: "center",
  },

  moreSubtitle: {
    color: GOLD,
    fontSize: 8,
    fontWeight: "700",
  },

  swipeHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 10,
  },

  activeHintLine: {
    width: 19,
    height: 3,
    borderRadius: 3,
    backgroundColor:
      "rgba(223,174,69,0.55)",
  },

  swipeHintText: {
    color: "#697485",
    fontSize: 8,
    fontWeight: "500",
  },

  inactiveHintLine: {
    width: 8,
    height: 3,
    borderRadius: 3,
    backgroundColor:
      "rgba(255,255,255,0.14)",
  },

  pressed: {
    opacity: 0.8,
  },
});