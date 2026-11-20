import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const CARD_WIDTH = Math.min(SCREEN_WIDTH - 32, 430);

const banners = [
  {
    id: 1,
    eyebrow: "SPIRITUAL SERVICES",
    title: "Sacred Rituals,\nTrusted Pandits",
    subtitle:
      "Book verified Pandit Ji & authentic Puja services.",
    button: "Explore Pooja",
    icon: "ॐ",
    accent: "#F4C542",
    glow: "rgba(244,197,66,0.18)",
    href: "/religious",
  },
  {
    id: 2,
    eyebrow: "HOME EXPERTS",
    title: "Premium Home\nServices",
    subtitle:
      "Electrician, plumber, carpenter and more.",
    button: "Explore Services",
    icon: "⌂",
    accent: "#60A5FA",
    glow: "rgba(96,165,250,0.18)",
    href: "/home-services",
  },
  {
    id: 3,
    eyebrow: "TRAVEL EXPERIENCE",
    title: "Travel Smarter,\nGo Further",
    subtitle:
      "Bus, flight, hotel and cab bookings in one place.",
    button: "Plan Your Trip",
    icon: "✈",
    accent: "#22D3EE",
    glow: "rgba(34,211,238,0.18)",
    href: "/travel",
  },
  {
    id: 4,
    eyebrow: "AGRI SERVICES",
    title: "Modern Farming,\nBetter Growth",
    subtitle:
      "Buy or rent trusted agriculture equipment.",
    button: "Explore Equipment",
    icon: "🚜",
    accent: "#86EFAC",
    glow: "rgba(134,239,172,0.18)",
    href: "/agriculture",
  },
];

export default function BannerSlider() {
  const [active, setActive] = useState(0);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const banner = banners[active];

  /* =========================================================
     AUTO SLIDER
  ========================================================= */

  useEffect(() => {
    const timer = setInterval(() => {
      changeSlide((active + 1) % banners.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [active]);

  /* =========================================================
     SLIDE ANIMATION
  ========================================================= */

  const animateSlide = (nextIndex: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0.25,
        duration: 180,
        useNativeDriver: true,
      }),

      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActive(nextIndex);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 280,
          useNativeDriver: true,
        }),

        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 50,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const changeSlide = (nextIndex: number) => {
    if (nextIndex === active) return;

    animateSlide(nextIndex);
  };

  /* =========================================================
     PREVIOUS
  ========================================================= */

  const previousSlide = () => {
    const nextIndex =
      (active - 1 + banners.length) % banners.length;

    changeSlide(nextIndex);
  };

  /* =========================================================
     NEXT
  ========================================================= */

  const nextSlide = () => {
    const nextIndex =
      (active + 1) % banners.length;

    changeSlide(nextIndex);
  };

  /* =========================================================
     BUTTON NAVIGATION
  ========================================================= */

  const handleBannerPress = () => {
    router.push(banner.href as any);
  };

  return (
    <View style={styles.section}>
      <Animated.View
        style={[
          styles.card,
          {
            borderColor: `${banner.accent}66`,
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* ===================================================
            PREMIUM GLOW
        =================================================== */}

        <View
          style={[
            styles.topGlow,
            {
              backgroundColor: banner.glow,
            },
          ]}
        />

        <View
          style={[
            styles.bottomGlow,
            {
              backgroundColor: banner.glow,
            },
          ]}
        />

        {/* ===================================================
            TOP SHINE
        =================================================== */}

        <View
          style={[
            styles.topShine,
            {
              backgroundColor: banner.accent,
            },
          ]}
        />

        {/* ===================================================
            BACKGROUND GRID PATTERN
        =================================================== */}

        <View style={styles.gridPattern}>
          <View style={styles.gridVertical1} />
          <View style={styles.gridVertical2} />
          <View style={styles.gridHorizontal1} />
          <View style={styles.gridHorizontal2} />
          <View style={styles.gridHorizontal3} />
          <View style={styles.gridHorizontal4} />
        </View>

        {/* ===================================================
            MAIN CONTENT
        =================================================== */}

        <View style={styles.content}>
          {/* =================================================
              TOP BADGE
          ================================================= */}

          <View style={styles.topRow}>
            <View
              style={[
                styles.badge,
                {
                  borderColor: `${banner.accent}55`,
                  backgroundColor: `${banner.accent}15`,
                },
              ]}
            >
              <Text
                style={[
                  styles.crown,
                  {
                    color: banner.accent,
                  },
                ]}
              >
                ♛
              </Text>

              <Text
                style={[
                  styles.eyebrow,
                  {
                    color: banner.accent,
                  },
                ]}
              >
                {banner.eyebrow}
              </Text>
            </View>

            <Text
              style={[
                styles.sparkles,
                {
                  color: banner.accent,
                },
              ]}
            >
              ✦
            </Text>
          </View>

          {/* =================================================
              CONTENT
          ================================================= */}

          <View style={styles.contentArea}>
            {/* Icon */}

            <View
              style={[
                styles.iconBox,
                {
                  borderColor: `${banner.accent}66`,
                  backgroundColor: `${banner.accent}18`,
                },
              ]}
            >
              <Text
                style={[
                  styles.mainIcon,
                  {
                    color: banner.accent,
                  },
                ]}
              >
                {banner.icon}
              </Text>
            </View>

            {/* Title */}

            <Text style={styles.title}>
              {banner.title}
            </Text>

            {/* Subtitle */}

            <Text style={styles.subtitle}>
              {banner.subtitle}
            </Text>

            {/* Button */}

            <Pressable
              onPress={handleBannerPress}
              style={({ pressed }) => [
                styles.actionButton,
                {
                  backgroundColor: banner.accent,
                },
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.actionText}>
                {banner.button}
              </Text>

              <Text style={styles.arrow}>
                →
              </Text>
            </Pressable>
          </View>

          {/* =================================================
              RIGHT PREMIUM ICON
          ================================================= */}

          <View style={styles.rightIconContainer}>
            {/* Outer Ring */}

            <View
              style={[
                styles.outerRingLarge,
                {
                  borderColor: `${banner.accent}35`,
                },
              ]}
            />

            <View
              style={[
                styles.outerRingSmall,
                {
                  borderColor: `${banner.accent}55`,
                },
              ]}
            />

            {/* Main Circle */}

            <View
              style={[
                styles.mainCircle,
                {
                  borderColor: `${banner.accent}70`,
                  backgroundColor: `${banner.accent}18`,
                  shadowColor: banner.accent,
                },
              ]}
            >
              <Text
                style={[
                  styles.circleIcon,
                  {
                    color: banner.accent,
                  },
                ]}
              >
                {banner.icon}
              </Text>

              <Text
                style={[
                  styles.circleSparkle,
                  {
                    color: banner.accent,
                  },
                ]}
              >
                ✦
              </Text>
            </View>
          </View>

          {/* =================================================
              NAVIGATION BUTTONS
          ================================================= */}

          <Pressable
            onPress={previousSlide}
            accessibilityLabel="Previous banner"
            style={({ pressed }) => [
              styles.navButton,
              styles.previousButton,
              pressed && styles.navPressed,
            ]}
          >
            <Text style={styles.navArrow}>
              ‹
            </Text>
          </Pressable>

          <Pressable
            onPress={nextSlide}
            accessibilityLabel="Next banner"
            style={({ pressed }) => [
              styles.navButton,
              styles.nextButton,
              pressed && styles.navPressed,
            ]}
          >
            <Text style={styles.navArrow}>
              ›
            </Text>
          </Pressable>
        </View>
      </Animated.View>

      {/* =====================================================
          PREMIUM DOTS
      ===================================================== */}

      <View style={styles.dotsContainer}>
        {banners.map((item, index) => {
          const isActive = active === index;

          return (
            <Pressable
              key={item.id}
              onPress={() => changeSlide(index)}
              style={styles.dotTouch}
              accessibilityLabel={`Go to slide ${index + 1}`}
            >
              <View
                style={[
                  styles.dot,
                  {
                    width: isActive ? 26 : 6,
                    backgroundColor: isActive
                      ? banner.accent
                      : "rgba(255,255,255,0.18)",
                    shadowColor: isActive
                      ? banner.accent
                      : "transparent",
                    shadowOpacity: isActive ? 0.8 : 0,
                    shadowRadius: 7,
                  },
                ]}
              />
            </Pressable>
          );
        })}
      </View>

      {/* =====================================================
          SLIDE COUNT
      ===================================================== */}

      <View style={styles.countContainer}>
        <Text
          style={[
            styles.countText,
            {
              color: `${banner.accent}B3`,
            },
          ]}
        >
          0{active + 1} / 0{banners.length}
        </Text>
      </View>
    </View>
  );
}

/* ===========================================================
   STYLES
=========================================================== */

const styles = StyleSheet.create({
  section: {
    width: "100%",
    alignItems: "center",
    paddingTop: 4,
    paddingBottom: 4,
  },

  card: {
    width: CARD_WIDTH,
    minHeight: 285,
    borderRadius: 28,
    borderWidth: 1,
    backgroundColor: "#091421",
    overflow: "hidden",

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 18,
    },
    shadowOpacity: 0.45,
    shadowRadius: 28,

    elevation: 10,
  },

  /* =========================================================
     GLOW
  ========================================================= */

  topGlow: {
    position: "absolute",
    right: -80,
    top: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.85,
  },

  bottomGlow: {
    position: "absolute",
    left: -70,
    bottom: -100,
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.7,
  },

  topShine: {
    position: "absolute",
    top: 0,
    left: "15%",
    width: "70%",
    height: 1,
    opacity: 0.65,
  },

  /* =========================================================
     GRID
  ========================================================= */

  gridPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.035,
  },

  gridVertical1: {
    position: "absolute",
    left: 28,
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "#FFFFFF",
  },

  gridVertical2: {
    position: "absolute",
    left: 84,
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "#FFFFFF",
  },

  gridHorizontal1: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 28,
    height: 1,
    backgroundColor: "#FFFFFF",
  },

  gridHorizontal2: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 84,
    height: 1,
    backgroundColor: "#FFFFFF",
  },

  gridHorizontal3: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 140,
    height: 1,
    backgroundColor: "#FFFFFF",
  },

  gridHorizontal4: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 196,
    height: 1,
    backgroundColor: "#FFFFFF",
  },

  /* =========================================================
     CONTENT
  ========================================================= */

  content: {
    flex: 1,
    minHeight: 285,
    padding: 24,
    position: "relative",
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  crown: {
    fontSize: 12,
    fontWeight: "800",
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  sparkles: {
    fontSize: 21,
    fontWeight: "800",
  },

  contentArea: {
    width: "72%",
    marginTop: 22,
    zIndex: 10,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  mainIcon: {
    fontSize: 25,
    fontWeight: "700",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 29,
    lineHeight: 32,
    fontWeight: "900",
    letterSpacing: -0.7,
  },

  subtitle: {
    marginTop: 10,
    color: "#94A3B8",
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "500",
  },

  /* =========================================================
     ACTION BUTTON
  ========================================================= */

  actionButton: {
    marginTop: 17,
    minHeight: 45,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    borderRadius: 12,
    paddingHorizontal: 16,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 5,
  },

  buttonPressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },

  actionText: {
    color: "#07111F",
    fontSize: 12,
    fontWeight: "900",
  },

  arrow: {
    color: "#07111F",
    fontSize: 19,
    fontWeight: "900",
    marginTop: -2,
  },

  /* =========================================================
     RIGHT ICON
  ========================================================= */

  rightIconContainer: {
    position: "absolute",
    right: 12,
    bottom: 22,
    width: 105,
    height: 105,
    alignItems: "center",
    justifyContent: "center",
  },

  outerRingLarge: {
    position: "absolute",
    width: 172,
    height: 172,
    borderRadius: 86,
    borderWidth: 1,
    opacity: 0.55,
  },

  outerRingSmall: {
    position: "absolute",
    width: 138,
    height: 138,
    borderRadius: 69,
    borderWidth: 1,
    opacity: 0.55,
  },

  mainCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",

    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 25,
    elevation: 8,
  },

  circleIcon: {
    fontSize: 44,
    fontWeight: "500",
  },

  circleSparkle: {
    position: "absolute",
    right: 11,
    top: 12,
    fontSize: 15,
    fontWeight: "900",
  },

  /* =========================================================
     NAVIGATION
  ========================================================= */

  navButton: {
    position: "absolute",
    bottom: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    backgroundColor: "rgba(0,0,0,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },

  previousButton: {
    left: 24,
  },

  nextButton: {
    left: 68,
  },

  navPressed: {
    transform: [{ scale: 0.9 }],
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  navArrow: {
    color: "#CBD5E1",
    fontSize: 25,
    lineHeight: 27,
    fontWeight: "300",
    marginTop: -3,
  },

  /* =========================================================
     DOTS
  ========================================================= */

  dotsContainer: {
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    height: 16,
  },

  dotTouch: {
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  dot: {
    height: 6,
    borderRadius: 6,

    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8,
  },

  /* =========================================================
     COUNT
  ========================================================= */

  countContainer: {
    marginTop: 2,
    alignItems: "center",
  },

  countText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },
});