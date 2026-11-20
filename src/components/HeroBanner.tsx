
import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ImageSourcePropType,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { ArrowRight, Sparkles } from "lucide-react-native";

import { useLanguage } from "@/context/LanguageContext";

// -------------------------------------
// COLORS
// -------------------------------------

const C = {
  bg: "#071321",
  card: "#0D1B2B",
  gold: "#F4C542",
  goldLight: "#FFD966",
  white: "#FFFFFF",
  muted: "#A8B5C5",
  border: "rgba(244,197,66,0.30)",
};

// -------------------------------------
// TYPES
// -------------------------------------

interface Slide {
  id: string;
  button: string;
  image: ImageSourcePropType;
  route: string;
}

// -------------------------------------
// SLIDES
// -------------------------------------

const getSlides = (isHindi: boolean): Slide[] => [
  {
    id: "religious",
    button: isHindi ? "पूजा बुक करें" : "Explore Pooja",
    image: require("../../assets/images/pooja.png"),
    route: "/pooja",
  },
  {
    id: "home",
    button: isHindi ? "सर्विस बुक करें" : "Explore Services",
    image: require("../../assets/images/home-service.jpg"),
    route: "/home-services",
  },
  {
    id: "web",
    button: isHindi ? "वेबसाइट बनवाएं" : "Explore Now",
    image: require("../../assets/images/web.jpg"),
    route: "/web-development/web-development",
  },
  {
    id: "events",
    button: isHindi ? "इवेंट बुक करें" : "Explore Events",
    image: require("../../assets/images/events.jpg"),
    route: "/eventManagement",
  },
  {
    id: "construction",
    button: isHindi ? "एक्सपर्ट खोजें" : "Explore Now",
    image: require("../../assets/images/construction.jpg"),
    route: "/construction",
  },
];

// -------------------------------------
// MAIN COMPONENT
// -------------------------------------

export default function HeroBanner() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const { width: screenWidth } = useWindowDimensions();

  const scrollRef = useRef<ScrollView>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [bannerWidth, setBannerWidth] = useState(screenWidth - 24);

  const slides = getSlides(isHindi);

  // -----------------------------------
  // AUTO SLIDER
  // -----------------------------------

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setActiveIndex((previous) => {
        const next = (previous + 1) % slides.length;

        scrollRef.current?.scrollTo({
          x: next * bannerWidth,
          animated: true,
        });

        return next;
      });
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [bannerWidth, slides.length]);

  // -----------------------------------
  // MANUAL SWIPE
  // -----------------------------------

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    if (!bannerWidth) return;

    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / bannerWidth);

    const safeIndex = Math.max(
      0,
      Math.min(index, slides.length - 1)
    );

    setActiveIndex(safeIndex);
  };

  // -----------------------------------
  // DOT NAVIGATION
  // -----------------------------------

  const goToSlide = (index: number) => {
    setActiveIndex(index);

    scrollRef.current?.scrollTo({
      x: index * bannerWidth,
      animated: true,
    });
  };

  // -----------------------------------
  // BUTTON NAVIGATION
  // -----------------------------------

  const handleExplore = (route: string) => {
    router.push(route as any);
  };

  // -----------------------------------
  // RESPONSIVE WIDTH
  // -----------------------------------

  const handleBannerLayout = (width: number) => {
    if (width > 0 && Math.abs(width - bannerWidth) > 1) {
      setBannerWidth(width);
    }
  };

  // -----------------------------------
  // RENDER
  // -----------------------------------

  return (
    <View style={styles.section}>
      <View
        style={styles.banner}
        onLayout={(event) =>
          handleBannerLayout(event.nativeEvent.layout.width)
        }
      >
        {/* TOP PREMIUM ACCENT */}

        <View style={styles.topAccent}>
          <View style={styles.accentDot} />
          <Text style={styles.accentText}>
            {isHindi ? "आपकी हर जरूरत, एक जगह" : "ALL SERVICES, ONE HUB"}
          </Text>
          <Sparkles size={12} color={C.gold} />
        </View>

        {/* SLIDER */}

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
          scrollEventThrottle={16}
          decelerationRate="fast"
          bounces={false}
          style={styles.slider}
        >
          {slides.map((slide) => (
            <View
              key={slide.id}
              style={[
                styles.slide,
                { width: bannerWidth },
              ]}
            >
              {/* BANNER IMAGE */}

              <Image
                source={slide.image}
                style={styles.backgroundImage}
                resizeMode="contain"
              />

              {/* SUBTLE IMAGE OVERLAY */}

              <LinearGradient
                colors={[
                  "rgba(7,19,33,0.04)",
                  "rgba(7,19,33,0.02)",
                  "rgba(7,19,33,0.28)",
                  "rgba(7,19,33,0.72)",
                ]}
                locations={[0, 0.40, 0.72, 1]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={styles.imageOverlay}
                pointerEvents="none"
              />

              {/* EXPLORE BUTTON */}

              <View style={styles.buttonContainer}>
                <Pressable
                  onPress={() => handleExplore(slide.route)}
                  accessibilityRole="button"
                  accessibilityLabel={slide.button}
                  style={({ pressed }) => [
                    styles.exploreButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.exploreButtonText}>
                    {slide.button}
                  </Text>

                  <View style={styles.buttonArrow}>
                    <ArrowRight
                      size={16}
                      color={C.bg}
                      strokeWidth={2.8}
                    />
                  </View>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* SLIDER FOOTER */}

        <View style={styles.sliderFooter}>
          <View style={styles.dots}>
            {slides.map((slide, index) => (
              <Pressable
                key={slide.id}
                onPress={() => goToSlide(index)}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel={`Banner ${index + 1}`}
                style={[
                  styles.dot,
                  activeIndex === index && styles.activeDot,
                ]}
              />
            ))}
          </View>

          <View style={styles.counterContainer}>
            <Text style={styles.activeCounter}>
              {String(activeIndex + 1).padStart(2, "0")}
            </Text>

            <View style={styles.counterDivider} />

            <Text style={styles.totalCounter}>
              {String(slides.length).padStart(2, "0")}
            </Text>
          </View>
        </View>

        {/* BOTTOM GOLD LINE */}

        <LinearGradient
          colors={[
            "transparent",
            "rgba(244,197,66,0.95)",
            "transparent",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.bottomLine}
        />
      </View>
    </View>
  );
}

// -------------------------------------
// STYLES
// -------------------------------------

const styles = StyleSheet.create({
  section: {
    marginTop: 16,
    paddingHorizontal: 12,
  },

  banner: {
    height: 300,
    width: "100%",
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.bg,
    position: "relative",

    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.30,
    shadowRadius: 16,
  },

  // TOP ACCENT

  topAccent: {
    position: "absolute",
    top: 12,
    left: 14,
    right: 14,
    zIndex: 10,

    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,

    backgroundColor: "rgba(7,19,33,0.82)",
    borderWidth: 1,
    borderColor: "rgba(244,197,66,0.25)",
    borderRadius: 30,

    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  accentDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: C.gold,
  },

  accentText: {
    color: C.goldLight,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  // SLIDER

  slider: {
    flex: 1,
  },

  slide: {
    height: 300,
    position: "relative",
    overflow: "hidden",
    backgroundColor: C.bg,
    alignItems: "center",
    justifyContent: "center",
  },

  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
  },

  // BUTTON

  buttonContainer: {
    position: "absolute",
    bottom: 43,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 5,
  },

  exploreButton: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 13,

    paddingLeft: 21,
    paddingRight: 7,
    paddingVertical: 7,

    borderRadius: 30,
    backgroundColor: C.gold,

    borderWidth: 1,
    borderColor: C.goldLight,

    elevation: 9,
    shadowColor: C.gold,
    shadowOpacity: 0.30,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  exploreButtonText: {
    color: C.bg,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.35,
  },

  buttonArrow: {
    width: 31,
    height: 31,
    borderRadius: 20,
    backgroundColor: C.goldLight,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.96 }],
  },

  // FOOTER

  sliderFooter: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 11,

    height: 17,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    zIndex: 15,
  },

  dots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: "rgba(255,255,255,0.55)",
  },

  activeDot: {
    width: 22,
    backgroundColor: C.gold,
  },

  // COUNTER

  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(7,19,33,0.75)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  activeCounter: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  counterDivider: {
    width: 1,
    height: 9,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  totalCounter: {
    color: C.white,
    fontSize: 9,
    fontWeight: "700",
  },

  // BOTTOM ACCENT

  bottomLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    zIndex: 20,
  },
});
