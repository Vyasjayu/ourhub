import React, { useEffect, useRef, useState } from "react";

import {
  Dimensions,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const COLORS = {
  white: "#FFFFFF",
  navy: "#172B45",
  text: "#263449",
  muted: "#8190A3",
  gold: "#B88722",
  goldLight: "#D4A63C",
  border: "#E7EAF0",
  cream: "#FBF7EC",
};

type BannerItem = {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  image: ImageSourcePropType;
  route: string;
};

const BANNERS: BannerItem[] = [
  {
    id: "pooja",
    title: "Book Trusted Pandits",
    subtitle: "Pooja, Path & Religious Services",
    buttonText: "Book Now",
    image: require("../../assets/images/pooja.png"),
    route: "/pooja",
  },
  {
    id: "home",
    title: "Home Services",
    subtitle: "Professional Help at Your Doorstep",
    buttonText: "Explore Services",
    image: require("../../assets/images/home-services-banner.png"),
    route: "/home-services",
  },
  {
    id: "web",
    title: "Grow Your Business Online",
    subtitle: "Website & Digital Solutions",
    buttonText: "Explore Now",
    image: require("../../assets/images/web-development-banner.png"),
    route: "/web-development/web-development",
  },
  {
    id: "events",
    title: "Make Every Event Special",
    subtitle: "Event Planning & Management",
    buttonText: "Explore Events",
    image: require("../../assets/images/events-banner.png"),
    route: "/eventManagement",
  },
];

export default function HeroBanner() {
  const scrollRef =
    useRef<React.ComponentRef<typeof ScrollView>>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [bannerWidth, setBannerWidth] = useState(
    Math.max(0, SCREEN_WIDTH - 24)
  );

  const bannerHeight = Math.max(
    220,
    Math.min(290, SCREEN_WIDTH * 0.72)
  );

  useEffect(() => {
    if (BANNERS.length <= 1) return;

    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % BANNERS.length;

      scrollRef.current?.scrollTo({
        x: nextIndex * bannerWidth,
        animated: true,
      });

      setActiveIndex(nextIndex);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeIndex, bannerWidth]);

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    if (!bannerWidth) return;

    const index = Math.round(
      event.nativeEvent.contentOffset.x / bannerWidth
    );

    if (
      index >= 0 &&
      index < BANNERS.length &&
      index !== activeIndex
    ) {
      setActiveIndex(index);
    }
  };

  const handleBannerPress = (route: string) => {
    router.push(route as any);
  };

  const handleDotPress = (index: number) => {
    scrollRef.current?.scrollTo({
      x: index * bannerWidth,
      animated: true,
    });

    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <View
        style={styles.bannerWrapper}
        onLayout={(event) => {
          const width = event.nativeEvent.layout.width;

          if (width > 0 && width !== bannerWidth) {
            setBannerWidth(width);
          }
        }}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleScroll}
          bounces={false}
          decelerationRate="fast"
          style={{ height: bannerHeight }}
        >
          {BANNERS.map((banner, index) => (
            <Pressable
              key={banner.id}
              onPress={() => handleBannerPress(banner.route)}
              style={[
                styles.bannerCard,
                {
                  width: bannerWidth,
                  height: bannerHeight,
                },
              ]}
            >
              <Image
                source={banner.image}
                style={styles.backgroundImage}
                resizeMode="contain"
              />

              <LinearGradient
                colors={[
                  "rgba(255,255,255,0.02)",
                  "rgba(255,255,255,0.02)",
                ]}
                style={styles.imageOverlay}
                pointerEvents="none"
              />

              <View style={styles.bannerContent}>
                <View style={styles.textContainer}>
                  <View style={styles.topBadge}>
                    <View style={styles.badgeDot} />
                    <Text style={styles.badgeText}>
                      OURHUB SERVICES
                    </Text>
                  </View>

                  <Text
                    style={styles.title}
                    numberOfLines={2}
                  >
                    {banner.title}
                  </Text>

                  <Text
                    style={styles.subtitle}
                    numberOfLines={2}
                  >
                    {banner.subtitle}
                  </Text>

                  <View style={styles.button}>
                    <Text style={styles.buttonText}>
                      {banner.buttonText}
                    </Text>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.dotsContainer}>
          {BANNERS.map((banner, index) => (
            <Pressable
              key={banner.id}
              onPress={() => handleDotPress(index)}
              hitSlop={8}
              style={[
                styles.dot,
                activeIndex === index
                  ? styles.activeDot
                  : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        <Text style={styles.counter}>
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(BANNERS.length).padStart(2, "0")}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
  },

  bannerWrapper: {
    width: "100%",
    overflow: "hidden",
    borderRadius: 18,
    backgroundColor: COLORS.cream,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  bannerCard: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: COLORS.cream,
  },

  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    ...StyleSheet.absoluteFill,
  },

  bannerContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
  },

  textContainer: {
    width: "62%",
    maxWidth: 260,
    alignItems: "flex-start",
  },

  topBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "#EDE1C4",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginBottom: 12,
  },

  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
    marginRight: 6,
  },

  badgeText: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  title: {
    color: COLORS.navy,
    fontSize: 23,
    fontWeight: "800",
    lineHeight: 29,
    marginBottom: 7,
  },

  subtitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 18,
    marginBottom: 15,
  },

  button: {
    backgroundColor: COLORS.gold,
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 36,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    paddingTop: 11,
  },

  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  dot: {
    height: 6,
    borderRadius: 5,
  },

  activeDot: {
    width: 20,
    backgroundColor: COLORS.gold,
  },

  inactiveDot: {
    width: 6,
    backgroundColor: "#D5DCE5",
  },

  counter: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});