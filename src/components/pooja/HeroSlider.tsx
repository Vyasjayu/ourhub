
import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  ImageBackground,
  StyleSheet,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useFocusEffect } from "expo-router";

import {
  ShieldCheck,
  BadgeCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react-native";

import { useCallback } from "react";

type HeroSliderProps = {
  language?: "en" | "hi";
  onOpenPoojaSheet: () => void;
};

const GOLD = "#DFAE45";
const GOLD_LIGHT = "#F3C75F";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SLIDE_WIDTH = SCREEN_WIDTH - 32;
const SLIDE_HEIGHT = 285;

const slides = [
  {
    image: "https://ourhubservices.com/banners/hero11.png",
    en: {
      eyebrow: "AUTHENTIC • TRUSTED • SACRED",
      title: "Divine Blessings\nDelivered to You",
      subtitle: "Book authentic poojas with verified pandits.",
      cta: "Book Pooja",
    },
    hi: {
      eyebrow: "प्रामाणिक • विश्वसनीय • पवित्र",
      title: "दिव्य आशीर्वाद\nआपके द्वार",
      subtitle: "प्रमाणित पंडितों के साथ प्रामाणिक पूजा बुक करें।",
      cta: "पूजा बुक करें",
    },
    action: "pooja",
  },
  {
    image: "https://ourhubservices.com/banners/hero22.png",
    en: {
      eyebrow: "LIVE TEMPLE EXPERIENCE",
      title: "Online Temple\nExperience",
      subtitle: "Join live poojas and sacred rituals from home.",
      cta: "Explore Pooja",
    },
    hi: {
      eyebrow: "लाइव मंदिर अनुभव",
      title: "ऑनलाइन मंदिर\nअनुभव",
      subtitle: "घर बैठे लाइव पूजा और पवित्र अनुष्ठानों से जुड़ें।",
      cta: "पूजा देखें",
    },
    action: "pooja",
  },
  {
    image: "https://ourhubservices.com/banners/hero33.png",
    en: {
      eyebrow: "VERIFIED PANDITS",
      title: "Book Premium\nPandits",
      subtitle: "Connect with experienced and trusted priests.",
      cta: "Book Pandit",
    },
    hi: {
      eyebrow: "प्रमाणित पंडित",
      title: "अनुभवी पंडित\nबुक करें",
      subtitle: "अनुभवी और विश्वसनीय पंडितों से जुड़ें।",
      cta: "पंडित बुक करें",
    },
    action: "pandit",
  },
];

export default function HeroSlider({
  language = "en",
  onOpenPoojaSheet,
}: HeroSliderProps) {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const isHindi = language === "hi";

  // Auto-slide only while this screen is focused.
  useFocusEffect(
    useCallback(() => {
      const timer = setInterval(() => {
        setActiveIndex((current) => {
          const next = (current + 1) % slides.length;

          scrollRef.current?.scrollTo({
            x: next * SLIDE_WIDTH,
            animated: true,
          });

          return next;
        });
      }, 4000);

      return () => clearInterval(timer);
    }, [])
  );

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SLIDE_WIDTH);

    if (index >= 0 && index < slides.length) {
      setActiveIndex(index);
    }
  };

  const openPandit = () => {
    router.push("/religious/pandit" as any);
  };

  const handleSlideAction = (action: string) => {
    if (action === "pooja") {
      onOpenPoojaSheet();
      return;
    }

    if (action === "pandit") {
      openPandit();
    }
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);

    scrollRef.current?.scrollTo({
      x: index * SLIDE_WIDTH,
      animated: true,
    });
  };

  return (
    <View style={styles.wrapper}>
      <View pointerEvents="none" style={styles.ambientGlow} />

      <ScrollView
        ref={scrollRef}
        horizontal
        snapToInterval={SLIDE_WIDTH}
        snapToAlignment="start"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        pagingEnabled={false}
      >
        {slides.map((item, index) => {
          const content = isHindi ? item.hi : item.en;

          return (
            <View key={item.image} style={styles.slideOuter}>
              <ImageBackground
                source={{ uri: item.image }}
                style={styles.slide}
                imageStyle={styles.backgroundImage}
                resizeMode="cover"
              >
                {/* Left-side contrast gradient */}
                <LinearGradient
                  colors={[
                    "rgba(2,5,10,0.96)",
                    "rgba(2,5,10,0.67)",
                    "rgba(2,5,10,0.10)",
                  ]}
                  locations={[0, 0.58, 1]}
                  start={{ x: 0, y: 0.4 }}
                  end={{ x: 1, y: 0.4 }}
                  style={StyleSheet.absoluteFill}
                />

                {/* Bottom contrast gradient */}
                <LinearGradient
                  colors={[
                    "rgba(2,5,10,0.02)",
                    "rgba(2,5,10,0.38)",
                    "rgba(2,5,10,0.97)",
                  ]}
                  locations={[0, 0.45, 1]}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />

                {/* Premium eyebrow badge */}
                <View style={styles.eyebrowBadge}>
                  <Sparkles size={12} color={GOLD} strokeWidth={2.2} />

                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={styles.eyebrowText}
                  >
                    {content.eyebrow}
                  </Text>
                </View>

                {/* Hero content */}
                <View style={styles.content}>
                  <Text style={styles.title}>{content.title}</Text>

                  <Text style={styles.subtitle}>
                    {content.subtitle}
                  </Text>

                  {/* Trust indicators */}
                  <View style={styles.trustRow}>
                    <View style={styles.trustChip}>
                      <ShieldCheck size={13} color={GOLD} />

                      <Text style={styles.trustText}>
                        {isHindi ? "प्रमाणित" : "Verified"}
                      </Text>
                    </View>

                    <View style={styles.trustChip}>
                      <BadgeCheck size={13} color={GOLD} />

                      <Text style={styles.trustText}>
                        {isHindi ? "सुरक्षित बुकिंग" : "Secure Booking"}
                      </Text>
                    </View>
                  </View>

                  {/* CTA */}
                  <Pressable
                    onPress={() => handleSlideAction(item.action)}
                    accessibilityRole="button"
                    accessibilityLabel={content.cta}
                    style={({ pressed }) => [
                      styles.ctaButton,
                      pressed && styles.ctaPressed,
                    ]}
                  >
                    <LinearGradient
                      colors={[GOLD_LIGHT, GOLD]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.ctaGradient}
                    >
                      <Text style={styles.ctaText}>
                        {content.cta}
                      </Text>

                      <ArrowRight
                        size={15}
                        color="#080B10"
                        strokeWidth={2.5}
                      />
                    </LinearGradient>
                  </Pressable>
                </View>

                {/* Slide number */}
                <View style={styles.slideNumber}>
                  <Text style={styles.slideNumberText}>
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>
              </ImageBackground>
            </View>
          );
        })}
      </ScrollView>

      {/* Slider pagination */}
      <View style={styles.pagination}>
        {slides.map((item, index) => (
          <Pressable
            key={item.image}
            accessibilityRole="button"
            accessibilityLabel={`Slide ${index + 1}`}
            accessibilityState={{ selected: activeIndex === index }}
            onPress={() => goToSlide(index)}
            hitSlop={8}
            style={[
              styles.paginationDot,
              activeIndex === index && styles.paginationDotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    position: "relative",
  },

  ambientGlow: {
    position: "absolute",
    top: -12,
    left: "20%",
    width: "60%",
    height: 100,
    borderRadius: 60,
    backgroundColor: "rgba(223,174,69,0.06)",
  },

  scrollContent: {
    alignItems: "center",
  },

  slideOuter: {
    width: SLIDE_WIDTH,
    height: SLIDE_HEIGHT,
  },

  slide: {
    flex: 1,
    overflow: "hidden",
    justifyContent: "space-between",
    backgroundColor: "#08111D",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.20)",
  },

  backgroundImage: {
    borderRadius: 21,
  },

  eyebrowBadge: {
    position: "absolute",
    top: 16,
    left: 15,
    right: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(223,174,69,0.32)",
    backgroundColor: "rgba(0,0,0,0.52)",
  },

  eyebrowText: {
    flexShrink: 1,
    color: "#F3D27A",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  content: {
    position: "absolute",
    left: 17,
    right: 17,
    bottom: 24,
    alignItems: "flex-start",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 31,
    fontWeight: "900",
    letterSpacing: -0.6,
    textShadowColor: "rgba(0,0,0,0.65)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 5,
  },

  subtitle: {
    maxWidth: 260,
    marginTop: 7,
    color: "#D1D5DB",
    fontSize: 11,
    lineHeight: 18,
    fontWeight: "500",
  },

  trustRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 7,
    marginTop: 12,
  },

  trustChip: {
    minHeight: 27,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(0,0,0,0.42)",
  },

  trustText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "700",
  },

  ctaButton: {
    marginTop: 13,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 4,
  },

  ctaGradient: {
    minHeight: 39,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 15,
  },

  ctaText: {
    color: "#080B10",
    fontSize: 11,
    fontWeight: "900",
  },

  ctaPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  slideNumber: {
    position: "absolute",
    right: 14,
    bottom: 18,
    minWidth: 29,
    height: 27,
    paddingHorizontal: 7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    backgroundColor: "rgba(0,0,0,0.43)",
  },

  slideNumberText: {
    color: "#E5E7EB",
    fontSize: 9,
    fontWeight: "800",
  },

  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingTop: 12,
    paddingBottom: 4,
  },

  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: "rgba(255,255,255,0.25)",
  },

  paginationDotActive: {
    width: 22,
    backgroundColor: GOLD,
  },
});
