
import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  // ViewToken,
  ListRenderItem,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const BANNER_WIDTH = SCREEN_WIDTH - 32;
const BANNER_HEIGHT = 235;
const SLIDE_INTERVAL = 4500;

type BannerItem = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  image: any;
  route: string;
  accent: string;
};

const banners: BannerItem[] = [
  {
    id: "pooja",
    eyebrow: "DIVINE EXPERIENCES",
    title: "Make Every\nMoment Sacred",
    description: "Book experienced pandits for your special occasions.",
    button: "Explore Pooja",
    image: require("../../assets/images/pooja.png"),
    route: "/pooja",
    accent: "#C99A43",
  },
  {
    id: "home",
    eyebrow: "HOME SERVICES",
    title: "Your Home,\nOur Responsibility",
    description: "Reliable professionals for your everyday needs.",
    button: "Explore Services",
    image: require("../../assets/images/home-services-banner.png"),
    route: "/home-services",
    accent: "#3D9A84",
  },
  {
    id: "web",
    eyebrow: "DIGITAL SOLUTIONS",
    title: "Grow Your\nBusiness Online",
    description: "Creative websites and digital solutions for you.",
    button: "Explore Now",
    image: require("../../assets/images/web-development-banner.png"),
    route: "/web-development-details",
    accent: "#7388D8",
  },
  {
    id: "events",
    eyebrow: "EVENT MANAGEMENT",
    title: "Celebrate Life,\nWe Plan It All",
    description: "Make your celebrations unforgettable.",
    button: "Explore Events",
    image: require("../../assets/images/events-banner.png"),
    route: "/eventManagement",
    accent: "#D77A9B",
  },
];

export default function HeroBanner() {
  const router = useRouter();

  const flatListRef = useRef<FlatList<BannerItem>>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // AUTO SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % banners.length;

        flatListRef.current?.scrollToIndex({
          index: next,
          animated: true,
        });

        return next;
      });
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  // MANUAL SWIPE
  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / (BANNER_WIDTH + 12)
    );

    if (index >= 0 && index < banners.length) {
      setActiveIndex(index);
    }
  };

  // DOT CLICK
  const goToSlide = (index: number) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
    });

    setActiveIndex(index);
  };

  // BANNER ITEM
  const renderBanner: ListRenderItem<BannerItem> = ({ item }) => {
    return (
      <Pressable
        onPress={() => router.push(item.route as any)}
        style={styles.banner}
      >
        <Image
          source={item.image}
          style={styles.bannerImage}
          resizeMode="cover"
        />

        <LinearGradient
          colors={[
            "rgba(8,17,29,0.94)",
            "rgba(8,17,29,0.76)",
            "rgba(8,17,29,0.22)",
            "rgba(8,17,29,0.02)",
          ]}
          locations={[0, 0.43, 0.76, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.imageOverlay}
        />

        <LinearGradient
          colors={[
            "transparent",
            "rgba(5,12,22,0.35)",
          ]}
          style={styles.bottomOverlay}
        />

        <View style={styles.content}>
          <View style={styles.eyebrowPill}>
            <View
              style={[
                styles.eyebrowDot,
                { backgroundColor: item.accent },
              ]}
            />

            <Text style={styles.bannerEyebrow}>
              {item.eyebrow}
            </Text>
          </View>

          <Text style={styles.bannerTitle}>
            {item.title}
          </Text>

          <Text
            style={styles.description}
            numberOfLines={2}
          >
            {item.description}
          </Text>

          <View style={styles.buttonRow}>
            <View style={styles.ctaButton}>
              <Text style={styles.ctaText}>
                {item.button}
              </Text>

              <ArrowRight size={15} color="#172333" />
            </View>
          </View>
        </View>

        <View
          style={[
            styles.accentLine,
            { backgroundColor: item.accent },
          ]}
        />
      </Pressable>
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* HEADER */}
      <View style={styles.sectionHeader}>
        <View style={styles.headingContainer}>
          <View style={styles.sectionEyebrow}>
            <Sparkles size={13} color="#B18435" />

            <Text style={styles.eyebrowText}>
              WELCOME TO OURHUB
            </Text>
          </View>

          <Text style={styles.sectionTitle}>
            Services made{" "}
            <Text style={styles.goldText}>simple.</Text>
          </Text>
        </View>

        <View style={styles.trustBadge}>
          <ShieldCheck size={14} color="#A47B32" />

          <Text style={styles.trustText}>
            Trusted
          </Text>
        </View>
      </View>

      {/* CAROUSEL */}
      <FlatList
        ref={flatListRef}
        data={banners}
        renderItem={renderBanner}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled={false}
        snapToInterval={BANNER_WIDTH + 12}
        snapToAlignment="start"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onMomentumScrollEnd={handleScroll}
        getItemLayout={(_, index) => ({
          length: BANNER_WIDTH + 12,
          offset: (BANNER_WIDTH + 12) * index,
          index,
        })}
        onScrollToIndexFailed={(info) => {
          setTimeout(() => {
            flatListRef.current?.scrollToOffset({
              offset: info.index * (BANNER_WIDTH + 12),
              animated: true,
            });
          }, 300);
        }}
      />

      {/* PAGINATION */}
      <View style={styles.pagination}>
        {banners.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => goToSlide(index)}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 18,
    marginBottom: 12,
  },

  sectionHeader: {
    paddingHorizontal: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headingContainer: {
    flex: 1,
  },

  sectionEyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 5,
  },

  eyebrowText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: "#9A783A",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#182538",
    letterSpacing: -0.7,
  },

  goldText: {
    color: "#B18435",
  },

  trustBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#F7F1E5",
    borderWidth: 1,
    borderColor: "#EDE1C9",
  },

  trustText: {
    color: "#8D6B2D",
    fontSize: 10,
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },

  banner: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: 22,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#152338",
    borderWidth: 1,
    borderColor: "rgba(35,45,55,0.10)",
  },

  bannerImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  bottomOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 75,
  },

  content: {
    position: "absolute",
    left: 19,
    top: 18,
    bottom: 17,
    width: "66%",
    zIndex: 2,
    justifyContent: "center",
  },

  eyebrowPill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.14)",
    marginBottom: 12,
  },

  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 6,
  },

  bannerEyebrow: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#FFFFFF",
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 30,
    fontWeight: "900",
    letterSpacing: -0.8,
    marginBottom: 9,
  },

  description: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    maxWidth: 210,
  },

  buttonRow: {
    marginTop: 15,
  },

  ctaButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: "#E8C477",
  },

  ctaText: {
    color: "#172333",
    fontSize: 10,
    fontWeight: "800",
  },

  accentLine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: "#D7D9DC",
  },

  activeDot: {
    width: 22,
    backgroundColor: "#B18435",
  },
});
