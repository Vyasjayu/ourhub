
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Flower2,
  UserRound,
  Home,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
} from "lucide-react-native";

type QuickActionsProps = {
  language?: "en" | "hi";
};

const actions = [
  {
    title: "Book Pooja",
    hindiTitle: "पूजा बुक करें",
    subtitle: "Sacred rituals",
    hindiSubtitle: "पवित्र पूजा-पाठ",
    icon: Flower2,
    link: "/pooja",
    color: "#F4C542",
    number: "01",
  },
  // {
  //   title: "Talk Pandit",
  //   hindiTitle: "पंडित से बात करें",
  //   subtitle: "Expert guidance",
  //   hindiSubtitle: "विशेषज्ञ मार्गदर्शन",
  //   icon: UserRound,
  //   link: "/religious/pandit",
  //   color: "#E9B85D",
  //   number: "02",
  // },
  {
    title: "Vastu",
    hindiTitle: "वास्तु",
    subtitle: "Balance your space",
    hindiSubtitle: "घर में सकारात्मक संतुलन",
    icon: Home,
    link: "/vastu",
    color: "#E8C879",
    number: "03",
  },
  // {
  //   title: "Festivals",
  //   hindiTitle: "त्योहार",
  //   subtitle: "Special occasions",
  //   hindiSubtitle: "खास धार्मिक अवसर",
  //   icon: CalendarDays,
  //   link: "/festivals",
  //   color: "#F4C542",
  //   number: "04",
  // },
];

export default function QuickActions({
  language = "en",
}: QuickActionsProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isHindi = language === "hi";

  const horizontalPadding = 32;
  const columnGap = 12;
  const cardWidth = (width - horizontalPadding - columnGap) / 2;

  return (
    <View style={styles.container}>
      {/* Section heading */}
      <View style={styles.header}>
        <View style={styles.headingLeft}>
          <View style={styles.headingIcon}>
            <Sparkles size={16} color="#F4C542" />
          </View>

          <View style={styles.headingTextContainer}>
            <Text style={styles.heading}>
              {isHindi ? "त्वरित सेवाएँ" : "Quick Actions"}
            </Text>

            <Text style={styles.description}>
              {isHindi
                ? "आपकी आध्यात्मिक यात्रा यहीं से शुरू"
                : "Your spiritual journey starts here"}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/religious" as any)}
          hitSlop={8}
          style={({ pressed }) => [
            styles.viewAllButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.viewAll}>
            {isHindi ? "देखें" : "Explore"}
          </Text>
          <ArrowUpRight size={15} color="#F4C542" />
        </Pressable>
      </View>

      {/* Service cards */}
      <View style={styles.grid}>
        {actions.map((item) => {
          const Icon = item.icon;

          return (
            <Pressable
              key={item.title}
              accessibilityRole="button"
              accessibilityLabel={
                isHindi ? item.hindiTitle : item.title
              }
              onPress={() => router.push(item.link as any)}
              style={({ pressed }) => [
                styles.card,
                { width: cardWidth },
                pressed && styles.cardPressed,
              ]}
            >
              {/* Decorative number */}
              <Text style={styles.cardNumber}>
                {item.number}
              </Text>

              {/* Icon */}
              <View style={styles.cardTop}>
                <View
                  style={[
                    styles.iconBox,
                    {
                      borderColor: `${item.color}45`,
                      backgroundColor: `${item.color}15`,
                    },
                  ]}
                >
                  <Icon
                    size={24}
                    color={item.color}
                    strokeWidth={1.8}
                  />
                </View>

                <View style={styles.arrowCircle}>
                  <ArrowUpRight
                    size={14}
                    color="#94A3B8"
                  />
                </View>
              </View>

              {/* Localized text */}
              <Text style={styles.cardTitle}>
                {isHindi ? item.hindiTitle : item.title}
              </Text>

              <Text style={styles.cardSubtitle}>
                {isHindi ? item.hindiSubtitle : item.subtitle}
              </Text>

              {/* Bottom accent */}
              <View
                style={[
                  styles.accent,
                  { backgroundColor: item.color },
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 26,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
    gap: 8,
  },

  headingLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  headingIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,197,66,0.10)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.20)",
  },

  headingTextContainer: {
    flex: 1,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  description: {
    color: "#8492A6",
    fontSize: 10,
    marginTop: 4,
    lineHeight: 16,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingLeft: 5,
  },

  viewAll: {
    color: "#F4C542",
    fontSize: 11,
    fontWeight: "700",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  card: {
    minHeight: 144,
    paddingHorizontal: 13,
    paddingTop: 14,
    paddingBottom: 17,
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.16)",
    backgroundColor: "#0A1727",
  },

  cardPressed: {
    opacity: 0.82,
    borderColor: "rgba(244,197,66,0.55)",
    transform: [{ scale: 0.98 }],
  },

  pressed: {
    opacity: 0.65,
  },

  cardNumber: {
    position: "absolute",
    right: 12,
    top: 9,
    color: "rgba(255,255,255,0.12)",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconBox: {
    width: 49,
    height: 49,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },

  arrowCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.045)",
  },

  cardTitle: {
    color: "#F8FAFC",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 14,
    letterSpacing: -0.2,
    lineHeight: 20,
  },

  cardSubtitle: {
    color: "#8997AA",
    fontSize: 10,
    marginTop: 5,
    lineHeight: 16,
  },

  accent: {
    position: "absolute",
    left: 14,
    bottom: 0,
    width: 32,
    height: 2,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    opacity: 0.8,
  },
});
